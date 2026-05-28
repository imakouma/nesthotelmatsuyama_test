import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  siteConfig: defineTable({
    siteId: v.string(),
    brandName: v.string(),
    hotelName: v.string(),
    postalCode: v.string(),
    address: v.string(),
    phone: v.string(),
    officialUrl: v.string(),
    mapQuery: v.string(),
    thankYouMessage: v.string(),
    heroImages: v.array(v.string()),
  }).index("by_siteId", ["siteId"]),

  serviceContents: defineTable({
    siteId: v.string(),
    serviceId: v.string(),
    title: v.object({
      ja: v.string(),
      en: v.optional(v.string()),
      zh: v.optional(v.string()),
      "zh-TW": v.optional(v.string()),
      ko: v.optional(v.string()),
    }),
    body: v.object({
      ja: v.string(),
      en: v.optional(v.string()),
      zh: v.optional(v.string()),
      "zh-TW": v.optional(v.string()),
      ko: v.optional(v.string()),
    }),
    imageUrl: v.optional(v.string()),
  })
    .index("by_siteId", ["siteId"])
    .index("by_siteId_serviceId", ["siteId", "serviceId"]),

  couponRestaurants: defineTable({
    siteId: v.string(),
    sortOrder: v.number(),
    name: v.string(),
    imageUrl: v.optional(v.string()),
    offerHtml: v.string(),
    address: v.string(),
    phone: v.string(),
    hours: v.string(),
    closed: v.optional(v.string()),
    notes: v.optional(v.string()),
    secondaryVenue: v.optional(
      v.object({
        name: v.string(),
        address: v.string(),
        phone: v.string(),
        hours: v.string(),
        closed: v.optional(v.string()),
      }),
    ),
    mapQuery: v.string(),
  }).index("by_siteId", ["siteId"]),

  chatMessages: defineTable({
    siteId: v.string(),
    sessionId: v.string(),
    role: v.union(v.literal("user"), v.literal("assistant")),
    content: v.string(),
    createdAt: v.number(),
  }).index("by_session", ["siteId", "sessionId"]),
});
