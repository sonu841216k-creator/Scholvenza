// Firebase Config for Scholvenza
const firebaseConfig = {
  apiKey: "AIzaSyCvpDyWsGSv4E4x1Qe1DSzpcxMhdTpEzyo",
  authDomain: "campuspro-4ef38.firebaseapp.com",
  projectId: "campuspro-4ef38",
  storageBucket: "campuspro-4ef38.firebasestorage.app",
  messagingSenderId: "452844512036",
  appId: "1:452844512036:web:cc50495d2d7778576dc9b1"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
window.auth = firebase.auth();
window.db = firebase.firestore();