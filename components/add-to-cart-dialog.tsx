"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import type { MenuItem } from "@/lib/menu-data"

interface AddToCartDialogProps {
  item: MenuItem
  children?: React.ReactNode
}

export function AddToCartDialog({ item, children }: AddToCartDialogProps) {
  const [selectedSize, setSelectedSize] = useState<"M" | "L">(item.priceL ? "M" : (undefined as any))
  const [isOpen, setIsOpen] = useState(false)
  const { dispatch } = useCart()

  const handleAddToCart = () => {
    const price = selectedSize === "L" && item.priceL ? item.priceL : item.price

    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: item.id,
        name: item.name,
        price,
        size: item.priceL ? selectedSize : undefined,
        category: item.category,
      },
    })

    setIsOpen(false)
  }

  if (!item.priceL) {
    return (
      <Button
        size="sm"
        className="bg-cyan-500 hover:bg-cyan-600 text-white h-8 w-8 p-0 rounded-full"
        onClick={handleAddToCart}
      >
        {children || <Plus className="h-4 w-4" />}
      </Button>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="bg-cyan-500 hover:bg-cyan-600 text-white h-8 w-8 p-0 rounded-full">
          {children || <Plus className="h-4 w-4" />}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{item.name}</DialogTitle>
          <DialogDescription>Chọn kích thước cho món của bạn</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <RadioGroup value={selectedSize} onValueChange={(value: "M" | "L") => setSelectedSize(value)}>
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <RadioGroupItem value="M" id="size-m" />
              <Label htmlFor="size-m" className="flex-1 cursor-pointer">
                <div className="flex justify-between">
                  <span>Size M</span>
                  <span className="font-bold text-cyan-400">{item.price}k</span>
                </div>
              </Label>
            </div>

            {item.priceL && (
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="L" id="size-l" />
                <Label htmlFor="size-l" className="flex-1 cursor-pointer">
                  <div className="flex justify-between">
                    <span>Size L</span>
                    <span className="font-bold text-cyan-400">{item.priceL}k</span>
                  </div>
                </Label>
              </div>
            )}
          </RadioGroup>

          <Button onClick={handleAddToCart} className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
            Thêm vào giỏ hàng
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
