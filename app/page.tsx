'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowRight, Code, Zap, Shield, Download, Terminal, GitBranch } from 'lucide-react'
import { useTranslation } from '@/hooks/useTranslation'
import LanguageSwitcher from '@/components/LanguageSwitcher'

export default function Home() {
  const { t, isLoaded } = useTranslation()

  if (!isLoaded) {
    return <div className="min-h-screen bg-background" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code className="w-6 h-6 text-accent" />
            <span className="text-xl font-bold text-foreground">NDK Compiler</span>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Link href="/compiler">
              <Button variant="outline">Try Now</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-pretty">
            {t.landing.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t.landing.description}
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/compiler">
              <Button size="lg" className="gap-2">
                {t.landing.cta} <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-20">
          <Card className="p-6 text-center border-border bg-card">
            <div className="text-3xl font-bold text-accent mb-2">{t.landing.stats.compilesValue}</div>
            <div className="text-sm text-muted-foreground">{t.landing.stats.compiles}</div>
          </Card>
          <Card className="p-6 text-center border-border bg-card">
            <div className="text-3xl font-bold text-accent mb-2">{t.landing.stats.speedValue}</div>
            <div className="text-sm text-muted-foreground">{t.landing.stats.speed}</div>
          </Card>
          <Card className="p-6 text-center border-border bg-card">
            <div className="text-3xl font-bold text-accent mb-2">{t.landing.stats.uptimeValue}</div>
            <div className="text-sm text-muted-foreground">{t.landing.stats.uptime}</div>
          </Card>
          <Card className="p-6 text-center border-border bg-card">
            <div className="text-3xl font-bold text-accent mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Support Available</div>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          {t.landing.features.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <Zap className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">{t.landing.features.fast.title}</h3>
            <p className="text-muted-foreground">
              {t.landing.features.fast.description}
            </p>
          </Card>

          {/* Feature 2 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <Shield className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">{t.landing.features.secure.title}</h3>
            <p className="text-muted-foreground">
              {t.landing.features.secure.description}
            </p>
          </Card>

          {/* Feature 3 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <Terminal className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">{t.landing.features.versions.title}</h3>
            <p className="text-muted-foreground">
              {t.landing.features.versions.description}
            </p>
          </Card>

          {/* Feature 4 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <Download className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">{t.landing.features.download.title}</h3>
            <p className="text-muted-foreground">
              {t.landing.features.download.description}
            </p>
          </Card>

          {/* Feature 5 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <GitBranch className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">{t.landing.features.git.title}</h3>
            <p className="text-muted-foreground">
              {t.landing.features.git.description}
            </p>
          </Card>

          {/* Feature 6 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <Code className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">{t.landing.features.api.title}</h3>
            <p className="text-muted-foreground">
              {t.landing.features.api.description}
            </p>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          {t.landing.faq.title}
        </h2>

        <div className="space-y-6 max-w-3xl mx-auto">
          <Card className="p-6 border-border bg-card/50">
            <h3 className="text-lg font-semibold text-foreground mb-2">{t.landing.faq.q1}</h3>
            <p className="text-muted-foreground">
              {t.landing.faq.a1}
            </p>
          </Card>

          <Card className="p-6 border-border bg-card/50">
            <h3 className="text-lg font-semibold text-foreground mb-2">{t.landing.faq.q2}</h3>
            <p className="text-muted-foreground">
              {t.landing.faq.a2}
            </p>
          </Card>

          <Card className="p-6 border-border bg-card/50">
            <h3 className="text-lg font-semibold text-foreground mb-2">{t.landing.faq.q3}</h3>
            <p className="text-muted-foreground">
              {t.landing.faq.a3}
            </p>
          </Card>

          <Card className="p-6 border-border bg-card/50">
            <h3 className="text-lg font-semibold text-foreground mb-2">{t.landing.faq.q4}</h3>
            <p className="text-muted-foreground">
              {t.landing.faq.a4}
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <div className="bg-card/50 border border-border rounded-lg p-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-pretty">
            {t.landing.subtitle}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.landing.description}
          </p>
          <Link href="/compiler">
            <Button size="lg" className="gap-2">
              {t.landing.cta} <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-muted-foreground text-sm">
          <p>&copy; 2024 NDK Compiler. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
