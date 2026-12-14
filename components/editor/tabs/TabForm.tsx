"use client";

import { FieldLegend, FieldSet } from "@/components/ui/field";
import { TAB_FORMS } from "@/lib/form-config";
import type { TabId } from "@/lib/theme/types";
import { DynamicField } from "../fields/DynamicField";

/**
 * Renders one tab's groups/fields from lib/form-config.ts.
 * Tab components are thin wrappers around this renderer.
 */
export function TabForm({ tabId }: { tabId: TabId }) {
  const form = TAB_FORMS.find((f) => f.id === tabId);
  if (!form) return null;

  return (
    <div className="flex flex-col gap-6">
      {form.groups.map((group) => (
        <FieldSet key={group.title}>
          <FieldLegend>{group.title}</FieldLegend>
          {group.description ? (
            <p className="-mt-2 text-xs leading-normal text-ink-secondary">
              {group.description}
            </p>
          ) : null}
          <div className="flex flex-col gap-4">
            {group.fields.map((def) => (
              <DynamicField
                key={`${def.kind}-${def.label}`}
                def={def}
              />
            ))}
          </div>
        </FieldSet>
      ))}
    </div>
  );
}
