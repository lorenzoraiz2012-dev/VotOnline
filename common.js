import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {getDatabase,ref as _r,onValue as _o} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
export * from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
export * from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
const firebaseConfig = {
  apiKey: "AIzaSyA5vSXLFvK4FAFUzS8v_hqI2VzbDl-tPAg",
  authDomain: "votonline-ce4dc.firebaseapp.com",
  databaseURL: "https://votonline-ce4dc-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "votonline-ce4dc",
  storageBucket: "votonline-ce4dc.firebasestorage.app",
  messagingSenderId: "1226317319",
  appId: "1:1226317319:web:58d178b5b457961c4914a2"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app), db = getDatabase(app);
export const $ = s => document.querySelector(s);
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const opts = p => Object.values(p.opzioni || {});
export function bars(p, r) {
  const t = r?.totale || 0;
  return opts(p).map((x, i) => {
    const n = r?.conteggi?.[i] || 0, pc = t ? Math.round(n * 100 / t) : 0;
    return `<div class="lbl"><span>${esc(x)}</span><b>${n} (${pc}%)</b></div><div class="bar"><i style="width:${pc}%"></i></div>`;
  }).join("") + `<div class="mut">${t} voti in totale</div>`;
}
export function errMsg(e) {
  const m = {"auth/invalid-credential":"Email o password errate.","auth/email-already-in-use":"Email già registrata: usa Accedi.","auth/weak-password":"Password troppo corta (minimo 6 caratteri).","auth/invalid-email":"Email non valida.","auth/too-many-requests":"Troppi tentativi: riprova tra qualche minuto."};
  return m[e.code] || e.message;
}
let off=0;_o(_r(db,".info/serverTimeOffset"),s=>{off=s.val()||0});
export const now=()=>Date.now()+off;
export const sha=async s=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,"0")).join("");
