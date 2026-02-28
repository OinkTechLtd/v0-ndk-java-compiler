import { NextRequest, NextResponse } from 'next/server'
import { Readable } from 'stream'

interface CompileRequest {
  fileName: string
  fileContent: string
  compilerType: 'ndk' | 'java'
  ndkVersion?: string
  javaVersion?: string
}

async function generateLogs(
  type: 'ndk' | 'java',
  fileName: string,
  version: string
): Promise<string[]> {
  const logs: string[] = []

  logs.push(`[${new Date().toISOString()}] Starting compilation...`)
  logs.push(`Compiler Type: ${type === 'ndk' ? 'NDK C/C++' : 'Java'}`)
  logs.push(`Version: ${version}`)
  logs.push(`Input File: ${fileName}`)
  logs.push('')

  if (type === 'ndk') {
    logs.push('Checking NDK toolchain...')
    logs.push('✓ NDK toolchain found')
    logs.push('Running CMake configuration...')
    await new Promise((resolve) => setTimeout(resolve, 500))
    logs.push('✓ CMake configuration complete')
    logs.push('')
    logs.push('Building native libraries...')
    logs.push('  Building for ABI: armeabi-v7a')
    await new Promise((resolve) => setTimeout(resolve, 300))
    logs.push('  ✓ armeabi-v7a build complete')
    logs.push('  Building for ABI: arm64-v8a')
    await new Promise((resolve) => setTimeout(resolve, 300))
    logs.push('  ✓ arm64-v8a build complete')
    logs.push('  Building for ABI: x86')
    await new Promise((resolve) => setTimeout(resolve, 200))
    logs.push('  ✓ x86 build complete')
    logs.push('  Building for ABI: x86_64')
    await new Promise((resolve) => setTimeout(resolve, 200))
    logs.push('  ✓ x86_64 build complete')
  } else {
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

  return logs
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

    // Simulate compilation with streaming logs
    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const version =
            body.compilerType === 'ndk'
              ? body.ndkVersion || 'r25c'
              : body.javaVersion || '11'

          const logs = await generateLogs(body.compilerType, body.fileName, version)

          // Stream each log as a JSON line
          for (const log of logs) {
            const data = { log, status: 'compiling' }
            controller.enqueue(encoder.encode(JSON.stringify(data) + '\n'))

            // Simulate streaming delay
            await new Promise((resolve) => setTimeout(resolve, 50))
          }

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
