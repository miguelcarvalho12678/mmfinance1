"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Wallet, PiggyBank } from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const monthlyData = [
  { name: "Jan", receitas: 4500, despesas: 3200 },
  { name: "Fev", receitas: 5200, despesas: 3800 },
  { name: "Mar", receitas: 4800, despesas: 3500 },
  { name: "Abr", receitas: 5500, despesas: 4100 },
  { name: "Mai", receitas: 6200, despesas: 4300 },
  { name: "Jun", receitas: 5800, despesas: 3900 },
]

const categoryData = [
  { name: "Alimentação", value: 1200, color: "var(--chart-1)" },
  { name: "Transporte", value: 800, color: "var(--chart-2)" },
  { name: "Lazer", value: 500, color: "var(--chart-3)" },
  { name: "Contas", value: 1500, color: "var(--chart-4)" },
]

const recentTransactions = [
  { id: 1, description: "Supermercado Extra", amount: -245.9, category: "Alimentação", date: "Hoje" },
  { id: 2, description: "Salário", amount: 5500.0, category: "Receita", date: "Ontem" },
  { id: 3, description: "Netflix", amount: -55.9, category: "Lazer", date: "15 Jan" },
  { id: 4, description: "Uber", amount: -32.5, category: "Transporte", date: "14 Jan" },
  { id: 5, description: "Dividendos ITSA4", amount: 125.0, category: "Investimentos", date: "13 Jan" },
]

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
        <p className="text-muted-foreground">Visão geral das suas finanças</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Saldo Total</CardTitle>
            <Wallet className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">R$ 12.450,00</p>
            <p className="text-xs text-primary flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12% este mês
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Receitas</CardTitle>
            <DollarSign className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">R$ 5.800,00</p>
            <p className="text-xs text-muted-foreground">Previsto: R$ 6.200,00</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Despesas</CardTitle>
            <ShoppingCart className="w-4 h-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">R$ 3.900,00</p>
            <p className="text-xs text-destructive flex items-center gap-1">
              <TrendingDown className="w-3 h-3" /> -8% este mês
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Investimentos</CardTitle>
            <PiggyBank className="w-4 h-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">R$ 45.230,00</p>
            <p className="text-xs text-primary flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +5.2% rentabilidade
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Receitas vs Despesas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--popover-foreground)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="receitas"
                    stroke="var(--chart-1)"
                    fill="var(--chart-1)"
                    fillOpacity={0.3}
                  />
                  <Area
                    type="monotone"
                    dataKey="despesas"
                    stroke="var(--chart-4)"
                    fill="var(--chart-4)"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Despesas por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--popover-foreground)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="text-card-foreground font-medium">R$ {item.value.toLocaleString("pt-BR")}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Transações Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${transaction.amount > 0 ? "bg-primary/20" : "bg-destructive/20"}`}
                  >
                    {transaction.amount > 0 ? (
                      <TrendingUp className="w-5 h-5 text-primary" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-destructive" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">{transaction.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {transaction.category} • {transaction.date}
                    </p>
                  </div>
                </div>
                <p className={`font-bold ${transaction.amount > 0 ? "text-primary" : "text-destructive"}`}>
                  {transaction.amount > 0 ? "+" : ""}R${" "}
                  {Math.abs(transaction.amount).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
