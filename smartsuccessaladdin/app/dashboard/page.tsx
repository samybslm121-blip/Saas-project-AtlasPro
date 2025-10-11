"use client"

import { AlertDialogTrigger } from "@/components/ui/alert-dialog"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  TrendingUp,
  TrendingDown,
  Settings,
  Plus,
  Edit,
  Trash2,
  Download,
  Activity,
  Target,
  Sparkles,
  AlertTriangle,
  Wallet,
  LinkIcon,
  LayoutDashboard,
  Briefcase,
  Shield,
  Globe,
  Receipt,
  User,
  LogOut,
  Menu,
  Lock,
  CreditCard,
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import { useRouter } from "next/navigation"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { LineChart, Line } from "recharts"

type Position = {
  id: string
  name: string
  type: "crypto" | "action" | "stablecoin" | "immobilier" | "montre" | "collection" | "autre"
  quantity: number
  price: number
  value: number
}

type Transaction = {
  id: string
  date: string
  type: "Achat" | "Vente"
  asset: string
  quantity: number
  price: number
  total: number
  fees: number
}

const INITIAL_POSITIONS: Position[] = [
  { id: "1", name: "BTC", type: "crypto", quantity: 0.12, price: 56000, value: 6720 },
  { id: "2", name: "ETH", type: "crypto", quantity: 2.5, price: 3000, value: 7500 },
  { id: "3", name: "AAPL", type: "action", quantity: 3, price: 175, value: 525 },
  { id: "4", name: "USDT", type: "stablecoin", quantity: 1000, price: 1, value: 1000 },
]

const PERFORMANCE_DATA = [
  { date: "25/09", value: 10000 },
  { date: "26/09", value: 10250 },
  { date: "27/09", value: 10100 },
  { date: "28/09", value: 10400 },
  { date: "29/09", value: 10700 },
  { date: "30/09", value: 11000 },
  { date: "01/10", value: 10850 },
  { date: "02/10", value: 11200 },
  { date: "03/10", value: 11500 },
  { date: "04/10", value: 15745 },
]

const EXTENDED_MACRO_KPIS = [
  { name: "VIX", value: "15.2", change: "+2.3%", trend: "up" as const, description: "Indice de volatilité S&P 500" },
  {
    name: "BTC Dominance",
    value: "52.4%",
    change: "-1.2%",
    trend: "down" as const,
    description: "Part de marché du Bitcoin",
  },
  {
    name: "Taux 10 ans US",
    value: "4.25%",
    change: "+0.15%",
    trend: "up" as const,
    description: "Rendement obligations 10Y",
  },
  {
    name: "Taux 2 ans US",
    value: "4.65%",
    change: "+0.08%",
    trend: "up" as const,
    description: "Rendement obligations 2Y",
  },
  {
    name: "Taux 30 ans US",
    value: "4.45%",
    change: "+0.12%",
    trend: "up" as const,
    description: "Rendement obligations 30Y",
  },
  { name: "DXY (Dollar)", value: "103.5", change: "-0.5%", trend: "down" as const, description: "Indice du dollar US" },
  { name: "S&P 500", value: "4,567", change: "+1.2%", trend: "up" as const, description: "Indice actions US" },
  { name: "NASDAQ", value: "14,234", change: "+1.8%", trend: "up" as const, description: "Indice tech US" },
  { name: "CAC 40", value: "7,456", change: "+0.8%", trend: "up" as const, description: "Indice actions France" },
  { name: "CPI US", value: "3.2%", change: "-0.1%", trend: "down" as const, description: "Inflation annuelle US" },
  { name: "CPI EU", value: "2.8%", change: "-0.2%", trend: "down" as const, description: "Inflation annuelle EU" },
  { name: "Dette/PIB US", value: "123%", change: "+0.5%", trend: "up" as const, description: "Ratio dette publique" },
  { name: "M2 Global", value: "$21.2T", change: "+2.1%", trend: "up" as const, description: "Liquidité mondiale" },
  {
    name: "Vol. Crypto",
    value: "68",
    change: "+5.2%",
    trend: "up" as const,
    description: "Volatilité implicite crypto",
  },
  {
    name: "Vol. Actions",
    value: "15.2",
    change: "+2.3%",
    trend: "up" as const,
    description: "Volatilité implicite actions",
  },
  { name: "ETH/BTC", value: "0.053", change: "+1.5%", trend: "up" as const, description: "Ratio Ethereum/Bitcoin" },
]

const MACRO_KPIS = [
  { name: "VIX", value: "15.2", change: "+2.3%", trend: "up" as const },
  { name: "BTC Dominance", value: "52.4%", change: "-1.2%", trend: "down" as const },
  { name: "Taux 10 ans US", value: "4.25%", change: "+0.15%", trend: "up" as const },
  { name: "DXY (Dollar)", value: "103.5", change: "-0.5%", trend: "down" as const },
]

const RISK_EVOLUTION_DATA = [
  { date: "25/09", volatility: 12.5, drawdown: 2.1, var: -450 },
  { date: "26/09", volatility: 13.2, drawdown: 3.5, var: -520 },
  { date: "27/09", volatility: 11.8, drawdown: 2.8, var: -480 },
  { date: "28/09", volatility: 14.1, drawdown: 4.2, var: -580 },
  { date: "29/09", volatility: 15.3, drawdown: 5.1, var: -620 },
  { date: "30/09", volatility: 13.9, drawdown: 3.9, var: -550 },
  { date: "01/10", volatility: 12.7, drawdown: 2.5, var: -490 },
  { date: "02/10", volatility: 14.5, drawdown: 4.8, var: -600 },
  { date: "03/10", volatility: 13.1, drawdown: 3.2, var: -530 },
  { date: "04/10", volatility: 11.9, drawdown: 1.8, var: -470 },
]

const DRAWDOWN_PERIODS = [
  { period: "10 jours", value: 1.8, color: "text-green-500" },
  { period: "30 jours", value: 5.2, color: "text-yellow-500" },
  { period: "90 jours", value: 12.4, color: "text-destructive" },
]

const SAMPLE_TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    date: "04/10/2024",
    type: "Achat" as const,
    asset: "BTC",
    quantity: 0.12,
    price: 56000,
    total: 6720,
    fees: 13.44,
  },
  {
    id: "2",
    date: "03/10/2024",
    type: "Achat" as const,
    asset: "ETH",
    quantity: 2.5,
    price: 3000,
    total: 7500,
    fees: 15.0,
  },
  {
    id: "3",
    date: "02/10/2024",
    type: "Vente" as const,
    asset: "SOL",
    quantity: 10,
    price: 150,
    total: 1500,
    fees: 3.0,
  },
  {
    id: "4",
    date: "01/10/2024",
    type: "Achat" as const,
    asset: "AAPL",
    quantity: 3,
    price: 175,
    total: 525,
    fees: 1.05,
  },
  {
    id: "5",
    date: "30/09/2024",
    type: "Achat" as const,
    asset: "USDT",
    quantity: 1000,
    price: 1,
    total: 1000,
    fees: 0,
  },
]

