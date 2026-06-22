// Import các hàm từ SDK của Firebase (Sử dụng CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Dán đoạn mã bạn copy từ Firebase Console vào đây
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "quan-ly-chi-tieu.firebaseapp.com",
  projectId: "quan-ly-chi-tieu",
  storageBucket: "quan-ly-chi-tieu.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc..."
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // Xuất ra để file khác dùng