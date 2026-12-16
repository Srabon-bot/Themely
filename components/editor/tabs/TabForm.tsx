"use client";

import { Fragment } from "react";
import { FieldLegend, FieldSet } from "@/components/ui/field";
import { TAB_FORMS } from "@/lib/form-config";
import type { TabId } from "@/lib/theme/types";
import { DynamicField } from "../fields/DynamicField";
import { useTheme } from "../ThemeProvider";

const HIDDEN_NOTE =
  "This section is hidden in the preview. Enable it above to edit these settings.";

/**
 * Renders one tab's groups/fields from lib/form-config.ts.
 * Tab components are thin wrappers around this renderer.
 * Fields are disabled until the persisted draft has loaded
 * (F35), and fields belonging to a hidden section are disabled
 * with an explanatory note (F23); the section's own enable
 * toggle always stays reachable.
 */
export function TabForm({ tabId }: { tabId: TabId }) {
  const { config, isLoaded } = useTheme();
  const form = TAB_FORMS.find((f) => f.id === tabId);
  if (!form) return null;

  const sectionEnabled: Record<string, boolean> = {
    announcement: config.announcement.enabled,
    hero: config.hero.enabled,
    featured: config.featured.enabled,
  };
  const groupSectionKey = (groupTitle: string): string | null => {
    if (tabId === "header" && groupTitle === "Announcement bar") return "announcement";
    if (tabId === "hero") return "hero";
    if (tabId === "featured") return "featured";
    return null;
  };

  return (
    <div className="flex flex-col gap-6">
      {form.groups.map((group, groupIndex) => {
        const key = groupSectionKey(group.title);
        const enabled = key ? sectionEnabled[key] : true;
        const showNote = key !== null && !enabled;
        // The enable toggle is the first field of the first group;
        // everything after it (and in later groups) follows visibility.
        const firstFieldStaysEnabled = groupIndex === 0;
        return (
          <FieldSet key={group.title} disabled={!isLoaded}>
            <FieldLegend>{group.title}</FieldLegend>
            {group.description ? (
              <p className="-mt-2 text-xs leading-normal text-ink-secondary">
                {group.description}
              </p>
            ) : null}
            {showNote ? (
              <p className="-mt-2 text-xs leading-normal text-ink-muted">
                {HIDDEN_NOTE}
              </p>
            ) : null}
            <div className="flex flex-col gap-4">
              {group.fields.map((def, fieldIndex) => {
                const fieldDisabled =
                  key !== null &&
                  !enabled &&
                  !(firstFieldStaysEnabled && fieldIndex === 0);
                const field = <DynamicField def={def} />;
                if (!fieldDisabled) {
                  return (
                    <Fragment key={`${def.kind}-${def.label}`}>{field}</Fragment>
                  );
                }
                return (
                  <fieldset
                    key={`${def.kind}-${def.label}`}
                    disabled
                    className="contents"
                  >
                    {field}
                  </fieldset>
                );
              })}
            </div>
          </FieldSet>
        );
      })}
    </div>
  );
}
