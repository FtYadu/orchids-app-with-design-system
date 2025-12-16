import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getKimiClient } from '@/lib/kimi';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { prompt } = body;

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const { data: settings } = await supabase
      .from('user_settings')
      .select('kimi_api_key')
      .eq('user_id', user.id)
      .single();

    const apiKey = settings?.kimi_api_key || process.env.KIMI_API_KEY;
    
    if (!apiKey || apiKey === 'your_kimi_api_key_here') {
      return NextResponse.json({
        enhanced_prompt: prompt,
        message: 'Kimi AI not configured. Using original prompt.'
      });
    }

    const kimi = getKimiClient(apiKey);
    const enhancedPrompt = await kimi.enhancePrompt(prompt);

    return NextResponse.json({
      original_prompt: prompt,
      enhanced_prompt: enhancedPrompt,
      success: true
    });

  } catch (error: any) {
    console.error('Prompt enhancement error:', error);
    return NextResponse.json({
      enhanced_prompt: request.body,
      error: error.message,
      success: false
    });
  }
}
