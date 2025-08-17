"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Minus, Plus, Trash2, Check, Copy } from "lucide-react"
import { CartItem, getItemKey, useCart } from "@/contexts/cart-context"
import { useState, useEffect } from "react"

export function Cart() {
  const { state, dispatch } = useCart()
  const [orderText, setOrderText] = useState("")
  const [copied, setCopied] = useState(false)
  const [phone, setPhone] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("chuyển khoản")

  const generateOrderText = (items: CartItem[], phone: string) => {
    const grouped: Record<string, number> = {}

    items.forEach(item => {
      const key = `${item.name}-${item.size || ""}`
      if (!grouped[key]) grouped[key] = 0
      grouped[key] += item.quantity
    })

    const orderText = Object.entries(grouped)
      .map(([key, qty]) => {
        const [name, size] = key.split("-")
        return `[${qty} + ${name}${size ? " " + size : ""}]`
      })
      .join("\n")

    return (
      orderText +
      `\n[05 đào tấn (số mới) (hướng tiệm bánh đồng tâm) + ${phone}]` +
      "\nđá chung" +
      `\nmình ${paymentMethod}`
    )
  }

  const updateQuantity = (item: CartItem, quantity: number) => {
    if (quantity <= 0) {
      removeItem(item)
      return
    }
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id: item.id, size: item.size, quantity, orderer: item.orderers?.[0] },
    })
  }

  const removeItem = (item: CartItem) => {
    dispatch({
      type: "REMOVE_ITEM",
      payload: { id: item.id, size: item.size, orderer: item.orderers?.[0] },
    })
  }

  useEffect(() => {
    setOrderText(generateOrderText(state.items, phone))
  }, [state.items, phone, paymentMethod])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(orderText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <Card className="sticky top-4 bg-slate-800/80 backdrop-blur-sm shadow-lg border border-cyan-500/20">
      <CardHeader className="bg-gradient-to-r from-cyan-600 to-cyan-500 text-white">
        <CardTitle className="flex items-center gap-2 text-lg">
          <ShoppingCart className="h-5 w-5" />
          Đơn đặt nước
          {totalItems > 0 && (
            <Badge variant="secondary" className="bg-white text-cyan-600">
              {totalItems}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        {state.items.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <ShoppingCart className="h-12 w-12 mx-auto mb-3 text-slate-600" />
            <p>Giỏ hàng trống</p>
            <p className="text-sm">Thêm món để bắt đầu đặt hàng</p>
          </div>
        ) : (
          <div className="flex gap-4">
            {/* Left Column: thông tin đặt hàng */}
            <div className="flex-1 space-y-4">
              <label className="block text-sm font-medium text-slate-200 mb-2">SDT:</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Nhập số điện thoại người đặt..."
                className="w-full p-2 bg-slate-700/50 border border-cyan-500/20 rounded-lg text-slate-200 placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50"
                maxLength={15}
                pattern="[0-9]{8,15}"
              />

              {/* Payment Method Toggle Buttons */}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm text-slate-200">Phương thức:</span>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("chuyển khoản")}
                  className={`px-3 py-1 rounded-lg border ${
                    paymentMethod === "chuyển khoản"
                      ? "bg-cyan-500 text-white border-cyan-500"
                      : "bg-slate-700/50 text-slate-200 border-cyan-500/20"
                  }`}
                >
                  Chuyển khoản
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("trả tiền mặt")}
                  className={`px-3 py-1 rounded-lg border ${
                    paymentMethod === "trả tiền mặt"
                      ? "bg-cyan-500 text-white border-cyan-500"
                      : "bg-slate-700/50 text-slate-200 border-cyan-500/20"
                  }`}
                >
                  Tiền mặt
                </button>
              </div>

              <div className="border-t border-cyan-500/20 pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-slate-200">Tổng cộng:</span>
                  <span className="font-bold text-lg text-cyan-400">{state.total}k</span>
                </div>
                <a
                  href="https://www.facebook.com/messages/t/102787088523117/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
                    Nhắn tin với Chidori
                  </Button>
                </a>
              </div>

              <div className="border-t border-cyan-500/20 pt-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-200 mb-2">Text để copy:</label>
                  <div className="relative mb-2">
                    <textarea
                      value={orderText}
                      onChange={(e) => setOrderText(e.target.value)}
                      placeholder="Nhập ghi chú hoặc thông tin đặt hàng..."
                      className="w-full h-50 min-h-[160px] max-h-96 p-4 bg-slate-700/50 border border-cyan-500/20 rounded-lg text-slate-200 placeholder-slate-400 resize-none focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 text-base"
                    />
                    <Button
                      onClick={copyToClipboard}
                      size="sm"
                      className="absolute top-2 right-2 h-8 w-8 p-0 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30"
                      disabled={!orderText.trim()}
                    >
                      {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4 text-cyan-400" />}
                    </Button>
                  </div>
                  {copied && <p className="text-xs text-green-400 mt-1">Đã sao chép!</p>}
                </div>
              </div>
            </div>

            {/* Right Column: danh sách món */}
            <div className="flex-1 space-y-3 max-h-[400px] overflow-y-auto">
              {state.items.map((item) => (
                <div
                  key={getItemKey(item)}
                  className="flex flex-col gap-1 p-3 bg-slate-700/50 rounded-lg border border-cyan-500/10"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium text-sm text-slate-200">{item.name}</h4>
                      {item.size && <span className="text-xs text-slate-400">Size: {item.size}</span>}
                      <p className="text-cyan-400 font-bold">{item.price}k</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-6 w-6 p-0 bg-transparent border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                        onClick={() => updateQuantity(item, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center text-sm text-slate-200">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-6 w-6 p-0 bg-transparent border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                        onClick={() => updateQuantity(item, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                        onClick={() => removeItem(item)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  {item.orderers && item.orderers.length > 0 && (
                    <p className="text-xs text-slate-400">Đặt bởi: {item.orderers.join(", ")}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
