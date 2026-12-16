import type { TabId } from "@/lib/theme/types";

/**
 * Declarative field definitions for the dynamic form renderer
 * (docs/02-architecture.md). A new field is a config entry here
 * plus a `field/set` case in the reducer — no new JSX per field.
 */

interface BaseFieldDef {
  tab: TabId;
  label: string;
  help?: string;
}

export type FieldDef =
  | (BaseFieldDef & {
      kind: "text";
      field: string;
      placeholder?: string;
      /** Schema length cap; rendered as maxLength + counter (F11). */
      maxLength?: number;
    })
  | (BaseFieldDef & {
      kind: "textarea";
      field: string;
      placeholder?: string;
      maxLength?: number;
    })
  | (BaseFieldDef & {
      kind: "url";
      field: string;
      placeholder?: string;
    })
  | (BaseFieldDef & { kind: "color"; field: string })
  | (BaseFieldDef & { kind: "toggle"; field: string })
  | (BaseFieldDef & {
      kind: "select";
      field: string;
      options: readonly { value: string; label: string }[];
    })
  | (BaseFieldDef & {
      kind: "number";
      field: string;
      min: number;
      max: number;
      step?: number;
    })
  | (BaseFieldDef & {
      kind: "image";
      urlField: string;
      dataField: string;
      uploadLabel: string;
    })
  | (BaseFieldDef & {
      kind: "list";
      list: "navItems" | "socialLinks";
    })
  | (BaseFieldDef & { kind: "productPicker" })
  | (BaseFieldDef & { kind: "fontSelect" })
  | (BaseFieldDef & { kind: "presets" })
  | (BaseFieldDef & { kind: "sectionOrder" })
  | (BaseFieldDef & { kind: "themeData" });

export interface FieldGroupDef {
  title: string;
  description?: string;
  fields: FieldDef[];
}

export interface TabFormDef {
  id: TabId;
  label: string;
  groups: FieldGroupDef[];
}
