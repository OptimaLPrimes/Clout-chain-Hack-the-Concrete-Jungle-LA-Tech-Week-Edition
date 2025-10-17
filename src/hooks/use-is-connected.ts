"use client"

import { create } from 'zustand'

type ConnectionState = {
  isConnected: boolean
  setIsConnected: (isConnected: boolean) => void
  walletAddress: string
  setWalletAddress: (address: string) => void
}

export const useIsConnected = create<ConnectionState>((set) => ({
  isConnected: false,
  setIsConnected: (isConnected) => set({ isConnected }),
  walletAddress: '',
  setWalletAddress: (walletAddress) => set({ walletAddress }),
}))
