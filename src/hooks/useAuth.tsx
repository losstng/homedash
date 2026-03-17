"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { User } from "@/types";
import { DemoContext } from "@/components/demo/DemoProvider";
import { DEMO_USER_PROFILE } from "@/lib/demo-data";

interface AuthContextType {
  user: FirebaseUser | null;
  profile: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  sendMagicLink: (email: string) => Promise<void>;
  completeMagicLink: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

const googleProvider = new GoogleAuthProvider();

function getActionCodeSettings() {
  return {
    url: typeof window !== "undefined" ? `${window.location.origin}/auth/callback` : "http://localhost:3000/auth/callback",
    handleCodeInApp: true,
  };
}

async function getOrCreateProfile(firebaseUser: FirebaseUser): Promise<User | null> {
  const ref = doc(db, "users", firebaseUser.uid);
  const snap = await getDoc(ref);

  if (snap.exists()) {
    return { id: snap.id, ...snap.data() } as User;
  }

  const newProfile: Omit<User, "id"> = {
    email: firebaseUser.email || "",
    name: firebaseUser.displayName || "",
    photoURL: firebaseUser.photoURL || undefined,
    language_preference: "en",
    nationality: "",
    relocation_city: "berlin",
    budget_min: 0,
    budget_max: 0,
    move_in_date: "",
    preferred_districts: [],
    documents: [],
    subscription_tier: "free",
    stripe_customer_id: null,
    profile_completeness_score: 0,
    created_at: new Date(),
    updated_at: new Date(),
  };

  await setDoc(ref, newProfile);
  return { id: firebaseUser.uid, ...newProfile };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const userProfile = await getOrCreateProfile(firebaseUser);
        setProfile(userProfile);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const sendMagicLink = async (email: string) => {
    await sendSignInLinkToEmail(auth, email, getActionCodeSettings());
    if (typeof window !== "undefined") {
      window.localStorage.setItem("emailForSignIn", email);
    }
  };

  const completeMagicLink = async (email: string) => {
    if (typeof window !== "undefined" && isSignInWithEmailLink(auth, window.location.href)) {
      await signInWithEmailLink(auth, email, window.location.href);
      window.localStorage.removeItem("emailForSignIn");
    }
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
    setProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, profile, loading, signInWithGoogle, sendMagicLink, completeMagicLink, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  const demo = useContext(DemoContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  // In demo mode, override with mock profile data so all pages render correctly
  if (demo?.active) {
    return {
      ...context,
      user: { uid: "demo-user", email: DEMO_USER_PROFILE.email } as FirebaseUser,
      profile: DEMO_USER_PROFILE,
      loading: false,
    };
  }
  return context;
}
