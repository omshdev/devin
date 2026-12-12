import { Link } from "react-router-dom";
import Brand from "./Brand";
export default function AuthLayout({
  children,
  mode,
}: {
  children: React.ReactNode;
  mode: "login" | "signup";
}) {
  return (
    <main className="auth-shell">
      <header className="auth-top">
        <Link to="/">
          <Brand />
        </Link>
        <span>
          {mode === "login" ? "New to Devin?" : "Already have an account?"}{" "}
          <Link
            className="text-link"
            to={mode === "login" ? "/signup" : "/login"}
          >
            {mode === "login" ? "Create account" : "Sign in"}
          </Link>
        </span>
      </header>
      <section className="auth-center">
        {children}
        <p className="auth-foot">
          By continuing, you agree to Devin's Terms of Service and Privacy
          Policy.
        </p>
      </section>
    </main>
  );
}
