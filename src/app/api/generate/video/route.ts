import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: settings } = await supabase
      .from('user_settings')
      .select('wavespeed_api_key, default_video_model')
      .eq('user_id', user.id)
      .single()

    const apiKey = settings?.wavespeed_api_key || process.env.WAVESPEED_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured. Please add your Wavespeed AI key in settings.' },
        { status: 400 }
      )
    }

    const body = await request.json()
    const { 
      prompt, 
      title,
      model = settings?.default_video_model || 'veo-3',
      duration = 5,
      fps = 24,
      resolution = '1280x720',
      image_url,
    } = body

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const { data: project, error: projectError } = await supabase
      .from('projects')
      .insert({
        user_id: user.id,
        title: title || prompt.substring(0, 50),
        type: 'video',
        prompt,
        metadata: { model, duration, fps, resolution, image_url },
        status: 'generating',
      })
      .select()
      .single()

    if (projectError) throw projectError

    const requestBody: Record<string, unknown> = {
      model,
      prompt,
      duration,
      fps,
      resolution,
    }

    if (image_url) {
      requestBody.image_url = image_url
    }

    const response = await fetch(`${process.env.WAVESPEED_BASE_URL || 'https://api.wavespeed.ai/v1'}/video/generations`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.error?.message || `API request failed with status ${response.status}`)
    }

    const data = await response.json()
    
    const videoUrl = data.url || data.video_url || data.data?.[0]?.url
    const taskId = data.id || data.task_id

    if (!videoUrl && !taskId) {
      throw new Error('No video URL or task ID returned from API')
    }

    if (videoUrl) {
      const { error: updateError } = await supabase
        .from('projects')
        .update({
          status: 'completed',
          file_url: videoUrl,
          thumbnail: data.thumbnail_url || videoUrl,
          metadata: {
            ...project.metadata,
            task_id: taskId,
          },
          updated_at: new Date().toISOString(),
        })
        .eq('id', project.id)

      if (updateError) console.error('Error updating project:', updateError)
    } else {
      const { error: updateError } = await supabase
        .from('projects')
        .update({
          metadata: {
            ...project.metadata,
            task_id: taskId,
          },
        })
        .eq('id', project.id)

      if (updateError) console.error('Error updating project:', updateError)
    }

    const cost = 0.25

    await supabase.from('generations').insert({
      project_id: project.id,
      user_id: user.id,
      model,
      cost,
      duration: duration,
      settings: { duration, fps, resolution },
    })

    return NextResponse.json({
      project: {
        ...project,
        file_url: videoUrl || null,
        status: videoUrl ? 'completed' : 'generating',
        metadata: {
          ...project.metadata,
          task_id: taskId,
        },
      },
      video_url: videoUrl || null,
      task_id: taskId,
      message: videoUrl ? 'Video generated successfully' : 'Video generation in progress. Check status using task_id.',
    })
  } catch (error: unknown) {
    console.error('Error generating video:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate video' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const taskId = searchParams.get('task_id')

    if (!taskId) {
      return NextResponse.json({ error: 'task_id is required' }, { status: 400 })
    }

    const { data: settings } = await supabase
      .from('user_settings')
      .select('wavespeed_api_key')
      .eq('user_id', user.id)
      .single()

    const apiKey = settings?.wavespeed_api_key || process.env.WAVESPEED_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 400 })
    }

    const response = await fetch(`${process.env.WAVESPEED_BASE_URL || 'https://api.wavespeed.ai/v1'}/video/generations/${taskId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch video status: ${response.status}`)
    }

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error: unknown) {
    console.error('Error fetching video status:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch video status' },
      { status: 500 }
    )
  }
}
