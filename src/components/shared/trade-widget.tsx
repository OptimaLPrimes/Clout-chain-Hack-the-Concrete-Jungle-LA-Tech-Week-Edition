"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import type { Channel } from "@/lib/types"

type TradeWidgetProps = {
  channel: Channel
}

export function TradeWidget({ channel }: TradeWidgetProps) {
  const { toast } = useToast()
  const [buyAmount, setBuyAmount] = useState("")
  const [sellAmount, setSellAmount] = useState("")

  const handleTrade = (type: "buy" | "sell") => {
    const amount = type === "buy" ? buyAmount : sellAmount
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      toast({
        variant: "destructive",
        title: "Invalid Amount",
        description: "Please enter a valid positive number.",
      })
      return
    }

    toast({
      title: "Trade Successful",
      description: `You have successfully ${type === "buy" ? "bought" : "sold"} ${amount} ${channel.token.symbol}.`,
    })

    if (type === "buy") {
      setBuyAmount("")
    } else {
      setSellAmount("")
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trade {channel.token.symbol}</CardTitle>
        <CardDescription>
          Current Price: ${channel.token.price.toFixed(2)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buy">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buy">Buy</TabsTrigger>
            <TabsTrigger value="sell">Sell</TabsTrigger>
          </TabsList>
          <TabsContent value="buy" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="buy-amount">Amount ({channel.token.symbol})</Label>
              <Input
                id="buy-amount"
                placeholder="0.0"
                value={buyAmount}
                onChange={(e) => setBuyAmount(e.target.value)}
              />
            </div>
            <div className="text-sm text-muted-foreground">
              Total Cost: $
              {(Number(buyAmount) * channel.token.price).toFixed(2)}
            </div>
          </TabsContent>
          <TabsContent value="sell" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="sell-amount">Amount ({channel.token.symbol})</Label>
              <Input
                id="sell-amount"
                placeholder="0.0"
                value={sellAmount}
                onChange={(e) => setSellAmount(e.target.value)}
              />
            </div>
            <div className="text-sm text-muted-foreground">
              Total Value: $
              {(Number(sellAmount) * channel.token.price).toFixed(2)}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={() => handleTrade(document.querySelector('[data-state="active"]')?.getAttribute('data-value') as "buy" | "sell" || "buy")}>
          Submit Trade
        </Button>
      </CardFooter>
    </Card>
  )
}
