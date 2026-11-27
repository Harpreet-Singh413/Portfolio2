export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

export async function submitContactMessage(payload: ContactPayload): Promise<{ success: boolean; message: string }> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

  if (!endpoint || endpoint.trim() === '') {
    return {
      success: false,
      message: 'UNCONFIGURED_ENDPOINT',
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`Server returned HTTP ${res.status}`);
    }

    return {
      success: true,
      message: 'Message delivered successfully.',
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Unknown network failure';
    return {
      success: false,
      message: errorMessage,
    };
  }
}
