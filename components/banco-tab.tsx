"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Plus,
  Landmark,
  PiggyBank,
  ArrowUpRight,
  Wallet,
  Building2,
  Car,
  HomeIcon,
  Smartphone,
  Trash2,
  Send,
  Download,
} from "lucide-react"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts"

interface ContaBancaria {
  id: number
  nome: string
  banco: string
  saldo: number
  tipo: "corrente" | "poupanca" | "investimento"
}

interface Bem {
  id: number
  nome: string
  tipo: string
  valor: number
  icone: string
}

interface Transacao {
  id: number
  descricao: string
  valor: number
  tipo: "entrada" | "saida" | "transferencia"
  data: string
  conta: string
}

const contasIniciais: ContaBancaria[] = [
  { id: 1, nome: "Conta Principal", banco: "Nubank", saldo: 15420.5, tipo: "corrente" },
  { id: 2, nome: "Poupança", banco: "Caixa", saldo: 8750.0, tipo: "poupanca" },
  { id: 3, nome: "Conta Investimentos", banco: "XP", saldo: 25000.0, tipo: "investimento" },
  { id: 4, nome: "Conta Salário", banco: "Itaú", saldo: 3200.0, tipo: "corrente" },
]

const bensIniciais: Bem[] = [
  { id: 1, nome: "Apartamento", tipo: "Imóvel", valor: 450000, icone: "home" },
  { id: 2, nome: "Carro HB20", tipo: "Veículo", valor: 65000, icone: "car" },
  { id: 3, nome: "iPhone 15", tipo: "Eletrônico", valor: 6500, icone: "smartphone" },
]

const transacoesIniciais: Transacao[] = [
  { id: 1, descricao: "Salário", valor: 8500, tipo: "entrada", data: "2024-01-15", conta: "Conta Salário" },
  {
    id: 2,
    descricao: "Transferência para Poupança",
    valor: 2000,
    tipo: "transferencia",
    data: "2024-01-14",
    conta: "Conta Principal",
  },
  { id: 3, descricao: "Pagamento Aluguel", valor: 1800, tipo: "saida", data: "2024-01-10", conta: "Conta Principal" },
  { id: 4, descricao: "Freelance", valor: 3500, tipo: "entrada", data: "2024-01-08", conta: "Conta Principal" },
  { id: 5, descricao: "Supermercado", valor: 650, tipo: "saida", data: "2024-01-05", conta: "Conta Principal" },
]

const evolucaoSaldo = [
  { mes: "Jul", saldo: 42000 },
  { mes: "Ago", saldo: 45500 },
  { mes: "Set", saldo: 48200 },
  { mes: "Out", saldo: 46100 },
  { mes: "Nov", saldo: 50000 },
  { mes: "Dez", saldo: 52370 },
]

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"]

