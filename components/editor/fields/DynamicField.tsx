"use client";

import { Field, FieldDescription, FieldTitle } from "@/components/ui/field";
import { getFieldValue, getImageDataValue } from "@/lib/form-config";
import type {
  NavItem,
  SocialLink,
  StoreFontId,
} from "@/lib/theme/types";
import type { FieldDef } from "@/types/form";
import { SectionOrderList } from "../SectionOrderList";
import { ThemeDataControls } from "../ThemeDataControls";
import { useTheme } from "../ThemeProvider";
import { ColorField } from "./ColorField";
import { FontSelectField } from "./FontSelectField";
import { ImageField } from "./ImageField";
import { ListField } from "./ListField";
import { NumberField } from "./NumberField";
import { PresetGallery } from "../PresetGallery";
import { ProductPickerField } from "./ProductPickerField";
import { SelectField } from "./SelectField";
import { TextField } from "./TextField";
import { TextareaField } from "./TextareaField";
import { ToggleField } from "./ToggleField";
import { UrlField } from "./UrlField";

/**
 * Renders one FieldDef through the matching field component and
 * dispatches typed field/set actions (text-like edits coalesce
 * per field, ADR-006). New fields are config entries, not JSX.
 */
export function DynamicField({ def }: { def: FieldDef }) {
  const { config, dispatchField } = useTheme();
  const value = getFieldValue(config, def);
  const coalesceKey = "field" in def ? `${def.tab}.${def.field}` : undefined;

  switch (def.kind) {
    case "text":
      return (
        <TextField
          label={def.label}
          help={def.help}
          placeholder={def.placeholder}
          maxLength={def.maxLength}
          value={typeof value === "string" ? value : ""}
          onCommit={(v) => dispatchField(def.tab, def.field, v, coalesceKey)}
        />
      );
    case "textarea":
      return (
        <TextareaField
          label={def.label}
          help={def.help}
          placeholder={def.placeholder}
          maxLength={def.maxLength}
          value={typeof value === "string" ? value : ""}
          onCommit={(v) => dispatchField(def.tab, def.field, v, coalesceKey)}
        />
      );
    case "url":
      return (
        <UrlField
          label={def.label}
          help={def.help}
          placeholder={def.placeholder}
          value={typeof value === "string" ? value : ""}
          onCommit={(v) => dispatchField(def.tab, def.field, v, coalesceKey)}
        />
      );
    case "color":
      return (
        <ColorField
          label={def.label}
          help={def.help}
          value={typeof value === "string" ? value : "#000000"}
          onCommit={(v) => dispatchField(def.tab, def.field, v, coalesceKey)}
        />
      );
    case "toggle":
      return (
        <ToggleField
          label={def.label}
          help={def.help}
          checked={value === true}
          onCommit={(v) => dispatchField(def.tab, def.field, v)}
        />
      );
    case "select":
      return (
        <SelectField
          label={def.label}
          help={def.help}
          value={typeof value === "string" ? value : ""}
          options={def.options}
          onCommit={(v) => dispatchField(def.tab, def.field, v)}
        />
      );
    case "number":
      return (
        <NumberField
          label={def.label}
          help={def.help}
          value={typeof value === "number" ? value : def.min}
          min={def.min}
          max={def.max}
          step={def.step}
          onCommit={(v) => dispatchField(def.tab, def.field, v, coalesceKey)}
        />
      );
    case "fontSelect":
      return (
        <FontSelectField
          label={def.label}
          help={def.help}
          value={(value as StoreFontId | undefined) ?? "editorial-serif"}
          storeName={config.storeName}
          onCommit={(v) => dispatchField("general", "fontId", v)}
        />
      );
    case "presets":
      return <PresetGallery />;
    case "sectionOrder":
      return <SectionOrderList />;
    case "themeData":
      return <ThemeDataControls />;
    case "image":
      return (
        <ImageField
          label={def.label}
          help={def.help}
          uploadLabel={def.uploadLabel}
          urlValue={typeof value === "string" ? value : ""}
          dataUrlValue={getImageDataValue(config, def)}
          onUrlChange={(v) =>
            dispatchField(def.tab, def.urlField, v, `${def.tab}.${def.urlField}`)
          }
          onDataUrlChange={(v) => dispatchField(def.tab, def.dataField, v)}
        />
      );
    case "list": {
      const items = value as NavItem[] | SocialLink[];
      return (
        <Field>
          <FieldTitle>{def.label}</FieldTitle>
          <ListField
            variant={def.list}
            items={items}
            onChange={(next, key) =>
              dispatchField(def.tab, def.list, next, key)
            }
          />
          {def.help ? <FieldDescription>{def.help}</FieldDescription> : null}
        </Field>
      );
    }
    case "productPicker": {
      const selectedIds = Array.isArray(value) ? (value as string[]) : [];
      return (
        <Field>
          <FieldTitle>{def.label}</FieldTitle>
          <ProductPickerField
            selectedIds={selectedIds}
            onChange={(next) =>
              dispatchField("featured", "selectedProductIds", next)
            }
          />
          <FieldDescription>
            {def.help ?? "Tick products to show them, in the order selected."}
          </FieldDescription>
        </Field>
      );
    }
  }
}
