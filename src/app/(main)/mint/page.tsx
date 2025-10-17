"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Youtube, Coins } from "lucide-react";

const formSchema = z.object({
  channelUrl: z.string().url({ message: "Please enter a valid YouTube channel URL." }),
  tokenName: z.string().min(3, {
    message: "Token name must be at least 3 characters.",
  }),
  tokenSymbol: z.string().min(2, {
    message: "Token symbol must be at least 2 characters.",
  }).max(5, {
    message: "Token symbol must be at most 5 characters.",
  }).transform(v => v.toUpperCase()),
});

export default function MintPage() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      channelUrl: "",
      tokenName: "",
      tokenSymbol: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Minting Initiated!",
      description: `Your token ${values.tokenName} (${values.tokenSymbol}) is being created.`,
    });
    form.reset();
  }

  return (
    <>
      <PageHeader
        title="Mint Your Creator Token"
        description="Launch your own token and monetize your influence on CloutChain."
      />
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Token Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="channelUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>YouTube Channel URL</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Youtube className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="https://www.youtube.com/channel/..." {...field} className="pl-10" />
                      </div>
                    </FormControl>
                    <FormDescription>
                      This links your token to your channel's engagement data.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="tokenName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Token Name</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Coins className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input placeholder="My Awesome Token" {...field} className="pl-10"/>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="tokenSymbol"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Token Symbol</FormLabel>
                      <FormControl>
                        <div className="relative">
                           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">$</span>
                           <Input placeholder="TKN" {...field} className="pl-8"/>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" className="w-full">
                Mint Token
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
