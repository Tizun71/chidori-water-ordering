'use client'

import { Header } from "@/components/header"
import { MenuSection } from "@/components/menu-section"
import { Cart } from "@/components/cart"
import { menuCategories } from "@/lib/menu-data"
import { useEffect, useState } from "react"

export default function HomePage() {

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-teal-900">
      <Header />
      <main className="container mx-auto px-4">

        <div className="grid lg:grid-cols-4 gap-8 mt-12">
          <div className="lg:col-span-2 space-y-8">
            {menuCategories.map((category) => (
              <MenuSection key={category.id} category={category} />
            ))}

          </div>

          <div className="lg:col-span-2">
            <Cart />
          </div>
        </div>
      </main>
    </div>
  )
}
