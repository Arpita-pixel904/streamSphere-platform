export async function generateStreamingRecommendation({ prompt, context = {} }) {
  const normalized = prompt.trim();
  const provider = process.env.LLM_PROVIDER || 'mock';

  return {
    provider,
    model: 'streamsphere-curator-v1',
    prompt: normalized,
    context,
    recommendation: {
      summary: `Curated playback plan for: ${normalized}`,
      suggestedBitrate: '1080p-ABR',
      confidence: 0.92
    },
    generatedAt: new Date().toISOString()
  };
}