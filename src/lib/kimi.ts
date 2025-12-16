import OpenAI from 'openai';

export interface KimiMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export class KimiClient {
  private client: OpenAI;

  constructor(apiKey?: string) {
    this.client = new OpenAI({
      apiKey: apiKey || process.env.KIMI_API_KEY || '',
      baseURL: process.env.KIMI_BASE_URL || 'https://kimi-k2.ai/api/v1'
    });
  }

  async chatCompletion(params: {
    messages: KimiMessage[];
    model?: string;
    temperature?: number;
    max_tokens?: number;
    stream?: boolean;
  }) {
    return this.client.chat.completions.create({
      model: params.model || 'kimi-k2',
      messages: params.messages,
      temperature: params.temperature ?? 0.6,
      max_tokens: params.max_tokens || 2000,
      stream: params.stream || false
    } as any);
  }

  async enhancePrompt(originalPrompt: string): Promise<string> {
    const response = await this.chatCompletion({
      messages: [
        {
          role: 'system',
          content: 'You are a professional AI prompt engineer. Enhance the user\'s prompt to be more detailed, specific, and optimized for image/video generation. Keep the enhanced prompt concise but descriptive. Focus on visual details, style, lighting, composition, and mood.'
        },
        {
          role: 'user',
          content: `Enhance this prompt for AI image/video generation: "${originalPrompt}"`
        }
      ],
      max_tokens: 500,
      temperature: 0.7
    });

    return response.choices[0]?.message?.content || originalPrompt;
  }

  async analyzeImage(imageUrl: string, query: string): Promise<string> {
    const response = await this.chatCompletion({
      messages: [
        {
          role: 'user',
          content: `Analyze this image and ${query}: ${imageUrl}`
        }
      ]
    });

    return response.choices[0]?.message?.content || '';
  }

  async generateCreativeIdeas(topic: string, count: number = 5): Promise<string[]> {
    const response = await this.chatCompletion({
      messages: [
        {
          role: 'system',
          content: 'You are a creative AI assistant. Generate unique and creative ideas for visual content.'
        },
        {
          role: 'user',
          content: `Generate ${count} creative visual content ideas related to: ${topic}. Format as a numbered list.`
        }
      ],
      temperature: 0.9
    });

    const content = response.choices[0]?.message?.content || '';
    const ideas = content.split('\n').filter(line => line.trim().match(/^\d+\./));
    return ideas.map(idea => idea.replace(/^\d+\.\s*/, '').trim());
  }
}

export function getKimiClient(apiKey?: string): KimiClient {
  return new KimiClient(apiKey);
}
