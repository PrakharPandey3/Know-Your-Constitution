import { collection, doc, getDoc, getDocs, setDoc, deleteDoc, query, orderBy, limit, serverTimestamp, addDoc, } from "firebase/firestore";
import { db } from "./firebase";
const userCol = (uid, sub) => collection(db, "users", uid, sub);
export async function addBookmark(uid, section, title) {
    await setDoc(doc(db, "users", uid, "bookmarks", section), {
        section, title, createdAt: serverTimestamp(),
    });
}
export async function removeBookmark(uid, section) {
    await deleteDoc(doc(db, "users", uid, "bookmarks", section));
}
export async function isBookmarked(uid, section) {
    const snap = await getDoc(doc(db, "users", uid, "bookmarks", section));
    return snap.exists();
}
export async function listBookmarks(uid) {
    const snap = await getDocs(query(userCol(uid, "bookmarks"), orderBy("createdAt", "desc")));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
export async function logSearch(uid, q) {
    if (!q.trim())
        return;
    await addDoc(userCol(uid, "searches"), { query: q, createdAt: serverTimestamp() });
}
export async function listSearches(uid, max = 20) {
    const snap = await getDocs(query(userCol(uid, "searches"), orderBy("createdAt", "desc"), limit(max)));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
