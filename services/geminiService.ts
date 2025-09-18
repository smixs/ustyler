const baseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');
const API_ROUTE = `${baseUrl}/api/stylize`;

type StylizeImageResponse = {
  imageBase64: string;
  error?: string;
};

export const stylizeImage = async (
  base64ImageData: string,
  mimeType: string,
  stylePrompt: string
): Promise<string> => {
  try {
    const response = await fetch(API_ROUTE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ base64ImageData, mimeType, stylePrompt }),
    });

    if (!response.ok) {
      let message = 'Failed to stylize image.';
      try {
        const errorPayload = (await response.json()) as StylizeImageResponse;
        if (errorPayload?.error) {
          message = errorPayload.error;
        }
      } catch (parseError) {
        console.error('Unable to parse error response from API', parseError);
      }
      throw new Error(message);
    }

    const payload = (await response.json()) as StylizeImageResponse;

    if (!payload?.imageBase64) {
      throw new Error('No image returned from API.');
    }

    return payload.imageBase64;
  } catch (error) {
    console.error('Error calling stylize API:', error);
    throw new Error('Failed to stylize image.');
  }
};
