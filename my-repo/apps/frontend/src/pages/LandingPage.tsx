import {
  ArrowRight,
  Check,
  Code2,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "../components/Brand";

const steps = [
  {
    icon: <Sparkles />,
    title: "Describe the task",
    text: "Tell Devin what you want to build, fix, or investigate.",
  },
  {
    icon: <Workflow />,
    title: "Watch it work",
    text: "Devin plans, writes code, runs commands, and iterates.",
  },
  {
    icon: <GitBranch />,
    title: "Review the result",
    text: "Inspect the changes and move toward a pull request.",
  },
];
export default function LandingPage() {
  return (
    <div className="landing">
      <nav className="site-nav wrap">
        <Link to="/">
          <Brand />
        </Link>
        <div className="nav-links">
          <a href="#product">Product</a>
          <a href="#how-it-works">How it works</a>
        </div>
        <div className="nav-actions">
          <Link className="nav-login" to="/login">
            Log in
          </Link>
          <Link className="button button-light button-small" to="/signup">
            Get started <ArrowRight size={15} />
          </Link>
        </div>
      </nav>
      <main>
        <section className="hero wrap">
          <div className="eyebrow">
            <span className="pulse-dot" /> YOUR AI SOFTWARE ENGINEER
          </div>
          <h1>
            Meet your new
            <br />
            <span>teammate.</span>
          </h1>
          <p className="hero-copy">
            Devin can take on real engineering work — from understanding a
            codebase to implementing features and fixing bugs.
          </p>
          <div className="hero-actions">
            <Link className="button button-light" to="/signup">
              Start building <ArrowRight size={16} />
            </Link>
            <Link className="button button-quiet" to="/login">
              I already have an account
            </Link>
          </div>
          <div className="hero-window">
            <div className="window-bar">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>devin — task workspace</span>
              <span className="window-status">
                <span className="pulse-dot" /> Ready
              </span>
            </div>
            <div className="window-body">
              <div className="mock-prompt">
                <span className="prompt-label">NEW SESSION</span>
                <p>
                  Build a clean onboarding flow for my app with email
                  authentication and a responsive dashboard.
                </p>
                <div className="mock-bottom">
                  <span>
                    <Terminal size={14} /> Agent workspace
                  </span>
                  <span className="mock-send">
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>
              <div className="mock-agent">
                <div className="agent-avatar">
                  <Sparkles size={16} />
                </div>
                <div>
                  <strong>Devin</strong>
                  <p>
                    I'll first explore the project structure, then map out the
                    onboarding flow and implement it step by step.
                  </p>
                  <div className="agent-tags">
                    <span>
                      <Check size={12} /> Plan created
                    </span>
                    <span>
                      <Code2 size={12} /> Exploring codebase
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="product" className="feature-strip">
          <div className="wrap feature-grid">
            <div>
              <Terminal />
              <strong>Works like an engineer</strong>
              <span>Plans, codes, tests, and iterates.</span>
            </div>
            <div>
              <GitBranch />
              <strong>Built for real codebases</strong>
              <span>Work across repositories and tasks.</span>
            </div>
            <div>
              <ShieldCheck />
              <strong>You stay in control</strong>
              <span>Review actions and approve changes.</span>
            </div>
          </div>
        </section>
        <section id="how-it-works" className="steps wrap">
          <div className="section-kicker">A BETTER WAY TO BUILD</div>
          <h2>From idea to implementation.</h2>
          <div className="step-grid">
            {steps.map((s, i) => (
              <article className="step-card" key={s.title}>
                <div className="step-number">0{i + 1}</div>
                <div className="step-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="cta wrap">
          <div>
            <div className="section-kicker">READY WHEN YOU ARE</div>
            <h2>
              Give your next idea
              <br />a teammate.
            </h2>
          </div>
          <Link className="button button-light" to="/signup">
            Get started with Devin <ArrowRight size={16} />
          </Link>
        </section>
      </main>
      <footer className="wrap footer">
        <Brand />
        <span>
          © {new Date().getFullYear()} Devin. Built to help you build.
        </span>
        <Link to="/login">Sign in</Link>
      </footer>
    </div>
  );
}
