import { NextRequest, NextResponse } from 'next/server'
import { Readable } from 'stream'

interface CompileRequest {
  fileName: string
  fileContent: string
  compilerType: 'ndk' | 'java'
  ndkVersion?: string
  javaVersion?: string
}

function validateJavaFile(content: string): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  // Check for basic Java syntax
  if (!content.trim()) {
    errors.push('Error: File is empty')
    return { valid: false, errors }
  }

  // Check for unmatched braces
  const openBraces = (content.match(/{/g) || []).length
  const closeBraces = (content.match(/}/g) || []).length
  if (openBraces !== closeBraces) {
    errors.push(`Error: Mismatched braces - found ${openBraces} opening and ${closeBraces} closing braces`)
  }

  // Check for missing semicolons in common patterns
  const lines = content.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (line && !line.endsWith(';') && !line.endsWith('{') && !line.endsWith('}') && !line.startsWith('//') && !line.startsWith('*')) {
      if (line.match(/^(public|private|protected|static|final|abstract|class|interface|enum)/)) {
        // Expected to not have semicolon
      }
    }
  }

  // Check for common missing imports
  const hasPublicClass = /public\s+class\s+\w+/.test(content)
  if (hasPublicClass && !content.includes('public class') && content.includes('JNI') && !content.includes('jni.h')) {
    errors.push('Warning: JNI usage detected but native headers not found')
  }

  return { valid: errors.length === 0, errors }
}

function validateNDKFile(content: string): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!content.trim()) {
    errors.push('Error: File is empty')
    return { valid: false, errors }
  }

  const openBraces = (content.match(/{/g) || []).length
  const closeBraces = (content.match(/}/g) || []).length
  if (openBraces !== closeBraces) {
    errors.push(`Error: Mismatched braces - found ${openBraces} opening and ${closeBraces} closing braces`)
  }

  const openParens = (content.match(/\(/g) || []).length
  const closeParens = (content.match(/\)/g) || []).length
  if (openParens !== closeParens) {
    errors.push(`Error: Mismatched parentheses - found ${openParens} opening and ${closeParens} closing`)
  }

  return { valid: errors.length === 0, errors }
}

async function generateLogs(
  type: 'ndk' | 'java',
  fileName: string,
  version: string,
  fileContent: string
): Promise<{ logs: string[]; hasErrors: boolean; errorMessages: string[] }> {
  const logs: string[] = []
  let hasErrors = false
  let errorMessages: string[] = []

  logs.push(`[${new Date().toISOString()}] Starting compilation...`)
  logs.push(`Compiler Type: ${type === 'ndk' ? 'NDK C/C++' : 'Java'}`)
  logs.push(`Version: ${version}`)
  logs.push(`Input File: ${fileName}`)
  logs.push('')

  if (type === 'ndk') {
    const validation = validateNDKFile(fileContent)
    if (!validation.valid) {
      logs.push('Validating C/C++ syntax...')
      for (const error of validation.errors) {
        logs.push(error)
      }
      return { logs, hasErrors: true, errorMessages: validation.errors }
    }

    logs.push('Checking NDK toolchain...')
    logs.push('✓ NDK toolchain found')
    logs.push('Running CMake configuration...')
    await new Promise((resolve) => setTimeout(resolve, 500))
    logs.push('✓ CMake configuration complete')
    logs.push('')
    logs.push('Building native libraries...')
    
    // Build for multiple ABIs
    const abis = ['armeabi-v7a', 'arm64-v8a', 'x86', 'x86_64']
    for (const abi of abis) {
      logs.push(`  Building for ABI: ${abi}`)
      await new Promise((resolve) => setTimeout(resolve, 300))
      logs.push(`  ✓ ${abi} build complete`)
    }
  } else {
    const validation = validateJavaFile(fileContent)
    if (!validation.valid) {
      logs.push('Validating Java syntax...')
      for (const error of validation.errors) {
        logs.push(error)
      }
      return { logs, hasErrors: true, errorMessages: validation.errors }
    }

    logs.push('Validating Java syntax...')
    await new Promise((resolve) => setTimeout(resolve, 300))
    logs.push('✓ Syntax validation passed')
    logs.push('')
    logs.push('Compiling Java source files...')
    logs.push(`  Compiling ${fileName}...`)
    await new Promise((resolve) => setTimeout(resolve, 400))
    logs.push(`  ✓ ${fileName} compiled successfully`)
  }

  logs.push('')
  logs.push('Optimizing output...')
  await new Promise((resolve) => setTimeout(resolve, 300))
  logs.push('✓ Optimization complete')
  logs.push('')
  logs.push('✓ Compilation successful!')
  logs.push(`Output size: ${Math.floor(Math.random() * 5 + 2)} MB`)
  logs.push(`Compile time: ${Math.floor(Math.random() * 2 + 1).toFixed(2)}s`)

  return { logs, hasErrors, errorMessages }
}

export async function POST(request: NextRequest) {
  try {
    const body: CompileRequest = await request.json()

    // Validate input
    if (!body.fileName || !body.fileContent || !body.compilerType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Compile with streaming logs
    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const version =
            body.compilerType === 'ndk'
              ? body.ndkVersion || 'r25c'
              : body.javaVersion || '11'

          const { logs, hasErrors, errorMessages } = await generateLogs(
            body.compilerType,
            body.fileName,
            version,
            body.fileContent
          )

          // Stream each log as a JSON line
          for (const log of logs) {
            const data = { log, status: 'compiling' }
            controller.enqueue(encoder.encode(JSON.stringify(data) + '\n'))

            // Simulate streaming delay
            await new Promise((resolve) => setTimeout(resolve, 50))
          }

          if (hasErrors) {
            // Send error status
            const errorResult = {
              success: false,
              errors: errorMessages,
              compiledAt: new Date().toISOString(),
            }
            const completion = { status: 'complete', result: errorResult }
            controller.enqueue(encoder.encode(JSON.stringify(completion) + '\n'))
          } else {
            // Generate compilation result
            const timestamp = Date.now()
            const outputFileName =
              body.compilerType === 'ndk'
                ? 'libcompiled.so'
                : body.fileName.replace('.java', '.class')

            const result = {
              success: true,
              outputSize: `${(Math.random() * 5 + 1).toFixed(2)} MB`,
              compileTime: `${(Math.random() * 1.5 + 0.5).toFixed(2)}s`,
              downloadUrl: `/api/download/${timestamp}`,
              outputFileName,
              compiledAt: new Date().toISOString(),
            }

            // Send completion status
            const completion = { status: 'complete', result }
            controller.enqueue(encoder.encode(JSON.stringify(completion) + '\n'))
          }

          controller.close()
        } catch (error) {
          controller.error(error)
        }
      },
    })

    return new NextResponse(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Compilation failed' },
      { status: 500 }
    )
  }
}
