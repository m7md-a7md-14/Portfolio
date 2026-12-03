/** Private admin web app. Deploy for the owner only; never publish anonymously. */
function doGet() {
  assertOwner_();
  return HtmlService.createTemplateFromFile('Admin').evaluate()
    .setTitle('Portfolio Admin').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function include(file) { return HtmlService.createHtmlOutputFromFile(file).getContent(); }
function assertOwner_() {
  var configured = String(PropertiesService.getScriptProperties().getProperty('ADMIN_EMAIL') || '').trim().toLowerCase();
  var active = String(Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  if (!configured || !active || active !== configured) throw new Error('Access denied.');
}
function getAdminBootstrap() {
  assertOwner_();
  return { email: Session.getActiveUser().getEmail(), tabs: listAdminTabs_(), pickerKey: getProp_('PICKER_API_KEY'), pickerAppId: getProp_('PICKER_APP_ID'), folders: { image: getApprovedFolderId_('image'), cv: getApprovedFolderId_('cv') }, passwordConfigured: !!getProp_('ADMIN_PASSWORD_HASH') };
}
function getProp_(key) { return PropertiesService.getScriptProperties().getProperty(key) || ''; }
function jsonResult_(fn) {
  assertOwner_();
  try { return { ok: true, value: fn() }; }
  catch (e) { console.error(String(e && e.message || e)); return { ok: false, error: 'The request could not be completed.' }; }
}

