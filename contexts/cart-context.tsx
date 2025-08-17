"use client"

import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from "react"
import { doc, setDoc, onSnapshot } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Minus, Plus, Trash2 } from "lucide-react"

// ========================
// Types
// ========================
export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  size?: "M" | "L"
  category: string
  orderers?: string[]
}

interface CartState {
  items: CartItem[]
  total: number
}

type CartAction =
  | { type: "ADD_ITEM"; payload: Omit<CartItem, "quantity" | "orderers"> }
  | { type: "REMOVE_ITEM"; payload: { id: string; size?: string; orderer?: string } }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; size?: string; quantity: number; orderer?: string } }
  | { type: "CLEAR_CART" }
  | { type: "SET_CART_DATA"; payload: CartState }

const CART_DOC_ID = "shared_cart"
const cartRef = doc(db, "carts", CART_DOC_ID)

// ========================
// Helpers
// ========================
function calculateTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export function getItemKey(item: CartItem) {
  // key duy nhất dựa trên id, size và orderer
  return `${item.id}-${item.size ?? ""}-${item.orderers?.[0] ?? ""}`
}

// ========================
// Firestore save
// ========================
async function saveCartToFirestore(cart: CartState) {
  try {
    await setDoc(cartRef, {
      items: cart.items.map(item => ({
        item_id: item.id,
        item_name: item.name,
        size: item.size ?? null,
        category: item.category,
        quantity: item.quantity,
        price: item.price,
        orderer: item.orderers || []
      })),
      total: cart.total,
      updatedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error("Error saving cart to Firestore:", error)
  }
}

// ========================
// Reducer
// ========================
function cartReducer(state: CartState, action: CartAction): CartState {
  const username = localStorage.getItem("username") || "Khách"
  let newState: CartState
  let shouldSave = false

  switch (action.type) {
    case "ADD_ITEM": {
      const newItem: CartItem = { ...action.payload, quantity: 1, orderers: [username] }
      const newItems = [...state.items, newItem]
      newState = { items: newItems, total: calculateTotal(newItems) }
      shouldSave = true
      break
    }

    case "REMOVE_ITEM": {
      const newItems = state.items.filter(
        item =>
          !(item.id === action.payload.id &&
            item.size === action.payload.size &&
            item.orderers?.[0] === action.payload.orderer)
      )
      newState = { items: newItems, total: calculateTotal(newItems) }
      shouldSave = true
      break
    }

    case "UPDATE_QUANTITY": {
      const newItems = state.items
        .map(item =>
          item.id === action.payload.id &&
          item.size === action.payload.size &&
          item.orderers?.[0] === action.payload.orderer
            ? { ...item, quantity: Math.max(0, action.payload.quantity) }
            : item
        )
        .filter(item => item.quantity > 0)
      newState = { items: newItems, total: calculateTotal(newItems) }
      shouldSave = true
      break
    }

    case "CLEAR_CART":
      newState = { items: [], total: 0 }
      shouldSave = true
      break

    case "SET_CART_DATA":
      newState = { ...action.payload }
      shouldSave = false
      break

    default:
      newState = state
      shouldSave = false
      break
  }

  if (shouldSave) saveCartToFirestore(newState).catch(console.error)
  return newState
}

// ========================
// Context
// ========================
const CartContext = createContext<{
  state: CartState
  dispatch: React.Dispatch<CartAction>
} | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 })

  useEffect(() => {
    const unsubscribe = onSnapshot(cartRef, docSnap => {
      if (docSnap.exists()) {
        const firebaseCart = docSnap.data()
        const items: CartItem[] = (firebaseCart.items || []).map((item: any) => ({
          id: item.item_id,
          name: item.item_name,
          quantity: item.quantity,
          size: item.size ?? undefined,
          category: item.category,
          price: item.price,
          orderers: item.orderer || []
        }))
        dispatch({ type: "SET_CART_DATA", payload: { items, total: firebaseCart.total || 0 } })
      }
    })
    return unsubscribe
  }, [])

  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within a CartProvider")
  return context
}

