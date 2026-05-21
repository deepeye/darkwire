"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { publishSchema, type PublishFormValues } from "@/lib/validations/creator";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchCategories } from "@/lib/api/content";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const typeOptions = [
  { value: "article", label: "文章" },
  { value: "video", label: "视频" },
  { value: "image-set", label: "图集" },
];

export function PublishForm() {
  const form = useForm<PublishFormValues>({
    resolver: zodResolver(publishSchema),
    defaultValues: { title: "", type: undefined, category: "", content: "", tags: "" },
  });

  const categoriesQuery = useQuery({
    queryKey: contentKeys.categories,
    queryFn: () => fetchCategories().then((res) => res.data),
  });

  const publishMutation = useMutation({
    mutationFn: async (values: PublishFormValues) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return values;
    },
    onSuccess: () => {
      toast.success("内容已提交审核");
      form.reset();
    },
    onError: () => {
      toast.error("发布失败，请稍后重试");
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((values) => publishMutation.mutate(values))} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-body">标题</FormLabel>
              <FormControl>
                <Input placeholder="输入标题" className="font-body" {...field} />
              </FormControl>
              <FormMessage className="font-body text-primary" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-body">内容类型</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="font-body">
                    <SelectValue placeholder="选择类型" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {typeOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value} className="font-body">
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="font-body text-primary" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-body">分类</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="font-body">
                    <SelectValue placeholder="选择分类" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {categoriesQuery.data?.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id} className="font-body">
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="font-body text-primary" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-body">内容</FormLabel>
              <FormControl>
                <Textarea placeholder="输入内容..." className="font-body min-h-[200px]" {...field} />
              </FormControl>
              <FormMessage className="font-body text-primary" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tags"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-body">标签（可选）</FormLabel>
              <FormControl>
                <Input placeholder="多个标签用逗号分隔" className="font-body" {...field} />
              </FormControl>
              <FormMessage className="font-body text-primary" />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-body"
          disabled={publishMutation.isPending}
        >
          {publishMutation.isPending ? "提交中..." : "提交审核"}
        </Button>
      </form>
    </Form>
  );
}