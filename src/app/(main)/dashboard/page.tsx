import { PageHeader } from "@/components/shared/page-header";
import { DollarSign, Users, Activity, BarChart } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { TrendingChannels } from "@/components/dashboard/trending-channels";
import { Portfolio } from "@/components/dashboard/portfolio";
import { EngagementChart } from "@/components/dashboard/engagement-chart";
import { channels, calculateEngagementScore, getChannelById } from "@/lib/mock-data";

export default function DashboardPage() {
    const totalMarketCap = channels.reduce((acc, ch) => acc + ch.token.marketCap, 0);
    const totalVolume = channels.reduce((acc, ch) => acc + ch.token.volume24h, 0);
    const totalCreators = channels.length;
    
    const featuredChannel = getChannelById("pixel-pioneers");
    const featuredChannelScore = featuredChannel ? calculateEngagementScore(featuredChannel.stats) : 0;

    return (
        <>
            <PageHeader
                title="Dashboard"
                description="Welcome to your CloutChain investor dashboard."
            />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                <StatCard
                    title="Total Market Cap"
                    value={`$${(totalMarketCap / 1_000_000).toFixed(2)}M`}
                    icon={DollarSign}
                    description="Across all creator tokens"
                />
                <StatCard
                    title="24h Volume"
                    value={`$${(totalVolume / 1_000_000).toFixed(2)}M`}
                    icon={BarChart}
                    description="Total trading volume"
                />
                <StatCard
                    title="Active Creators"
                    value={`+${totalCreators}`}
                    icon={Users}
                    description="Creators on the platform"
                />
                <StatCard
                    title="Platform Activity"
                    value="High"
                    icon={Activity}
                    description="Current trading activity"
                />
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <Portfolio />
                    {featuredChannel && (
                        <EngagementChart baseScore={featuredChannelScore} channelName={featuredChannel.name} />
                    )}
                </div>
                <div className="lg:col-span-1">
                    <TrendingChannels />
                </div>
            </div>
        </>
    );
}
