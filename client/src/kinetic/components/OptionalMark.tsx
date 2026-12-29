// Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.
"use client";

import * as React from 'react';
import { useMessages } from "../messages";

/**
 * Follows the label of a field people can leave empty. Most fields are required, so only the
 * exceptions carry a mark. The control tells screen readers which fields are required.
 */
export function OptionalMark(): React.ReactElement {
  const { t } = useMessages();
  return <span className="ds-field-optional"> {t('label.optional')}</span>;
}
