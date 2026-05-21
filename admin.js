function showToast(msg) {
  var el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  setTimeout(function() { el.classList.remove('show'); }, 3000);
}

function sha256(str) {
  if (typeof CryptoJS !== 'undefined') { return CryptoJS.SHA256(str).toString(); }
  var hash = 0;
  for (var i = 0; i < str.length; i++) { var c = str.charCodeAt(i); hash = ((hash << 5) - hash) + c; hash |= 0; }
  return hash.toString();
}

function checkAuth() {
  var authed = sessionStorage.getItem('admin_authed');
  if (authed !== 'true') { showLogin(); return false; }
  showDashboard(); return true;
}

function showLogin() {
  document.getElementById('loginBox').style.display = 'block';
  document.getElementById('dashboardBox').style.display = 'none';
}

function showDashboard() {
  document.getElementById('loginBox').style.display = 'none';
  document.getElementById('dashboardBox').style.display = 'block';
  loadTable();
}

function doLogin() {
  var pass = document.getElementById('passwordInput').value;
  if (sha256(pass) === ADMIN_PASSWORD_HASH) {
    sessionStorage.setItem('admin_authed', 'true');
    showDashboard();
  } else {
    document.getElementById('loginError').textContent = t('wrongPassword');
  }
}

function logout() {
  sessionStorage.removeItem('admin_authed');
  showLogin();
}

var editingId = null;

function loadTable() {
  getAllMemorialsOnce(function(list) {
    var tbody = document.getElementById('memorialsTable');
    var countEl = document.getElementById('memorialsCount');
    if (countEl) countEl.textContent = t('memorialsCount', {count: list.length});
    if (!list || list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#999;">' + t('noMemorials') + '</td></tr>';
      return;
    }
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      var link = window.location.origin + window.location.pathname.replace('admin.html','memorial.html') + '?id=' + m.id;
      html += '<tr>'
        + '<td>' + m.name + '</td>'
        + '<td>' + (m.birthDate || '-') + '</td>'
        + '<td>' + (m.deathDate || '-') + '</td>'
        + '<td><button class="btn btn-sm" style="background:#8e44ad;color:#fff;border:none;" onclick="downloadStandaloneHTML(\'' + m.id + '\')">' + t('downloadHtml') + '</button></td>'
        + '<td>'
        + '  <div style="display:flex;gap:6px;justify-content:center;">'
        + '    <a href="' + link + '" target="_blank" class="btn btn-sm btn-outline" style="text-decoration:none;display:inline-flex;align-items:center;gap:4px;">👁️ عرض</a>'
        + '    <button class="btn btn-sm btn-outline" onclick="copyLink(\'' + link + '\')">' + t('copyLink') + '</button>'
        + '  </div>'
        + '</td>'
        + '<td><button class="btn btn-sm btn-primary" onclick="editMemorial(\'' + m.id + '\')">' + t('edit') + '</button></td>'
        + '<td><button class="btn btn-sm btn-danger" onclick="deleteMemorialPrompt(\'' + m.id + '\',\'' + m.name.replace(/'/g,"\\'") + '\')">' + t('delete') + '</button></td>'
        + '</tr>';
    }
    tbody.innerHTML = html;
  });
}

