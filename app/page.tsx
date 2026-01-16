"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Check,
  Wallet,
  TrendingUp,
  ShoppingCart,
  Calendar,
  Building2,
  Copy,
  Share2,
  MessageCircle,
  X,
} from "lucide-react"
import Link from "next/link"

export default function Home() {
  const [showPixModal, setShowPixModal] = useState(false)
  const [copied, setCopied] = useState(false)

  const chavePix = "+55 16 99717-3130"

  const copyPix = () => {
    navigator.clipboard.writeText(chavePix)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareWhatsApp = () => {
    const url = typeof window !== "undefined" ? window.location.origin : ""
    const text = `Confira o Finanças MM - O melhor app para organizar suas finanças por apenas R$10! ${url}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank")
  }

  const features = [
    {
      icon: Wallet,
      title: "Dashboard Completo",
      description: "Visão geral de todas as suas finanças em um só lugar",
    },
    {
      icon: ShoppingCart,
      title: "Controle de Compras",
      description: "Gerencie compras à vista e parceladas facilmente",
    },
    {
      icon: TrendingUp,
      title: "Investimentos",
      description: "Acompanhe sua carteira de ações, FIIs e renda fixa",
    },
    {
      icon: Building2,
      title: "Banco & Bens",
      description: "Administre contas bancárias e patrimônio",
    },
    {
      icon: Calendar,
      title: "Dia a Dia",
      description: "Controle despesas diárias e contas fixas",
    },
  ]

  const benefits = [
    "Interface moderna e fácil de usar",
    "Gráficos e relatórios detalhados",
    "Controle total das suas finanças",
    "Funciona em qualquer dispositivo",
    "Atualizações gratuitas",
    "Suporte incluso",
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">Finanças MM</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={shareWhatsApp}>
              <Share2 className="h-4 w-4 mr-2" />
              Compartilhar
            </Button>
            <Button size="sm" onClick={() => setShowPixModal(true)}>
              Comprar R$10
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 text-center">
        <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Oferta Especial</Badge>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
          Organize suas finanças de forma <span className="text-primary">simples e eficiente</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          O Finanças MM é o app completo para controlar suas compras, investimentos, contas bancárias e despesas do dia
          a dia.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button size="lg" className="text-lg px-8" onClick={() => setShowPixModal(true)}>
            Comprar Agora - R$10
          </Button>
          <Link href="/demo">
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Ver Demonstração
            </Button>
          </Link>
        </div>
        <p className="text-sm text-muted-foreground">Pagamento único via PIX - Acesso vitalício</p>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16 border-t border-border/40">
        <h2 className="text-3xl font-bold text-center mb-12">Tudo que você precisa em um só lugar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card/50 border-border/40">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-4 py-16 border-t border-border/40">
        <div className="max-w-lg mx-auto">
          <Card className="border-primary/50 bg-card/50">
            <CardHeader className="text-center pb-2">
              <Badge className="w-fit mx-auto mb-2 bg-primary text-primary-foreground">Melhor Oferta</Badge>
              <CardTitle className="text-2xl">Acesso Completo</CardTitle>
              <div className="mt-4">
                <span className="text-5xl font-bold">R$10</span>
                <span className="text-muted-foreground ml-2">único</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full text-lg" size="lg" onClick={() => setShowPixModal(true)}>
                Comprar via PIX
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Final */}
      <section className="container mx-auto px-4 py-16 border-t border-border/40">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Comece a organizar suas finanças hoje</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Por apenas R$10, tenha acesso vitalício ao Finanças MM e transforme a forma como você gerencia seu dinheiro.
          </p>
          <Button size="lg" onClick={() => setShowPixModal(true)}>
            Quero Comprar Agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2026 Finanças MM. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* Modal PIX */}
      {showPixModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2"
                onClick={() => setShowPixModal(false)}
              >
                <X className="h-4 w-4" />
              </Button>
              <CardTitle className="text-center">Pagamento via PIX</CardTitle>
              <CardDescription className="text-center">Faça o pagamento de R$10 para a chave abaixo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-primary mb-2">R$ 10,00</p>
                <p className="text-sm text-muted-foreground">Pagamento único</p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Chave PIX:</p>
                <div className="flex gap-2">
                  <code className="flex-1 bg-muted p-3 rounded text-sm break-all">{chavePix}</code>
                  <Button variant="outline" size="icon" onClick={copyPix}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                {copied && <p className="text-sm text-primary">Chave copiada!</p>}
              </div>

              <div className="bg-primary/10 p-4 rounded-lg space-y-2">
                <p className="text-sm font-medium">Após o pagamento:</p>
                <p className="text-sm text-muted-foreground">
                  Envie o comprovante pelo WhatsApp para receber seu acesso ao app.
                </p>
                <Button
                  className="w-full mt-2 bg-transparent"
                  variant="outline"
                  onClick={() => {
                    window.open(
                      "https://wa.me/5516997173130?text=Ol%C3%A1!%20Fiz%20o%20pagamento%20do%20Finan%C3%A7as%20MM.%20Segue%20comprovante:",
                      "_blank",
                    )
                  }}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Enviar Comprovante
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
