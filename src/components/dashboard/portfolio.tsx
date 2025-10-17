import { userPortfolio, getChannelById } from "@/lib/mock-data"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Portfolio() {
  const portfolioData = userPortfolio.map(item => {
    const channel = getChannelById(item.channelId);
    if (!channel) return null;
    return {
      ...item,
      channel,
      value: item.amount * channel.token.price,
    };
  }).filter(Boolean);

  const totalValue = portfolioData.reduce((acc, item) => acc + (item?.value || 0), 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Portfolio</CardTitle>
        <CardDescription>
          Total Value: ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Value</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {portfolioData.map((item) => item && (
              <TableRow key={item.channelId}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={item.channel.avatar} alt={item.channel.name} />
                      <AvatarFallback>{item.channel.token.symbol.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{item.channel.name}</div>
                      <div className="text-sm text-muted-foreground">{item.channel.token.symbol}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right font-medium">{item.amount}</TableCell>
                <TableCell className="text-right font-medium">${item.value.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
