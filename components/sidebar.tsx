"use client"

import { Home, ShoppingCart, TrendingUp, Calendar, Settings, LogOut, Landmark } from "lucide-react"
import { cn } from "@/lib/utils"
import type { TabType } from "@/app/page"

interface SidebarProps {
  activeTab: TabType
  setActiveTab: (tab: TabType) => void
}

const menuItems = [
  { id: "dashboard" as const, label: "Início", icon: Home },
  { id: "compras" as const, label: "Compras", icon: ShoppingCart },
  { id: "investimentos" as const, label: "Investimentos", icon: TrendingUp },
  { id: "banco" as const, label: "Banco", icon: Landmark },
  { id: "dia-a-dia" as const, label: "Dia a Dia", icon: Calendar },
]

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold text-sidebar-foreground flex items-center gap-2">
          <span className="text-primary">$</span>
          Finanças MM
        </h1>
      </div>

      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  activeTab === item.id
                    ? "bg-sidebar-accent text-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                )}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors">
          <Settings className="w-5 h-5" />
          <span>Configurações</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-destructive transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  )
}
