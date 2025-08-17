import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star } from "lucide-react"
import { AddToCartDialog } from "@/components/add-to-cart-dialog"
import type { MenuCategory } from "@/lib/menu-data"

interface MenuSectionProps {
  category: MenuCategory
}

export function MenuSection({ category }: MenuSectionProps) {
  return (
    <Card className="bg-slate-800/80 backdrop-blur-sm shadow-lg border border-cyan-500/20">
      <CardHeader className="bg-gradient-to-r from-cyan-600 to-cyan-500 text-white rounded-t-lg">
        <CardTitle className="text-xl font-bold text-center">{category.name}</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {category.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700/80 transition-colors border border-cyan-500/10"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-slate-200">{item.name}</h3>
                  {item.popular && <Star className="h-4 w-4 text-cyan-400 fill-current" />}
                </div>
                {item.description && <p className="text-sm text-slate-400 mb-2">{item.description}</p>}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    {item.priceL ? (
                      <>
                        <span className="text-sm text-slate-400">M: {item.price}k</span>
                        <span className="text-sm text-slate-400">L: {item.priceL}k</span>
                      </>
                    ) : (
                      <span className="font-bold text-cyan-400">{item.price}k</span>
                    )}
                  </div>
                </div>
              </div>
              <AddToCartDialog item={item} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
