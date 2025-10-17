"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ConnectWallet } from "@/components/shared/connect-wallet"
import { Atom, Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import { useIsConnected } from "@/hooks/use-is-connected"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "../ui/button"

const menuItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/explore", label: "Explore" },
  { href: "/mint", label: "Mint Token" },
]

export function AppHeader() {
  const pathname = usePathname()
  const { isConnected } = useIsConnected()

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <Link href="/" className="flex items-center gap-2 font-bold mr-6">
        <Atom className="w-6 h-6 text-primary" />
        <h1 className="text-lg">CloutChain</h1>
      </Link>
      <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
        <Link
          href="/"
          className={cn(
              "text-muted-foreground transition-colors hover:text-foreground",
              pathname === "/" && "text-foreground"
          )}
        >
          Home
        </Link>
        {isConnected && menuItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
                "text-muted-foreground transition-colors hover:text-foreground",
                pathname === item.href && "text-foreground"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-4 ml-auto">
        <ConnectWallet />
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <nav className="grid gap-6 text-lg font-medium mt-8">
              <Link href="/" className="flex items-center gap-2 font-bold">
                <Atom className="w-6 h-6 text-primary" />
                <span className="text-lg">CloutChain</span>
              </Link>
              <Link href="/" className={cn("text-muted-foreground hover:text-foreground", pathname === "/" && "text-foreground")}>
                Home
              </Link>
              {isConnected && menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "text-muted-foreground hover:text-foreground",
                    pathname === item.href && "text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
