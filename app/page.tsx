'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowRight, Code, Zap, Shield, Download, Terminal, GitBranch } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code className="w-6 h-6 text-accent" />
            <span className="text-xl font-bold text-foreground">NDK Compiler</span>
          </div>
          <Link href="/compiler">
            <Button variant="outline">Try Now</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-pretty">
            Compile NDK and Java Code Online
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Fast, secure, and reliable code compilation for NDK and Java projects. No installation required, compile instantly.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/compiler">
              <Button size="lg" className="gap-2">
                Start Compiling <ArrowRight className="w-4 h-4" />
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
            <div className="text-3xl font-bold text-accent mb-2">10K+</div>
            <div className="text-sm text-muted-foreground">Compiles Per Day</div>
          </Card>
          <Card className="p-6 text-center border-border bg-card">
            <div className="text-3xl font-bold text-accent mb-2">&lt;2s</div>
            <div className="text-sm text-muted-foreground">Average Compile Time</div>
          </Card>
          <Card className="p-6 text-center border-border bg-card">
            <div className="text-3xl font-bold text-accent mb-2">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime SLA</div>
          </Card>
          <Card className="p-6 text-center border-border bg-card">
            <div className="text-3xl font-bold text-accent mb-2">2/7</div>
            <div className="text-sm text-muted-foreground">Support Available</div>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          Powerful Features for Developers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <Zap className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Lightning Fast</h3>
            <p className="text-muted-foreground">
              Compile your code in milliseconds with our optimized cloud infrastructure. No waiting, instant results.
            </p>
          </Card>

          {/* Feature 2 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <Shield className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Secure & Private</h3>
            <p className="text-muted-foreground">
              Your code is encrypted and never stored. Compiled in isolated containers with zero data retention.
            </p>
          </Card>

          {/* Feature 3 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <Terminal className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Multiple Versions</h3>
            <p className="text-muted-foreground">
              Support for NDK API 21-35 and Java 8-21. Choose your target API level and Java version.
            </p>
          </Card>

          {/* Feature 4 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <Download className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Download Results</h3>
            <p className="text-muted-foreground">
              Get compiled binaries, APKs, and JAR files ready to use. Download directly or share with your team.
            </p>
          </Card>

          {/* Feature 5 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <GitBranch className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Git Integration</h3>
            <p className="text-muted-foreground">
              Connect your GitHub repositories and compile directly from your commits. CI/CD ready.
            </p>
          </Card>

          {/* Feature 6 */}
          <Card className="p-6 border-border bg-card/50 hover:bg-card transition-colors">
            <Code className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">API Available</h3>
            <p className="text-muted-foreground">
              RESTful API for programmatic access. Integrate compilation into your workflow and automation.
            </p>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6 max-w-3xl mx-auto">
          <Card className="p-6 border-border bg-card/50">
            <h3 className="text-lg font-semibold text-foreground mb-2">What can I compile?</h3>
            <p className="text-muted-foreground">
              You can compile NDK C/C++ projects and Java applications. We support gradle builds, Maven projects, and plain Java files.
            </p>
          </Card>

          <Card className="p-6 border-border bg-card/50">
            <h3 className="text-lg font-semibold text-foreground mb-2">How long are files stored?</h3>
            <p className="text-muted-foreground">
              Files are not stored. They are compiled on-the-fly and deleted immediately after. Your source code is never retained.
            </p>
          </Card>

          <Card className="p-6 border-border bg-card/50">
            <h3 className="text-lg font-semibold text-foreground mb-2">Can I use this for production?</h3>
            <p className="text-muted-foreground">
              Yes! Our service is production-ready with 99.9% uptime SLA. We handle millions of compilations daily for enterprise clients.
            </p>
          </Card>

          <Card className="p-6 border-border bg-card/50">
            <h3 className="text-lg font-semibold text-foreground mb-2">What about API rate limits?</h3>
            <p className="text-muted-foreground">
              Free tier: 100 compiles/month. Pro: 10,000/month. Enterprise: Unlimited. Upgrade anytime from your dashboard.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <div className="bg-card/50 border border-border rounded-lg p-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-pretty">
            Ready to compile faster?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start compiling your NDK and Java projects today. No credit card required.
          </p>
          <Link href="/compiler">
            <Button size="lg" className="gap-2">
              Start Free <ArrowRight className="w-4 h-4" />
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
