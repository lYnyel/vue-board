// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth'

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyAUPuzi3GFFUZiKO42gf7ELwIlIGX88_Y8',
  authDomain: 'vue-board-ebc42.firebaseapp.com',
  projectId: 'vue-board-ebc42',
  storageBucket: 'vue-board-ebc42.firebasestorage.app',
  messagingSenderId: '890287301165',
  appId: '1:890287301165:web:de5d7c90f4cf61f7144ea4',
  measurementId: 'G-D0BKW48Y1V',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
