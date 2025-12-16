import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getWavespeedClient } from '@/lib/wavespeed';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { prompt, model, duration, resolution, fps, style } = body;

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const { data: settings } = await supabase
      .from('user_settings')
      .select('wavespeed_api_key, default_video_model')
      .eq('user_id', user.id)
      .single();

    const apiKey = settings?.wavespeed_api_key || process.env.WAVESPEED_API_KEY;
    if (!apiKey || apiKey === 'your_wavespeed_api_key_here') {
      return NextResponse.json({ 
        error: 'Wavespeed API key not configured. Please add your API key in settings.' 
      }, { status: 400 });
    }

    const wavespeed = getWavespeedClient(apiKey);
    const selectedModel = model || settings?.default_video_model || 'wan-2.5';

    let enhancedPrompt = prompt;
    if (style && style !== 'none') {
      enhancedPrompt = `${prompt}, ${style} style`;
    }

    const result = await wavespeed.generateVideo({
      prompt: enhancedPrompt,
      model: selectedModel,
      duration: duration || 5,
      resolution: resolution || '720p',
      fps: fps || 30
    });

    const { data: project, error: projectError } = await supabase
      .from('projects')
      .insert({
        user_id: user.id,
        title: prompt.substring(0, 50),
        type: 'video',
        status: 'processing',
        prompt: enhancedPrompt,
        metadata: {
          model: selectedModel,
          duration,
          resolution,
          fps,
          style,
          task_id: result.task_id
        }
      })
      .select()
      .single();

    if (projectError) {
      console.error('Error saving project:', projectError);
    }

    await supabase
      .from('generations')
      .insert({
        project_id: project?.id,
        user_id: user.id,
        model: selectedModel,
        cost: 0.45,
        settings: { duration, resolution, fps, style }
      });

    return NextResponse.json({
      success: true,
      task_id: result.task_id,
      project_id: project?.id,
      message: 'Video generation started. Check status endpoint for progress.'
    });

  } catch (error: any) {
    console.error('Video generation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate video' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const taskId = searchParams.get('task_id');
    const projectId = searchParams.get('project_id');

    if (!taskId) {
      return NextResponse.json({ error: 'task_id is required' }, { status: 400 });
    }

    const { data: settings } = await supabase
      .from('user_settings')
      .select('wavespeed_api_key')
      .eq('user_id', user.id)
      .single();

    const apiKey = settings?.wavespeed_api_key || process.env.WAVESPEED_API_KEY;
    const wavespeed = getWavespeedClient(apiKey);

    const { data: project } = await supabase
      .from('projects')
      .select('metadata')
      .eq('id', projectId)
      .single();

    const modelId = project?.metadata?.model || 'wan-2.5';
    const status = await wavespeed.getTaskStatus(modelId, taskId);

    if (status.status === 'completed' || status.state === 'COMPLETED') {
      const videoUrl = status.output || status.video_url || status.outputs?.[0];
      
      if (projectId) {
        await supabase
          .from('projects')
          .update({
            status: 'completed',
            file_url: videoUrl,
            thumbnail: videoUrl
          })
          .eq('id', projectId);
      }

      return NextResponse.json({
        status: 'completed',
        video_url: videoUrl
      });
    }

    return NextResponse.json({
      status: status.status || status.state || 'processing',
      progress: status.progress || 0
    });

  } catch (error: any) {
    console.error('Video status check error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to check video status' },
      { status: 500 }
    );
  }
}