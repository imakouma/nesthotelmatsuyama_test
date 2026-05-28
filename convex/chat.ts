import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const SITE_ID = "nest-hotel-matsuyama";

const FAQ_REPLIES: Record<string, string> = {
  checkin:
    "チェックインは15:00〜、チェックアウトは〜11:00となっております。ご出発が過ぎる場合は、フロントまでご連絡くださいませ。",
  restaurant:
    "1階「レストラン愛媛」で朝食・昼食・夕食をご用意しております。宴会・会議は2・3階をご利用いただけます。",
  breakfast:
    "朝食料金は前日1,300円・当日1,500円です。１Fレストラン「カフェネスト」にてご用意しております。",
  wifi: "Wi-FiのSSID・パスワードは、リーフレット「６インターネットに関して」をご確認ください。",
  default:
    "ご質問ありがとうございます。詳しくはフロント（089-945-8111）または館内案内の各メニューをご覧ください。",
};

function generateReply(message: string): string {
  const lower = message.toLowerCase();
  if (
    lower.includes("チェック") ||
    lower.includes("入館") ||
    lower.includes("退館")
  ) {
    return FAQ_REPLIES.checkin;
  }
  if (
    lower.includes("レストラン") ||
    lower.includes("宴会") ||
    lower.includes("食事")
  ) {
    return FAQ_REPLIES.restaurant;
  }
  if (lower.includes("朝食")) {
    return FAQ_REPLIES.breakfast;
  }
  if (lower.includes("wifi") || lower.includes("wi-fi") || lower.includes("無線")) {
    return FAQ_REPLIES.wifi;
  }
  return FAQ_REPLIES.default;
}

export const listMessages = query({
  args: {
    sessionId: v.string(),
    siteId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const siteId = args.siteId ?? SITE_ID;
    const messages = await ctx.db
      .query("chatMessages")
      .withIndex("by_session", (q) =>
        q.eq("siteId", siteId).eq("sessionId", args.sessionId),
      )
      .collect();
    return messages.sort((a, b) => a.createdAt - b.createdAt);
  },
});

export const sendMessage = mutation({
  args: {
    sessionId: v.string(),
    content: v.string(),
    siteId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const siteId = args.siteId ?? SITE_ID;
    const now = Date.now();

    await ctx.db.insert("chatMessages", {
      siteId,
      sessionId: args.sessionId,
      role: "user",
      content: args.content,
      createdAt: now,
    });

    const reply = generateReply(args.content);

    await ctx.db.insert("chatMessages", {
      siteId,
      sessionId: args.sessionId,
      role: "assistant",
      content: reply,
      createdAt: now + 1,
    });

    return { reply };
  },
});