export default function DashboardPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("dashboard")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [positions, setPositions] = useState<Position[]>(INITIAL_POSITIONS)
  const [editingPosition, setEditingPosition] = useState<Position | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [riskTolerance, setRiskTolerance] = useState("moderate")
  const [currency, setCurrency] = useState("EUR")
  const [correlationAsset1, setCorrelationAsset1] = useState("BTC")
  const [correlationAsset2, setCorrelationAsset2] = useState("ETH")
  const [timeUnit, setTimeUnit] = React.useState<"daily" | "weekly" | "monthly" | "yearly">("daily")

  const [selectedInsightAsset, setSelectedInsightAsset] = useState<string>(positions[0]?.name || "BTC")
  const [insightTimeHorizon, setInsightTimeHorizon] = useState<"short" | "medium" | "long">("medium")

  const [showLogoutDialog, setShowLogoutDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const totalValue = positions.reduce((sum, pos) => sum + pos.value, 0)

  const allocationByType = [
    { name: "Crypto", value: positions.filter((p) => p.type === "crypto").reduce((sum, p) => sum + p.value, 0) },
    { name: "Actions", value: positions.filter((p) => p.type === "action").reduce((sum, p) => sum + p.value, 0) },
    {
      name: "Stablecoins",
      value: positions.filter((p) => p.type === "stablecoin").reduce((sum, p) => sum + p.value, 0),
    },
    {
      name: "Immobilier",
      value: positions.filter((p) => p.type === "immobilier").reduce((sum, p) => sum + p.value, 0),
    },
    {
      name: "Montre de luxe",
      value: positions.filter((p) => p.type === "montre").reduce((sum, p) => sum + p.value, 0),
    },
    {
      name: "Collection",
      value: positions.filter((p) => p.type === "collection").reduce((sum, p) => sum + p.value, 0),
    },
    { name: "Autre", value: positions.filter((p) => p.type === "autre").reduce((sum, p) => sum + p.value, 0) },
  ].filter((item) => item.value > 0)

  const COLORS = ["#3b82f6", "#2563eb", "#1e40af"]

  const handleAddPosition = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newPosition: Position = {
      id: Date.now().toString(),
      name: (formData.get("name") as string).toUpperCase(),
      type: formData.get("type") as
        | "crypto"
        | "action"
        | "stablecoin"
        | "immobilier"
        | "montre"
        | "collection"
        | "autre",
      quantity: Number.parseFloat(formData.get("quantity") as string),
      price: Number.parseFloat(formData.get("price") as string),
      value: Number.parseFloat(formData.get("quantity") as string) * Number.parseFloat(formData.get("price") as string),
    }
    setPositions([...positions, newPosition])
    setIsAddDialogOpen(false)
  }

  const handleEditPosition = (id: string) => (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    setPositions(
      positions.map((p) =>
        p.id === id
          ? {
              ...p,
              name: (formData.get("name") as string).toUpperCase(),
              type: formData.get("type") as
                | "crypto"
                | "action"
                | "stablecoin"
                | "immobilier"
                | "montre"
                | "collection"
                | "autre",
              quantity: Number.parseFloat(formData.get("quantity") as string),
              price: Number.parseFloat(formData.get("price") as string),
              value:
                Number.parseFloat(formData.get("quantity") as string) *
                Number.parseFloat(formData.get("price") as string),
            }
          : p,
      ),
    )
    setIsEditDialogOpen(false)
    setEditingPosition(null)
  }

  const handleDeletePosition = (id: string) => {
    setPositions(positions.filter((p) => p.id !== id))
  }

  const calculateVolatility = () => {
    const returns = PERFORMANCE_DATA.slice(1).map(
      (d, i) => (d.value - PERFORMANCE_DATA[i].value) / PERFORMANCE_DATA[i].value,
    )
    const avgReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length
    return (Math.sqrt(variance) * 100).toFixed(2)
  }

  const calculateMaxDrawdown = () => {
    let maxDrawdown = 0
    let peak = PERFORMANCE_DATA[0].value
    PERFORMANCE_DATA.forEach((d) => {
      if (d.value > peak) peak = d.value
      const drawdown = ((peak - d.value) / peak) * 100
      if (drawdown > maxDrawdown) maxDrawdown = drawdown
    })
    return maxDrawdown.toFixed(2)
  }

  const calculateDiversification = () => {
    const typeCount = new Set(positions.map((p) => p.type)).size
    const positionCount = positions.length
    return ((typeCount / 3) * 0.5 + (Math.min(positionCount, 10) / 10) * 0.5) * 100
  }

  const calculateVaR = () => {
    // Simple VaR calculation (95% confidence)
    const returns = PERFORMANCE_DATA.slice(1).map(
      (d, i) => (d.value - PERFORMANCE_DATA[i].value) / PERFORMANCE_DATA[i].value,
    )
    returns.sort((a, b) => a - b)
    const varIndex = Math.floor(returns.length * 0.05)
    return (returns[varIndex] * totalValue).toFixed(2)
  }

  const calculateAssetVolatility = (assetName: string, timeUnit: string) => {
    const data = generateAssetHistoricalData(assetName, timeUnit)
    const returns = data.slice(1).map((d, i) => (d.price - data[i].price) / data[i].price)
    const avgReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length
    const volatility = Math.sqrt(variance) * 100

    // Annualize based on time unit
    const annualizationFactor =
      timeUnit === "daily"
        ? Math.sqrt(252)
        : timeUnit === "weekly"
          ? Math.sqrt(52)
          : timeUnit === "monthly"
            ? Math.sqrt(12)
            : 1
    return volatility * annualizationFactor
  }

  const calculateAnnualizedVolatility = () => {
    const dailyVol = Number.parseFloat(calculateVolatility())
    return (dailyVol * Math.sqrt(252)).toFixed(2) // Annualized (252 trading days)
  }

  const calculateDrawdownForPeriod = (days: number) => {
    const periodData = PERFORMANCE_DATA.slice(-days)
    let maxDrawdown = 0
    let peak = periodData[0].value
    periodData.forEach((d) => {
      if (d.value > peak) peak = d.value
      const drawdown = ((peak - d.value) / peak) * 100
      if (drawdown > maxDrawdown) maxDrawdown = drawdown
    })
    return maxDrawdown.toFixed(2)
  }

  const calculateParametricVaR = () => {
    const volatility = Number.parseFloat(calculateVolatility()) / 100
    const zScore = 1.645 // 95% confidence
    const var95 = totalValue * volatility * zScore
    return var95.toFixed(2)
  }

  const calculateHistoricalVaR = () => {
    const returns = PERFORMANCE_DATA.slice(1).map(
      (d, i) => (d.value - PERFORMANCE_DATA[i].value) / PERFORMANCE_DATA[i].value,
    )
    returns.sort((a, b) => a - b)
    const varIndex = Math.floor(returns.length * 0.05)
    return Math.abs(returns[varIndex] * totalValue).toFixed(2)
  }

  const calculateAssetBeta = (assetName: string, benchmark: string) => {
    // Simulated beta calculation
    const betas: Record<string, Record<string, number>> = {
      BTC: { "S&P500": 0.45, "BTC Dominance": 1.0 },
      ETH: { "S&P500": 0.52, "BTC Dominance": 1.35 },
      AAPL: { "S&P500": 1.18, "BTC Dominance": 0.12 },
      USDT: { "S&P500": 0.02, "BTC Dominance": 0.01 },
    }
    return betas[assetName]?.[benchmark] || 0.5
  }

  const calculateSharpeRatio = () => {
    const returns = PERFORMANCE_DATA.slice(1).map(
      (d, i) => (d.value - PERFORMANCE_DATA[i].value) / PERFORMANCE_DATA[i].value,
    )
    const avgReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length
    const stdDev = Math.sqrt(returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length)
    const riskFreeRate = 0.04 / 252 // 4% annual risk-free rate, daily
    const sharpe = (avgReturn - riskFreeRate) / stdDev
    return (sharpe * Math.sqrt(252)).toFixed(2) // Annualized
  }

  const calculateSortinoRatio = () => {
    const returns = PERFORMANCE_DATA.slice(1).map(
      (d, i) => (d.value - PERFORMANCE_DATA[i].value) / PERFORMANCE_DATA[i].value,
    )
    const avgReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length
    const negativeReturns = returns.filter((r) => r < 0)
    const downsideDeviation = Math.sqrt(
      negativeReturns.reduce((sum, r) => sum + Math.pow(r, 2), 0) / negativeReturns.length,
    )
    const riskFreeRate = 0.04 / 252
    const sortino = (avgReturn - riskFreeRate) / downsideDeviation
    return (sortino * Math.sqrt(252)).toFixed(2) // Annualized
  }

  const calculateDynamicCorrelation = (asset1: string, asset2: string) => {
    // Simulated correlation matrix
    const correlations: Record<string, Record<string, number>> = {
      BTC: { BTC: 1.0, ETH: 0.85, AAPL: 0.32, USDT: 0.05 },
      ETH: { BTC: 0.85, ETH: 1.0, AAPL: 0.28, USDT: 0.03 },
      AAPL: { BTC: 0.32, ETH: 0.28, AAPL: 1.0, USDT: 0.02 },
      USDT: { BTC: 0.05, ETH: 0.03, AAPL: 0.02, USDT: 1.0 },
    }
    return correlations[asset1]?.[asset2] || 0.5
  }

  const generateAssetHistoricalData = (assetName: string, timeUnit: string) => {
    // Placeholder data - ready for API integration
    const dataPoints = timeUnit === "daily" ? 30 : timeUnit === "weekly" ? 52 : timeUnit === "monthly" ? 24 : 10
    const basePrice = 100
    const volatility = assetName.includes("BTC") || assetName.includes("ETH") ? 0.05 : 0.02

    return Array.from({ length: dataPoints }, (_, i) => {
      const trend = assetName.includes("BTC") ? 1.002 : assetName.includes("AAPL") ? 1.001 : 1.0005
      const randomWalk = Math.random() * volatility * 2 - volatility
      const price = basePrice * Math.pow(trend, i) * (1 + randomWalk)

      return {
        date:
          timeUnit === "daily"
            ? `J-${dataPoints - i}`
            : timeUnit === "weekly"
              ? `S-${dataPoints - i}`
              : timeUnit === "monthly"
                ? `M-${dataPoints - i}`
                : `A-${dataPoints - i}`,
        price: Number(price.toFixed(2)),
        volume: Math.floor(Math.random() * 1000000) + 500000,
      }
    })
  }

  const calculateAssetDrawdown = (assetName: string, timeUnit: string) => {
    const data = generateAssetHistoricalData(assetName, timeUnit)
    let maxPrice = data[0].price
    let maxDrawdown = 0

    data.forEach((d) => {
      if (d.price > maxPrice) maxPrice = d.price
      const drawdown = ((d.price - maxPrice) / maxPrice) * 100
      if (drawdown < maxDrawdown) maxDrawdown = drawdown
    })

    return maxDrawdown.toFixed(2)
  }

  const calculateAssetPerformance = (assetName: string, timeUnit: string) => {
    const data = generateAssetHistoricalData(assetName, timeUnit)
    const startPrice = data[0].price
    const endPrice = data[data.length - 1].price
    return (((endPrice - startPrice) / startPrice) * 100).toFixed(2)
  }

  const generateAssetProjections = (assetName: string) => {
    const currentPrice = 100 // Placeholder - would come from API
    const historicalReturn = Number(calculateAssetPerformance(assetName, "monthly"))

    // Simple projection based on historical returns (not financial advice)
    const shortTermReturn = historicalReturn * 0.3 // 3 months
    const mediumTermReturn = historicalReturn * 1.2 // 12 months
    const longTermReturn = historicalReturn * 3.6 // 36 months

    return {
      short: {
        period: "3 mois",
        expectedReturn: shortTermReturn.toFixed(1),
        optimistic: (shortTermReturn * 1.5).toFixed(1),
        pessimistic: (shortTermReturn * 0.5).toFixed(1),
        targetPrice: (currentPrice * (1 + shortTermReturn / 100)).toFixed(2),
      },
      medium: {
        period: "12 mois",
        expectedReturn: mediumTermReturn.toFixed(1),
        optimistic: (mediumTermReturn * 1.5).toFixed(1),
        pessimistic: (mediumTermReturn * 0.5).toFixed(1),
        targetPrice: (currentPrice * (1 + mediumTermReturn / 100)).toFixed(2),
      },
      long: {
        period: "36 mois",
        expectedReturn: longTermReturn.toFixed(1),
        optimistic: (longTermReturn * 1.5).toFixed(1),
        pessimistic: (longTermReturn * 0.5).toFixed(1),
        targetPrice: (currentPrice * (1 + longTermReturn / 100)).toFixed(2),
      },
    }
  }

  const generatePersonalizedAssetRecommendation = (assetName: string) => {
    const volatility = Number(calculateAssetVolatility(assetName, "monthly"))
    const performance = Number(calculateAssetPerformance(assetName, "monthly"))
    const drawdown = Number(calculateAssetDrawdown(assetName, "monthly"))

    let recommendation = ""
    let suitability = ""

    if (riskTolerance === "conservative") {
      if (volatility > 20) {
        recommendation =
          "Cet actif présente une volatilité élevée qui peut ne pas convenir à votre profil conservateur. Envisagez de limiter votre exposition ou d'attendre une période de stabilité."
        suitability = "Faible"
      } else {
        recommendation =
          "Cet actif présente une volatilité modérée compatible avec votre profil. Maintenez une allocation raisonnable."
        suitability = "Moyenne"
      }
    } else if (riskTolerance === "moderate") {
      if (volatility > 30) {
        recommendation =
          "Volatilité élevée. Assurez-vous que cet actif ne représente pas plus de 20-30% de votre portefeuille."
        suitability = "Moyenne"
      } else {
        recommendation =
          "Bon équilibre risque/rendement pour votre profil. Cet actif peut constituer une part significative de votre portefeuille."
        suitability = "Élevée"
      }
    } else {
      if (performance > 10) {
        recommendation =
          "Excellent potentiel de croissance aligné avec votre profil agressif. Vous pouvez augmenter votre exposition."
        suitability = "Élevée"
      } else {
        recommendation =
          "Performance modérée. Pour un profil agressif, envisagez des actifs avec un potentiel de croissance plus élevé."
        suitability = "Moyenne"
      }
    }

    return { recommendation, suitability }
  }

  const generateEnhancedAIInsights = () => {
    const cryptoAllocation = ((allocationByType.find((a) => a.name === "Crypto")?.value || 0) / totalValue) * 100
    const stockAllocation = ((allocationByType.find((a) => a.name === "Actions")?.value || 0) / totalValue) * 100
    const stablecoinAllocation =
      ((allocationByType.find((a) => a.name === "Stablecoins")?.value || 0) / totalValue) * 100
    const volatility = Number.parseFloat(calculateVolatility())
    const sharpe = Number.parseFloat(calculateSharpeRatio())

    const insights = []

    // Profile-based insights
    if (riskTolerance === "conservative" && cryptoAllocation > 40) {
      insights.push({
        type: "warning" as const,
        title: "Allocation crypto élevée pour profil conservateur",
        message:
          "Votre profil est conservateur mais votre allocation crypto est de " +
          cryptoAllocation.toFixed(1) +
          "%. Envisagez de réduire à 20-30% et d'augmenter les obligations ou stablecoins pour mieux correspondre à votre tolérance au risque.",
      })
    } else if (riskTolerance === "aggressive" && cryptoAllocation < 30) {
      insights.push({
        type: "info" as const,
        title: "Allocation crypto conservatrice pour profil agressif",
        message:
          "Votre profil est agressif mais votre allocation crypto est seulement de " +
          cryptoAllocation.toFixed(1) +
          "%. Vous pourriez augmenter votre exposition aux actifs de croissance pour maximiser les rendements potentiels.",
      })
    }

    // Correlation-based insights
    const btcEthCorrelation = calculateDynamicCorrelation("BTC", "ETH")
    if (btcEthCorrelation > 0.8 && cryptoAllocation > 50) {
      insights.push({
        type: "warning" as const,
        title: "Corrélation élevée entre BTC et ETH",
        message:
          "BTC et ETH ont une corrélation de " +
          btcEthCorrelation.toFixed(2) +
          ", ce qui réduit les bénéfices de la diversification. Envisagez d'ajouter des actifs non corrélés comme des actions ou des obligations.",
      })
    }

    // Sharpe ratio insights
    if (sharpe < 1.0) {
      insights.push({
        type: "warning" as const,
        title: "Ratio de Sharpe faible",
        message:
          "Votre ratio de Sharpe est de " +
          sharpe +
          ", indiquant un rendement ajusté au risque sous-optimal. Envisagez de rééquilibrer vers des actifs avec de meilleurs rendements ajustés au risque.",
      })
    } else if (sharpe > 2.0) {
      insights.push({
        type: "success" as const,
        title: "Excellent ratio de Sharpe",
        message:
          "Votre ratio de Sharpe de " +
          sharpe +
          " indique un excellent rendement ajusté au risque. Continuez à surveiller et à maintenir cette performance.",
      })
    }

    // Scenario simulation
    const btcPosition = positions.find((p) => p.name === "BTC")
    const aaplPosition = positions.find((p) => p.name === "AAPL")
    if (btcPosition && aaplPosition) {
      const btcImpact = btcPosition.value * -0.1 // -10% BTC
      const aaplImpact = aaplPosition.value * 0.05 // +5% AAPL
      const netImpact = btcImpact + aaplImpact
      insights.push({
        type: "info" as const,
        title: "Simulation de scénario",
        message:
          "Si BTC baisse de 10% et AAPL monte de 5%, votre portefeuille " +
          (netImpact > 0 ? "gagnerait" : "perdrait") +
          " environ " +
          Math.abs(netImpact).toFixed(2) +
          " € (" +
          ((netImpact / totalValue) * 100).toFixed(2) +
          "%).",
      })
    }

    // Macro-integrated insights
    const vix = Number.parseFloat(EXTENDED_MACRO_KPIS.find((k) => k.name === "VIX")?.value || "15")
    if (vix > 20 && volatility > 15) {
      insights.push({
        type: "warning" as const,
        title: "Volatilité élevée du marché et du portefeuille",
        message:
          "Le VIX est à " +
          vix +
          " et votre volatilité de portefeuille est de " +
          volatility.toFixed(1) +
          "%. Envisagez d'augmenter votre allocation en stablecoins ou obligations pour réduire le risque pendant cette période d'incertitude.",
      })
    }

    // Diversification insights
    if (positions.length < 5) {
      insights.push({
        type: "warning" as const,
        title: "Diversification limitée",
        message:
          "Vous avez seulement " +
          positions.length +
          " positions. Envisagez d'ajouter plus d'actifs dans différentes classes pour améliorer la diversification et réduire le risque de concentration.",
      })
    }

    return insights
  }

  const generateAIInsights = () => {
    const cryptoAllocation = ((allocationByType.find((a) => a.name === "Crypto")?.value || 0) / totalValue) * 100
    const stockAllocation = ((allocationByType.find((a) => a.name === "Actions")?.value || 0) / totalValue) * 100
    const stablecoinAllocation =
      ((allocationByType.find((a) => a.name === "Stablecoins")?.value || 0) / totalValue) * 100

    const insights = []

    if (cryptoAllocation > 60) {
      insights.push({
        type: "warning" as const,
        title: "Concentration élevée en crypto",
        message:
          "Votre portefeuille est fortement orienté vers les cryptomonnaies. Envisagez de diversifier vers des actions traditionnelles pour réduire la volatilité.",
      })
    } else if (cryptoAllocation < 20) {
      insights.push({
        type: "info" as const,
        title: "Allocation crypto conservatrice",
        message:
          "Votre allocation en crypto est conservatrice. Si vous avez une tolérance au risque plus élevée, envisagez d'augmenter votre exposition aux actifs numériques.",
      })
    } else {
      insights.push({
        type: "success" as const,
        title: "Allocation crypto équilibrée",
        message: "Votre allocation en crypto semble équilibrée pour un portefeuille moderne.",
      })
    }

    if (stablecoinAllocation > 30) {
      insights.push({
        type: "info" as const,
        title: "Allocation élevée en stablecoins",
        message:
          "Allocation élevée en stablecoins détectée. Bien que cela apporte de la stabilité, envisagez de déployer une partie du capital vers des actifs de croissance.",
      })
    }

    if (positions.length < 5) {
      insights.push({
        type: "warning" as const,
        title: "Diversification limitée",
        message:
          "Votre portefeuille a une diversification limitée. Envisagez d'ajouter plus de positions dans différentes classes d'actifs.",
      })
    } else if (positions.length > 15) {
      insights.push({
        type: "info" as const,
        title: "Portefeuille bien diversifié",
        message:
          "Vous avez un portefeuille bien diversifié. Surveillez la sur-diversification qui pourrait diluer les rendements.",
      })
    }

    const volatility = Number.parseFloat(calculateVolatility())
    if (volatility > 15) {
      insights.push({
        type: "warning" as const,
        title: "Volatilité élevée",
        message:
          "La volatilité du portefeuille est élevée. Envisagez un rééquilibrage vers des actifs plus stables si cela dépasse votre tolérance au risque.",
      })
    } else {
      insights.push({
        type: "success" as const,
        title: "Volatilité maîtrisée",
        message:
          "La volatilité du portefeuille est dans des limites raisonnables pour une stratégie d'investissement équilibrée.",
      })
    }

    return insights
  }

  const handleLogout = () => {
    // Placeholder for actual logout logic
    console.log("Logging out...")
    setShowLogoutDialog(false)
    // router.push('/login'); // Example navigation
  }

  const handleDeleteAccount = () => {
    // Placeholder for actual account deletion logic
    console.log("Deleting account...")
    setShowDeleteDialog(false)
    // router.push('/signup'); // Example navigation
  }

  const NavigationContent = () => (
    <>
      <nav className="flex-1 p-4 space-y-2">
        <Button
          variant={activeTab === "dashboard" ? "default" : "ghost"}
          className={`w-full justify-start transition-smooth ${activeTab === "dashboard" ? "bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground shadow-md" : "hover:bg-sidebar-accent text-sidebar-foreground"}`}
          onClick={() => {
            setActiveTab("dashboard")
            setMobileMenuOpen(false)
          }}
        >
          <LayoutDashboard className="mr-2 h-4 w-4" />
          Tableau de bord
        </Button>
        <Button
          variant={activeTab === "portfolio" ? "default" : "ghost"}
          className={`w-full justify-start transition-smooth ${activeTab === "portfolio" ? "bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground shadow-md" : "hover:bg-sidebar-accent text-sidebar-foreground"}`}
          onClick={() => {
            setActiveTab("portfolio")
            setMobileMenuOpen(false)
          }}
        >
          <Briefcase className="mr-2 h-4 w-4" />
          Portefeuille
        </Button>
        <Button
          variant={activeTab === "risk" ? "default" : "ghost"}
          className={`w-full justify-start transition-smooth ${activeTab === "risk" ? "bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground shadow-md" : "hover:bg-sidebar-accent text-sidebar-foreground"}`}
          onClick={() => {
            setActiveTab("risk")
            setMobileMenuOpen(false)
          }}
        >
          <Shield className="mr-2 h-4 w-4" />
          Analyse du risque
        </Button>
        <Button
          variant={activeTab === "macro" ? "default" : "ghost"}
          className={`w-full justify-start transition-smooth ${activeTab === "macro" ? "bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground shadow-md" : "hover:bg-sidebar-accent text-sidebar-foreground"}`}
          onClick={() => {
            setActiveTab("macro")
            setMobileMenuOpen(false)
          }}
        >
          <Globe className="mr-2 h-4 w-4" />
          Macro & Marchés
        </Button>
        <Button
          variant={activeTab === "insights" ? "default" : "ghost"}
          className={`w-full justify-start transition-smooth ${activeTab === "insights" ? "bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground shadow-md" : "hover:bg-sidebar-accent text-sidebar-foreground"}`}
          onClick={() => {
            setActiveTab("insights")
            setMobileMenuOpen(false)
          }}
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Insights IA
        </Button>
        <Button
          variant={activeTab === "transactions" ? "default" : "ghost"}
          className={`w-full justify-start transition-smooth ${activeTab === "transactions" ? "bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground shadow-md" : "hover:bg-sidebar-accent text-sidebar-foreground"}`}
          onClick={() => {
            setActiveTab("transactions")
            setMobileMenuOpen(false)
          }}
        >
          <Receipt className="mr-2 h-4 w-4" />
          Transactions & Historique
        </Button>
        <Button
          variant={activeTab === "settings" ? "default" : "ghost"}
          className={`w-full justify-start transition-smooth ${activeTab === "settings" ? "bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground shadow-md" : "hover:bg-sidebar-accent text-sidebar-foreground"}`}
          onClick={() => {
            setActiveTab("settings")
            setMobileMenuOpen(false)
          }}
        >
          <Settings className="mr-2 h-4 w-4" />
          Paramètres
        </Button>
        <Button
          variant={activeTab === "account" ? "default" : "ghost"}
          className={`w-full justify-start transition-smooth ${activeTab === "account" ? "bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground shadow-md" : "hover:bg-sidebar-accent text-sidebar-foreground"}`}
          onClick={() => {
            setActiveTab("account")
            setMobileMenuOpen(false)
          }}
        >
          <User className="mr-2 h-4 w-4" />
          Mon compte
        </Button>
      </nav>

      <div className="p-4 border-t border-sidebar-border space-y-2">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-sm text-sidebar-foreground">Thème</span>
          <ThemeToggle />
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start hover:bg-destructive/10 text-destructive transition-smooth"
          onClick={() => setShowLogoutDialog(true)}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Se déconnecter
        </Button>
      </div>
    </>
  )

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-950">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 border-r border-border bg-gradient-to-b from-blue-600 via-blue-700 to-blue-900 dark:from-blue-950 dark:via-slate-900 dark:to-slate-950 text-white flex flex-col shadow-xl">
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="AtlasPro Logo" width={40} height={40} className="object-contain" />
            <div>
              <h1 className="text-lg text-sidebar-foreground font-semibold">AtlasPro</h1>
              <p className="text-xs text-sidebar-foreground/60">Smart Success</p>
            </div>
          </div>
        </div>

        <NavigationContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="lg:hidden sticky top-0 z-10 bg-background/80 backdrop-blur-xl border-b border-border px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="AtlasPro Logo" width={32} height={32} className="object-contain" />
            <h1 className="text-lg font-bold">AtlasPro</h1>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0 bg-gradient-sidebar">
                <div className="p-6 border-b border-sidebar-border">
                  <div className="flex items-center gap-3">
                    <Image src="/logo.png" alt="AtlasPro Logo" width={40} height={40} className="object-contain" />
                    <div>
                      <h1 className="text-lg font-bold text-sidebar-foreground">AtlasPro</h1>
                      <p className="text-xs text-sidebar-foreground/60">Smart Success</p>
                    </div>
                  </div>
                </div>
                <NavigationContent />
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="p-6 space-y-8 animate-fade-in">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground">Tableau de bord</h2>
                <p className="text-muted-foreground">Vue d'ensemble de votre portefeuille et alertes importantes</p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <Card className="border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Valeur totale du portefeuille
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                      {totalValue.toFixed(2)} €
                    </div>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-1 font-medium">
                      +{(((totalValue - 10000) / 10000) * 100).toFixed(1)}% depuis le début
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Diversification</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">{allocationByType.length}</div>
                    <p className="text-xs text-muted-foreground mt-1">types d'actifs</p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Stablecoins</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">
                      {(
                        ((allocationByType.find((a) => a.name === "Stablecoins")?.value || 0) / totalValue) *
                        100
                      ).toFixed(1)}
                      %
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">du portefeuille</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/50 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground text-lg">Répartition par type d'actifs</CardTitle>
                    <CardDescription className="text-xs">Distribution de votre portefeuille</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={280}>
                      <PieChart>
                        <Pie
                          data={allocationByType}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {allocationByType.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--popover))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                            color: "hsl(var(--popover-foreground))",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground flex items-center gap-2 text-lg">
                      <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      Alertes et notifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-3 border border-border rounded-lg hover:border-green-500/50 transition-all duration-300">
                        <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Performance positive</p>
                          <p className="text-xs text-muted-foreground">
                            Votre portefeuille a augmenté de {(((totalValue - 10000) / 10000) * 100).toFixed(1)}% ce
                            mois-ci
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 border border-border rounded-lg hover:border-blue-500/50 transition-all duration-300">
                        <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Nouveau insight disponible</p>
                          <p className="text-xs text-muted-foreground">
                            Consultez l'onglet Insights IA pour des recommandations personnalisées
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 border border-border rounded-lg hover:border-amber-500/50 transition-all duration-300">
                        <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Volatilité élevée</p>
                          <p className="text-xs text-muted-foreground">
                            Le VIX est en hausse, surveillez vos positions risquées
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Portfolio Tab */}
          {activeTab === "portfolio" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">Mon portefeuille</h2>
                  <p className="text-muted-foreground">Gérez vos positions et analysez vos performances</p>
                </div>
                <Button className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-md">
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter un actif
                </Button>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm hover:shadow-md transition-smooth">
                  <CardHeader>
                    <CardTitle className="text-foreground">Valeur totale</CardTitle>
                    <CardDescription>
                      Période:{" "}
                      {timeUnit === "daily"
                        ? "Aujourd'hui"
                        : timeUnit === "weekly"
                          ? "Cette semaine"
                          : timeUnit === "monthly"
                            ? "Ce mois"
                            : "Cette année"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                      {totalValue.toFixed(2)} €
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      P&L:{" "}
                      <span className="text-green-600 dark:text-green-400 font-medium">
                        +{(totalValue - 10000).toFixed(2)} €
                      </span>{" "}
                      (+
                      {(((totalValue - 10000) / 10000) * 100).toFixed(1)}%)
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm hover:shadow-md transition-smooth">
                  <CardHeader>
                    <CardTitle className="text-foreground">Allocation par type</CardTitle>
                    <CardDescription className="text-xs">Répartition de vos actifs</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={220}>
                      <PieChart>
                        <Pie
                          data={allocationByType}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={85}
                          innerRadius={50}
                          fill="#8884d8"
                          dataKey="value"
                          strokeWidth={2}
                          stroke="hsl(var(--background))"
                        >
                          {allocationByType.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={
                                ["#3b82f6", "#60a5fa", "#93c5fd", "#2563eb", "#1d4ed8", "#1e40af", "#1e3a8a"][index % 7]
                              }
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--popover))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "12px",
                            color: "hsl(var(--popover-foreground))",
                            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Mes positions</CardTitle>
                  <CardDescription>Liste complète de vos actifs avec actions rapides</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {positions.map((position) => (
                      <div
                        key={position.id}
                        className="flex items-center justify-between p-4 border border-border/50 rounded-xl hover:bg-blue-50/50 dark:hover:bg-blue-950/10 hover:border-blue-300 dark:hover:border-blue-800 hover:shadow-sm transition-smooth"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <div>
                              <h3 className="font-semibold text-foreground">{position.name}</h3>
                              <p className="text-sm text-muted-foreground capitalize">{position.type}</p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right mr-4">
                          <p className="font-semibold text-foreground">{position.value.toFixed(2)} €</p>
                          <p className="text-sm text-muted-foreground">
                            {position.quantity} × {position.price.toFixed(2)} €
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="hover:bg-blue-50 dark:hover:bg-blue-950/20 hover:border-blue-400 dark:hover:border-blue-700 bg-transparent transition-smooth"
                            onClick={() => {
                              setEditingPosition(position)
                              setIsEditDialogOpen(true)
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="icon"
                                className="hover:bg-red-50 dark:hover:bg-red-950/20 hover:border-red-400 dark:hover:border-red-700 bg-transparent transition-smooth"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Supprimer cette position ?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Êtes-vous sûr de vouloir supprimer {position.name} de votre portefeuille ? Cette
                                  action est irréversible.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Annuler</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDeletePosition(position.id)}
                                  className="bg-destructive hover:bg-destructive/90"
                                >
                                  Supprimer
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Risk Tab */}
          {activeTab === "risk" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground">Analyse du risque</h2>
                <p className="text-muted-foreground">
                  Analyse complète des risques: volatilité, drawdown, corrélation, VaR, beta, Sharpe et Sortino
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-border/50 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground">Volatilité annualisée</CardTitle>
                    <CardDescription>Portefeuille global</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">{calculateAnnualizedVolatility()}%</div>
                    <p className="text-xs text-muted-foreground mt-1">Base 252 jours de trading</p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground">Ratio de Sharpe</CardTitle>
                    <CardDescription>Rendement ajusté au risque</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                      {calculateSharpeRatio()}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {Number.parseFloat(calculateSharpeRatio()) > 2
                        ? "Excellent"
                        : Number.parseFloat(calculateSharpeRatio()) > 1
                          ? "Bon"
                          : "À améliorer"}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground">Ratio de Sortino</CardTitle>
                    <CardDescription>Rendement vs risque baissier</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                      {calculateSortinoRatio()}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Focus sur le risque de baisse</p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Score de diversification
                    </CardTitle>
                    <CardDescription>Niveau de diversification</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                      {calculateDiversification().toFixed(0)}%
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {calculateDiversification() > 70
                        ? "Excellent"
                        : calculateDiversification() > 40
                          ? "Bon"
                          : "À améliorer"}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Analyse du drawdown par période</CardTitle>
                  <CardDescription>Baisse maximale pic-creux sur différentes périodes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3">
                    {DRAWDOWN_PERIODS.map((period) => (
                      <div key={period.period} className="p-4 bg-muted/50 rounded-lg border border-border">
                        <p className="text-sm text-muted-foreground mb-1">{period.period}</p>
                        <p className={`text-2xl font-bold ${period.color}`}>-{period.value}%</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground">VaR paramétrique (95%)</CardTitle>
                    <CardDescription>Basé sur la distribution normale</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-destructive">{calculateParametricVaR()} €</div>
                    <p className="text-xs text-muted-foreground mt-1">Perte potentielle maximale (1 jour)</p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground">VaR historique (95%)</CardTitle>
                    <CardDescription>Basé sur les données historiques</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-destructive">{calculateHistoricalVaR()} €</div>
                    <p className="text-xs text-muted-foreground mt-1">Perte potentielle maximale (1 jour)</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Volatilité annualisée par actif</CardTitle>
                  <CardDescription>Risque individuel de chaque position</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {positions.map((position) => (
                      <div key={position.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-foreground">{position.name}</span>
                          <span className="text-xs text-muted-foreground capitalize">{position.type}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-bold text-foreground">
                            {calculateAssetVolatility(position.name, "daily").toFixed(1)}%
                          </span>
                          <p className="text-xs text-muted-foreground">
                            {calculateAssetVolatility(position.name, "daily") > 60
                              ? "Très élevée"
                              : calculateAssetVolatility(position.name, "daily") > 30
                                ? "Élevée"
                                : calculateAssetVolatility(position.name, "daily") > 15
                                  ? "Modérée"
                                  : "Faible"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Beta par actif vs benchmarks</CardTitle>
                  <CardDescription>Sensibilité de chaque actif aux indices de référence</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {positions.map((position) => (
                      <div key={position.id} className="space-y-2">
                        <h4 className="font-semibold text-foreground">{position.name}</h4>
                        <div className="grid gap-2 md:grid-cols-2">
                          <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                            <span className="text-sm text-muted-foreground">vs S&P 500</span>
                            <span className="text-sm font-semibold text-foreground">
                              β = {calculateAssetBeta(position.name, "S&P500").toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-muted/30 rounded">
                            <span className="text-sm text-muted-foreground">vs BTC Dominance</span>
                            <span className="text-sm font-semibold text-foreground">
                              β = {calculateAssetBeta(position.name, "BTC Dominance").toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    β {">"} 1: Plus volatil que le benchmark | β = 1: Même volatilité | β {"<"} 1: Moins volatil
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Corrélation dynamique des actifs</CardTitle>
                  <CardDescription>Sélectionnez deux actifs pour voir leur corrélation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <Label htmlFor="asset1">Premier actif</Label>
                        <Select value={correlationAsset1} onValueChange={setCorrelationAsset1}>
                          <SelectTrigger id="asset1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {positions.map((p) => (
                              <SelectItem key={p.id} value={p.name}>
                                {p.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="asset2">Deuxième actif</Label>
                        <Select value={correlationAsset2} onValueChange={setCorrelationAsset2}>
                          <SelectTrigger id="asset2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {positions.map((p) => (
                              <SelectItem key={p.id} value={p.name}>
                                {p.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="p-6 bg-primary/5 rounded-lg border border-primary/20 text-center">
                      <p className="text-sm text-muted-foreground mb-2">
                        Corrélation entre {correlationAsset1} et {correlationAsset2}
                      </p>
                      <p className="text-4xl font-bold text-primary">
                        {calculateDynamicCorrelation(correlationAsset1, correlationAsset2).toFixed(2)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {calculateDynamicCorrelation(correlationAsset1, correlationAsset2) > 0.7
                          ? "Corrélation élevée - Diversification limitée"
                          : calculateDynamicCorrelation(correlationAsset1, correlationAsset2) > 0.3
                            ? "Corrélation modérée"
                            : "Corrélation faible - Bonne diversification"}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-foreground">Toutes les corrélations:</p>
                      {positions.map((p1, i) =>
                        positions.slice(i + 1).map((p2) => (
                          <div
                            key={`${p1.id}-${p2.id}`}
                            className="flex items-center justify-between p-2 bg-muted/50 rounded"
                          >
                            <span className="text-sm text-foreground">
                              {p1.name} ↔ {p2.name}
                            </span>
                            <span className="text-sm font-semibold text-muted-foreground">
                              {calculateDynamicCorrelation(p1.name, p2.name).toFixed(2)}
                            </span>
                          </div>
                        )),
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Évolution du risque</CardTitle>
                  <CardDescription>Volatilité et drawdown sur les 10 derniers jours</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={RISK_EVOLUTION_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--popover))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                          color: "hsl(var(--popover-foreground))",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="volatility"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        name="Volatilité (%)"
                      />
                      <Line type="monotone" dataKey="drawdown" stroke="#ef4444" strokeWidth={2} name="Drawdown (%)" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Évolution de la VaR</CardTitle>
                  <CardDescription>Value at Risk (95%) sur les 10 derniers jours</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={RISK_EVOLUTION_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--popover))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                          color: "hsl(var(--popover-foreground))",
                        }}
                      />
                      <Bar dataKey="var" fill="#ef4444" name="VaR (€)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Macro/KPIs Tab */}
          {activeTab === "macro" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Macro & Marchés
                </h2>
                <p className="text-muted-foreground">
                  Indicateurs essentiels pour comprendre le contexte de marché - Analyse Aladdin
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">VIX (Volatilité)</CardTitle>
                    <CardDescription className="text-xs">Indice de peur du marché</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-foreground">18.5</div>
                      <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 font-medium">
                        <TrendingDown className="h-3 w-3" />
                        -2.1%
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">S&P 500</CardTitle>
                    <CardDescription className="text-xs">Indice actions US</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-foreground">5,247</div>
                      <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 font-medium">
                        <TrendingUp className="h-3 w-3" />
                        +0.8%
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Taux 10 ans US</CardTitle>
                    <CardDescription className="text-xs">Rendement obligataire</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-foreground">4.35%</div>
                      <div className="flex items-center gap-1 text-xs text-red-500 font-medium">
                        <TrendingUp className="h-3 w-3" />
                        +0.05%
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">BTC Dominance</CardTitle>
                    <CardDescription className="text-xs">Part de marché BTC</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-foreground">52.3%</div>
                      <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 font-medium">
                        <TrendingUp className="h-3 w-3" />
                        +1.2%
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground">Contexte de risque</CardTitle>
                    <CardDescription>Analyse de l'environnement de marché</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 rounded-xl">
                        <div className="flex items-start gap-3">
                          <Target className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-foreground mb-1">Volatilité modérée</p>
                            <p className="text-sm text-muted-foreground">
                              Le VIX à 18.5 indique un environnement de risque normal. Conditions favorables pour les
                              investissements.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 rounded-xl">
                        <div className="flex items-start gap-3">
                          <Target className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-foreground mb-1">Taux élevés</p>
                            <p className="text-sm text-muted-foreground">
                              Les taux à 4.35% restent élevés, ce qui peut peser sur les actifs risqués mais soutient
                              les obligations.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground">Positionnement crypto</CardTitle>
                    <CardDescription>Analyse du marché des cryptomonnaies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 rounded-xl">
                        <div className="flex items-start gap-3">
                          <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-foreground mb-1">Dominance BTC en hausse</p>
                            <p className="text-sm text-muted-foreground">
                              La dominance BTC à 52.3% (+1.2%) suggère une rotation vers la qualité dans le marché
                              crypto.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 rounded-xl">
                        <div className="flex items-start gap-3">
                          <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-foreground mb-1">Altcoins sous pression</p>
                            <p className="text-sm text-muted-foreground">
                              La hausse de la dominance BTC indique une prudence accrue. Les altcoins pourraient
                              sous-performer.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Impact sur votre portefeuille
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-900/30">
                      <Activity className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Environnement favorable</p>
                        <p className="text-xs text-muted-foreground">
                          La volatilité modérée et la performance positive du S&P 500 créent un contexte propice pour
                          votre allocation mixte crypto/actions.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-900/30">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Attention aux taux</p>
                        <p className="text-xs text-muted-foreground">
                          Les taux élevés peuvent limiter la hausse des actifs risqués. Considérez une allocation
                          défensive si les taux continuent de monter.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "insights" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground">Insights IA</h2>
                <p className="text-muted-foreground">
                  Analyses et recommandations personnalisées par intelligence artificielle
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border/50 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground">Contexte macro</CardTitle>
                    <CardDescription>Analyse des conditions de marché actuelles</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border border-border rounded-lg hover:border-blue-500/50 transition-all duration-300">
                        <div className="flex items-start gap-3">
                          <Target className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-foreground mb-1">Taux élevés</p>
                            <p className="text-sm text-muted-foreground">
                              Les taux à 4.35% restent élevés, ce qui peut peser sur les actifs risqués mais soutient
                              les obligations.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground">Positionnement crypto</CardTitle>
                    <CardDescription>Analyse du marché des cryptomonnaies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border border-border rounded-lg hover:border-blue-500/50 transition-all duration-300">
                        <div className="flex items-start gap-3">
                          <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-foreground mb-1">Momentum positif</p>
                            <p className="text-sm text-muted-foreground">
                              Le Bitcoin montre une tendance haussière avec un support solide autour de 60k$.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Impact sur votre portefeuille
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-900/30">
                      <Activity className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Environnement favorable</p>
                        <p className="text-xs text-muted-foreground">
                          La volatilité modérée et la performance positive du S&P 500 créent un contexte propice pour
                          votre allocation mixte crypto/actions.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-900/30">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Attention aux taux</p>
                        <p className="text-xs text-muted-foreground">
                          Les taux élevés peuvent limiter la hausse des actifs risqués. Considérez une allocation
                          défensive si les taux continuent de monter.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Recommandations personnalisées</CardTitle>
                  <CardDescription>Suggestions basées sur votre profil et vos objectifs</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      {
                        type: "success",
                        title: "Diversification optimale",
                        message:
                          "Votre portefeuille est bien diversifié avec une allocation équilibrée entre crypto, actions et stablecoins.",
                      },
                      {
                        type: "info",
                        title: "Opportunité DCA",
                        message:
                          "Considérez une stratégie de Dollar Cost Averaging sur BTC et ETH pour l yksi votre prix d'entrée.",
                      },
                      {
                        type: "warning",
                        title: "Exposition aux stablecoins",
                        message:
                          "Votre allocation en stablecoins (15%) pourrait être augmentée pour plus de flexibilité en cas de correction.",
                      },
                    ].map((insight, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-xl border ${
                          insight.type === "success"
                            ? "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900/30"
                            : insight.type === "warning"
                              ? "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-900/30"
                              : "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900/30"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {insight.type === "success" ? (
                            <Sparkles className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                          ) : insight.type === "warning" ? (
                            <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                          ) : (
                            <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                          )}
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">{insight.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{insight.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Analyse IA en temps réel</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Ces insights sont générés automatiquement en analysant les conditions de marché, votre
                        allocation actuelle et vos objectifs d'investissement. Ils sont mis à jour quotidiennement.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Transactions Tab */}
          {activeTab === "transactions" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">Transactions</h2>
                  <p className="text-muted-foreground">Historique complet et analyse de vos transactions</p>
                </div>
                <Button className="bg-gradient-primary hover:opacity-90 transition-all duration-300 shadow-md">
                  <Plus className="h-4 w-4 mr-2" />
                  Nouvelle transaction
                </Button>
              </div>

              <Card className="border-blue-500/30 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Wallet className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Connexion automatique
                  </CardTitle>
                  <CardDescription>
                    Connectez votre wallet ou compte bancaire pour scanner automatiquement les frais de transaction
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-3">
                    <Button
                      variant="outline"
                      className="justify-start h-auto p-4 hover:bg-blue-100 dark:hover:bg-blue-950/30 transition-smooth bg-transparent"
                    >
                      <Wallet className="h-5 w-5 mr-3 text-blue-600 dark:text-blue-400" />
                      <div className="text-left">
                        <p className="font-medium text-foreground">Connecter un wallet crypto</p>
                        <p className="text-xs text-muted-foreground">WalletConnect, MetaMask, Coinbase Wallet</p>
                      </div>
                    </Button>
                    <Button
                      variant="outline"
                      className="justify-start h-auto p-4 hover:bg-blue-100 dark:hover:bg-blue-950/30 transition-smooth bg-transparent"
                    >
                      <LinkIcon className="h-5 w-5 mr-3 text-blue-600 dark:text-blue-400" />
                      <div className="text-left">
                        <p className="font-medium text-foreground">Connecter un compte bancaire</p>
                        <p className="text-xs text-muted-foreground">Plaid, Open Banking API</p>
                      </div>
                    </Button>
                    <div className="mt-2 p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-900/30">
                      <p className="text-xs text-muted-foreground flex items-start gap-2">
                        <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                        <span>
                          Une fois connecté, vos transactions et frais seront automatiquement importés et mis à jour en
                          temps réel.
                        </span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-3">
                <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total des transactions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">{SAMPLE_TRANSACTIONS.length}</div>
                    <p className="text-xs text-muted-foreground mt-1">Ce mois-ci</p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Frais totaux</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">
                      {SAMPLE_TRANSACTIONS.reduce((sum, t) => sum + t.fees, 0).toFixed(2)} €
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Tous les frais</p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">P&L réalisé</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">+1,200.00 €</div>
                    <p className="text-xs text-muted-foreground mt-1">Gains réalisés</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Historique des transactions</CardTitle>
                  <CardDescription>Toutes vos transactions récentes avec détails</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {SAMPLE_TRANSACTIONS.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-4 border border-border/50 rounded-lg hover:bg-blue-50/50 dark:hover:bg-blue-950/10 hover:border-blue-300 dark:hover:border-blue-800 transition-smooth"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              transaction.type === "Achat"
                                ? "bg-green-100 dark:bg-green-950/30"
                                : "bg-red-100 dark:bg-red-950/30"
                            }`}
                          >
                            {transaction.type === "Achat" ? (
                              <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                            ) : (
                              <TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-foreground">{transaction.asset}</h3>
                              <span
                                className={`text-xs px-2 py-0.5 rounded-full ${
                                  transaction.type === "Achat"
                                    ? "bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400"
                                    : "bg-red-100 dark:bg-red-950/30 text-red-700 dark:text-red-400"
                                }`}
                              >
                                {transaction.type}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {transaction.quantity} × {transaction.price.toFixed(2)} € • {transaction.date}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">{transaction.total.toFixed(2)} €</p>
                          <p className="text-xs text-muted-foreground">Frais: {transaction.fees.toFixed(2)} €</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Analyse des frais</CardTitle>
                  <CardDescription>Répartition des frais par type de transaction</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Frais d'achat</span>
                        <span className="text-sm text-muted-foreground">
                          {SAMPLE_TRANSACTIONS.filter((t) => t.type === "Achat")
                            .reduce((sum, t) => sum + t.fees, 0)
                            .toFixed(2)}{" "}
                          €
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div
                          className="bg-green-500 h-2.5 rounded-full transition-all"
                          style={{
                            width: `${(SAMPLE_TRANSACTIONS.filter((t) => t.type === "Achat").reduce((sum, t) => sum + t.fees, 0) / SAMPLE_TRANSACTIONS.reduce((sum, t) => sum + t.fees, 0)) * 100}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Frais de vente</span>
                        <span className="text-sm text-muted-foreground">
                          {SAMPLE_TRANSACTIONS.filter((t) => t.type === "Vente")
                            .reduce((sum, t) => sum + t.fees, 0)
                            .toFixed(2)}{" "}
                          €
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div
                          className="bg-red-500 h-2.5 rounded-full transition-all"
                          style={{
                            width: `${(SAMPLE_TRANSACTIONS.filter((t) => t.type === "Vente").reduce((sum, t) => sum + t.fees, 0) / SAMPLE_TRANSACTIONS.reduce((sum, t) => sum + t.fees, 0)) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground">Paramètres</h2>
                <p className="text-muted-foreground">Gérez vos préférences et paramètres de compte</p>
              </div>

              <Card className="border-border/50 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Apparence</CardTitle>
                  <CardDescription>Personnalisez l'apparence de l'application</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-foreground mb-3 block">Thème</Label>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">Changer le thème:</span>
                        <ThemeToggle />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Le thème est automatiquement sauvegardé et persistera entre les sessions
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Profil de risque
                  </CardTitle>
                  <CardDescription>
                    Définissez votre tolérance au risque pour des recommandations personnalisées
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="risk-tolerance">Tolérance au risque</Label>
                      <Select value={riskTolerance} onValueChange={setRiskTolerance}>
                        <SelectTrigger id="risk-tolerance">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="conservative">Conservateur</SelectItem>
                          <SelectItem value="moderate">Modéré</SelectItem>
                          <SelectItem value="aggressive">Agressif</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground mt-2">
                        {riskTolerance === "conservative" &&
                          "Préférence pour la stabilité et la préservation du capital"}
                        {riskTolerance === "moderate" && "Équilibre entre croissance et stabilité"}
                        {riskTolerance === "aggressive" && "Recherche de rendements élevés avec volatilité acceptée"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Globe className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Préférences régionales
                  </CardTitle>
                  <CardDescription>Devise et format d'affichage</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="currency">Devise principale</Label>
                      <Select value={currency} onValueChange={setCurrency}>
                        <SelectTrigger id="currency">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="EUR">EUR (€)</SelectItem>
                          <SelectItem value="USD">USD ($)</SelectItem>
                          <SelectItem value="GBP">GBP (£)</SelectItem>
                          <SelectItem value="CHF">CHF (Fr)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Rééquilibrage automatique</CardTitle>
                  <CardDescription>Configuration du rééquilibrage de portefeuille</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">Rééquilibrage automatique</p>
                        <p className="text-sm text-muted-foreground">
                          Rééquilibrer automatiquement selon votre allocation cible
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Désactivé
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Fonctionnalité premium - Disponible prochainement</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "account" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground">Mon compte</h2>
                <p className="text-muted-foreground">Gérez vos informations personnelles et votre compte</p>
              </div>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Informations du profil
                  </CardTitle>
                  <CardDescription>Vos informations personnelles et professionnelles</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <Label htmlFor="name">Nom complet</Label>
                        <Input id="name" defaultValue="Jean Dupont" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue="jean.dupont@example.com" />
                      </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <Label htmlFor="age">Âge</Label>
                        <Input id="age" type="number" placeholder="35" />
                      </div>
                      <div>
                        <Label htmlFor="profession">Profession</Label>
                        <Input id="profession" placeholder="ex: Ingénieur, Entrepreneur" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="income">Revenu annuel (€)</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0-30k">0 - 30,000 €</SelectItem>
                          <SelectItem value="30-60k">30,000 - 60,000 €</SelectItem>
                          <SelectItem value="60-100k">60,000 - 100,000 €</SelectItem>
                          <SelectItem value="100k+">100,000 € +</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button className="bg-gradient-primary hover:opacity-90 text-primary-foreground">
                      Enregistrer les modifications
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Objectifs d'investissement
                  </CardTitle>
                  <CardDescription>Définissez vos objectifs pour des recommandations personnalisées</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="goal">Objectif principal</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner votre objectif" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="growth">Croissance long terme</SelectItem>
                          <SelectItem value="income">Génération de revenus</SelectItem>
                          <SelectItem value="preservation">Préservation du capital</SelectItem>
                          <SelectItem value="speculation">Spéculation / Trading</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="horizon">Horizon d'investissement</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="short">Court terme ({"<"} 2 ans)</SelectItem>
                          <SelectItem value="medium">Moyen terme (2-5 ans)</SelectItem>
                          <SelectItem value="long">Long terme (5-10 ans)</SelectItem>
                          <SelectItem value="verylong">Très long terme ({">"}10 ans)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="target-return">Rendement cible annuel (%)</Label>
                      <Input id="target-return" type="number" placeholder="ex: 10" />
                    </div>
                    <div>
                      <Label htmlFor="max-drawdown">Perte maximale acceptable (%)</Label>
                      <Input id="max-drawdown" type="number" placeholder="ex: 20" />
                    </div>
                    <Button className="bg-gradient-primary hover:opacity-90 text-primary-foreground">
                      Enregistrer les objectifs
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Expérience d'investissement
                  </CardTitle>
                  <CardDescription>Aidez l'IA à mieux comprendre votre profil</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="experience">Années d'expérience en investissement</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Débutant ({"<"} 1 an)</SelectItem>
                          <SelectItem value="intermediate">Intermédiaire (1-5 ans)</SelectItem>
                          <SelectItem value="advanced">Avancé (5-10 ans)</SelectItem>
                          <SelectItem value="expert">Expert ({">"}10 ans)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="asset-classes">Classes d'actifs maîtrisées</Label>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <label className="flex items-center gap-2 p-3 border border-border rounded-lg hover:bg-primary/5 cursor-pointer">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Actions</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 border border-border rounded-lg hover:bg-primary/5 cursor-pointer">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Crypto</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 border border-border rounded-lg hover:bg-primary/5 cursor-pointer">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Immobilier</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 border border-border rounded-lg hover:bg-primary/5 cursor-pointer">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">Obligations</span>
                        </label>
                      </div>
                    </div>
                    <Button className="bg-gradient-primary hover:opacity-90 text-primary-foreground">
                      Enregistrer l'expérience
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Lock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Sécurité
                  </CardTitle>
                  <CardDescription>Gérez votre mot de passe et la sécurité du compte</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="current-password">Mot de passe actuel</Label>
                      <Input id="current-password" type="password" placeholder="••••••••" />
                    </div>
                    <div>
                      <Label htmlFor="new-password">Nouveau mot de passe</Label>
                      <Input id="new-password" type="password" placeholder="••••••••" />
                    </div>
                    <div>
                      <Label htmlFor="confirm-password">Confirmer le mot de passe</Label>
                      <Input id="confirm-password" type="password" placeholder="••••••••" />
                    </div>
                    <Button className="bg-gradient-primary hover:opacity-90 text-primary-foreground">
                      Changer le mot de passe
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <CreditCard className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Abonnement
                  </CardTitle>
                  <CardDescription>Gérez votre plan et votre facturation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gradient-primary rounded-xl shadow-glow">
                      <div>
                        <p className="font-semibold text-primary-foreground">Plan Gratuit</p>
                        <p className="text-sm text-primary-foreground/70">Accès aux fonctionnalités de base</p>
                      </div>
                      <Button variant="outline" className="bg-white text-primary hover:bg-white/90">
                        Passer à Premium
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-foreground">Fonctionnalités Premium:</p>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Intégration API temps réel (Chrono24, prix immobilier, etc.)</li>
                        <li>• Rééquilibrage automatique du portefeuille</li>
                        <li>• Alertes avancées et notifications personnalisées</li>
                        <li>• Analyses IA illimitées et approfondies</li>
                        <li>• Support prioritaire</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Download className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Données et export
                  </CardTitle>
                  <CardDescription>Exportez vos données de portefeuille</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">Exporter les transactions</p>
                        <p className="text-sm text-muted-foreground">Téléchargez toutes vos transactions en CSV</p>
                      </div>
                      <Button variant="outline" size="sm" className="hover:bg-primary/10 bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Exporter
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">Exporter le portefeuille</p>
                        <p className="text-sm text-muted-foreground">Téléchargez un snapshot de votre portefeuille</p>
                      </div>
                      <Button variant="outline" size="sm" className="hover:bg-primary/10 bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Exporter
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-destructive/50 bg-destructive/5 shadow-depth">
                <CardHeader>
                  <CardTitle className="text-destructive">Zone de danger</CardTitle>
                  <CardDescription>Actions irréversibles sur votre compte</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg bg-background">
                    <div>
                      <p className="font-medium text-foreground">Supprimer mon compte</p>
                      <p className="text-sm text-muted-foreground">
                        Suppression définitive de votre compte et de toutes vos données
                      </p>
                    </div>
                    <Button
                      variant="destructive"
                      onClick={() => setShowDeleteDialog(true)}
                      className="hover:scale-105 transition-smooth"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Supprimer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Se déconnecter</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir vous déconnecter de votre compte AtlasPro ?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogout}>Se déconnecter</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer le compte</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. Toutes vos données, positions et historique seront définitivement
              supprimés. Êtes-vous absolument sûr de vouloir supprimer votre compte ?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteAccount} className="bg-destructive hover:bg-destructive/90">
              Oui, supprimer mon compte
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
