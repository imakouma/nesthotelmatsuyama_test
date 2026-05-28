import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

const SITE_ID = "nest-hotel-matsuyama";

export const getSiteConfig = query({
  args: { siteId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const siteId = args.siteId ?? SITE_ID;
    return await ctx.db
      .query("siteConfig")
      .withIndex("by_siteId", (q) => q.eq("siteId", siteId))
      .first();
  },
});

export const getServiceContent = query({
  args: {
    siteId: v.optional(v.string()),
    serviceId: v.string(),
  },
  handler: async (ctx, args) => {
    const siteId = args.siteId ?? SITE_ID;
    return await ctx.db
      .query("serviceContents")
      .withIndex("by_siteId_serviceId", (q) =>
        q.eq("siteId", siteId).eq("serviceId", args.serviceId),
      )
      .first();
  },
});

export const listServiceContents = query({
  args: { siteId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const siteId = args.siteId ?? SITE_ID;
    return await ctx.db
      .query("serviceContents")
      .withIndex("by_siteId", (q) => q.eq("siteId", siteId))
      .collect();
  },
});

export const getCoupons = query({
  args: { siteId: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const siteId = args.siteId ?? SITE_ID;
    const items = await ctx.db
      .query("couponRestaurants")
      .withIndex("by_siteId", (q) => q.eq("siteId", siteId))
      .collect();
    return items.sort((a, b) => a.sortOrder - b.sortOrder);
  },
});

export const seedInitialData = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db
      .query("siteConfig")
      .withIndex("by_siteId", (q) => q.eq("siteId", SITE_ID))
      .first();
    if (existing) return { seeded: false };

    await ctx.db.insert("siteConfig", {
      siteId: SITE_ID,
      brandName: "nest HOTEL Matsuyama",
      hotelName: "ネストホテル松山",
      postalCode: "〒790-0002",
      address: "愛媛県松山市二番町1丁目7番1号",
      phone: "TEL 089-945-8111",
      officialUrl: "https://www.nesthotel.co.jp/matsuyama/sp/",
      mapQuery: "ネストホテル松山 愛媛県松山市二番町1丁目7番1号",
      thankYouMessage:
        "本日は「ネストホテル松山 nest HOTEL Matsuyama」をご利用いただき誠にありがとうございます。ご不明な点がございましたらフロントスタッフまでお気軽にお尋ねください。",
      heroImages: [
        "/images/hero/hero-1.jpg",
        "/images/hero/hero-2.jpg",
        "/images/hero/hero-3.jpg",
        "/images/hero/hero-4.jpg",
      ],
    });

    const services = [
      {
        serviceId: "checkin",
        title: { ja: "入退館時間" },
        body: {
          ja: "チェックインは15:00〜\nチェックアウトは〜11:00\n\nご出発が過ぎる場合は、フロントまでご連絡くださいませ。",
        },
      },
      {
        serviceId: "breakfast",
        title: { ja: "朝食" },
        body: {
          ja: "▪️朝食料金　前日1,300円　当日1,500円\nご朝食は１Fのレストラン「カフェネスト」にてご用意しております。",
        },
      },
      {
        serviceId: "bath",
        title: { ja: "お部屋の鍵について" },
        body: {
          ja: "外出時の鍵の預かりは不要ですが（お持ちいただいてもお預けいただいても大丈夫です）、紛失の際は再発行手続き料として1,000円を申し受けます。尚、ガウン姿、スリッパでのロビー、レストランのご利用、外出はご遠慮くださいませ。",
        },
      },
      {
        serviceId: "service",
        title: { ja: "館内設備について" },
        body: {
          ja: "▪️自動販売機　３F\n（ソフトドリンク）\n▪️製氷機　３F\n▪️電子レンジ　３F\n▪️コインランドリー　３F\n　洗濯/１回300円\n　乾燥機/30分100円\n　24時間利用可能",
        },
      },
      {
        serviceId: "lighting",
        title: { ja: "レンタサイクル、コピー・FAX" },
        body: {
          ja: "▪️レンタサイクル\n　3時間まで無料\n　※フロントにて貸し出し。台数には限りがございます。あらかじめご了承ください。\n\n▪️コピー・FAX\n　コピー/白黒1枚10円\n　　　　カラー1枚60円\n　FAX/1枚60円\n　※フロントにて承っております。",
        },
      },
      {
        serviceId: "wifi",
        title: { ja: "Wi-Fi" },
        body: {
          ja: "【SSID】リーフレット「６インターネットに関して」をご確認ください\n【パスワード】リーフレット「６インターネットに関して」をご確認ください",
        },
      },
    ];

    for (const s of services) {
      await ctx.db.insert("serviceContents", { siteId: SITE_ID, ...s });
    }

    const coupons = [
      {
        sortOrder: 0,
        name: "鯛めし ひさ山 松山本店",
        imageUrl: "/images/coupon/restaurant-1.jpg",
        offerHtml:
          "配布のクーポン券持参または、この画面の提示で\n鯛めし（小）\nまたは\n愛媛の地酒1杯\nどちらか無料",
        address: "愛媛県松山市一番町3-5-4",
        phone: "089-931-5588",
        hours: "営)11:00～14:00 / 17:00～21:00",
        closed: "休)水曜",
        mapQuery: "鯛めし ひさ山 松山",
      },
      {
        sortOrder: 1,
        name: "道後温泉 湯之宿 さざなみ",
        imageUrl: "/images/coupon/restaurant-2.jpg",
        offerHtml:
          "配布のクーポン券持参または、この画面の提示で\n道後温泉本館入浴料\n500円割引",
        address: "愛媛県松山市道後湯之町5-32",
        phone: "089-921-5151",
        hours: "営)6:00～23:00",
        closed: "休)年中無休",
        mapQuery: "道後温泉 本館",
      },
      {
        sortOrder: 2,
        name: "居酒屋 しろうめ 松山店",
        imageUrl: "/images/coupon/restaurant-3.jpg",
        offerHtml:
          "配布のクーポン券持参または、この画面の提示で\nじゃこ天（2枚）\nまたは\n愛媛マンダリンサワー1杯\nどちらか無料",
        address: "愛媛県松山市千舟町4-3-8",
        phone: "089-933-2288",
        hours: "営)17:00～23:00",
        closed: "休)日曜・祝日",
        mapQuery: "居酒屋 しろうめ 松山",
      },
    ];

    for (const c of coupons) {
      await ctx.db.insert("couponRestaurants", { siteId: SITE_ID, ...c });
    }

    return { seeded: true };
  },
});
