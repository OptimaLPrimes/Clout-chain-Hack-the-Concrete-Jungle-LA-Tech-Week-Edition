import Image from "next/image"
import Link from "next/link"
import { Button, buttonVariants } from "@/components/ui/button"
import { channels, calculateEngagementScore } from "@/lib/mock-data"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Youtube, Waypoints, Sparkles, Atom } from "lucide-react"

export default function LandingPage() {
  const trendingChannels = [...channels]
    .sort((a, b) => calculateEngagementScore(b.stats) - calculateEngagementScore(a.stats))
    .slice(0, 5)

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[80vh] flex items-center justify-center text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-primary/10 -z-10" />
          <div className="absolute inset-0 w-full h-full bg-[radial-gradient(circle_400px_at_50%_300px,#7b61ff33,transparent)] -z-10" />
          <div className="container px-4 md:px-6 z-10">
            <div className="grid gap-6">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary via-foreground to-foreground">
                Trade Engagement.
                <br />
                Invest in Influence.
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                CloutChain is a Web3 dApp that lets you mint, trade, and view ERC-20 tokens representing YouTube channels, where token prices depend on real engagement.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
                <Link
                  href="/dashboard"
                  className={buttonVariants({ size: "lg" })}
                >
                  Launch App
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="#how-it-works"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-card border-y">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">How It Works</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">A New Economy for Creators</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  CloutChain transforms creator influence into a tradable asset. Here's how you can get started.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:items-center mt-12">
              <div className="grid gap-1 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4 border-2 border-primary">
                  <Youtube className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold">1. Connect Channel</h3>
                <p className="text-sm text-muted-foreground">
                  Link your YouTube channel to CloutChain to analyze your engagement metrics. Our oracle fetches real-time data to power your token.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4 border-2 border-primary">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold">2. Mint Your Token</h3>
                <p className="text-sm text-muted-foreground">
                  Create a unique ERC-20 token that represents your channel's influence. This token becomes tradable on decentralized exchanges.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4 border-2 border-primary">
                  <Waypoints className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold">3. Grow & Trade</h3>
                <p className="text-sm text-muted-foreground">
                  As your channel engagement grows, so does your token's intrinsic value. Fans and investors can buy, sell, and trade your token.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trending Channels Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Top Trending Channels</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Discover the creators making waves on CloutChain right now.
              </p>
            </div>
            <div className="w-full max-w-6xl">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {trendingChannels.map((channel) => (
                    <CarouselItem key={channel.id} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                        <Link href={`/creators/${channel.id}`}>
                          <Card className="hover:border-primary hover:shadow-lg transition-all h-full flex flex-col group">
                            <CardHeader className="flex-row items-center gap-4">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={channel.avatar} alt={channel.name} />
                                <AvatarFallback>{channel.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <CardTitle className="group-hover:text-primary transition-colors">{channel.name}</CardTitle>
                              </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                              <p className="text-sm text-muted-foreground line-clamp-2">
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
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="ml-12" />
                <CarouselNext className="mr-12" />
              </Carousel>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full border-t bg-card text-card-foreground">
        <div className="container py-8 px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Atom className="w-6 h-6 text-primary" />
              <span className="font-bold text-lg">CloutChain</span>
            </div>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              Decentralizing influence, one creator at a time.
            </p>
            <nav className="flex gap-4 sm:gap-6">
              <Link href="#" className="text-sm hover:text-primary underline-offset-4 transition-colors">
                Docs
              </Link>
              <Link href="#" className="text-sm hover:text-primary underline-offset-4 transition-colors">
                GitHub
              </Link>
              <Link href="#" className="text-sm hover:text-primary underline-offset-4 transition-colors">
                Community
              </Link>
              <Link href="#" className="text-sm hover:text-primary underline-offset-4 transition-colors">
                Twitter
              </Link>
            </nav>
          </div>
          <div className="mt-6 border-t pt-6 text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} CloutChain. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
