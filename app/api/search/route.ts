import { NextRequest, NextResponse } from 'next/server'
import { searchWiki } from '@/lib/data'

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') || ''
  const results = await searchWiki(q)
  return NextResponse.json({ results })
}
