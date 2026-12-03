/**
 * Public, read-only API for the portfolio website. Never add write handlers here.
 */
function doGet(e) {
  var callback = e && e.parameter ? String(e.parameter.callback || '') : '';
  if (callback !== 'portfolioDataCallback') {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'unsupported_request' }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  try {
    var payload = readCachedPortfolio_();
    var safeJson = JSON.stringify({ ok: true, data: payload })
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
    return ContentService.createTextOutput(callback + '(' + safeJson + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  } catch (error) {
    // Keep internal exception details in Apps Script logs only.
    console.error('Public portfolio read failed: ' + String(error && error.message || error));
    return ContentService.createTextOutput(callback + '({"ok":false,"error":"data_unavailable"});')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
}
function readCachedPortfolio_() {
  var cache = CacheService.getScriptCache();
  var cached = cache.get('public-portfolio-v1');
  if (cached) return JSON.parse(cached);
  var data = buildPublicPortfolio_();
  cache.put('public-portfolio-v1', JSON.stringify(data), 60);
  return data;
}
/** Restrict this bound script to the one approved workbook. */
function getPortfolioSpreadsheet_() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var configuredId = String(PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID') || '').trim();
  if (!spreadsheet || !configuredId || spreadsheet.getId() !== configuredId) {
    throw new Error('This script is not bound to the configured portfolio workbook.');
  }
  return spreadsheet;
}
/** Run once from the bound script editor to authorize the configured sheet file. */
function authorizeConfiguredPortfolioSheet() {
  return 'Authorized portfolio workbook: ' + getPortfolioSpreadsheet_().getName();
}