export function BancoTab() {
  const [contas, setContas] = useState<ContaBancaria[]>(contasIniciais)
  const [bens, setBens] = useState<Bem[]>(bensIniciais)
  const [transacoes, setTransacoes] = useState<Transacao[]>(transacoesIniciais)
  const [showContaForm, setShowContaForm] = useState(false)
  const [showBemForm, setShowBemForm] = useState(false)
  const [showTransacaoForm, setShowTransacaoForm] = useState(false)
  const [novaConta, setNovaConta] = useState({ nome: "", banco: "", saldo: "", tipo: "corrente" })
  const [novoBem, setNovoBem] = useState({ nome: "", tipo: "", valor: "" })
  const [novaTransacao, setNovaTransacao] = useState({ descricao: "", valor: "", tipo: "entrada", conta: "" })

  const handleAddConta = () => {
    if (novaConta.nome && novaConta.banco && novaConta.saldo) {
      const nova: ContaBancaria = {
        id: Date.now(),
        nome: novaConta.nome,
        banco: novaConta.banco,
        saldo: Number.parseFloat(novaConta.saldo),
        tipo: novaConta.tipo as "corrente" | "poupanca" | "investimento",
      }
      setContas([nova, ...contas])
      setNovaConta({ nome: "", banco: "", saldo: "", tipo: "corrente" })
      setShowContaForm(false)
    }
  }

  const handleAddBem = () => {
    if (novoBem.nome && novoBem.tipo && novoBem.valor) {
      const novo: Bem = {
        id: Date.now(),
        nome: novoBem.nome,
        tipo: novoBem.tipo,
        valor: Number.parseFloat(novoBem.valor),
        icone:
          novoBem.tipo.toLowerCase().includes("imóvel") || novoBem.tipo.toLowerCase().includes("casa")
            ? "home"
            : novoBem.tipo.toLowerCase().includes("carro") || novoBem.tipo.toLowerCase().includes("veículo")
              ? "car"
              : "smartphone",
      }
      setBens([novo, ...bens])
      setNovoBem({ nome: "", tipo: "", valor: "" })
      setShowBemForm(false)
    }
  }

  const handleAddTransacao = () => {
    if (novaTransacao.descricao && novaTransacao.valor && novaTransacao.conta) {
      const nova: Transacao = {
        id: Date.now(),
        descricao: novaTransacao.descricao,
        valor: Number.parseFloat(novaTransacao.valor),
        tipo: novaTransacao.tipo as "entrada" | "saida" | "transferencia",
        data: new Date().toISOString().split("T")[0],
        conta: novaTransacao.conta,
      }
      setTransacoes([nova, ...transacoes])
      setNovaTransacao({ descricao: "", valor: "", tipo: "entrada", conta: "" })
      setShowTransacaoForm(false)
    }
  }

  const handleRemoveConta = (id: number) => {
    setContas(contas.filter((c) => c.id !== id))
  }

  const handleRemoveBem = (id: number) => {
    setBens(bens.filter((b) => b.id !== id))
  }

  const saldoTotal = contas.reduce((acc, c) => acc + c.saldo, 0)
  const patrimonioBens = bens.reduce((acc, b) => acc + b.valor, 0)
  const patrimonioTotal = saldoTotal + patrimonioBens

  const distribuicaoContas = contas.map((c) => ({
    name: c.nome,
    value: c.saldo,
  }))

  const getIconForBem = (icone: string) => {
    switch (icone) {
      case "home":
        return <HomeIcon className="w-5 h-5" />
      case "car":
        return <Car className="w-5 h-5" />
      default:
        return <Smartphone className="w-5 h-5" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Banco</h2>
          <p className="text-muted-foreground">Gerencie suas contas, bens e transações</p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setShowContaForm(!showContaForm)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="w-4 h-4 mr-2" /> Nova Conta
          </Button>
          <Button
            onClick={() => setShowBemForm(!showBemForm)}
            variant="outline"
            className="border-border text-foreground"
          >
            <Plus className="w-4 h-4 mr-2" /> Novo Bem
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Saldo em Contas</CardTitle>
            <Landmark className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">
              R$ {saldoTotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{contas.length} contas ativas</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Patrimônio em Bens</CardTitle>
            <Building2 className="w-4 h-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">
              R$ {patrimonioBens.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{bens.length} bens cadastrados</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Patrimônio Total</CardTitle>
            <Wallet className="w-4 h-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">
              R$ {patrimonioTotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Contas + Bens</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Poupança Total</CardTitle>
            <PiggyBank className="w-4 h-4 text-chart-4" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-card-foreground">
              R${" "}
              {contas
                .filter((c) => c.tipo === "poupanca")
                .reduce((acc, c) => acc + c.saldo, 0)
                .toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Guardado em poupança</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Evolução do Saldo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={evolucaoSaldo}>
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
                    formatter={(value: number) => [`R$ ${value.toLocaleString("pt-BR")}`, "Saldo"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="saldo"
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
            <CardTitle className="text-card-foreground">Distribuição por Conta</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distribuicaoContas}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    labelLine={false}
                  >
                    {distribuicaoContas.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      color: "var(--popover-foreground)",
                    }}
                    formatter={(value: number) => [`R$ ${value.toLocaleString("pt-BR")}`, "Saldo"]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Form Nova Conta */}
      {showContaForm && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Adicionar Conta Bancária</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                placeholder="Nome da conta"
                value={novaConta.nome}
                onChange={(e) => setNovaConta({ ...novaConta, nome: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Banco"
                value={novaConta.banco}
                onChange={(e) => setNovaConta({ ...novaConta, banco: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Saldo (R$)"
                type="number"
                value={novaConta.saldo}
                onChange={(e) => setNovaConta({ ...novaConta, saldo: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <select
                value={novaConta.tipo}
                onChange={(e) => setNovaConta({ ...novaConta, tipo: e.target.value })}
                className="bg-input border border-border text-foreground rounded-md px-3 py-2"
              >
                <option value="corrente">Conta Corrente</option>
                <option value="poupanca">Poupança</option>
                <option value="investimento">Investimento</option>
              </select>
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleAddConta} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Adicionar
              </Button>
              <Button
                onClick={() => setShowContaForm(false)}
                variant="outline"
                className="border-border text-foreground"
              >
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Form Novo Bem */}
      {showBemForm && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Adicionar Bem</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                placeholder="Nome do bem"
                value={novoBem.nome}
                onChange={(e) => setNovoBem({ ...novoBem, nome: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Tipo (Imóvel, Veículo, Eletrônico)"
                value={novoBem.tipo}
                onChange={(e) => setNovoBem({ ...novoBem, tipo: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Valor (R$)"
                type="number"
                value={novoBem.valor}
                onChange={(e) => setNovoBem({ ...novoBem, valor: e.target.value })}
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleAddBem} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Adicionar
              </Button>
              <Button onClick={() => setShowBemForm(false)} variant="outline" className="border-border text-foreground">
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Form Nova Transação */}
      {showTransacaoForm && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground">Registrar Transação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                placeholder="Descrição"
                value={novaTransacao.descricao}
                onChange={(e) => setNovaTransacao({ ...novaTransacao, descricao: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <Input
                placeholder="Valor (R$)"
                type="number"
                value={novaTransacao.valor}
                onChange={(e) => setNovaTransacao({ ...novaTransacao, valor: e.target.value })}
                className="bg-input border-border text-foreground"
              />
              <select
                value={novaTransacao.tipo}
                onChange={(e) => setNovaTransacao({ ...novaTransacao, tipo: e.target.value })}
                className="bg-input border border-border text-foreground rounded-md px-3 py-2"
              >
                <option value="entrada">Entrada</option>
                <option value="saida">Saída</option>
                <option value="transferencia">Transferência</option>
              </select>
              <select
                value={novaTransacao.conta}
                onChange={(e) => setNovaTransacao({ ...novaTransacao, conta: e.target.value })}
                className="bg-input border border-border text-foreground rounded-md px-3 py-2"
              >
                <option value="">Selecione a conta</option>
                {contas.map((c) => (
                  <option key={c.id} value={c.nome}>
                    {c.nome}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleAddTransacao} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Registrar
              </Button>
              <Button
                onClick={() => setShowTransacaoForm(false)}
                variant="outline"
                className="border-border text-foreground"
              >
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de Contas */}
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-card-foreground">Minhas Contas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {contas.map((conta) => (
              <div
                key={conta.id}
                className="flex items-center justify-between py-4 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Landmark className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">{conta.nome}</p>
                    <p className="text-sm text-muted-foreground">
                      {conta.banco} -{" "}
                      {conta.tipo === "corrente"
                        ? "Conta Corrente"
                        : conta.tipo === "poupanca"
                          ? "Poupança"
                          : "Investimento"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-bold text-card-foreground">
                      R$ {conta.saldo.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveConta(conta.id)}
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

      {/* Lista de Bens */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Meus Bens</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {bens.map((bem) => (
              <div key={bem.id} className="flex items-center justify-between py-4 border-b border-border last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-chart-2/20 flex items-center justify-center text-chart-2">
                    {getIconForBem(bem.icone)}
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">{bem.nome}</p>
                    <p className="text-sm text-muted-foreground">{bem.tipo}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-bold text-card-foreground">
                      R$ {bem.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveBem(bem.id)}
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

      {/* Transações Recentes */}
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-card-foreground">Transações Recentes</CardTitle>
          <Button
            onClick={() => setShowTransacaoForm(!showTransacaoForm)}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="w-4 h-4 mr-2" /> Nova Transação
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transacoes.map((transacao) => (
              <div
                key={transacao.id}
                className="flex items-center justify-between py-4 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      transacao.tipo === "entrada"
                        ? "bg-primary/20"
                        : transacao.tipo === "saida"
                          ? "bg-destructive/20"
                          : "bg-chart-3/20"
                    }`}
                  >
                    {transacao.tipo === "entrada" ? (
                      <Download className="w-5 h-5 text-primary" />
                    ) : transacao.tipo === "saida" ? (
                      <ArrowUpRight className="w-5 h-5 text-destructive" />
                    ) : (
                      <Send className="w-5 h-5 text-chart-3" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">{transacao.descricao}</p>
                    <p className="text-sm text-muted-foreground">
                      {transacao.conta} - {transacao.data}
                    </p>
                  </div>
                </div>
                <p
                  className={`font-bold ${
                    transacao.tipo === "entrada"
                      ? "text-primary"
                      : transacao.tipo === "saida"
                        ? "text-destructive"
                        : "text-chart-3"
                  }`}
                >
                  {transacao.tipo === "entrada" ? "+" : transacao.tipo === "saida" ? "-" : ""}
                  R$ {transacao.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
