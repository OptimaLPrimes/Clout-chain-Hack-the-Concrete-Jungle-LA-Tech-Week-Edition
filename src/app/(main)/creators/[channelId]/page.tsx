import { notFound } from "next/navigation"
import Image from "next/image"
import { getChannelById, calculateEngagementScore } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/dashboard/stat-card"
import { DollarSign, BarChart, Activity, Users, Bot, Sparkles } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { EngagementChart } from "@/components/dashboard/engagement-chart"
import { TradeWidget } from "@/components/shared/trade-widget"
import {
  generateChannelDescription,
} from "@/ai/flows/generate-channel-description"
import {
  summarizeEngagementData,
} from "@/ai/flows/summarize-engagement-data"
import { Button } from "@/components/ui/button"

export default async function CreatorPage({
  params,
}: {
  params: { channelId: string }
}) {
  const channel = getChannelById(params.channelId)

  if (!channel) {
    notFound()
  }

  const engagementScore = calculateEngagementScore(channel.stats)

  const [aiDescriptionResult, aiSummaryResult] = await Promise.all([
    generateChannelDescription({
      channelName: channel.name,
      keywords: channel.keywords,
    }),
    summarizeEngagementData({
      channelName: channel.name,
      engagementScore,
      views: channel.stats.views,
      likes: channel.stats.likes,
      comments: channel.stats.comments,
    })
  ]);

  return (
    <div className="space-y-6">
      <div className="relative h-48 md:h-64 w-full rounded-lg overflow-hidden">
        <Image
          src={channel.banner}
          alt={`${channel.name} banner`}
          fill
          className="object-cover"
          data-ai-hint="abstract background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-end gap-4">
          <AvatarImage
            src={channel.avatar}
            alt={channel.name}
            className="w-24 h-24 rounded-full border-4 border-background"
            data-ai-hint="logo design"
          />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground shadow-black [text-shadow:0_1px_2px_var(--tw-shadow-color)]">
              {channel.name}
            </h1>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>
                {`${(channel.stats.subscribers / 1_000_000).toFixed(2)}M Subscribers`}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Token Price"
          value={`$${channel.token.price.toFixed(2)}`}
          icon={DollarSign}
          description={channel.token.symbol}
        />
        <StatCard
          title="Market Cap"
          value={`$${(channel.token.marketCap / 1_000_000).toFixed(2)}M`}
          icon={BarChart}
        />
        <StatCard
          title="Engagement Score"
          value={engagementScore.toString()}
          icon={Activity}
        />
        <StatCard
          title="24h Volume"
          value={`$${(channel.token.volume24h / 1_000).toFixed(2)}K`}
          icon={BarChart}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <EngagementChart baseScore={engagementScore} channelName={channel.name} />
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot /> AI-Generated Summary
              </CardTitle>
              <CardDescription>
                An AI-powered analysis of this channel's engagement.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{aiSummaryResult.summary}</p>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1 space-y-6">
          <TradeWidget channel={channel} />
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="text-accent-foreground" />
                About {channel.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">
                {aiDescriptionResult.description}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}


function AvatarImage({ src, alt, className, "data-ai-hint": dataAiHint }: { src: string, alt: string, className: string, "data-ai-hint": string }) {
    return (
        <div className={className}>
            <Image
                src={src}
                alt={alt}
                fill
                className="object-cover rounded-full"
                data-ai-hint={dataAiHint}
            />
        </div>
    );
}

