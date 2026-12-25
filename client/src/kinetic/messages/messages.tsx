// Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.
"use client";

/**
 * KineticMessages
 *
 * Changes the words components say on their own, for a language or for a brand's voice.
 * Wrap the app once. Anything you leave out stays in English, and a prop on a single
 * component (`dismissLabel`, `placeholder`) still wins over both.
 *
 * @example
 * ```tsx
 * <KineticMessages locale="de" messages={{ select: { placeholder: 'Option auswählen' } }}>
 *   <App />
 * </KineticMessages>
 * ```
 *
 * It doesn't mirror layouts for right-to-left languages, and it doesn't set `lang` on the page.
 * Set `lang` yourself, so screen readers use the right voice (WCAG 2.2 3.1.1).
 */
import * as React from 'react';
import { defaultMessages } from './en';

/** A message with a count: one form per plural category the language uses. */
export type PluralMessage = { other: string } & Partial<Record<'zero' | 'one' | 'two' | 'few' | 'many', string>>;
export type Message = string | PluralMessage;

type Defaults = typeof defaultMessages;

/** `"select.empty"`, `"chatMessage.stopped"`, and so on. */
export type MessageKey = {
  [Component in keyof Defaults & string]: `${Component}.${keyof Defaults[Component] & string}`;
}[keyof Defaults & string];

/** Only the lines that differ from the English ones. */
export type MessageOverrides = {
  [Component in keyof Defaults]?: { [Moment in keyof Defaults[Component]]?: Message };
};

export type MessageValues = Record<string, string | number>;

const DEFAULT_LOCALE = 'en-US';

type Lookup = Record<string, Record<string, Message> | undefined>;

interface MessagesContextValue {
  /** Nearest provider first. */
  layers: { locale: string; messages: Lookup }[];
  /** Undefined until a provider sets one. */
  locale?: string;
}

const MessagesContext = React.createContext<MessagesContextValue>({ layers: [] });

function fill(message: Message, values: MessageValues, locale: string): string {
  let text: string;
  if (typeof message === 'string') text = message;
  else {
    const category = new Intl.PluralRules(locale).select(Number(values.count ?? 0));
    text = message[category] ?? message.other;
  }
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => {
    const value = values[name];
    if (value === undefined) return whole;
    return typeof value === 'number' ? new Intl.NumberFormat(locale).format(value) : value;
  });
}

function lookUp(context: MessagesContextValue, key: string, values: MessageValues): string {
  const [component, moment] = key.split('.');
  for (const layer of context.layers) {
    const message = layer.messages[component]?.[moment];
    // Each message is filled in its own layer's language, so plurals match the words.
    if (message !== undefined) return fill(message, values, layer.locale);
  }
  const english = (defaultMessages as Lookup)[component]?.[moment];
  return english === undefined ? key : fill(english, values, DEFAULT_LOCALE);
}

export interface KineticMessagesProps {
  /** The language and region of the words, such as "de" or "fr-CA". Numbers in messages follow it. */
  locale?: string;
  /** The lines that differ from the defaults. Keep the object outside the component so it isn't rebuilt. */
  messages?: MessageOverrides;
  children?: React.ReactNode;
}

const NO_MESSAGES: MessageOverrides = {};

export function KineticMessages({ locale, messages = NO_MESSAGES, children }: KineticMessagesProps) {
  const parent = React.useContext(MessagesContext);
  const value = React.useMemo<MessagesContextValue>(() => {
    const own = locale ?? parent.locale;
    return { layers: [{ locale: own ?? DEFAULT_LOCALE, messages: messages as Lookup }, ...parent.layers], locale: own };
  }, [locale, messages, parent]);
  return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
}

export interface Messages {
  /** The words for one moment: `t('select.empty')`, `t('chatMessage.said', { name })`. */
  t: (key: MessageKey, values?: MessageValues) => string;
  /**
   * The same, when a placeholder is an element, such as a bold word or a <time>. The sentence
   * stays whole, so a translator can put the element where their language needs it.
   */
  rich: (key: MessageKey, values: Record<string, React.ReactNode>) => React.ReactNode;
  /** The nearest provider's locale, `"en-US"` when nobody set one. */
  locale: string;
  /** For dates, times and loose numbers. Undefined when nobody set a locale, so they follow the viewer's own settings. */
  dateLocale: string | undefined;
}

/** The English words, for code that runs outside React. */
export const englishMessages: Messages['t'] = (key, values = {}) => lookUp({ layers: [] }, key, values);

function lookUpRich(context: MessagesContextValue, key: string, values: Record<string, React.ReactNode>): React.ReactNode {
  const plain: MessageValues = {};
  const elements: Record<string, React.ReactNode> = {};
  for (const [name, value] of Object.entries(values)) {
    if (typeof value === 'string' || typeof value === 'number') plain[name] = value;
    else elements[name] = value;
  }
  return lookUp(context, key, plain)
    .split(/(\{\w+\})/)
    .map((part, i) => {
      const name = part.slice(1, -1);
      return /^\{\w+\}$/.test(part) && name in elements ? <React.Fragment key={i}>{elements[name]}</React.Fragment> : part;
    });
}

/** The words components say, from the nearest KineticMessages or the English defaults. */
export function useMessages(): Messages {
  const context = React.useContext(MessagesContext);
  return React.useMemo(
    () => ({
      t: (key, values = {}) => lookUp(context, key, values),
      rich: (key, values) => lookUpRich(context, key, values),
      locale: context.locale ?? DEFAULT_LOCALE,
      dateLocale: context.locale,
    }),
    [context]
  );
}

export interface MessageCheck {
  /** Lines the file doesn't cover. They show in English. */
  missing: string[];
  /** Lines that aren't in the defaults, usually a typo. They never show. */
  unknown: string[];
  /** Lines that lost or gained a {placeholder}, so a name or a number would be wrong. */
  placeholders: string[];
}

const placeholders = (text: string): string[] => text.match(/\{\w+\}/g) ?? [];

/**
 * Every form of a line needs the names and numbers the English one has. The forms for a set count
 * may leave {count} out, because "One file" is right where "{count} files" needs the number.
 */
function keepsPlaceholders(source: Message, own: Message): boolean {
  const wanted = placeholders(typeof source === 'string' ? source : source.other);
  const allowed = typeof source === 'string' ? wanted : [...wanted, '{count}'];
  return Object.entries(typeof own === 'string' ? { other: own } : own).every(([form, text]) => {
    const has = placeholders(text ?? '');
    return (
      has.every((name) => allowed.includes(name)) &&
      wanted.every((name) => has.includes(name) || (form !== 'other' && name === '{count}'))
    );
  });
}

/** Checks a translation or a brand's voice file against the defaults. Run it in a test. */
export function checkMessages(messages: MessageOverrides): MessageCheck {
  const given = messages as Lookup;
  const english = defaultMessages as Lookup;
  const result: MessageCheck = { missing: [], unknown: [], placeholders: [] };
  for (const [component, lines] of Object.entries(english)) {
    for (const [moment, source] of Object.entries(lines ?? {})) {
      const own = given[component]?.[moment];
      if (own === undefined) result.missing.push(`${component}.${moment}`);
      else if (!keepsPlaceholders(source, own)) result.placeholders.push(`${component}.${moment}`);
    }
  }
  for (const [component, lines] of Object.entries(given)) {
    for (const moment of Object.keys(lines ?? {})) {
      if (english[component]?.[moment] === undefined) result.unknown.push(`${component}.${moment}`);
    }
  }
  return result;
}
