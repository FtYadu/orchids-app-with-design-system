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
    const { prompt, model, width, height, num_outputs, style } = body;

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const { data: settings } = await supabase
      .from('user_settings')
      .select('wavespeed_api_key, default_image_model')
      .eq('user_id', user.id)
      .single();

    const apiKey = settings?.wavespeed_api_key || process.env.WAVESPEED_API_KEY;
    if (!apiKey || apiKey === 'your_wavespeed_api_key_here') {
      return NextResponse.json({ 
        error: 'Wavespeed API key not configured. Please add your API key in settings.' 
      }, { status: 400 });
    }

    const wavespeed = getWavespeedClient(apiKey);
    const selectedModel = model || settings?.default_image_model || 'ideogram-v3-turbo';

    let enhancedPrompt = prompt;
    if (style && style !== 'none') {
      enhancedPrompt = `${prompt}, ${style} style`;
    }

    const result = await wavespeed.generateImage({
      prompt: enhancedPrompt,
      model: selectedModel,
      width: width || 1024,
      height: height || 1024,
      num_outputs: num_outputs || 1
    });

    const { data: project, error: projectError } = await supabase
      .from('projects')
      .insert({
        user_id: user.id,
        title: prompt.substring(0, 50),
        type: 'image',
        status: 'completed',
        prompt: enhancedPrompt,
        file_url: result.images[0],
        thumbnail: result.images[0],
        metadata: {
          model: selectedModel,
          width,
          height,
          style,
          outputs: result.images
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
        cost: 0.08,
        duration: 3000,
        settings: { width, height, style }
      });

    return NextResponse.json({
      success: true,
      images: result.images,
      project: project
    });

  } catch (error: any) {
    console.error('Image generation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate image' },
      { status: 500 }
    );
  }
}