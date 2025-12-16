import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { prompt, title, size = '1024x1024', quality = 'standard', style = 'vivid' } = body

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const { data: project, error: projectError } = await supabase
      .from('projects')
      .insert({
        user_id: user.id,
        title: title || prompt.substring(0, 50),
        type: 'image',
        prompt,
        quality: quality === 'hd' ? 100 : 80,
        metadata: { size, quality, style },
        status: 'generating',
      })
      .select()
      .single()

    if (projectError) throw projectError

    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt,
      size: size as '1024x1024' | '1792x1024' | '1024x1792',
      quality: quality as 'standard' | 'hd',
      style: style as 'vivid' | 'natural',
      n: 1,
    })

    const imageUrl = response.data[0].url
    const revisedPrompt = response.data[0].revised_prompt

    const { error: updateError } = await supabase
      .from('projects')
      .update({
        status: 'completed',
        file_url: imageUrl,
        thumbnail: imageUrl,
        metadata: {
          ...project.metadata,
          revised_prompt: revisedPrompt,
        },
        updated_at: new Date().toISOString(),
      })
      .eq('id', project.id)

    if (updateError) console.error('Error updating project:', updateError)

    const cost = quality === 'hd' ? 0.08 : 0.04

    await supabase.from('generations').insert({
      project_id: project.id,
      user_id: user.id,
      model: 'dall-e-3',
      cost,
      duration: 0,
      settings: { size, quality, style },
    })

    return NextResponse.json({
      project: {
        ...project,
        file_url: imageUrl,
        thumbnail: imageUrl,
        status: 'completed',
      },
      image_url: imageUrl,
      revised_prompt: revisedPrompt,
    })
  } catch (error: unknown) {
    console.error('Error generating image:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate image' },
      { status: 500 }
    )
  }
}
