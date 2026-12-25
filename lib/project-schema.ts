import { z } from "zod";
import { categories, statuses } from "./project-labels";

const requiredText = z.string().trim().min(1, "must not be empty");

// Optional fields accept "" as "no data", so the template can be copied as is.
const optionalText = z.string().trim().default("");
const textList = z.array(requiredText).default([]);
const optionalUrl = z
  .union([
    z.literal(""),
    z.url({ protocol: /^https?$/, error: "must be a full http(s) URL" }),
  ])
  .optional()
  .transform((url) => url || undefined);

const imageFile = z
  .string()
  .regex(
    /^[\w-]+(\.[\w-]+)*\.(png|jpe?g|webp|avif|svg)$/i,
    'must be an image file name such as "icon.png", without a folder',
  );

const screenshotSchema = z.strictObject({
  src: imageFile,
  alt: requiredText,
  type: z.enum(["phone", "poster", "wide"]),
});

/** The shape of content/projects/<slug>.json. Unknown fields are errors, to catch typos. */
export const projectSchema = z.strictObject({
  name: requiredText,
  tagline: requiredText,
  description: optionalText,

  categories: z.array(z.enum(categories)).min(1, "needs at least one category"),
  status: z.enum(statuses),
  featured: z.boolean(),
  order: z.number(),

  icon: imageFile,
  cover: z
    .union([z.literal(""), imageFile])
    .optional()
    .transform((file) => file || undefined),
  screenshots: z.array(screenshotSchema).default([]),

  year: z.int().min(1990).max(2100).nullish(),
  role: optionalText,
  tech: textList,

  problem: optionalText,
  solution: optionalText,
  features: textList,

  links: z
    .strictObject({
      appStore: optionalUrl,
      googlePlay: optionalUrl,
      website: optionalUrl,
      github: optionalUrl,
      video: optionalUrl,
    })
    .default({
      appStore: undefined,
      googlePlay: undefined,
      website: undefined,
      github: undefined,
      video: undefined,
    }),
});

export type ProjectContent = z.infer<typeof projectSchema>;
