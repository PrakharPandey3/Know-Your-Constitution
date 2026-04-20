import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile, } from "firebase/auth";
import { auth } from "@/services/firebase";
const AuthContext = createContext(undefined);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (u) => {
            setUser(u);
            setLoading(false);
        });
        return () => unsub();
    }, []);
    const signIn = async (email, password) => {
        await signInWithEmailAndPassword(auth, email, password);
    };
    const signUp = async (email, password, name) => {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (name)
            await updateProfile(cred.user, { displayName: name });
    };
    const logOut = async () => { await signOut(auth); };
    return (<AuthContext.Provider value={{ user, loading, signIn, signUp, logOut }}>
      {children}
    </AuthContext.Provider>);
}
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx)
        throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
