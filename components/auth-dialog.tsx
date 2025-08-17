"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { User, Lock } from "lucide-react"

interface AuthDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onLoginSuccess?: () => void
}


export function AuthDialog({ open, onOpenChange, onLoginSuccess }: AuthDialogProps) {
  const [username, setUsername] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (username.trim()) {
      localStorage.setItem("username", username.trim())
      if (onLoginSuccess) onLoginSuccess()
      onOpenChange(false)
    }
  }

  // Chặn đóng dialog nếu chưa đăng nhập
  const handleDialogOpenChange = (nextOpen: boolean) => {
    const storedUser = localStorage.getItem("username")
    if (!storedUser) {
      onOpenChange(true)
    } else {
      onOpenChange(nextOpen)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleDialogOpenChange}>
      <DialogContent className="sm:max-w-md bg-slate-900 border-slate-700 data-[state=open]:animate-slide-in data-[state=closed]:animate-slide-out">
        <style jsx global>{`
          @keyframes slide-in {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          @keyframes slide-out {
            from {
              transform: translateX(0);
              opacity: 1;
            }
            to {
              transform: translateX(100%);
              opacity: 0;
            }
          }
          .animate-slide-in {
            animation: slide-in 0.3s ease-out forwards;
          }
          .animate-slide-out {
            animation: slide-out 0.3s ease-in forwards;
          }
        `}</style>
        <DialogHeader>
          <div className="flex bg-slate-800 rounded-lg p-1 mb-4 justify-center">
            <span className="text-cyan-400 text-lg font-semibold w-full text-center">Đăng Nhập</span>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-slate-300">
              Tên đăng nhập
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                id="username"
                type="text"
                placeholder="Nhập tên đăng nhập"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10 bg-slate-800 border-slate-600 text-white placeholder:text-slate-400 focus:border-cyan-400"
                required
              />
            </div>
          </div>
          <Button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-medium">
            Đăng Nhập
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
