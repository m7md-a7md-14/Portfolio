/** Owner identity is enforced by Google deployment and ADMIN_EMAIL. This is an extra password gate. */
var AUTH_ITERATIONS_ = 120000;
function setInitialAdminPassword(password) {
  assertOwner_();
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('ADMIN_PASSWORD_HASH')) throw new Error('Password is already configured. Use changeAdminPassword.');
  storePassword_(password);
  return true;
}
function changeAdminPassword(currentPassword, nextPassword) {
  assertOwner_();
  if (!verifyPassword_(currentPassword)) throw new Error('Current password is incorrect.');
  storePassword_(nextPassword);
  return true;
}
function verifyAdminPassword(password) {
  assertOwner_();
  var cache = CacheService.getUserCache();
  var lock = LockService.getUserLock();
  lock.waitLock(5000);
  try {
    var failKey = 'login-failures';
    var failures = Number(cache.get(failKey) || 0);
    if (failures >= 5) throw new Error('Too many attempts. Wait 15 minutes.');
    if (!verifyPassword_(password)) {
      cache.put(failKey, String(failures + 1), 900);
      throw new Error('Password is incorrect.');
    }
    cache.remove(failKey);
    var token = Utilities.getUuid() + Utilities.getUuid();
    cache.put('admin-session-' + token, '1', 900);
    return token;
  } finally { lock.releaseLock(); }
}
function requireAdminSession_(token) {
  assertOwner_();
  if (!token || CacheService.getUserCache().get('admin-session-' + String(token)) !== '1') throw new Error('Admin session expired.');
}
function storePassword_(password) {
  var value = String(password || '');
  if (value.length < 16 || value.length > 128) throw new Error('Use a password between 16 and 128 characters.');
  var salt = Utilities.getUuid() + Utilities.getUuid();
  var hash = derivePassword_(value, salt, AUTH_ITERATIONS_);
  var props = PropertiesService.getScriptProperties();
  props.setProperties({ ADMIN_PASSWORD_SALT: salt, ADMIN_PASSWORD_HASH: hash, ADMIN_PASSWORD_ITERATIONS: String(AUTH_ITERATIONS_) });
}
function verifyPassword_(password) {
  var value = String(password || '');
  if (value.length < 16 || value.length > 128) return false;
  var props = PropertiesService.getScriptProperties();
  var expected = props.getProperty('ADMIN_PASSWORD_HASH');
  if (!expected) throw new Error('Admin password has not been configured.');
  var actual = derivePassword_(value, props.getProperty('ADMIN_PASSWORD_SALT'), Number(props.getProperty('ADMIN_PASSWORD_ITERATIONS')) || AUTH_ITERATIONS_);
  if (actual.length !== expected.length) return false;
  var mismatch = 0;
  for (var i = 0; i < actual.length; i++) mismatch |= actual.charCodeAt(i) ^ expected.charCodeAt(i);
  return mismatch === 0;
}
/** PBKDF2-HMAC-SHA256 using byte-array inputs as required by Apps Script Utilities. */
function derivePassword_(password, salt, iterations) {
  var key = Utilities.newBlob(password, 'text/plain').getBytes();
  // PBKDF2's first block is salt followed by INT32_BE(1), encoded as four bytes.
  var blockInput = Utilities.newBlob(salt + '\u0000\u0000\u0000\u0001', 'application/octet-stream').getBytes();
  var first = Utilities.computeHmacSha256Signature(blockInput, key);
  var block = first.slice();
  for (var i = 1; i < iterations; i++) {
    first = Utilities.computeHmacSha256Signature(first, key);
    for (var j = 0; j < block.length; j++) block[j] = block[j] ^ first[j];
  }
  return Utilities.base64Encode(block);
}
