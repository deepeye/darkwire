import { z } from "zod";

export const publishSchema = z.object({
  title: z.string().min(2, "标题至少2个字符").max(100, "标题最多100个字符"),
  type: z.enum(["article", "video", "image-set"], { required_error: "请选择内容类型" }),
  category: z.string().min(1, "请选择分类"),
  content: z.string().min(10, "内容至少10个字符"),
  tags: z.string().optional(),
});

export type PublishFormValues = z.infer<typeof publishSchema>;

export const withdrawalSchema = z.object({
  amount: z.coerce.number().min(1, "提现金额至少1元").max(10000, "单次提现不超过10000元"),
  method: z.enum(["bank", "alipay", "wechat"], { required_error: "请选择提现方式" }),
});

export type WithdrawalFormValues = z.infer<typeof withdrawalSchema>;