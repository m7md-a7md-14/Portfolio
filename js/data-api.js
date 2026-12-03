/* Loads the public portfolio payload through a fixed-name JSONP callback.
 * Apps Script ContentService does not expose configurable CORS headers, so
 * the public read endpoint returns data-only JSONP. Admin calls never use it.
 */
(function registerPortfolioDataApi() {
  'use strict';

  const CALLBACK_NAME = 'portfolioDataCallback';
  let pending = null;

  function validEndpoint(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && url.hostname === 'script.google.com';
    } catch (_error) {
      return false;
    }
  }

  function load() {
    const settings = window.PORTFOLIO_SETTINGS || {};
    const endpoint = String(settings.apiUrl || '').trim();
    if (!validEndpoint(endpoint)) return Promise.resolve(null);
    if (pending) return pending;

    pending = new Promise((resolve) => {
      const script = document.createElement('script');
      let finished = false;
      const timeout = Math.max(1000, Math.min(Number(settings.requestTimeoutMs) || 8000, 15000));

      const finish = (value) => {
        if (finished) return;
        finished = true;
        window[CALLBACK_NAME] = undefined;
        script.remove();
        clearTimeout(timer);
        resolve(value);
      };

      // The callback name is fixed locally; response data is parsed as JSON.
      window[CALLBACK_NAME] = (response) => {
        if (!response || response.ok !== true || !response.data || typeof response.data !== 'object') {
          finish(null);
          return;
        }
        finish(response.data);
      };

      const timer = setTimeout(() => finish(null), timeout);
      script.onerror = () => finish(null);
      script.referrerPolicy = 'no-referrer';
      const separator = endpoint.includes('?') ? '&' : '?';
      script.src = `${endpoint}${separator}callback=${CALLBACK_NAME}&v=1`;
      document.head.appendChild(script);
    });

    return pending;
  }

  window.PortfolioDataApi = Object.freeze({ load });
})();
