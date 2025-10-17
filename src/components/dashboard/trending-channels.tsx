import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { channels, calculateEngagementScore } from "@/lib/mock-data"
import { Flame } from "lucide-react"

export function TrendingChannels() {
  const trending = [...channels]
    .sort((a, b) => calculateEngagementScore(b.stats) - calculateEngagementScore(a.stats))
    .slice(0, 5)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-destructive" />
          Trending Channels
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trending.map((channel) => (
            <Link href={`/creators/${channel.id}`} key={channel.id} className="flex items-center gap-4 group">
              <Avatar>
                <AvatarImage src={channel.avatar} alt={channel.name} />
                <AvatarFallback>{channel.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold group-hover:text-primary transition-colors">{channel.name}</p>
                <p className="text-sm text-muted-foreground">
                  Score: {calculateEngagementScore(channel.stats)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold">${channel.token.price.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">{channel.token.symbol}</p>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
