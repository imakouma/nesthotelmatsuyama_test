export const SITE_ID = "nest-hotel-matsuyama";

export const siteConfig = {
  siteId: SITE_ID,
  brandName: "nest HOTEL Matsuyama",
  hotelName: "ネストホテル松山",
  postalCode: "〒790-0002",
  address: "愛媛県松山市二番町1丁目7番1号",
  phone: "TEL 089-945-8111",
  officialUrl: "https://www.nesthotel.co.jp/matsuyama/sp/",
  officialLogoUrl: "https://www.nesthotel.co.jp/matsuyama/",
  mapQuery: "ネストホテル松山 愛媛県松山市二番町1丁目7番1号",
  thankYouMessage:
    "本日は「ネストホテル松山 nest HOTEL Matsuyama」をご利用いただき誠にありがとうございます。ご不明な点がございましたらフロントスタッフまでお気軽にお尋ねください。",
  copyright: "© nest hotel matsuyama. All rights reserved.",
  logoSrc: "/logo/nest-hotel-matsuyama.png",
  heroImages: [
    "/images/hero/hero-1.jpg",
    "/images/hero/hero-2.jpg",
    "/images/hero/hero-3.jpg",
    "/images/hero/hero-4.jpg",
  ],
};

export type ServiceId =
  | "checkin"
  | "breakfast"
  | "bath"
  | "service"
  | "lighting"
  | "wifi";

export const serviceItems = [
  {
    id: "checkin" as const,
    label: "入退館時間",
    icon: "/icon-matome/icon-carry.png",
    type: "modal" as const,
  },
  {
    id: "breakfast" as const,
    label: "朝食",
    icon: "/icon-matome/icon-food.png",
    type: "modal" as const,
  },
  {
    id: "bath" as const,
    label: "お部屋の鍵について",
    icon: "/icon-matome/icon-key.svg",
    type: "modal" as const,
  },
  {
    id: "service" as const,
    label: "館内設備について",
    icon: "/icon-matome/icon-washmachine.png",
    type: "modal" as const,
  },
  {
    id: "lighting" as const,
    label: "レンタサイクル、コピー・FAX",
    icon: "/icon-matome/icon-light.png",
    type: "modal" as const,
  },
  {
    id: "wifi" as const,
    label: "Wi-Fi",
    icon: "/icon-matome/icon-Wifi.png",
    type: "modal" as const,
  },
];

export const serviceContents: Record<
  ServiceId,
  { title: string; body: string }
> = {
  checkin: {
    title: "入退館時間",
    body: "チェックインは15:00〜\nチェックアウトは〜11:00\n\nご出発が過ぎる場合は、フロントまでご連絡くださいませ。",
  },
  bath: {
    title: "お部屋の鍵について",
    body: "外出時の鍵の預かりは不要ですが（お持ちいただいてもお預けいただいても大丈夫です）、紛失の際は再発行手続き料として1,000円を申し受けます。尚、ガウン姿、スリッパでのロビー、レストランのご利用、外出はご遠慮くださいませ。",
  },
  breakfast: {
    title: "朝食",
    body: "▪️朝食料金　前日1,300円　当日1,500円\nご朝食は１Fのレストラン「カフェネスト」にてご用意しております。",
  },
  service: {
    title: "館内設備について",
    body: "▪️自動販売機　３F\n（ソフトドリンク）\n▪️製氷機　３F\n▪️電子レンジ　３F\n▪️コインランドリー　３F\n　洗濯/１回300円\n　乾燥機/30分100円\n　24時間利用可能",
  },
  wifi: {
    title: "Wi-Fi",
    body: "【SSID】リーフレット「６インターネットに関して」をご確認ください\n【パスワード】リーフレット「６インターネットに関して」をご確認ください",
  },
  lighting: {
    title: "レンタサイクル、コピー・FAX",
    body: "▪️レンタサイクル\n　3時間まで無料\n　※フロントにて貸し出し。台数には限りがございます。あらかじめご了承ください。\n\n▪️コピー・FAX\n　コピー/白黒1枚10円\n　　　　カラー1枚60円\n　FAX/1枚60円\n　※フロントにて承っております。",
  },
};

export const couponConfig = {
  bannerTitleLine1: "今夜のご夕食にどうぞ",
  bannerTitleLine2: "お得な飲食店クーポン",
  heroImage: "/images/coupon/restaurant-1.jpg",
  stripImages: [
    "/images/coupon/restaurant-1.jpg",
    "/images/coupon/restaurant-2.jpg",
    "/images/coupon/restaurant-3.jpg",
  ],
  usageNotice:
    "配布のクーポン券を持参、またはこの画面の提示を注文時にスタッフへ渡してください。",
  usageFootnote: "※利用条件等は配布のクーポン券をご確認ください。",
};

export const couponRestaurants = [
  {
    name: "鯛めし ひさ山 松山本店",
    imageUrl: "/images/coupon/restaurant-1.jpg",
    offerHtml:
      "配布のクーポン券持参または、この画面の提示で\n鯛めし（小）\nまたは\n愛媛の地酒1杯\nどちらか無料",
    address: "愛媛県松山市一番町3-5-4",
    phone: "089-931-5588",
    hours: "営)11:00～14:00 / 17:00～21:00（L.O.20:30）",
    closed: "休)水曜（祝日の場合は営業）\n※当館より車で約10分",
    mapQuery: "鯛めし ひさ山 松山",
  },
  {
    name: "道後温泉 湯之宿 さざなみ",
    imageUrl: "/images/coupon/restaurant-2.jpg",
    offerHtml:
      "配布のクーポン券持参または、この画面の提示で\n道後温泉本館入浴料\n500円割引",
    address: "愛媛県松山市道後湯之町5-32",
    phone: "089-921-5151",
    hours: "営)6:00～23:00（最終入館 22:00）",
    closed: "休)年中無休\n※当館より路面電車で約15分",
    mapQuery: "道後温泉 本館",
  },
  {
    name: "居酒屋 しろうめ 松山店",
    imageUrl: "/images/coupon/restaurant-3.jpg",
    offerHtml:
      "配布のクーポン券持参または、この画面の提示で\nじゃこ天（2枚）\nまたは\n愛媛マンダリンサワー1杯\nどちらか無料",
    address: "愛媛県松山市千舟町4-3-8",
    phone: "089-933-2288",
    hours: "営)17:00～23:00（L.O.22:30）",
    closed: "休)日曜・祝日\n※当館より徒歩約8分",
    mapQuery: "居酒屋 しろうめ 松山",
  },
];

export type Locale = "ja" | "en" | "zh" | "zh-TW" | "ko";

export const languages: { id: Locale | "other"; flag: string; label: string }[] =
  [
    { id: "other", flag: "🌐", label: "Another" },
    { id: "en", flag: "🇺🇸", label: "English" },
    { id: "zh", flag: "🇨🇳", label: "中文" },
    { id: "zh-TW", flag: "🇹🇼", label: "繁體中文" },
    { id: "ko", flag: "🇰🇷", label: "한국어" },
    { id: "ja", flag: "🇯🇵", label: "日本語" },
  ];
