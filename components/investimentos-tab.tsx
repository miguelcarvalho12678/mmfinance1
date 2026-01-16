"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, TrendingUp, TrendingDown, PiggyBank, Percent, DollarSign } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

interface Investimento {
  id: number
  nome: string
  tipo: string
  valorInvestido: number
  valorAtual: number
  rentabilidade: number
}

const investimentosIniciais: Investimento[] = [
  {
    id: 1,
    nome: "Tesouro Selic 2029",
    tipo: "Renda Fixa",
    valorInvestido: 10000,
    valorAtual: 10850,
    rentabilidade: 8.5,
  },
  { id: 2, nome: "ITSA4", tipo: "Ações", valorInvestido: 5000, valorAtual: 5650, rentabilidade: 13 },
  { id: 3, nome: "PETR4", tipo: "Ações", valorInvestido: 3000, valorAtual: 2850, rentabilidade: -5 },
  { id: 4, nome: "KNRI11", tipo: "FIIs", valorInvestido: 8000, valorAtual: 8400, rentabilidade: 5 },
  { id: 5, nome: "CDB Nubank", tipo: "Renda Fixa", valorInvestido: 15000, valorAtual: 16200, rentabilidade: 8 },
]

const evolucaoPatrimonio = [
  { mes: "Jul", valor: 35000 },
  { mes: "Ago", valor: 36500 },
  { mes: "Set", valor: 38200 },
  { mes: "Out", valor: 40100 },
  { mes: "Nov", valor: 42000 },
  { mes: "Dez", valor: 43950 },
]

const distribuicao = [
  { tipo: "Renda Fixa", valor: 27050 },
  { tipo: "Ações", valor: 8500 },
  { tipo: "FIIs", valor: 8400 },
]

export function InvestimentosTab() {
  const [investimentos, setInvestimentos] = useState<Investimento[]>(investimentosIniciais)
  const [showForm, setShowForm] = useState(false)
  const [novoInvestimento, setNovoInvestimento] = useState({ nome: "", tipo: "", valor: "" })

  const handleAddInvestimento = () => {
    if (novoInvestimento.nome && novoInvestimento.tipo && novoInvestimento.valor) {
      const novo: Investimento = {
        id: Date.now(),
        nome: novoInvestimento.nome,
        tipo: novoInvestimento.tipo,
        valorInvestido: Number.parseFloat(novoInvestimento.valor),
        valorAtual: Number.parseFloat(novoInvestimento.valor),
        rentabilidade: 0,
      }
      setInvestimentos([novo, ...investimentos])
      setNovoInvestimento({ nome: "", tipo: "", valor: "" })
      setShowForm(false)
    }
  }

  const totalInvestido = investimentos.reduce((acc, i) => acc + i.valorInvestido, 0)
  const totalAtual = investimentos.reduce((acc, i) => acc + i.valorAtual, 0)
  const rentabilidadeTotal = ((totalAtual - totalInvestido) / totalInvestido) * 100

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Investimentos</h2>
          <p className="text-muted-foreground">Acompanhe sua carteira de investimentos</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="w-4 h-4 mr-2" /> Novo Investimento
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Patrimônio Total</CardTitle>
            <PiggyBank className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">
              R$ {totalAtual.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Investido</CardTitle>
            <DollarSign className="w-4 h-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">
              R$ {totalInvestido.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Lucro/Prejuízo</CardTitle>
            {totalAtual - totalInvestido >= 0 ? (
              <TrendingUp className="w-4 h-4 text-primary" />
            ) : (
              <TrendingDown className="w-4 h-4 text-destructive" />
            )}
          </CardHeader>
          <CardContent>
            <p
              className={`text-2xl font-bold ${totalAtual - totalInvestido >= 0 ? "text-primary" : "text-destructive"}`}
            >
              {totalAtual - totalInvestido >= 0 ? "+" : ""}R${" "}
              {(totalAtual - totalInvestido).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Rentabilidade</CardTitle>
            <Percent className="w-4 h-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${rentabilidadeTotal >= 0 ? "text-primary" : "text-destructive"}`}>
              {rentabilidadeTotal >= 0 ? "+" : ""}
              {rentabilidadeTotal.toFixed(2)}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Evolução do Patrimônio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={evolucaoPatrimonio}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="mes" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--popover-foreground)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="valor"
                    stroke="var(--chart-1)"
                    strokeWidth={2}
                    dot={{ fill: "var(--chart-1)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Distribuição por Tipo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={distribuicao} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis dataKey="tipo" type="category" stroke="var(--muted-foreground)" fontSize={12} width={80} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--popover-foreground)",
                    }}
                  />
                  <Bar dataKey="valor" fill="var(--chart-1)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Form */}
      {showForm && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Adicionar Investimento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                placeholder="Nome do ativo"
                value={novoInvestimento.nome}
                onChange={(e) => setNovoInvestimento({ ...novoInvestimento, nome: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Tipo (Ações, FIIs, Renda Fixa)"
                value={novoInvestimento.tipo}
                onChange={(e) => setNovoInvestimento({ ...novoInvestimento, tipo: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Valor (R$)"
                type="number"
                value={novoInvestimento.valor}
                onChange={(e) => setNovoInvestimento({ ...novoInvestimento, valor: e.target.value })}
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="flex gap-2 mt-4">
              <Button
                onClick={handleAddInvestimento}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Adicionar
              </Button>
              <Button onClick={() => setShowForm(false)} variant="outline" className="border-border text-foreground">
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de Investimentos */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Carteira de Investimentos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {investimentos.map((inv) => (
              <div key={inv.id} className="flex items-center justify-between py-4 border-b border-border last:border-0">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center ${inv.rentabilidade >= 0 ? "bg-primary/20" : "bg-destructive/20"}`}
                  >
                    {inv.rentabilidade >= 0 ? (
                      <TrendingUp className="w-6 h-6 text-primary" />
                    ) : (
                      <TrendingDown className="w-6 h-6 text-destructive" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">{inv.nome}</p>
                    <p className="text-sm text-muted-foreground">{inv.tipo}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-card-foreground">
                    R$ {inv.valorAtual.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </p>
                  <p className={`text-sm ${inv.rentabilidade >= 0 ? "text-primary" : "text-destructive"}`}>
                    {inv.rentabilidade >= 0 ? "+" : ""}
                    {inv.rentabilidade}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
