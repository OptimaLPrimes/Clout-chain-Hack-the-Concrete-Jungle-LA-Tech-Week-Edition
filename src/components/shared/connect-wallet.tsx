"use client"

import { useEffect } from "react"
import { Wallet, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useIsConnected } from "@/hooks/use-is-connected"

export function ConnectWallet() {
  const { isConnected, setIsConnected, walletAddress, setWalletAddress } = useIsConnected()
  const balance = 1.25 // Mock balance

  const handleConnect = () => {
    const mockAddress = `0x${[...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`
    setWalletAddress(mockAddress)
    setIsConnected(true)
    localStorage.setItem("wallet-connected", "true")
    localStorage.setItem("wallet-address", mockAddress)
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    setWalletAddress("")
    localStorage.removeItem("wallet-connected")
    localStorage.removeItem("wallet-address")
  }

  useEffect(() => {
    const connected = localStorage.getItem("wallet-connected")
    const address = localStorage.getItem("wallet-address")
    if (connected === "true" && address) {
      setIsConnected(true)
      setWalletAddress(address)
    }
  }, [setIsConnected, setWalletAddress])

  if (!isConnected) {
    return (
      <Button onClick={handleConnect}>
        <Wallet className="mr-2 h-4 w-4" />
        Connect Wallet
      </Button>
    )
  }

  const truncatedAddress = `${walletAddress.substring(0, 6)}...${walletAddress.substring(walletAddress.length - 4)}`

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={`https://avatar.vercel.sh/${walletAddress}.png`} alt="Avatar" />
            <AvatarFallback>CC</AvatarFallback>
          </Avatar>
          <span>{truncatedAddress}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>My Wallet</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="flex flex-col items-start gap-1">
          <div className="text-xs text-muted-foreground">Balance</div>
          <div className="font-semibold">{balance.toFixed(4)} ETH</div>
        </DropdownMenuItem>
        <DropdownMenuItem className="flex flex-col items-start gap-1">
          <div className="text-xs text-muted-foreground">Address</div>
          <div className="text-xs font-mono">{truncatedAddress}</div>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
          <span>Connected</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleDisconnect} className="text-destructive">
          Disconnect
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
