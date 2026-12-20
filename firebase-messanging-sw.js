importScripts("https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCN8ziVdOWwQOEBUscocMJZ8nwrEKgq5_k",
  authDomain: "arencross-shopstore.firebaseapp.com",
  projectId: "arencross-shopstore",
  storageBucket: "arencross-shopstore.firebasestorage.app",
  messagingSenderId: "392899601831",
  appId: "1:392899601831:web:e16a439b99b15756074282",
  measurementId: "G-NTKKRGGL5G"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Arencross-shopstore";
  const options = {
    body: payload.notification?.body || "Hay novedades y precios actualizados en la tienda.",
    icon: "/icon-192.png",
    badge: "/icon-192.png"
  };
  self.registration.showNotification(title, options);
});
