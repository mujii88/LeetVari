"use client";

import { useState, useRef, useEffect } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth, type User } from "./auth-provider";
import {
  X,
  LogOut,
  User as UserIcon,
  Mail,
  Zap,
  Loader2,
  ShieldCheck,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════
   LOGIN MODAL — shown when the user is NOT logged in
   ═══════════════════════════════════════════════════════ */
function LoginModal({ onClose }: { onClose: () => void }) {
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === backdropRef.current) onClose();
  };

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "rgba(0, 0, 0, 0.6)", backdropFilter: "blur(6px)" }}
    >
      <div
        className="relative w-full max-w-[400px] mx-4 animate-modal-in"
        style={{
          background: "var(--bg-panel)",
          border: "1px solid var(--lv-border)",
          borderRadius: 16,
          boxShadow:
            "0 24px 48px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.05)",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 flex items-center justify-center rounded-md btn-press focus-ring"
          style={{
            width: 28,
            height: 28,
            color: "var(--lv-text-3)",
            background: "transparent",
            border: "none",
          }}
          aria-label="Close login modal"
        >
          <X className="size-4" />
        </button>

        {/* Content */}
        <div className="p-8 flex flex-col items-center gap-5">
          {/* Logo */}
          <div
            className="flex items-center justify-center rounded-xl"
            style={{
              width: 52,
              height: 52,
              background: "var(--lv-accent-soft)",
            }}
          >
            <Zap className="size-6" style={{ color: "var(--lv-accent)" }} />
          </div>

          <div className="text-center">
            <h2
              className="text-xl font-bold tracking-tight mb-1"
              style={{ color: "var(--lv-text)" }}
            >
              Welcome to LeetVari
            </h2>
            <p className="text-sm" style={{ color: "var(--lv-text-3)" }}>
              Sign in to save your progress and track submissions
            </p>
          </div>

          {/* Divider */}
          <div
            className="w-full"
            style={{ height: 1, background: "var(--lv-border)" }}
          />

          {/* Google Sign-In */}
          <div className="w-full flex flex-col items-center gap-4">
            {isLoggingIn ? (
              <div className="flex items-center gap-3 py-3">
                <Loader2
                  className="size-5 animate-spin"
                  style={{ color: "var(--lv-accent)" }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--lv-text-2)" }}
                >
                  Signing you in…
                </span>
              </div>
            ) : (
              <div className="google-login-wrapper">
                <GoogleLogin
                  onSuccess={async (credentialResponse) => {
                    if (!credentialResponse.credential) {
                      setError("No credential received from Google");
                      return;
                    }
                    setIsLoggingIn(true);
                    setError("");
                    try {
                      await login(credentialResponse.credential);
                      onClose();
                    } catch (err) {
                      setError(
                        err instanceof Error ? err.message : "Login failed"
                      );
                    } finally {
                      setIsLoggingIn(false);
                    }
                  }}
                  onError={() => {
                    setError("Google sign-in was cancelled or failed");
                  }}
                  theme="filled_black"
                  size="large"
                  width="320"
                  text="signin_with"
                  shape="pill"
                />
              </div>
            )}

            {error && (
              <div
                className="w-full rounded-lg px-3 py-2 text-xs text-center"
                style={{
                  background: "rgba(240, 97, 109, 0.1)",
                  color: "var(--lv-danger)",
                  border: "1px solid rgba(240, 97, 109, 0.2)",
                }}
              >
                {error}
              </div>
            )}
          </div>

          {/* Security note */}
          <div className="flex items-center gap-2 mt-1">
            <ShieldCheck
              className="size-3.5"
              style={{ color: "var(--lv-text-3)", opacity: 0.7 }}
            />
            <span
              className="text-[11px]"
              style={{ color: "var(--lv-text-3)", opacity: 0.7 }}
            >
              Secured with Google OAuth 2.0
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PROFILE DROPDOWN — shown when the user IS logged in
   ═══════════════════════════════════════════════════════ */
function ProfileDropdown({
  user,
  onClose,
  anchorRef,
}: {
  user: User;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { logout } = useAuth();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        anchorRef.current &&
        !anchorRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose, anchorRef]);

  const initial = (user.name || user.email || "U").charAt(0).toUpperCase();

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full right-0 mt-2 z-[90] animate-dropdown-in"
      style={{
        width: 300,
        background: "var(--bg-panel)",
        border: "1px solid var(--lv-border)",
        borderRadius: 12,
        boxShadow:
          "0 16px 40px -8px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255,255,255,0.04)",
      }}
    >
      {/* User info header */}
      <div
        className="p-5 flex items-start gap-4"
        style={{ borderBottom: "1px solid var(--lv-border)" }}
      >
        {/* Avatar */}
        {user.picture ? (
          <img
            src={user.picture}
            alt={user.name}
            className="rounded-full"
            style={{
              width: 48,
              height: 48,
              border: "2px solid var(--lv-border)",
              flexShrink: 0,
            }}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div
            className="flex items-center justify-center rounded-full"
            style={{
              width: 48,
              height: 48,
              background: "var(--lv-accent-soft)",
              border: "2px solid var(--lv-border)",
              flexShrink: 0,
            }}
          >
            <span
              className="text-lg font-bold"
              style={{ color: "var(--lv-accent)" }}
            >
              {initial}
            </span>
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p
            className="text-sm font-semibold truncate"
            style={{ color: "var(--lv-text)" }}
          >
            {user.name || "LeetVari User"}
          </p>
          <div className="flex items-center gap-1.5 mt-1">
            <Mail
              className="size-3 flex-shrink-0"
              style={{ color: "var(--lv-text-3)" }}
            />
            <p
              className="text-xs truncate"
              style={{ color: "var(--lv-text-3)" }}
            >
              {user.email}
            </p>
          </div>
        </div>
      </div>

      {/* Profile details */}
      <div className="p-4" style={{ borderBottom: "1px solid var(--lv-border)" }}>
        <div className="flex items-center gap-2 mb-3">
          <UserIcon className="size-3.5" style={{ color: "var(--lv-text-3)" }} />
          <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--lv-text-3)" }}>
            Profile Details
          </span>
        </div>

        <div className="space-y-3">
          <div
            className="flex items-center justify-between rounded-lg px-3 py-2.5"
            style={{ background: "var(--bg-raised)" }}
          >
            <span className="text-xs" style={{ color: "var(--lv-text-3)" }}>
              User ID
            </span>
            <span
              className="text-xs font-mono font-medium"
              style={{ color: "var(--lv-text-2)" }}
            >
              #{user.user_id}
            </span>
          </div>

          <div
            className="flex items-center justify-between rounded-lg px-3 py-2.5"
            style={{ background: "var(--bg-raised)" }}
          >
            <span className="text-xs" style={{ color: "var(--lv-text-3)" }}>
              Name
            </span>
            <span
              className="text-xs font-medium truncate ml-2"
              style={{ color: "var(--lv-text-2)" }}
            >
              {user.name || "—"}
            </span>
          </div>

          <div
            className="flex items-center justify-between rounded-lg px-3 py-2.5"
            style={{ background: "var(--bg-raised)" }}
          >
            <span className="text-xs" style={{ color: "var(--lv-text-3)" }}>
              Email
            </span>
            <span
              className="text-xs font-medium truncate ml-2"
              style={{ color: "var(--lv-text-2)" }}
            >
              {user.email}
            </span>
          </div>

          <div
            className="flex items-center justify-between rounded-lg px-3 py-2.5"
            style={{ background: "var(--bg-raised)" }}
          >
            <span className="text-xs" style={{ color: "var(--lv-text-3)" }}>
              Auth Provider
            </span>
            <span
              className="text-xs font-medium flex items-center gap-1.5"
              style={{ color: "var(--lv-text-2)" }}
            >
              <svg className="size-3" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </span>
          </div>
        </div>
      </div>

      {/* Logout */}
      <div className="p-3">
        <button
          onClick={() => {
            logout();
            onClose();
          }}
          className="w-full flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium btn-press focus-ring transition-colors"
          style={{
            color: "var(--lv-danger)",
            background: "rgba(240, 97, 109, 0.08)",
            border: "1px solid rgba(240, 97, 109, 0.15)",
          }}
        >
          <LogOut className="size-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PROFILE BUTTON — the avatar in the navbar
   ═══════════════════════════════════════════════════════ */
export function ProfileButton() {
  const { user, isLoading } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const avatarRef = useRef<HTMLDivElement>(null);

  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center rounded-full"
        style={{
          width: 32,
          height: 32,
          background: "var(--lv-accent-soft)",
          border: "1px solid var(--lv-border)",
        }}
      >
        <Loader2
          className="size-3.5 animate-spin"
          style={{ color: "var(--lv-accent)" }}
        />
      </div>
    );
  }

  const handleClick = () => {
    if (user) {
      setShowProfile((prev) => !prev);
    } else {
      setShowLogin(true);
    }
  };

  const initial = user
    ? (user.name || user.email || "U").charAt(0).toUpperCase()
    : null;

  return (
    <div className="relative" ref={avatarRef} suppressHydrationWarning>
      <div
        onClick={handleClick}
        className="flex items-center justify-center rounded-full cursor-pointer overflow-hidden transition-all btn-press"
        style={{
          width: 32,
          height: 32,
          background: user ? "var(--lv-accent-soft)" : "var(--bg-raised)",
          border: user
            ? "1.5px solid var(--lv-accent)"
            : "1px solid var(--lv-border)",
        }}
        role="button"
        aria-label={user ? "Open profile" : "Sign in"}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick();
          }
        }}
      >
        {user?.picture ? (
          <img
            src={user.picture}
            alt={user.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : user ? (
          <span
            className="text-xs font-semibold"
            style={{ color: "var(--lv-accent)" }}
          >
            {initial}
          </span>
        ) : (
          <UserIcon
            className="size-4"
            style={{ color: "var(--lv-text-3)" }}
          />
        )}
      </div>

      {/* Profile dropdown */}
      {showProfile && user && (
        <ProfileDropdown
          user={user}
          onClose={() => setShowProfile(false)}
          anchorRef={avatarRef}
        />
      )}

      {/* Login modal */}
      {showLogin && !user && (
        <LoginModal onClose={() => setShowLogin(false)} />
      )}
    </div>
  );
}
