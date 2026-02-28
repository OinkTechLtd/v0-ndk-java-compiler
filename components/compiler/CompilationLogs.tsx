'use client'

import { useEffect, useRef } from 'react'

interface CompilationLogsProps {
  logs: string[]
  isCompiling: boolean
}

export default function CompilationLogs({ logs, isCompiling }: CompilationLogsProps) {
  const logsEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  return (
    <div className="bg-background rounded border border-border p-4 font-mono text-sm h-96 overflow-y-auto">
      {logs.length === 0 ? (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          {isCompiling ? 'Waiting for compilation to start...' : 'No logs yet. Upload a file and compile.'}
        </div>
      ) : (
        <div className="space-y-0">
          {logs.map((log, index) => (
            <div key={index} className="text-muted-foreground hover:text-foreground transition-colors whitespace-pre-wrap break-words">
              <span className="text-muted-foreground/50 mr-2">{String(index + 1).padStart(4, '0')}:</span>
              {log}
            </div>
          ))}
          {isCompiling && (
            <div className="text-accent animate-pulse">
              <span className="text-muted-foreground/50 mr-2">{String(logs.length + 1).padStart(4, '0')}:</span>
              ▌
            </div>
          )}
          <div ref={logsEndRef} />
        </div>
      )}
    </div>
  )
}
