import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { channels, calculateEngagementScore } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function ExplorePage() {
  const sortedChannels = [...channels].sort(
    (a, b) => b.token.marketCap - a.token.marketCap
  );

  return (
    <>
      <PageHeader
        title="Explore Creator Tokens"
        description="Discover and invest in the next wave of content creators."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sortedChannels.map((channel) => (
          <Link href={`/creators/${channel.id}`} key={channel.id}>
            <Card className="hover:border-primary hover:shadow-lg transition-all h-full flex flex-col">
              <CardHeader className="flex-row items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={channel.avatar} alt={channel.name} />
                  <AvatarFallback>{channel.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>{channel.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {channel.description}
                </p>
              </CardContent>
              <CardFooter className="flex justify-between items-end">
                <div>
                  <div className="text-xs text-muted-foreground">Price</div>
                  <div className="font-bold text-lg">
                    ${channel.token.price.toFixed(2)}
                  </div>
                </div>
                <Badge variant="secondary">
                  Score: {calculateEngagementScore(channel.stats)}
                </Badge>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
