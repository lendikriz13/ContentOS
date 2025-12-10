import { useState } from 'react';

export function useAnthropic() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateDraft = async (prompt) => {
    setLoading(true);
    setError(null);

    try {
      const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

      if (!apiKey || apiKey === 'your_api_key_here') {
        throw new Error('Anthropic API key not configured. Please add it in Settings.');
      }

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 1024,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to generate draft');
      }

      const data = await response.json();
      const content = data.content[0].text;

      console.log('Draft generated successfully:', content);
      setLoading(false);
      return content;

    } catch (err) {
      console.error('Error generating draft:', err);
      setError(err.message);
      setLoading(false);
      throw err;
    }
  };

  return {
    generateDraft,
    loading,
    error
  };
}
