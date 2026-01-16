"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, Coffee, Car, Home, Utensils, Zap, Droplets, Wifi, CreditCard } from "lucide-react"

interface Despesa {
  id: number
  descricao: string
  valor: number
  categoria: string
  data: string
  recorrente: boolean
}

const categoriaIcons: Record<string, typeof Coffee> = {
  Alimentação: Utensils,
  Transporte: Car,
  Moradia: Home,
  Lazer: Coffee,
  Energia: Zap,
  Água: Droplets,
  Internet: Wifi,
  Outros: CreditCard,
}

const despesasIniciais: Despesa[] = [
  {
    id: 1,
    descricao: "Almoço restaurante",
    valor: 45.9,
    categoria: "Alimentação",
    data: "2025-01-15",
    recorrente: false,
  },
  { id: 2, descricao: "Conta de luz", valor: 189.5, categoria: "Energia", data: "2025-01-14", recorrente: true },
  { id: 3, descricao: "Uber trabalho", valor: 28.0, categoria: "Transporte", data: "2025-01-15", recorrente: false },
  { id: 4, descricao: "Internet fibra", valor: 119.9, categoria: "Internet", data: "2025-01-10", recorrente: true },
  { id: 5, descricao: "Supermercado", valor: 387.45, categoria: "Alimentação", data: "2025-01-12", recorrente: false },
  { id: 6, descricao: "Conta de água", valor: 75.3, categoria: "Água", data: "2025-01-08", recorrente: true },
  { id: 7, descricao: "Cinema", valor: 65.0, categoria: "Lazer", data: "2025-01-13", recorrente: false },
  { id: 8, descricao: "Aluguel", valor: 1800.0, categoria: "Moradia", data: "2025-01-05", recorrente: true },
]

export function DiaADiaTab() {
  const [despesas, setDespesas] = useState<Despesa[]>(despesasIniciais)
  const [showForm, setShowForm] = useState(false)
  const [novaDespesa, setNovaDespesa] = useState({
    descricao: "",
    valor: "",
    categoria: "Alimentação",
    recorrente: false,
  })

  const handleAddDespesa = () => {
    if (novaDespesa.descricao && novaDespesa.valor && novaDespesa.categoria) {
      const nova: Despesa = {
        id: Date.now(),
        descricao: novaDespesa.descricao,
        valor: Number.parseFloat(novaDespesa.valor),
        categoria: novaDespesa.categoria,
        data: new Date().toISOString().split("T")[0],
        recorrente: novaDespesa.recorrente,
      }
      setDespesas([nova, ...despesas])
      setNovaDespesa({ descricao: "", valor: "", categoria: "Alimentação", recorrente: false })
      setShowForm(false)
    }
  }

  const handleDeleteDespesa = (id: number) => {
    setDespesas(despesas.filter((d) => d.id !== id))
  }

  const totalMes = despesas.reduce((acc, d) => acc + d.valor, 0)
  const totalRecorrente = despesas.filter((d) => d.recorrente).reduce((acc, d) => acc + d.valor, 0)
  const totalVariavel = despesas.filter((d) => !d.recorrente).reduce((acc, d) => acc + d.valor, 0)

  // Agrupar por categoria
  const porCategoria = despesas.reduce(
    (acc, d) => {
      acc[d.categoria] = (acc[d.categoria] || 0) + d.valor
      return acc
    },
    {} as Record<string, number>,
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Dia a Dia</h2>
          <p className="text-muted-foreground">Controle suas despesas diárias e contas fixas</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="w-4 h-4 mr-2" /> Nova Despesa
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total do Mês</CardTitle>
            <CreditCard className="w-4 h-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">
              R$ {totalMes.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Contas Fixas</CardTitle>
            <Home className="w-4 h-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">
              R$ {totalRecorrente.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Gastos Variáveis</CardTitle>
            <Coffee className="w-4 h-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">
              R$ {totalVariavel.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Gastos por Categoria */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Gastos por Categoria</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(porCategoria).map(([categoria, valor]) => {
              const Icon = categoriaIcons[categoria] || CreditCard
              return (
                <div key={categoria} className="flex items-center gap-3 p-4 rounded-lg bg-secondary">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{categoria}</p>
                    <p className="font-bold text-card-foreground">
                      R$ {valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Form */}
      {showForm && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Adicionar Despesa</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Input
                placeholder="Descrição"
                value={novaDespesa.descricao}
                onChange={(e) => setNovaDespesa({ ...novaDespesa, descricao: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Valor (R$)"
                type="number"
                value={novaDespesa.valor}
                onChange={(e) => setNovaDespesa({ ...novaDespesa, valor: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <select
                value={novaDespesa.categoria}
                onChange={(e) => setNovaDespesa({ ...novaDespesa, categoria: e.target.value })}
                className="flex h-10 w-full rounded-md border border-border bg-input px-3 py-2 text-sm text-foreground"
              >
                {Object.keys(categoriaIcons).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-foreground">
                <input
                  type="checkbox"
                  checked={novaDespesa.recorrente}
                  onChange={(e) => setNovaDespesa({ ...novaDespesa, recorrente: e.target.checked })}
                  className="w-4 h-4 rounded border-border"
                />
                Conta fixa/recorrente
              </label>
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleAddDespesa} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Adicionar
              </Button>
              <Button onClick={() => setShowForm(false)} variant="outline" className="border-border text-foreground">
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de Despesas */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Despesas Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {despesas.map((despesa) => {
              const Icon = categoriaIcons[despesa.categoria] || CreditCard
              return (
                <div
                  key={despesa.id}
                  className="flex items-center justify-between py-4 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                      <Icon className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">{despesa.descricao}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{despesa.categoria}</span>
                        <span>•</span>
                        <span>{new Date(despesa.data).toLocaleDateString("pt-BR")}</span>
                        {despesa.recorrente && (
                          <>
                            <span>•</span>
                            <span className="text-chart-2">Recorrente</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-bold text-destructive">
                      -R$ {despesa.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteDespesa(despesa.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
