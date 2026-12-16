import type { FieldDef, TabFormDef } from "@/types/form";
import type { ThemeConfig } from "./theme/types";

/**
 * The five settings tabs as data (docs/02-architecture.md).
 * Every DOCX §B field appears exactly once (docs/01 §0.1).
 * Reducer field names live in lib/theme/reducer.ts.
 */

export const TAB_FORMS: TabFormDef[] = [
  {
    id: "general",
    label: "General",
    groups: [
      {
        title: "Store identity",
        fields: [
          {
            kind: "text",
            tab: "general",
            field: "storeName",
            label: "Store name",
            placeholder: "e.g. Vestia",
            maxLength: 60,
          },
          { kind: "fontSelect", tab: "general", label: "Font selection" },
        ],
      },
      {
        title: "Colors",
        description: "Applied to the storefront instantly. Text on your primary stays readable automatically.",
        fields: [
          { kind: "color", tab: "general", field: "primaryColor", label: "Primary color" },
          { kind: "color", tab: "general", field: "secondaryColor", label: "Secondary color" },
        ],
      },
      {
        title: "Style presets",
        description:
          "Start from a palette and font pairing, then make it yours. Applying a preset also replaces your hero photo — Undo restores it.",
        fields: [{ kind: "presets", tab: "general", label: "Presets" }],
      },
      {
        title: "Section order",
        description:
          "Drag to reorder the hero and featured sections. Header and footer stay fixed.",
        fields: [
          { kind: "sectionOrder", tab: "general", label: "Section order" },
        ],
      },
      {
        title: "Theme data",
        fields: [
          { kind: "themeData", tab: "general", label: "Export or import theme JSON" },
        ],
      },
    ],
  },
  {
    id: "header",
    label: "Header",
    groups: [
      {
        title: "Announcement bar",
        fields: [
          {
            kind: "toggle",
            tab: "header",
            field: "announcementEnabled",
            label: "Show announcement bar",
          },
          {
            kind: "text",
            tab: "header",
            field: "announcementText",
            label: "Announcement text",
            placeholder: "Free delivery over ৳2,000",
            maxLength: 140,
          },
        ],
      },
      {
        title: "Branding and navigation",
        fields: [
          {
            kind: "image",
            tab: "header",
            label: "Logo",
            urlField: "logoUrl",
            dataField: "logoDataUrl",
            uploadLabel: "Upload logo",
            help: "Paste an image URL or upload a file from this device. Falls back to your store name if the image cannot load.",
          },
          {
            kind: "list",
            tab: "header",
            list: "navItems",
            label: "Navigation menu items",
          },
        ],
      },
    ],
  },
  {
    id: "hero",
    label: "Hero Section",
    groups: [
      {
        title: "Content",
        fields: [
          {
            kind: "toggle",
            tab: "hero",
            field: "enabled",
            label: "Enable hero section",
          },
          {
            kind: "text",
            tab: "hero",
            field: "heading",
            label: "Heading",
            placeholder: "The new uniform for everyday",
            maxLength: 120,
          },
          {
            kind: "textarea",
            tab: "hero",
            field: "subheading",
            label: "Subheading",
            placeholder: "A sentence or two about what you sell.",
            maxLength: 240,
          },
        ],
      },
      {
        title: "Image and call to action",
        fields: [
          {
            kind: "image",
            tab: "hero",
            label: "Background image",
            urlField: "backgroundImageUrl",
            dataField: "backgroundImageDataUrl",
            uploadLabel: "Upload image",
            help: "Paste an image URL or upload a file. Your secondary color fills the space if it cannot load.",
          },
          {
            kind: "text",
            tab: "hero",
            field: "buttonText",
            label: "Button text",
            placeholder: "Shop now",
            maxLength: 40,
          },
          {
            kind: "url",
            tab: "hero",
            field: "buttonUrl",
            label: "Button URL",
            placeholder: "#featured",
            help: "Links start with http://, https://, or /.",
          },
        ],
      },
    ],
  },
  {
    id: "featured",
    label: "Featured Products",
    groups: [
      {
        title: "Section",
        fields: [
          {
            kind: "toggle",
            tab: "featured",
            field: "enabled",
            label: "Enable featured products",
          },
          {
            kind: "text",
            tab: "featured",
            field: "heading",
            label: "Section heading",
            placeholder: "Featured products",
            maxLength: 80,
          },
          {
            kind: "number",
            tab: "featured",
            field: "productCount",
            label: "Number of products to display",
            min: 0,
            max: 8,
            step: 1,
            help: "Shows up to this many of your selected products.",
          },
        ],
      },
      {
        title: "Products",
        fields: [
          {
            kind: "productPicker",
            tab: "featured",
            label: "Select products",
            help: "Tick products to show them, in the order selected.",
          },
        ],
      },
    ],
  },
  {
    id: "footer",
    label: "Footer",
    groups: [
      {
        title: "Text",
        fields: [
          {
            kind: "textarea",
            tab: "footer",
            field: "description",
            label: "Footer description",
            placeholder: "A line or two about your store.",
            maxLength: 300,
          },
          {
            kind: "text",
            tab: "footer",
            field: "copyrightText",
            label: "Copyright text",
            placeholder: "© 2026 Your Store. All rights reserved.",
            maxLength: 120,
          },
        ],
      },
      {
        title: "Social",
        fields: [
          {
            kind: "list",
            tab: "footer",
            list: "socialLinks",
            label: "Social media links",
          },
        ],
      },
    ],
  },
];

