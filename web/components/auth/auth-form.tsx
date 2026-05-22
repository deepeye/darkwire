"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { login, register } from "@/lib/api/auth";
import { useAuthStore } from "@/stores/auth";
import { ROUTES } from "@/constants";
import { loginSchema, registerSchema, type LoginFormValues, type RegisterFormValues } from "@/lib/validations/auth";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type AuthMode = "login" | "register";

export function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("login");
  const router = useRouter();
  const { setUser } = useAuthStore();

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: "", name: "", password: "", confirmPassword: "" },
  });

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (res) => {
      setUser(res.data.user, res.data.token);
      toast.success("登录成功");
      router.push(ROUTES.HOME);
    },
    onError: () => {
      toast.error("登录失败，请检查邮箱和密码");
    },
  });

  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: (res) => {
      setUser(res.data.user, res.data.token);
      toast.success("注册成功");
      router.push(ROUTES.ONBOARDING);
    },
    onError: () => {
      toast.error("注册失败，请稍后重试");
    },
  });

  const onLoginSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(values);
  };

  const onRegisterSubmit = (values: RegisterFormValues) => {
    registerMutation.mutate({ email: values.email, name: values.name, password: values.password });
  };

  if (mode === "register") {
    return (
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="font-heading text-2xl font-bold">注册觅奇</h1>
          <p className="text-sm text-muted-foreground font-body">
            创建账号，开始探索未知
          </p>
        </div>
        <Form {...registerForm}>
          <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
            <FormField
              control={registerForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">邮箱</FormLabel>
                  <FormControl>
                    <Input placeholder="your@email.com" type="email" className="font-body" {...field} />
                  </FormControl>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <FormField
              control={registerForm.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">用户名</FormLabel>
                  <FormControl>
                    <Input placeholder="2-20个字符" className="font-body" {...field} />
                  </FormControl>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <FormField
              control={registerForm.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">密码</FormLabel>
                  <FormControl>
                    <Input placeholder="至少6个字符" type="password" className="font-body" {...field} />
                  </FormControl>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <FormField
              control={registerForm.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">确认密码</FormLabel>
                  <FormControl>
                    <Input placeholder="再次输入密码" type="password" className="font-body" {...field} />
                  </FormControl>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body"
              disabled={registerMutation.isPending}
            >
              {registerMutation.isPending ? "注册中..." : "创建账号"}
            </Button>
          </form>
        </Form>
        <p className="text-center text-sm text-muted-foreground font-body">
          已有账号？
          <button
            onClick={() => setMode("login")}
            className="text-primary hover:underline ml-1"
          >
            登录
          </button>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="font-heading text-2xl font-bold">登录觅奇</h1>
        <p className="text-sm text-muted-foreground font-body">
          探索未知，发现神秘
        </p>
      </div>
      <Form {...loginForm}>
        <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
          <FormField
            control={loginForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-body">邮箱</FormLabel>
                <FormControl>
                  <Input placeholder="your@email.com" type="email" className="font-body" {...field} />
                </FormControl>
                <FormMessage className="font-body text-primary" />
              </FormItem>
            )}
          />
          <FormField
            control={loginForm.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-body">密码</FormLabel>
                <FormControl>
                  <Input placeholder="至少6个字符" type="password" className="font-body" {...field} />
                </FormControl>
                <FormMessage className="font-body text-primary" />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? "登录中..." : "登录"}
          </Button>
        </form>
      </Form>
      <p className="text-center text-sm text-muted-foreground font-body">
        没有账号？
        <button
          onClick={() => setMode("register")}
          className="text-primary hover:underline ml-1"
        >
          注册
        </button>
      </p>
    </div>
  );
}