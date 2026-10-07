"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

import { API_URL } from "@/lib/config";
const GOOGLE_CLIENT_ID =
  "547364219384-4juo4uq2o9tu1khtvgvlrkj0pnpfipjq.apps.googleusercontent.com";

/* ── Types ── */
export type User = {
  user_id: number;
  email: string;
  name: string;
  picture?: string;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (googleCredential: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  isLoading: true,
  login: async () => {},
  logout: () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

/* ── Helpers ── */
function decodeToken(token: string): User | null {
  try {
    const decoded = jwtDecode<{ user_id: number; email: string; exp: number }>(
      token
    );
    if (decoded.exp * 1000 < Date.now()) {
      // Token expired
      return null;
    }
    return {
      user_id: decoded.user_id,
      email: decoded.email,
      name: "", // Will be filled from localStorage
      picture: undefined,
    };
  } catch {
    return null;
  }
}

/* ── Provider ── */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    const token = localStorage.getItem("leetvari_token");
    const savedName = localStorage.getItem("leetvari_user_name") || "";
    const savedPicture = localStorage.getItem("leetvari_user_picture") || "";

    if (token) {
      const decoded = decodeToken(token);
      if (decoded) {
        decoded.name = savedName || decoded.email;
        decoded.picture = savedPicture || undefined;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(decoded);
        setToken(token);
      } else {
        // Token expired — clear everything
        localStorage.removeItem("leetvari_token");
        localStorage.removeItem("leetvari_user_name");
        localStorage.removeItem("leetvari_user_picture");
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (googleCredential: string) => {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: googleCredential }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || "Login failed");
    }

    const data: { token: string; message: string } = await res.json();

    // Save the LeetVari JWT
    localStorage.setItem("leetvari_token", data.token);
    setToken(data.token);

    // Decode our JWT to get user_id + email
    const decoded = decodeToken(data.token);
    if (!decoded) throw new Error("Invalid token received from server");

    // Decode the Google credential to get name + picture
    try {
      const googlePayload = jwtDecode<{
        name?: string;
        email?: string;
        picture?: string;
      }>(googleCredential);
      decoded.name = googlePayload.name || decoded.email;
      decoded.picture = googlePayload.picture || undefined;

      localStorage.setItem("leetvari_user_name", decoded.name);
      if (decoded.picture)
        localStorage.setItem("leetvari_user_picture", decoded.picture);
    } catch {
      decoded.name = decoded.email;
      localStorage.setItem("leetvari_user_name", decoded.name);
    }

    setUser(decoded);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("leetvari_token");
    localStorage.removeItem("leetvari_user_name");
    localStorage.removeItem("leetvari_user_picture");
    setUser(null);
    setToken(null);
  }, []);

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <AuthContext.Provider value={{ user, token, isLoading, login, logout }}>
        {children}
      </AuthContext.Provider>
    </GoogleOAuthProvider>
  );
}