function downloadStandaloneHTML(id) {
  getAllMemorialsOnce(function(list) {
    var person = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) { person = list[i]; break; }
    }
    if (!person) { showToast('لم يتم العثور على بيانات المتوفى'); return; }
    
    showToast('جاري توليد ملف HTML المستقل...');
    
    // Fetch the raw memorial.html template
    fetch('memorial.html')
      .then(function(response) {
        if (!response.ok) { throw new Error('فشل جلب ملف القالب'); }
        return response.text();
      })
      .then(function(htmlText) {
        // Create the injection string with static data
        var injection = '\n<script>\n'
          + '  window.STATIC_PERSON_DATA = ' + JSON.stringify(person, null, 2) + ';\n'
          + '</script>\n';
        
        // Inject the data script right after <head>
        var modifiedHtml = htmlText;
        if (htmlText.indexOf('<head>') !== -1) {
          modifiedHtml = htmlText.replace('<head>', '<head>' + injection);
        } else {
          modifiedHtml = injection + htmlText;
        }
        
        // Trigger file download
        var blob = new Blob([modifiedHtml], { type: 'text/html;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        
        // Make safe filename
        var safeName = person.name.replace(/[\\/:*?"<>|]/g, '_').replace(/\s+/g, '_');
        a.href = url;
        a.download = safeName + '.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showToast('تم تحميل الملف بنجاح! ✓');
      })
      .catch(function(err) {
        console.error(err);
        showToast('حدث خطأ أثناء توليد وتحميل الملف.');
      });
  });
}

function copyLink(link) {
  navigator.clipboard.writeText(link).then(function() { showToast(t('linkCopied')); });
}

function showForm(data) {
  data = data || {};
  document.getElementById('formTitle').textContent = data.name ? t('edit') + ' - ' + data.name : t('addNew');
  document.getElementById('nameInput').value = data.name || '';
  document.getElementById('birthInput').value = data.birthDate || '';
  document.getElementById('deathInput').value = data.deathDate || '';
  document.getElementById('bioInput').value = data.bio || '';
  document.getElementById('photoInput').value = data.photoUrl || '';
  document.getElementById('messageInput').value = data.customMessage || '';
  editingId = data.id || null;
  document.getElementById('formBox').style.display = 'block';
  document.getElementById('formBox').scrollIntoView({behavior: 'smooth'});
}

function hideForm() {
  document.getElementById('formBox').style.display = 'none';
  editingId = null;
}

function submitForm() {
  var data = {
    name: document.getElementById('nameInput').value.trim(),
    birthDate: document.getElementById('birthInput').value.trim(),
    deathDate: document.getElementById('deathInput').value.trim(),
    bio: document.getElementById('bioInput').value.trim(),
    photoUrl: document.getElementById('photoInput').value.trim(),
    customMessage: document.getElementById('messageInput').value.trim()
  };
  if (!data.name) { showToast(currentLang() === 'ar' ? 'يرجى إدخال الاسم بالكامل' : 'Please enter the full name'); return; }
  if (editingId) data.id = editingId;
  saveMemorial(data, function() {
    hideForm();
    loadTable();
    showToast(t('save') + ' ✓');
  });
}

function editMemorial(id) {
  getAllMemorialsOnce(function(list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) { showForm(list[i]); return; }
    }
  });
}

function deleteMemorialPrompt(id, name) {
  if (confirm(t('confirmDelete', {name: name}))) {
    deleteMemorial(id, function() { loadTable(); showToast(t('delete') + ' ✓'); });
  }
}

function exportData() {
  getAllMemorialsOnce(function(list) {
    var blob = new Blob([JSON.stringify(list, null, 2)], {type: 'application/json'});
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'memorials_backup.json';
    a.click();
  });
}

function importData() {
  var input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = function(e) {
    var file = e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(ev) {
      try {
        var list = JSON.parse(ev.target.result);
        if (!Array.isArray(list)) { showToast(currentLang() === 'ar' ? 'صيغة الملف غير صالحة' : 'Invalid file format'); return; }
        var count = 0;
        function saveNext(i) {
          if (i >= list.length) { showToast(currentLang() === 'ar' ? 'تم استيراد ' + count + ' من السجلات بنجاح' : 'Imported ' + count + ' records successfully'); loadTable(); return; }
          saveMemorial(list[i], function() { count++; saveNext(i+1); });
        }
        saveNext(0);
      } catch(e) { showToast(currentLang() === 'ar' ? 'ملف غير صالح أو تالف' : 'Invalid or corrupted file'); }
    };
    reader.readAsText(file);
  };
  input.click();
}

document.addEventListener('DOMContentLoaded', function() {
  initFirebase();
  checkAuth();
  document.getElementById('passwordInput').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') doLogin();
  });
});
