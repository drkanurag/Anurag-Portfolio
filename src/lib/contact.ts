export type ContactErrorKind = 'timeout' | 'rate-limit' | 'network' | 'server';

export class ContactSubmissionError extends Error {
  public readonly kind: ContactErrorKind;
  public readonly status?: number;

  constructor(kind: ContactErrorKind, message: string, status?: number) {
    super(message);
    this.name = 'ContactSubmissionError';
    this.kind = kind;
    this.status = status;
  }
}

export async function sendContactMessage(
  endpoint: string,
  payload: Record<string, string>,
  options: { timeoutMs?: number; signal?: AbortSignal } = {}
): Promise<boolean> {
  const { timeoutMs = 10000, signal: externalSignal } = options;
  const controller = new AbortController();
  let timedOut = false;

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      throw new DOMException('Request aborted', 'AbortError');
    }
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  const timeoutId = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.status === 429) {
      throw new ContactSubmissionError(
        'rate-limit',
        'Too many requests in a short period. Please wait a minute or use direct email.',
        429
      );
    }

    if (!response.ok) {
      throw new ContactSubmissionError(
        'server',
        `The form service returned an error (HTTP ${response.status}). Please try again or email directly.`,
        response.status
      );
    }

    return true;
  } catch (err) {
    if (err instanceof ContactSubmissionError) {
      throw err;
    }
    if (timedOut) {
      throw new ContactSubmissionError(
        'timeout',
        'The request timed out after 10 seconds. It is uncertain whether the message was delivered — please check or follow up via direct email to avoid duplicates.'
      );
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new ContactSubmissionError(
      'network',
      'A network error prevented submission. Check your connection and try again, or use direct email.'
    );
  } finally {
    window.clearTimeout(timeoutId);
    externalSignal?.removeEventListener('abort', onExternalAbort);
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}
