import OpenAI from 'openai';

export interface WavespeedModel {
  id: string;
  name: string;
  type: 'image' | 'video';
  description: string;
}

export const WAVESPEED_MODELS: WavespeedModel[] = [
  {
    id: 'ideogram-v3-turbo',
    name: 'Ideogram v3 Turbo',
    type: 'image',
    description: 'Fast text-to-image generation with high quality'
  },
  {
    id: 'flux-dev-lora-ultra-fast',
    name: 'FLUX Dev LoRA Ultra Fast',
    type: 'image',
    description: 'Ultra-fast FLUX model with LoRA support'
  },
  {
    id: 'seedream-4.5',
    name: 'ByteDance Seedream 4.5',
    type: 'image',
    description: 'Text-to-image with typography optimization, up to 4K'
  },
  {
    id: 'z-image-turbo',
    name: 'Z-Image-Turbo',
    type: 'image',
    description: '6B parameter model, sub-second photorealistic images'
  },
  {
    id: 'wan-2.2-i2v-5b-720p',
    name: 'WAN 2.2 I2V 5B 720p',
    type: 'video',
    description: 'Image-to-video generation at 720p'
  },
  {
    id: 'wan-2.5',
    name: 'Alibaba WAN 2.5',
    type: 'video',
    description: 'Text or image-to-video with synced audio (480p/720p/1080p)'
  },
  {
    id: 'kling-omni-video-o1',
    name: 'Kling Omni Video O1',
    type: 'video',
    description: 'Conversational video editing with object removal'
  }
];

export class WavespeedClient {
  private apiKey: string;
  private baseURL: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.WAVESPEED_API_KEY || '';
    this.baseURL = process.env.WAVESPEED_BASE_URL || 'https://api.wavespeed.ai/api/v3';
  }

  async createTask(modelUuid: string, params: Record<string, any>): Promise<{ task_id: string }> {
    const response = await fetch(`${this.baseURL}/${modelUuid}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(params)
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Wavespeed API error: ${response.status} - ${error}`);
    }

    return response.json();
  }

  async getTaskStatus(modelUuid: string, taskId: string): Promise<any> {
    const response = await fetch(`${this.baseURL}/${modelUuid}/status/${taskId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`
      }
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Wavespeed API error: ${response.status} - ${error}`);
    }

    return response.json();
  }

  async waitForResult(modelUuid: string, taskId: string, maxWaitTime: number = 600000): Promise<any> {
    const startTime = Date.now();
    const pollInterval = 5000;

    while (Date.now() - startTime < maxWaitTime) {
      const status = await this.getTaskStatus(modelUuid, taskId);
      
      if (status.status === 'completed' || status.state === 'COMPLETED') {
        return status;
      }
      
      if (status.status === 'failed' || status.state === 'FAILED') {
        throw new Error(`Task failed: ${status.error || 'Unknown error'}`);
      }

      await new Promise(resolve => setTimeout(resolve, pollInterval));
    }

    throw new Error('Task timeout: Maximum wait time exceeded');
  }

  async generateImage(params: {
    prompt: string;
    model?: string;
    width?: number;
    height?: number;
    num_outputs?: number;
  }): Promise<{ images: string[] }> {
    const modelId = params.model || 'ideogram-v3-turbo';
    
    const taskResponse = await this.createTask(modelId, {
      prompt: params.prompt,
      width: params.width || 1024,
      height: params.height || 1024,
      num_outputs: params.num_outputs || 1
    });

    const result = await this.waitForResult(modelId, taskResponse.task_id);
    
    return {
      images: result.output || result.outputs || []
    };
  }

  async generateVideo(params: {
    prompt: string;
    model?: string;
    duration?: number;
    resolution?: string;
    fps?: number;
  }): Promise<{ task_id: string; video_url?: string }> {
    const modelId = params.model || 'wan-2.5';
    
    const taskResponse = await this.createTask(modelId, {
      prompt: params.prompt,
      duration: params.duration || 5,
      resolution: params.resolution || '720p',
      fps: params.fps || 30
    });

    return {
      task_id: taskResponse.task_id
    };
  }
}

export function getWavespeedClient(apiKey?: string): WavespeedClient {
  return new WavespeedClient(apiKey);
}
