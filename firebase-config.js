// A Farmocska Firebase-projekt beállításai.
// Ezek nem titkos adatok: a védelmet a firestore.rules szabályai adják.
export const firebaseConfig = {
  apiKey: "AIzaSyAP7dh98ag-QkGkt3TG9yrgO00f7hmWnes",
  authDomain: "farmocska-af61e.firebaseapp.com",
  projectId: "farmocska-af61e",
  storageBucket: "farmocska-af61e.firebasestorage.app",
  messagingSenderId: "396975209285",
  appId: "1:396975209285:web:578584e2da05594623dc2c"
};

// Telefonos értesítésekhez: Firebase-konzol → Project settings → Cloud Messaging
// → Web Push certificates → Generate key pair. A kapott kulcsot ide másold.
export const vapidKey = "BPZ_Pj30v27TPjlSH8usRPFN6l3NzYOLUFLMlcS1cwiaRCiq3B5w22uiy7H-8BnwvVF3Q50HRdoPvXd6xwpHUVU";
