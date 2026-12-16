// Ez a fájl fogadja a telefonos értesítéseket, akkor is, ha az app nincs megnyitva (Farmocska 2.3).
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAP7dh98ag-QkGkt3TG9yrgO00f7hmWnes",
  authDomain: "farmocska-af61e.firebaseapp.com",
  projectId: "farmocska-af61e",
  storageBucket: "farmocska-af61e.firebasestorage.app",
  messagingSenderId: "396975209285",
  appId: "1:396975209285:web:578584e2da05594623dc2c"
});
firebase.messaging();
// Az értesítésre koppintva a Firebase magától megnyitja az appot (fcmOptions.link).
