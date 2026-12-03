/** Strict allowlist: admin can edit only the normalized content tabs. */
var ADMIN_SHEETS_ = Object.freeze({
  Profile:['key','value'], Stats:['value','label','sort_order','enabled'], Services:['icon','title','text','sort_order','enabled'],
  Terminal:['command','response','sort_order','enabled'], Projects:['title','where','line','plain','metrics','tags','details','sort_order','enabled'],
  Experience:['kind','role','organization','date','current','description','sort_order','enabled'], Skills:['group','items','learning','sort_order','enabled'],
  Courses:['course','sort_order','enabled'], Contact:['icon','label','value','url','sort_order','enabled'], Pipeline:['name','status','note','highlights','sort_order','enabled'],
  Security:['icon','title','text','sort_order','enabled'], FirewallRules:['action','source','destination','service','sort_order','enabled'],
  MapNodes:['id','label','sub','type','x','y','description','plain','sort_order','enabled'], MapLinks:['source','target','sort_order','enabled'],
  MapLegend:['type','label','sort_order','enabled'], Images:['asset_id','section','record_key','drive_file_id','drive_url','alt_text','sort_order','enabled','published'],
  CV:['id','label','drive_file_id','drive_url','filename','updated_at','enabled','published']
});
function listAdminTabs_() { return Object.keys(ADMIN_SHEETS_); }
function getAdminTable(token, tab) {
  return jsonResult_(function () {
    requireAdminSession_(token); assertSheetAuthorized_(); var schema = ADMIN_SHEETS_[tab]; if (!schema) throw new Error('Unsupported tab');
    var values = readAdminTab_(tab);
    if (!values.length || schema.some(function (h) { return values[0].indexOf(h) < 0; })) throw new Error('Schema mismatch: ' + tab);
    return { headers: values[0], rows: values.slice(1, 251) };
  });
}
function saveAdminRow(token, tab, rowIndex, row) {
  return jsonResult_(function () {
    requireAdminSession_(token); assertSheetAuthorized_(); var headers = ADMIN_SHEETS_[tab]; if (!headers || !row || typeof row !== 'object') throw new Error('Invalid row');
    var lock = LockService.getScriptLock(); lock.waitLock(5000);
    try {
      var current = readAdminTab_(tab); var actual = current[0] || [];
      if (actual.length!==headers.length || headers.some(function (h) { return actual.indexOf(h) < 0; })) throw new Error('Schema mismatch');
      var target = Number(rowIndex);
      if (!Number.isInteger(target) || (target !== 0 && (target < 2 || target > 251 || target > current.length))) throw new Error('Invalid row number');
      var existingRow = target >= 2 ? (current[target - 1] || []) : [];
      var values = actual.map(function (h, col) {
        // Only the dedicated publish action may change the public media flag.
        if (h === 'published' && target >= 2) return existingRow[col] || 'FALSE';
        return normalizeCell_(h, row[h]);
      });
      var id=getAdminSpreadsheetId_();
      if (target === 0) Sheets.Spreadsheets.Values.append({values:[values]},id,"'"+tab+"'!A1",{valueInputOption:'RAW',insertDataOption:'INSERT_ROWS'});
      else Sheets.Spreadsheets.Values.update({values:[values]},id,"'"+tab+"'!A"+target,{valueInputOption:'RAW'});
      return true;
    } finally { lock.releaseLock(); }
  });
}
function getPickerToken(token) { requireAdminSession_(token); return ScriptApp.getOAuthToken(); }
function authorizePortfolioSpreadsheet(token, selectedFileId) {
  requireAdminSession_(token);
  if (String(selectedFileId)!==getAdminSpreadsheetId_()) throw new Error('Select the configured portfolio workbook.');
  var info=Sheets.Spreadsheets.get(getAdminSpreadsheetId_(),{fields:'spreadsheetId,properties.title'});
  PropertiesService.getScriptProperties().setProperty('SHEET_PICKER_AUTHORIZED','true');
  return info.properties.title;
}
function assertSheetAuthorized_() { if(PropertiesService.getScriptProperties().getProperty('SHEET_PICKER_AUTHORIZED')!=='true') throw new Error('Authorize the workbook with Picker first.'); }
function authorizeAssetFolder(token, kind, selectedFolderId) {
  requireAdminSession_(token);
  var expected=getApprovedFolderId_(kind);
  if(!expected||String(selectedFolderId)!==expected) throw new Error('Select the matching approved folder.');
  var folder=Drive.Files.get(expected,{fields:'id,name,mimeType'});
  if(folder.mimeType!=='application/vnd.google-apps.folder') throw new Error('Configured Drive item is not a folder.');
  return folder.name;
}
function getAdminSpreadsheetId_() { var id=String(getProp_('SPREADSHEET_ID') || '').trim(); if(!id) throw new Error('SPREADSHEET_ID is not configured.'); return id; }
function getApprovedFolderId_(kind) { var key=kind==='image'?'IMAGES_FOLDER_ID':kind==='cv'?'CV_FOLDER_ID':''; var id=key?String(getProp_(key)||'').trim():''; if(!id) throw new Error('Approved media folder is not configured.'); return id; }
function readAdminTab_(tab) {
  var range = "'" + tab.replace(/'/g, "''") + "'!A1:Z251";
  return Sheets.Spreadsheets.Values.get(getAdminSpreadsheetId_(), range, {valueRenderOption:'FORMATTED_VALUE'}).values || [];
}
function colLetter_(n) { var s=''; while(n>0){var r=(n-1)%26;s=String.fromCharCode(65+r)+s;n=Math.floor((n-1)/26);}return s; }
function savePickedAsset(token, kind, fileId, recordKey, altText) {
  return jsonResult_(function () {
    requireAdminSession_(token); assertSheetAuthorized_();
    if (kind !== 'image' && kind !== 'cv') throw new Error('Invalid asset kind');
    var folderId = getApprovedFolderId_(kind);
    var file = Drive.Files.get(String(fileId), {fields:'id,name,mimeType,webViewLink,parents,size'});
    if (!file.parents || file.parents.indexOf(folderId) < 0) throw new Error('Choose a file inside its designated folder.');
    var allowed = kind === 'cv' ? ['application/pdf'] : ['image/jpeg','image/png','image/webp'];
    if (allowed.indexOf(file.mimeType) < 0 || Number(file.size || 0) > 5242880) throw new Error('File type or size is not allowed.');
    var filePerms=Drive.Permissions.list(file.id,{fields:'permissions(type,role)'}).permissions||[];
    if(filePerms.some(function(p){return p.type==='anyone'})) throw new Error('This file is already public through a Drive permission.');
    var sheetName = kind === 'cv' ? 'CV' : 'Images';
    var sheetRows = readAdminTab_(sheetName); var head=sheetRows[0]||[];
    if (!head.length) throw new Error('Missing tab: ' + sheetName);
    var required = kind === 'cv' ? ADMIN_SHEETS_.CV : ADMIN_SHEETS_.Images;
    if (required.some(function(h){return head.indexOf(h)<0;})) throw new Error('Media tab schema needs the published column.');
    var row = {};
    if (kind === 'cv') Object.assign(row,{id:'main',label:'CV',drive_file_id:file.id,drive_url:'https://drive.google.com/uc?export=view&id='+file.id,filename:file.name,updated_at:new Date().toISOString(),enabled:'TRUE',published:'FALSE'});
    else Object.assign(row,{asset_id:'img-'+file.id,section:'project',record_key:String(recordKey||'').slice(0,80),drive_file_id:file.id,drive_url:'https://drive.google.com/uc?export=view&id='+file.id,alt_text:String(altText||file.name).slice(0,240),sort_order:999,enabled:'TRUE',published:'FALSE'});
    var values=head.map(function(h){return normalizeCell_(h,row[h]||'');});
    var lock=LockService.getScriptLock(); lock.waitLock(5000);
    try {
      var id=getAdminSpreadsheetId_();
      if (kind==='cv') {
        var idColumn=head.indexOf('id')+1;
        var found=sheetRows.slice(1).findIndex(function(r){return r[idColumn-1]==='main'});
        if(found>=0) Sheets.Spreadsheets.Values.update({values:[values]},id,"'CV'!A"+(found+2),{valueInputOption:'RAW'});
        else Sheets.Spreadsheets.Values.append({values:[values]},id,"'CV'!A1",{valueInputOption:'RAW',insertDataOption:'INSERT_ROWS'});
      } else Sheets.Spreadsheets.Values.append({values:[values]},id,"'Images'!A1",{valueInputOption:'RAW',insertDataOption:'INSERT_ROWS'});
    } finally {lock.releaseLock();}
    return {name:file.name, published:false};
  });
}
function uploadAsset(token, kind, fileName, mimeType, base64, recordKey, altText) {
  return jsonResult_(function(){
    requireAdminSession_(token); assertSheetAuthorized_();
    var cv=kind==='cv'; if(!cv&&kind!=='image') throw new Error('Invalid asset kind.');
    var name=String(fileName||'').replace(/[\\/\r\n\u0000-\u001f]/g,'_').slice(0,180);
    var allowed=cv?['application/pdf']:['image/jpeg','image/png','image/webp'];
    if(allowed.indexOf(String(mimeType))<0) throw new Error('Unsupported media type.');
    var bytes=Utilities.base64Decode(String(base64||'')); if(!bytes.length||bytes.length>5242880) throw new Error('File must be under 5 MB.');
    var sig=bytes.slice(0,12).map(function(b){return (b<0?b+256:b).toString(16).padStart(2,'0')}).join('');
    var valid=cv?sig.indexOf('25504446')===0:(sig.indexOf('89504e47')===0||sig.indexOf('ffd8ff')===0||sig.slice(0,8)==='52494646'&&sig.slice(16,24)==='57454250');
    if(!valid) throw new Error('File signature does not match the allowed type.');
    var folderId=getApprovedFolderId_(cv?'cv':'image');
    var folderPermissions=Drive.Permissions.list(folderId,{fields:'permissions(type,role)'}).permissions||[];
    if(folderPermissions.some(function(p){return p.type==='anyone'})) throw new Error('The selected Drive folder is already public.');
    var blob=Utilities.newBlob(bytes,String(mimeType),name);
    var file=Drive.Files.create({name:name,mimeType:String(mimeType),parents:[folderId]},blob,{fields:'id,name'});
    var result=savePickedAsset(token,kind,file.id,recordKey,altText);
    if(!result.ok) { Drive.Files.delete(file.id); throw new Error(result.error); }
    return result.value;
  });
}
function setAssetPublished(token, fileId, publish) {
  return jsonResult_(function(){
    requireAdminSession_(token); assertSheetAuthorized_();
    var id=String(fileId); var match=null;
    ['Images','CV'].some(function(name){var values=readAdminTab_(name);if(!values.length)return false;var ix=values[0].indexOf('drive_file_id');var pub=values[0].indexOf('published');if(ix<0||pub<0)return false;for(var r=1;r<values.length;r++){if(values[r][ix]===id){match={sheet:name,row:r+1,pub:pub+1};return true}}return false;});
    if(!match) throw new Error('Asset record not found.');
    var createdPermissionId = '';
    if(publish){
      var asset=Drive.Files.get(id,{fields:'mimeType,size,parents'});
      var expected=getApprovedFolderId_(match.sheet==='CV'?'cv':'image');
      var allowed=match.sheet==='CV'?['application/pdf']:['image/jpeg','image/png','image/webp'];
      if(allowed.indexOf(asset.mimeType)<0||Number(asset.size||0)>5242880) throw new Error('File type or size is not allowed.');
      var parents=asset.parents||[];
      if(parents.indexOf(expected)<0) throw new Error('Asset is outside the approved folder.');
      var filePerms=Drive.Permissions.list(id,{fields:'permissions(type,role)'}).permissions||[];
      if(filePerms.some(function(p){return p.type==='anyone'})) throw new Error('The file is already public through a Drive permission.');
      var permissions=Drive.Permissions.list(expected,{fields:'permissions(type,role)'}).permissions||[];
      if(permissions.some(function(p){return p.type==='anyone'})) throw new Error('Folder is public; secure it in Drive before publishing individual files.');
      var created=Drive.Permissions.create({type:'anyone',role:'reader'},id,{sendNotificationEmail:false});
      createdPermissionId=created.id||'';
    } else {
      var list=Drive.Permissions.list(id,{fields:'permissions(id,type,role)'}).permissions||[];
      list.filter(function(p){return p.type==='anyone'}).forEach(function(p){Drive.Permissions.delete(id,p.id)});
    }
    try {
      Sheets.Spreadsheets.Values.update({values:[[publish?'TRUE':'FALSE']]},getAdminSpreadsheetId_(),"'"+match.sheet+"'!"+colLetter_(match.pub)+match.row,{valueInputOption:'RAW'});
    } catch(updateError) {
      // Roll back a newly public permission if the sheet update failed.
      if(publish&&createdPermissionId) {
        try { Drive.Permissions.delete(id,createdPermissionId); }
        catch(cleanupError) { console.error('Could not roll back public asset permission: '+String(cleanupError)); }
      }
      throw updateError;
    }
    return {published:!!publish};
  });
}
function normalizeCell_(header, value) {
  var s = String(value == null ? '' : value).slice(0, 5000);
  if (['enabled','published','current','learning'].indexOf(header) >= 0) return /^(true|false)$/i.test(s) ? s.toUpperCase() : 'FALSE';
  if (['sort_order','x','y'].indexOf(header) >= 0) { var n = Number(s); if (!Number.isFinite(n) || Math.abs(n) > 1000000) throw new Error('Invalid numeric field'); return n; }
  if (/^[-=+@]/.test(s)) throw new Error('Formula-like values are not allowed.');
  return s;
}


