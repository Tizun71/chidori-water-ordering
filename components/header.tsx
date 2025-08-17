"use client"

import { ShoppingCart, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AuthDialog } from "@/components/auth-dialog"
import { useEffect, useState, useCallback } from "react"


export function Header() {
  const [username, setUsername] = useState<string | null>(null)
  const [authOpen, setAuthOpen] = useState(false)

  // Cập nhật username khi localStorage thay đổi
  const syncUsername = useCallback(() => {
    const storedUser = localStorage.getItem("username")
    setUsername(storedUser)
    if (!storedUser) setAuthOpen(true)
  }, [])

  useEffect(() => {
    syncUsername()
    // Lắng nghe sự kiện đăng nhập từ các tab khác (nếu có)
    window.addEventListener("storage", syncUsername)
    return () => window.removeEventListener("storage", syncUsername)
  }, [syncUsername])

  const handleLogout = () => {
    localStorage.removeItem("username")
    setUsername(null)
    setAuthOpen(true)
  }

  return (
    <>
      <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-900 text-white shadow-lg border-b border-cyan-500/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="text-center flex-1 md:flex-none">
              <Link href="/">
                <h1 className="text-3xl font-bold tracking-wide">DIMORI - ĐẶT NƯỚC</h1>
              </Link>
            </div>

            <div className="flex items-center gap-3">
              {username ? (
                <div className="flex items-center gap-3">
                  <span className="text-cyan-200 font-medium">Xin chào, {username}</span>
                  <Button
                    variant="outline"
                    className="border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-400 bg-transparent"
                    onClick={handleLogout}
                  >
                    Đăng Xuất
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  className="hidden sm:flex items-center gap-2 border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-400 bg-transparent"
                  onClick={() => setAuthOpen(true)}
                >
                  <User className="h-4 w-4" />
                  Đăng Nhập
                </Button>
              )}

              <Button variant="secondary" className="lg:hidden">
                <ShoppingCart className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <AuthDialog
        open={authOpen}
        onOpenChange={(open) => {
          // Chỉ cho phép đóng dialog nếu đã đăng nhập
          const storedUser = localStorage.getItem("username")
          if (storedUser) {
            setAuthOpen(open)
            setUsername(storedUser)
          } else {
            setAuthOpen(true)
          }
        }}
        // Truyền callback để cập nhật username khi đăng nhập thành công
        onLoginSuccess={() => {
          syncUsername()
          setAuthOpen(false)
        }}
      />
    </>
  )
}
