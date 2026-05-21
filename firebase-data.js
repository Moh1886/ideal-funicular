var db, memorialsRef;
var firebaseAvailable = false;

function initFirebase() {
  if (typeof firebase === 'undefined') { firebaseAvailable = false; return; }
  if (FIREBASE_CONFIG.projectId === 'YOUR_PROJECT_ID' || FIREBASE_CONFIG.apiKey === 'YOUR_API_KEY') {
    firebaseAvailable = false; return;
  }
  try {
    if (!firebase.apps.length) { firebase.initializeApp(FIREBASE_CONFIG); }
    db = firebase.firestore();
    memorialsRef = db.collection('memorials');
    firebaseAvailable = true;
  } catch(e) {
    console.warn('Firebase init failed, using localStorage', e);
    firebaseAvailable = false;
  }
}

function generateId() {
  return 'mem_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 8);
}

function getMemorials(callback) {
  if (firebaseAvailable) {
    memorialsRef.orderBy('createdAt', 'desc').onSnapshot(function(snapshot) {
      var list = [];
      snapshot.forEach(function(doc) { list.push(doc.data()); });
      callback(list);
    });
  } else {
    var data = localStorage.getItem('memorials_data');
    var list = data ? JSON.parse(data) : [];
    callback(list);
  }
}

function getMemorialOnce(id, callback) {
  if (firebaseAvailable) {
    memorialsRef.where('id', '==', id).get().then(function(snapshot) {
      if (!snapshot.empty) { callback(snapshot.docs[0].data()); }
      else { callback(null); }
    }).catch(function() { callback(null); });
  } else {
    var data = localStorage.getItem('memorials_data');
    var list = data ? JSON.parse(data) : [];
    var found = null;
    for (var i = 0; i < list.length; i++) { if (list[i].id === id) { found = list[i]; break; } }
    callback(found);
  }
}

function getAllMemorialsOnce(callback) {
  if (firebaseAvailable) {
    memorialsRef.orderBy('createdAt', 'desc').get().then(function(snapshot) {
      var list = [];
      snapshot.forEach(function(doc) { list.push(doc.data()); });
      callback(list);
    }).catch(function() { callback([]); });
  } else {
    var data = localStorage.getItem('memorials_data');
    var list = data ? JSON.parse(data) : [];
    callback(list);
  }
}

function saveMemorial(data, callback) {
  if (firebaseAvailable) {
    if (data.id) {
      memorialsRef.doc(data.id).set(data).then(function() { if (callback) callback(data); }).catch(function() { if (callback) callback(null); });
    } else {
      data.id = generateId();
      data.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      memorialsRef.doc(data.id).set(data).then(function() { if (callback) callback(data); }).catch(function() { if (callback) callback(null); });
    }
  } else {
    data.id = data.id || generateId();
    data.createdAt = data.createdAt || new Date().toISOString();
    var stored = localStorage.getItem('memorials_data');
    var list = stored ? JSON.parse(stored) : [];
    var found = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === data.id) { list[i] = data; found = true; break; }
    }
    if (!found) list.unshift(data);
    localStorage.setItem('memorials_data', JSON.stringify(list));
    if (callback) callback(data);
  }
}

function deleteMemorial(id, callback) {
  if (firebaseAvailable) {
    memorialsRef.doc(id).delete().then(function() { if (callback) callback(); }).catch(function() { if (callback) callback(); });
  } else {
    var stored = localStorage.getItem('memorials_data');
    var list = stored ? JSON.parse(stored) : [];
    list = list.filter(function(m) { return m.id !== id; });
    localStorage.setItem('memorials_data', JSON.stringify(list));
    if (callback) callback();
  }
}