function readField(config: ThemeConfig, def: FieldDef): unknown {
  const field = "field" in def ? def.field : undefined;
  switch (def.tab) {
    case "general":
      if (field === "storeName") return config.storeName;
      if (field === "primaryColor") return config.colors.primary;
      if (field === "secondaryColor") return config.colors.secondary;
      if (field === "fontId" || def.kind === "fontSelect") return config.fontId;
      return undefined;
    case "header":
      if (field === "announcementEnabled") return config.announcement.enabled;
      if (field === "announcementText") return config.announcement.text;
      if (field === "logoUrl") return config.header.logoUrl;
      if (field === "logoDataUrl") return config.header.logoDataUrl;
      return undefined;
    case "hero":
      if (field === "enabled") return config.hero.enabled;
      if (field === "heading") return config.hero.heading;
      if (field === "subheading") return config.hero.subheading;
      if (field === "backgroundImageUrl") return config.hero.backgroundImageUrl;
      if (field === "backgroundImageDataUrl") return config.hero.backgroundImageDataUrl;
      if (field === "buttonText") return config.hero.buttonText;
      if (field === "buttonUrl") return config.hero.buttonUrl;
      return undefined;
    case "featured":
      if (field === "enabled") return config.featured.enabled;
      if (field === "heading") return config.featured.heading;
      if (field === "productCount") return config.featured.productCount;
      if (field === "selectedProductIds") return config.featured.selectedProductIds;
      return undefined;
    case "footer":
      if (field === "description") return config.footer.description;
      if (field === "socialLinks") return config.footer.socialLinks;
      if (field === "copyrightText") return config.footer.copyrightText;
      return undefined;
    default:
      return undefined;
  }
}

/** Current value for a field definition (undefined while loading). */
export function getFieldValue(config: ThemeConfig, def: FieldDef): unknown {
  if (def.kind === "list") {
    return def.list === "navItems"
      ? config.header.navItems
      : config.footer.socialLinks;
  }
  if (def.kind === "productPicker") {
    return config.featured.selectedProductIds;
  }
  if (def.kind === "fontSelect") {
    return config.fontId;
  }
  if (def.kind === "image") {
    return readField(config, { ...def, kind: "text", field: def.urlField });
  }
  if (def.kind === "sectionOrder") {
    return config.sectionOrder;
  }
  if (def.kind === "presets" || def.kind === "themeData") {
    return null;
  }
  return readField(config, def);
}

/** Persisted upload value for an image field, if any. */
export function getImageDataValue(
  config: ThemeConfig,
  def: Extract<FieldDef, { kind: "image" }>,
): string | undefined {
  return readField(config, { ...def, kind: "text", field: def.dataField }) as
    | string
    | undefined;
}
