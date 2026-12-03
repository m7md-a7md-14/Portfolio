/* Public, read-only Apps Script transport. Fetch is preferred; JSONP is a CORS fallback. */
(function registerPortfolioDataApi() {
  'use strict';
  const CALLBACK_NAME = 'portfolioDataCallback';
  let pending = null;
  let lastFailureAt = 0;

  function validEndpoint(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && url.hostname === 'script.google.com';
    } catch (_error) { return false; }
  }

  function endpointUrl(endpoint) {
    const url = new URL(endpoint);
    url.searchParams.set('callback', CALLBACK_NAME);
    url.searchParams.set('v', '1');
    return url.href;
  }

  function validPayload(value) {
    return Boolean(value && value.ok === true && value.data && typeof value.data === 'object' && !Array.isArray(value.data));
  }

  function load() {
    const settings = window.PORTFOLIO_SETTINGS || {};
    const endpoint = String(settings.apiUrl || '').trim();
    if (!validEndpoint(endpoint)) return Promise.resolve(null);
    if (pending) return pending;
    if (Date.now() - lastFailureAt < 60000) return Promise.resolve(null);

    const timeoutMs = Math.max(1000, Math.min(Number(settings.requestTimeoutMs) || 8000, 15000));
    pending = fetch(endpointUrl(endpoint), {
      method: 'GET',
      mode: 'cors',
      credentials: 'omit',
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs)
    }).then(response => {
      if (!response.ok) throw new Error('Public data request failed');
      return response.text();
    }).then(payload => {
      const match = /^portfolioDataCallback\((\{[\s\S]*\})\);?$/.exec(String(payload).trim());
      if (!match) throw new Error('Invalid public data response');
      payload = JSON.parse(match[1]);
      if (!validPayload(payload)) throw new Error('Invalid public data response');
      lastFailureAt = 0;
      return payload.data;
    }).catch(() => jsonp(endpoint, timeoutMs)).then(data => {
      if (!data) lastFailureAt = Date.now();
      return data;
    }).finally(() => { pending = null; });
    return pending;
  }

  function jsonp(endpoint, timeoutMs) {
    return new Promise(resolve => {
      const script = document.createElement('script');
      let finished = false;
      const finish = value => {
        if (finished) return;
        finished = true;
        window[CALLBACK_NAME] = noop;
        script.remove();
        clearTimeout(timer);
        resolve(value);
        // Remove the inert late-response handler after the browser's script task queue drains.
        setTimeout(() => { if (window[CALLBACK_NAME] === noop) delete window[CALLBACK_NAME]; }, 1000);
      };
      const noop = () => {};
      window[CALLBACK_NAME] = value => finish(validPayload(value) ? value.data : null);
      const timer = setTimeout(() => finish(null), timeoutMs);
      script.onerror = () => finish(null);
      script.referrerPolicy = 'no-referrer';
      script.src = endpointUrl(endpoint);
      document.head.appendChild(script);
    });
  }

  window.addEventListener('online', () => { lastFailureAt = 0; });
  window.PortfolioDataApi = Object.freeze({ load });
})();

