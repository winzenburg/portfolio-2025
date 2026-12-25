import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowDown, ArrowUp, UserPlus } from "lucide-react";

import "./essential-themes.css";
import "./kinetic-essential-demo.css";

/**
 * A live sample screen in Kinetic UI's free Essential theme. Every color, radius,
 * size and motion value comes from the Essential tokens; the controls only change
 * the data-preset, data-theme and data-density attributes on the frame.
 */

const PRESETS = [
  { id: "trust", label: "Trust" },
  { id: "momentum", label: "Momentum" },
  { id: "inspiration", label: "Inspiration" },
  { id: "calm", label: "Calm" },
  { id: "rhythm", label: "Rhythm" },
  { id: "care", label: "Care" },
] as const;

const THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
] as const;

const DENSITIES = [
  { id: "comfortable", label: "Comfortable" },
  { id: "compact", label: "Compact" },
] as const;

type Status = "Active" | "Trial" | "At risk";

const ACCOUNTS: { initials: string; name: string; plan: string; status: Status; seats: number }[] = [
  { initials: "NH", name: "Northwind Health", plan: "Enterprise", status: "Active", seats: 86 },
  { initials: "HF", name: "Harbor Freight Co.", plan: "Team", status: "Trial", seats: 42 },
  { initials: "BC", name: "Bluebird Clinics", plan: "Enterprise", status: "Active", seats: 71 },
  { initials: "LC", name: "Lumen Credit Union", plan: "Team", status: "At risk", seats: 23 },
];

const TABS = ["All", "Active", "At risk"] as const;
type Tab = (typeof TABS)[number];

const STATUS_TONE: Record<Status, string> = {
  Active: "success",
  Trial: "info",
  "At risk": "danger",
};

