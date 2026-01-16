"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, ShoppingCart, Tag, Calendar } from "lucide-react"

interface Compra {
  id: number
  nome: string
  valor: number
  categoria: string
  data: string
  parcelas?: number
  parcelaAtual?: number
}

const comprasIniciais: Compra[] = [
  {
    id: 1,
    nome: "iPhone 15 Pro",
    valor: 7999.0,
    categoria: "Eletrônicos",
    data: "2025-01-10",
    parcelas: 12,
    parcelaAtual: 2,
  },
  {
    id: 2,
    nome: "Tênis Nike Air Max",
    valor: 899.0,
    categoria: "Vestuário",
    data: "2025-01-08",
    parcelas: 3,
    parcelaAtual: 1,
  },
  { id: 3, nome: 'Monitor LG 27"', valor: 1599.0, categoria: "Eletrônicos", data: "2025-01-05" },
  {
    id: 4,
    nome: "Cadeira Gamer",
    valor: 1299.0,
    categoria: "Móveis",
    data: "2025-01-03",
    parcelas: 6,
    parcelaAtual: 3,
  },
]

export function ComprasTab() {
  const [compras, setCompras] = useState<Compra[]>(comprasIniciais)
  const [showForm, setShowForm] = useState(false)
  const [novaCompra, setNovaCompra] = useState({ nome: "", valor: "", categoria: "", parcelas: "" })

  const handleAddCompra = () => {
    if (novaCompra.nome && novaCompra.valor && novaCompra.categoria) {
      const nova: Compra = {
        id: Date.now(),
        nome: novaCompra.nome,
        valor: Number.parseFloat(novaCompra.valor),
        categoria: novaCompra.categoria,
        data: new Date().toISOString().split("T")[0],
        parcelas: novaCompra.parcelas ? Number.parseInt(novaCompra.parcelas) : undefined,
        parcelaAtual: novaCompra.parcelas ? 1 : undefined,
      }
      setCompras([nova, ...compras])
      setNovaCompra({ nome: "", valor: "", categoria: "", parcelas: "" })
      setShowForm(false)
    }
  }

  const handleDeleteCompra = (id: number) => {
    setCompras(compras.filter((c) => c.id !== id))
  }

  const totalCompras = compras.reduce((acc, c) => acc + c.valor, 0)
  const totalParcelado = compras.filter((c) => c.parcelas).reduce((acc, c) => acc + c.valor, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Compras</h2>
          <p className="text-muted-foreground">Gerencie suas compras e parcelamentos</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="w-4 h-4 mr-2" /> Nova Compra
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total em Compras</CardTitle>
            <ShoppingCart className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">
              R$ {totalCompras.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Parcelado</CardTitle>
            <Tag className="w-4 h-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">
              R$ {totalParcelado.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Itens</CardTitle>
            <Calendar className="w-4 h-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">{compras.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Form */}
      {showForm && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Adicionar Compra</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Input
                placeholder="Nome do produto"
                value={novaCompra.nome}
                onChange={(e) => setNovaCompra({ ...novaCompra, nome: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Valor (R$)"
                type="number"
                value={novaCompra.valor}
                onChange={(e) => setNovaCompra({ ...novaCompra, valor: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Categoria"
                value={novaCompra.categoria}
                onChange={(e) => setNovaCompra({ ...novaCompra, categoria: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Parcelas (opcional)"
                type="number"
                value={novaCompra.parcelas}
                onChange={(e) => setNovaCompra({ ...novaCompra, parcelas: e.target.value })}
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleAddCompra} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Adicionar
              </Button>
              <Button onClick={() => setShowForm(false)} variant="outline" className="border-border text-foreground">
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de Compras */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Lista de Compras</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {compras.map((compra) => (
              <div
                key={compra.id}
                className="flex items-center justify-between py-4 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">{compra.nome}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{compra.categoria}</span>
                      <span>•</span>
                      <span>{new Date(compra.data).toLocaleDateString("pt-BR")}</span>
                      {compra.parcelas && (
                        <>
                          <span>•</span>
                          <span className="text-chart-3">
                            {compra.parcelaAtual}/{compra.parcelas}x
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-bold text-card-foreground">
                    R$ {compra.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </p>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteCompra(compra.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
