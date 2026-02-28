import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Generate mock artifact data
    const artifacts: Record<
      string,
      { name: string; type: string; size: number }
    > = {
      ndk: {
        name: 'libcompiled.so',
        type: 'application/octet-stream',
        size: Math.floor(Math.random() * 4 * 1024 * 1024) + 1024 * 1024, // 1-5 MB
      },
      java: {
        name: 'compiled.jar',
        type: 'application/java-archive',
        size: Math.floor(Math.random() * 3 * 1024 * 1024) + 512 * 1024, // 500KB-3.5MB
      },
    }

    const artifactType = Math.random() > 0.5 ? 'ndk' : 'java'
    const artifact = artifacts[artifactType]

    // Generate mock binary data
    const mockData = new Uint8Array(artifact.size)
    for (let i = 0; i < mockData.length; i++) {
      mockData[i] = Math.floor(Math.random() * 256)
    }

    return new NextResponse(mockData, {
      headers: {
        'Content-Type': artifact.type,
        'Content-Disposition': `attachment; filename="${artifact.name}"`,
        'Content-Length': artifact.size.toString(),
      },
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Download failed' },
      { status: 500 }
    )
  }
}
