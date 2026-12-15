import { useState } from "react";
import {
  Github,
  Chrome,
  AlertCircle,
  ArrowRight,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";
import { Link, Navigate, useLocation } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";

export default function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const { user, loading, configured, signIn } = useAuth();
  const location = useLocation();
  const [busy, setBusy] = useState<"github" | "google" | null>(null);
  const [error, setError] = useState("");
  if (loading)
    return (
      <div className="screen-loader">
        <div className="spinner" />
        <span>Checking your session…</span>
      </div>
    );
  if (user) return <Navigate to="/dashboard" replace />;
  const setupRequired = Boolean(
    (location.state as { setupRequired?: boolean } | null)?.setupRequired,
  );
  const handleProvider = async (provider: "github" | "google") => {
    setError("");
    setBusy(provider);
    try {
      await signIn(provider);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to start sign in.");
      setBusy(null);
    }
  };
  return (
    <AuthLayout mode={mode}>
      <div className="auth-card">
        <div className="auth-symbol">
          <ShieldCheck size={22} />
        </div>
        <div className="section-kicker">WELCOME TO DEVIN</div>
        <h1>
          {mode === "login"
            ? "Sign in to your workspace"
            : "Create your Devin account"}
        </h1>
        <p className="auth-subtitle">
          Your AI software engineer is ready when you are.
        </p>
        {setupRequired && (
          <div className="notice">
            <AlertCircle size={17} />
            <span>
              Supabase is not configured yet. Add your environment variables to{" "}
              <code>.env</code> and restart the dev server.
            </span>
          </div>
        )}
        {!configured && !setupRequired && (
          <div className="notice">
            <AlertCircle size={17} />
            <span>
              Authentication setup is required. Configure Supabase in your{" "}
              <code>.env</code> file.
            </span>
          </div>
        )}
        {error && (
          <div className="error-box">
            <AlertCircle size={16} />
            {error}
          </div>
        )}
        <button
          className="oauth-button"
          disabled={!configured || !!busy}
          onClick={() => handleProvider("github")}
        >
          {busy === "github" ? (
            <LoaderCircle className="spin" size={18} />
          ) : (
            <Github size={19} />
          )}{" "}
          Continue with GitHub <ArrowRight className="oauth-arrow" size={16} />
        </button>
        <button
          className="oauth-button"
          disabled={!configured || !!busy}
          onClick={() => handleProvider("google")}
        >
          {busy === "google" ? (
            <LoaderCircle className="spin" size={18} />
          ) : (
            <Chrome size={19} />
          )}{" "}
          Continue with Google <ArrowRight className="oauth-arrow" size={16} />
        </button>
        <div className="auth-divider">
          <span />{" "}
          <small>
            SECURE SIGN IN <span />{" "}
          </small>
          <span />
        </div>
        <p className="auth-switch">
          {mode === "login" ? "New to Devin?" : "Already have an account?"}{" "}
          <Link to={mode === "login" ? "/signup" : "/login"}>
            {mode === "login" ? "Create an account" : "Sign in"}
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
