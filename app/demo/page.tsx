"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Dashboard } from "@/components/dashboard"
import { ComprasTab } from "@/components/compras-tab"
import { InvestimentosTab } from "@/components/investimentos-tab"
import { DiaADiaTab } from "@/components/dia-a-dia-tab"
import { BancoTab } from "@/components/banco-tab"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export type TabType = "dashboard" | "compras" | "investimentos" | "banco" | "dia-a-dia"

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard")

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />
      case "compras":
        return <ComprasTab />
      case "investimentos":
        return <InvestimentosTab />
      case "banco":
        return <BancoTab />
      case "dia-a-dia":
        return <DiaADiaTab />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Banner de demonstração */}
      <div className="bg-primary text-primary-foreground py-2 px-4 flex items-center justify-center gap-4 flex-wrap">
        <Badge variant="secondary">DEMONSTRAÇÃO</Badge>
        <span className="text-sm">Você está vendo uma demonstração do app.</span>
        <Link href="/">
          <Button size="sm" variant="secondary">
            Comprar Acesso Completo - R$10
          </Button>
        </Link>
      </div>

      <div className="flex flex-1">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar para a página inicial
              </Button>
            </Link>
          </div>
          {renderContent()}
        </main>
      </div>
    </div>
  )
}
