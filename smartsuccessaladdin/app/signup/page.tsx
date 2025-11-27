"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import { useAuth } from "@/hooks/use-auth"

export default function SignupPage() {
  const router = useRouter()
  const { signup, user, isLoadingUser, isReady } = useAuth()
  const [formData, setFormData] = useState({ email: "", password: "", confirmPassword: "" })
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isReady && !isLoadingUser && user) {
      router.replace("/dashboard")
    }
  }, [user, isLoadingUser, isReady, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas")
      return
    }

    if (formData.password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères")
      return
    }

    if (!formData.email.includes("@")) {
      setError("Veuillez entrer un email valide")
      return
    }

    setIsSubmitting(true)
    try {
      await signup(formData.email, formData.password)
      router.replace("/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible de créer le compte")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gradient-bg-start to-gradient-bg-end flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>
          <ThemeToggle />
        </div>
      </div>

      {/* Signup Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 animate-fade-in">
        <Card className="w-full max-w-md border-border shadow-depth-lg bg-card">
          <CardHeader className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Image src="/logo.png" alt="AtlasPro Logo" width={48} height={48} className="object-contain" />
            </div>
            <CardTitle className="text-xl sm:text-2xl bg-gradient-primary bg-clip-text text-transparent">
              Créer un compte
            </CardTitle>
            <CardDescription className="text-sm sm:text-base">
              Commencez à gérer votre portefeuille dès aujourd'hui
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm sm:text-base">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="h-11 sm:h-10 text-base transition-smooth focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm sm:text-base">
                  Mot de passe
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="h-11 sm:h-10 text-base transition-smooth focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm sm:text-base">
                  Confirmer le mot de passe
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                  className="h-11 sm:h-10 text-base transition-smooth focus:ring-2 focus:ring-primary"
                />
              </div>

              {error && (
                <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg p-3 animate-slide-up">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-11 sm:h-10 text-base bg-gradient-primary hover:shadow-glow text-primary-foreground transition-smooth hover:scale-105"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Création..." : "Créer un compte"}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm sm:text-base">
              <span className="text-muted-foreground">Déjà un compte ? </span>
              <Link href="/login" className="text-primary hover:underline font-medium">
                Se connecter
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
