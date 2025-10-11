"use client"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Shield,
  TrendingUp,
  Globe,
  Sparkles,
  BarChart3,
  Lock,
  CheckCircle2,
  Users,
  Zap,
  Target,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function HomePage() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gradient-bg-start to-gradient-bg-end">
      {/* Navigation */}
      <nav className="border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="AtlasPro Logo" width={40} height={40} className="object-contain" />
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  AtlasPro
                </h1>
                <p className="text-xs text-muted-foreground">Smart Success</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link href="/login">
                <Button variant="ghost" className="text-foreground hover:text-primary transition-colors">
                  Se connecter
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-105">
                  Créer un compte
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />

        <div className="container mx-auto px-6 relative">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/15 to-primary/10 border border-primary/20 text-primary text-sm font-medium backdrop-blur-sm hover:scale-105 transition-transform cursor-pointer">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>Plateforme de gestion de portefeuille professionnelle</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
              <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                Gérez votre patrimoine
              </span>
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                avec intelligence
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground text-pretty max-w-3xl mx-auto leading-relaxed">
              Plateforme professionnelle de gestion multi-actifs avec analyse des risques, insights macro et
              recommandations IA pour optimiser vos investissements.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground text-lg px-10 py-6 shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:scale-105"
                >
                  Commencer gratuitement
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-10 py-6 border-2 hover:bg-primary/5 hover:border-primary/50 transition-all bg-transparent"
                >
                  Se connecter
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  10+
                </div>
                <div className="text-sm text-muted-foreground mt-1">Classes d'actifs</div>
              </div>
              <div className="text-center border-x border-border/50">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  24/7
                </div>
                <div className="text-sm text-muted-foreground mt-1">Suivi en temps réel</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  100%
                </div>
                <div className="text-sm text-muted-foreground mt-1">Sécurisé</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 border-y border-border/40 bg-muted/20">
        <div className="container mx-auto px-6">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Conçu pour les investisseurs professionnels et particuliers
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-60">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Sécurité bancaire</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Données chiffrées</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Conformité RGPD</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Support dédié</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Target className="h-4 w-4" />
              <span>Fonctionnalités</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Une plateforme complète pour
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                vos investissements
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tous les outils professionnels dont vous avez besoin pour gérer, analyser et optimiser votre portefeuille
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {[
              {
                icon: BarChart3,
                title: "Tableau de bord centralisé",
                description:
                  "Visualisez la performance de votre portefeuille en temps réel avec des graphiques intuitifs et des métriques clés.",
                gradient: "from-blue-500/10 to-cyan-500/10",
              },
              {
                icon: TrendingUp,
                title: "Gestion multi-actifs",
                description:
                  "Suivez crypto, actions, ETF, immobilier, montres de luxe et plus encore. Allocation automatique par type d'actif.",
                gradient: "from-primary/10 to-blue-500/10",
              },
              {
                icon: Shield,
                title: "Analyse des risques avancée",
                description:
                  "Volatilité, drawdown, VaR, corrélations, Sharpe ratio et métriques professionnelles pour comprendre votre exposition.",
                gradient: "from-purple-500/10 to-primary/10",
              },
              {
                icon: Globe,
                title: "Indicateurs macro",
                description:
                  "VIX, rendements obligataires, inflation, indices majeurs et dominance BTC pour contextualiser vos décisions.",
                gradient: "from-green-500/10 to-emerald-500/10",
              },
              {
                icon: Sparkles,
                title: "Insights IA personnalisés",
                description:
                  "Recommandations intelligentes basées sur votre profil, objectifs et composition de portefeuille avec scénarios de projection.",
                gradient: "from-primary/10 to-purple-500/10",
              },
              {
                icon: Lock,
                title: "Sécurité maximale",
                description:
                  "Chiffrement de bout en bout, authentification sécurisée et conformité RGPD. Vos données restent privées.",
                gradient: "from-red-500/10 to-orange-500/10",
              },
            ].map((feature, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
                className={`group relative bg-card border border-border/50 rounded-2xl p-8 transition-all duration-300 ${
                  hoveredFeature === index
                    ? "shadow-2xl shadow-primary/10 scale-105 border-primary/30"
                    : "hover:shadow-xl"
                }`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
                <div className="relative">
                  <div className="bg-gradient-to-br from-primary/20 to-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              <span>Comment ça marche</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Commencez en{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                3 étapes simples
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Créez votre compte",
                description: "Inscription gratuite en 2 minutes. Aucune carte bancaire requise.",
              },
              {
                step: "02",
                title: "Ajoutez vos actifs",
                description: "Importez ou saisissez vos positions dans toutes les classes d'actifs.",
              },
              {
                step: "03",
                title: "Analysez et optimisez",
                description: "Accédez aux insights IA, analyses de risque et recommandations personnalisées.",
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-7xl font-bold text-primary/10 mb-4">{item.step}</div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-12 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 via-primary/5 to-background border border-primary/20 rounded-3xl p-12 md:p-16 text-center shadow-2xl shadow-primary/10">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Prêt à optimiser votre{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                portefeuille
              </span>{" "}
              ?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Rejoignez AtlasPro et commencez à gérer vos investissements de manière professionnelle avec l'aide de
              l'intelligence artificielle.
            </p>
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground text-lg px-12 py-7 shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:scale-105"
              >
                Créer un compte gratuitement
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground mt-6">Aucune carte bancaire requise • Accès immédiat</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-gradient-to-b from-muted/20 to-muted/40">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Image src="/logo.png" alt="AtlasPro Logo" width={40} height={40} className="object-contain" />
                <div>
                  <h3 className="font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    AtlasPro
                  </h3>
                  <p className="text-xs text-muted-foreground">Smart Success</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Plateforme professionnelle de gestion de portefeuille multi-actifs avec intelligence artificielle.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Produit</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link href="/login" className="hover:text-primary transition-colors">
                    Tableau de bord
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-primary transition-colors">
                    Portefeuille
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-primary transition-colors">
                    Analyse des risques
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-primary transition-colors">
                    Insights IA
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Entreprise</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    À propos
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Légal</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Politique de confidentialité
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Conditions générales
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Mentions légales
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© 2025 AtlasPro - Tous droits réservés.</p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-primary transition-colors">
                LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
