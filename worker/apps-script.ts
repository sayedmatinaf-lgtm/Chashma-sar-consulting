import type { InquirySubmission } from '../src/data/inquiry';

export interface AppsScriptConfig {
  APPS_SCRIPT_WEB_APP_URL: string;
  APPS_SCRIPT_SHARED_SECRET: string;
}

export async function forwardInquiry(env: AppsScriptConfig, inquiry: InquirySubmission) {
  const url = new URL(env.APPS_SCRIPT_WEB_APP_URL);
  if (url.origin !== 'https://script.google.com' ||
      !/^(?:\/a\/macros\/[\w.-]+|\/macros)\/s\/[\w-]+\/exec$/.test(url.pathname) ||
      url.username || url.password || url.search || url.hash) {
    return false;
  }

  const signal = AbortSignal.timeout(22000);
  let response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret: env.APPS_SCRIPT_SHARED_SECRET, inquiry }),
    redirect: 'manual',
    signal,
  });

  if (response.status === 302 || response.status === 303) {
    const location = response.headers.get('Location');
    if (!location) return false;
    const redirected = new URL(location, url);
    if (redirected.origin !== 'https://script.googleusercontent.com' ||
        redirected.username || redirected.password) return false;

    // The redirect serves the result of the original POST. Fetch it without the POST body or secret.
    response = await fetch(redirected, { method: 'GET', redirect: 'error', signal });
  }

  if (!response.ok || response.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
    return false;
  }
  const result = await response.json() as { status?: string; submissionId?: string } | null;
  return result?.status === 'saved' && result.submissionId === inquiry.submissionId;
}
