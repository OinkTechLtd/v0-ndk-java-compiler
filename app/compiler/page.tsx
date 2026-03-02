'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, Upload, Zap, Download, Copy, Check, Terminal, X } from 'lucide-react'
import CompilerForm from '@/components/compiler/CompilerForm'
import CompilationLogs from '@/components/compiler/CompilationLogs'
import { useTranslation } from '@/hooks/useTranslation'
import LanguageSwitcher from '@/components/LanguageSwitcher'

export default function CompilerPage() {
  const { t, isLoaded } = useTranslation()
  const [isCompiling, setIsCompiling] = useState(false)
  const [logs, setLogs] = useState<string[]>([])
  const [compilationResult, setCompilationResult] = useState<any>(null)
  const [copied, setCopied] = useState(false)

  const handleCompile = async (formData: any) => {
    setIsCompiling(true)
    setLogs([])
    setCompilationResult(null)

    try {
      console.log('[v0] Sending compile request:', formData)
      const response = await fetch('/api/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      console.log('[v0] Response status:', response.status)
      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let newLogs: string[] = []

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n').filter(Boolean)

          for (const line of lines) {
            try {
              const data = JSON.parse(line)
              console.log('[v0] Parsed data:', data)
              if (data.log) {
                newLogs.push(data.log)
                setLogs([...newLogs])
              }
              if (data.status === 'complete') {
                console.log('[v0] Compilation complete:', data.result)
                setCompilationResult(data.result)
              }
            } catch (e) {
              console.log('[v0] Failed to parse JSON:', line)
            }
          }
        }
      }
    } catch (error) {
      console.log('[v0] Error:', error)
      setLogs((prev) => [...prev, `Error: ${error instanceof Error ? error.message : 'Unknown error'}`])
    } finally {
      setIsCompiling(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(compilationResult?.downloadUrl || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isLoaded) {
    return <div className="min-h-screen bg-background" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-foreground hover:text-accent transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>{t.compiler.back}</span>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">{t.compiler.title}</h1>
          <LanguageSwitcher />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-1">
            <Card className="border-border bg-card/50 p-6 sticky top-20">
              <h2 className="text-xl font-semibold text-foreground mb-6">{t.compiler.settings}</h2>
              <CompilerForm onSubmit={handleCompile} isCompiling={isCompiling} />
            </Card>
          </div>

          {/* Right Column - Output */}
          <div className="lg:col-span-2 space-y-6">
            {/* Logs Section */}
            <Card className="border-border bg-card/50">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-accent" />
                    {t.compiler.logs}
                  </h2>
                  {isCompiling && <div className="flex items-center gap-2 text-accent">
                    <Zap className="w-4 h-4 animate-pulse" />
                    {t.compiler.compiling}
                  </div>}
                </div>
                <CompilationLogs logs={logs} isCompiling={isCompiling} />
              </div>
            </Card>

            {/* Results Section */}
            {compilationResult && (
              <Card className={`border-border bg-card/50 p-6 ${!compilationResult.success ? 'border-red-500/50' : ''}`}>
                <h2 className={`text-xl font-semibold mb-4 flex items-center gap-2 ${
                  compilationResult.success ? 'text-foreground' : 'text-red-400'
                }`}>
                  {compilationResult.success ? (
                    <>
                      <Check className="w-5 h-5 text-green-500" />
                      {t.compiler.success}
                    </>
                  ) : (
                    <>
                      <X className="w-5 h-5 text-red-500" />
                      Compilation Failed
                    </>
                  )}
                </h2>

                <div className="space-y-4">
                  {!compilationResult.success && compilationResult.errors && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded p-4">
                      <p className="text-sm font-semibold text-red-400 mb-2">Compilation Errors:</p>
                      <ul className="space-y-1">
                        {compilationResult.errors.map((error: string, idx: number) => (
                          <li key={idx} className="text-sm text-red-300 font-mono">
                            {error}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {compilationResult.success && (
                    <>
                      <div className="bg-background/50 rounded border border-border p-4">
                        <p className="text-sm text-muted-foreground mb-2">{t.compiler.downloadUrl}:</p>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={compilationResult.downloadUrl}
                            readOnly
                            className="flex-1 bg-background border border-border rounded px-3 py-2 text-foreground text-sm font-mono"
                          />
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={copyToClipboard}
                            className="gap-2"
                          >
                            {copied ? (
                              <>
                                <Check className="w-4 h-4" />
                                {t.compiler.copied}
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                {t.compiler.copy}
                              </>
                            )}
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-background/50 rounded border border-border p-4">
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{t.compiler.size}</p>
                          <p className="text-lg font-semibold text-foreground">{compilationResult.outputSize}</p>
                        </div>
                        <div className="bg-background/50 rounded border border-border p-4">
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{t.compiler.time}</p>
                          <p className="text-lg font-semibold text-foreground">{compilationResult.compileTime}</p>
                        </div>
                      </div>

                      <a href={compilationResult.downloadUrl} download>
                        <Button className="w-full gap-2">
                          <Download className="w-4 h-4" />
                          {t.compiler.download}
                        </Button>
                      </a>
                    </>
                  )}
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
