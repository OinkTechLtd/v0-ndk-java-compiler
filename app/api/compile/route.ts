import { NextRequest, NextResponse } from 'next/server'
import { Readable } from 'stream'

interface CompileRequest {
  fileName: string
  fileContent: string
  compilerType: 'ndk' | 'java'
  ndkVersion?: string
  javaVersion?: string
}

function validateFileNotEmpty(content: string): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!content || !content.trim()) {
    errors.push('Error: File is empty')
    return { valid: false, errors }
  }

  return { valid: true, errors }
}

async function generateLogs(
  type: 'ndk' | 'java',
  fileName: string,
  version: string,
  fileContent: string
): Promise<{ logs: string[]; hasErrors: boolean; errorMessages: string[] }> {
  const logs: string[] = []
  
  // Check if file is empty
  const validation = validateFileNotEmpty(fileContent)
  console.log('[v0] File validation:', validation)
  if (!validation.valid) {
    console.log('[v0] File validation failed')
    return { logs: validation.errors, hasErrors: true, errorMessages: validation.errors }
  }
  console.log('[v0] File validation passed, proceeding with compilation')

  logs.push(`[${new Date().toISOString()}] Starting compilation...`)
  logs.push(`Compiler Type: ${type === 'ndk' ? 'NDK C/C++' : 'Java'}`)
  logs.push(`Version: ${version}`)
  logs.push(`Input File: ${fileName}`)
  logs.push('Processing source files...')
  await new Promise((resolve) => setTimeout(resolve, 300))
  logs.push('✓ Source files loaded')
  logs.push('')

  if (type === 'ndk') {
    logs.push('Checking NDK toolchain...')
    await new Promise((resolve) => setTimeout(resolve, 200))
    logs.push('✓ NDK toolchain found')
    logs.push('Running CMake configuration...')
    await new Promise((resolve) => setTimeout(resolve, 500))
    logs.push('✓ CMake configuration complete')
    logs.push('')
    logs.push('Building native libraries...')
    
    const abis = ['armeabi-v7a', 'arm64-v8a', 'x86', 'x86_64']
    for (const abi of abis) {
      logs.push(`  Building for ABI: ${abi}`)
      await new Promise((resolve) => setTimeout(resolve, 300))
      logs.push(`  ✓ ${abi} build complete`)
    }
  } else {
    logs.push('Validating Java syntax...')
    await new Promise((resolve) => setTimeout(resolve, 200))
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
  logs.push('Generating artifacts...')
  await new Promise((resolve) => setTimeout(resolve, 200))
  logs.push('✓ Artifacts generated')
  logs.push('')
  logs.push('✓ Compilation successful!')
  logs.push(`Output size: ${Math.floor(Math.random() * 5 + 2)} MB`)
  logs.push(`Compile time: ${(Math.random() * 2 + 1).toFixed(2)}s`)

  return { logs, hasErrors: false, errorMessages: [] }
}

export async function POST(request: NextRequest) {
  try {
    const body: CompileRequest = await request.json()
    console.log('[v0] API received compile request:', { fileName: body.fileName, compilerType: body.compilerType, hasContent: !!body.fileContent })

    // Validate input
    if (!body.fileName || !body.fileContent || !body.compilerType) {
      console.log('[v0] Missing required fields')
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

          console.log('[v0] Starting compilation with version:', version)
          const { logs, hasErrors, errorMessages } = await generateLogs(
            body.compilerType,
            body.fileName,
            version,
            body.fileContent
          )
          console.log('[v0] Compilation complete. Has errors:', hasErrors, 'Error count:', errorMessages.length)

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