function Segmented<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="kx-control">
      <legend className="kx-control__legend">{legend}</legend>
      <div className="kx-segmented">
        {options.map((o) => (
          <label key={o.id} className="kx-segmented__option">
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function KineticEssentialDemo() {
  const [preset, setPreset] = useState<(typeof PRESETS)[number]["id"]>("trust");
  const [theme, setTheme] = useState<(typeof THEMES)[number]["id"]>("light");
  const [density, setDensity] = useState<(typeof DENSITIES)[number]["id"]>("comfortable");
  const [tab, setTab] = useState<Tab>("All");
  const [alerts, setAlerts] = useState(true);
  const [team, setTeam] = useState("Revenue operations");
  const [saved, setSaved] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();

  const rows = ACCOUNTS.filter((a) => tab === "All" || a.status === tab);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % TABS.length;
    if (e.key === "ArrowLeft") next = (i - 1 + TABS.length) % TABS.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = TABS.length - 1;
    if (next >= 0) {
      e.preventDefault();
      setTab(TABS[next]);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className="kx-demo">
      <div className="kx-controls" aria-label="Theme controls" role="group">
        <Segmented legend="Preset" name={`${uid}-preset`} options={PRESETS} value={preset} onChange={setPreset} />
        <Segmented legend="Mode" name={`${uid}-theme`} options={THEMES} value={theme} onChange={setTheme} />
        <Segmented legend="Density" name={`${uid}-density`} options={DENSITIES} value={density} onChange={setDensity} />
      </div>

      <div
        className="kx-frame"
        data-kx-direction="essential"
        data-preset={preset}
        data-theme={theme}
        data-density={density}
      >
        <div className="kx-app">
          <div className="kx-app__head">
            <div>
              <p className="kx-app__title">Accounts</p>
              <p className="kx-muted">Every customer, their plan and how they're doing.</p>
            </div>
            <button type="button" className="kx-btn kx-btn--primary">
              <UserPlus aria-hidden="true" className="kx-icon" />
              Invite member
            </button>
          </div>

          <div className="kx-stats">
            <div className="kx-card">
              <p className="kx-eyebrow">Active accounts</p>
              <p className="kx-stat">128</p>
              <p className="kx-trend kx-trend--up">
                <ArrowUp aria-hidden="true" className="kx-icon kx-icon--sm" />
                <span>12% this quarter</span>
              </p>
            </div>
            <div className="kx-card">
              <p className="kx-eyebrow">Seats in use</p>
              <p className="kx-stat">2,431</p>
              <p className="kx-trend kx-trend--up">
                <ArrowUp aria-hidden="true" className="kx-icon kx-icon--sm" />
                <span>4% this quarter</span>
              </p>
            </div>
            <div className="kx-card">
              <p className="kx-eyebrow">At risk</p>
              <p className="kx-stat">6</p>
              <p className="kx-trend kx-trend--up">
                <ArrowDown aria-hidden="true" className="kx-icon kx-icon--sm" />
                <span>2 fewer than last month</span>
              </p>
            </div>
          </div>

          <div className="kx-card kx-card--flush">
            <div className="kx-tabs" role="tablist" aria-label="Filter accounts">
              {TABS.map((t, i) => (
                <button
                  key={t}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${i}`}
                  aria-selected={tab === t}
                  aria-controls={`${uid}-panel`}
                  tabIndex={tab === t ? 0 : -1}
                  className="kx-tab"
                  onClick={() => setTab(t)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  {t}
                </button>
              ))}
            </div>
            <div
              role="tabpanel"
              id={`${uid}-panel`}
              aria-labelledby={`${uid}-tab-${TABS.indexOf(tab)}`}
              tabIndex={0}
              className="kx-table-wrap"
            >
              <table className="kx-table">
                <caption className="sr-only">Sample accounts, filtered by {tab}</caption>
                <thead>
                  <tr>
                    <th scope="col">Account</th>
                    <th scope="col">Plan</th>
                    <th scope="col">Status</th>
                    <th scope="col">Seats used</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((a) => (
                    <tr key={a.name}>
                      <td>
                        <span className="kx-account">
                          <span className="kx-avatar" aria-hidden="true">
                            {a.initials}
                          </span>
                          {a.name}
                        </span>
                      </td>
                      <td>{a.plan}</td>
                      <td>
                        <span className={`kx-badge kx-badge--${STATUS_TONE[a.status]}`}>{a.status}</span>
                      </td>
                      <td>
                        <span className="kx-seats">
                          <span
                            className="kx-progress"
                            role="progressbar"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={a.seats}
                            aria-label={`${a.name} seats used`}
                          >
                            <span className="kx-progress__bar" style={{ width: `${a.seats}%` }} />
                          </span>
                          <span className="kx-muted">{a.seats} of 100</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <form
            className="kx-card kx-settings"
            onSubmit={(e) => {
              e.preventDefault();
              setSaved(true);
            }}
          >
            <p className="kx-app__subtitle">Team settings</p>
            <div className="kx-setting">
              <span id={`${uid}-alerts-label`}>Alerts for failed payments</span>
              <button
                type="button"
                role="switch"
                aria-checked={alerts}
                aria-labelledby={`${uid}-alerts-label`}
                className="kx-switch"
                onClick={() => {
                  setAlerts((v) => !v);
                  setSaved(false);
                }}
              >
                <span className="kx-switch__thumb" />
              </button>
            </div>
            <label className="kx-field">
              <span className="kx-field__label">Team name</span>
              <input
                className="kx-input"
                value={team}
                onChange={(e) => {
                  setTeam(e.target.value);
                  setSaved(false);
                }}
              />
            </label>
            <div className="kx-actions">
              <p className="kx-muted kx-saved" role="status">
                {saved ? "Saved. This is a demo, so nothing is stored." : ""}
              </p>
              <button
                type="button"
                className="kx-btn kx-btn--secondary"
                onClick={() => {
                  setTeam("Revenue operations");
                  setAlerts(true);
                  setSaved(false);
                }}
              >
                Cancel
              </button>
              <button type="submit" className="kx-btn kx-btn--primary">
                Save changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
