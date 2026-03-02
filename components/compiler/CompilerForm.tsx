'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Upload, Zap, X } from 'lucide-react'
import { useTranslation } from '@/hooks/useTranslation'
import { NDK_VERSIONS, JAVA_VERSIONS } from '@/lib/translations'

interface CompilerFormProps {
  onSubmit: (data: any) => void
  isCompiling: boolean
}

export default function CompilerForm({ onSubmit, isCompiling }: CompilerFormProps) {
  const { t } = useTranslation()
  const [file, setFile] = useState<File | null>(null)
  const [ndkVersion, setNdkVersion] = useState(NDK_VERSIONS[4])
  const [javaVersion, setJavaVersion] = useState(JAVA_VERSIONS[1])
  const [compilerType, setCompilerType] = useState<'ndk' | 'java'>('java')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dragOverRef = useRef(false)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    dragOverRef.current = true
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    dragOverRef.current = false
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    dragOverRef.current = false
    const files = e.dataTransfer.files
    if (files.length > 0) {
      setFile(files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      setFile(files[0])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) {
      alert('Please select a file to compile')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const content = event.target?.result as string
      const formData = {
        fileName: file.name,
        fileContent: content,
        compilerType: compilerType,
        ...(compilerType === 'ndk' ? { ndkVersion } : { javaVersion }),
      }
      console.log('[v0] Submitting form:', { fileName: formData.fileName, compilerType: formData.compilerType })
      onSubmit(formData)
    }
    reader.readAsText(file)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* File Upload */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">{t.compiler.uploadFile}</label>
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all ${
            dragOverRef.current
              ? 'border-accent bg-accent/10'
              : 'border-border bg-background/50 hover:border-accent/50'
          }`}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileSelect}
            accept=".java,.cpp,.c,.h,.gradle,.xml"
            className="hidden"
          />
          <Upload className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-foreground font-medium mb-1">
            {file ? file.name : t.compiler.dragDrop.split(' or ')[0]}
          </p>
          <p className="text-xs text-muted-foreground">
            {file ? t.compiler.dragDrop.split(' or ')[1] : t.compiler.dragDrop.split(' or ')[1]}
          </p>
        </div>
      </div>

      {/* File Display */}
      {file && (
        <div className="bg-background/50 border border-border rounded p-3 flex items-center justify-between">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
            <span className="text-sm text-foreground truncate">{file.name}</span>
            <span className="text-xs text-muted-foreground flex-shrink-0">
              ({(file.size / 1024).toFixed(1)} KB)
            </span>
          </div>
          <button
            type="button"
            onClick={() => setFile(null)}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Compiler Type */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">{t.compiler.compilerType}</label>
        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="compiler"
              value="java"
              checked={compilerType === 'java'}
              onChange={(e) => setCompilerType(e.target.value as 'java' | 'ndk')}
              className="w-4 h-4 border border-border rounded-full bg-background"
            />
            <span className="text-sm text-foreground">{t.compiler.java}</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="compiler"
              value="ndk"
              checked={compilerType === 'ndk'}
              onChange={(e) => setCompilerType(e.target.value as 'java' | 'ndk')}
              className="w-4 h-4 border border-border rounded-full bg-background"
            />
            <span className="text-sm text-foreground">{t.compiler.ndk}</span>
          </label>
        </div>
      </div>

      {/* NDK Version */}
      {compilerType === 'ndk' && (
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">{t.compiler.ndkVersion}</label>
          <select
            value={ndkVersion}
            onChange={(e) => setNdkVersion(e.target.value)}
            className="w-full px-3 py-2 bg-background border border-border rounded text-foreground text-sm"
          >
            {NDK_VERSIONS.map((version) => (
              <option key={version} value={version}>
                NDK {version}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Java Version */}
      {compilerType === 'java' && (
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">{t.compiler.javaVersion}</label>
          <select
            value={javaVersion}
            onChange={(e) => setJavaVersion(e.target.value)}
            className="w-full px-3 py-2 bg-background border border-border rounded text-foreground text-sm"
          >
            {JAVA_VERSIONS.map((version) => (
              <option key={version} value={version}>
                {version}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={!file || isCompiling}
        className="w-full gap-2"
        size="lg"
      >
        <Zap className="w-4 h-4" />
        {isCompiling ? t.compiler.compiling : t.compiler.compile}
      </Button>
    </form>
  )
}
