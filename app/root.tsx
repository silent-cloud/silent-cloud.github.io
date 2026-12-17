import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/x-icon" href="./favicon.ico?v=2"></link>
        <Meta />
        <Links />
      </head>
      <body>
        <div className="site-layout">
          <header className="site-header">
            <Link className="site-brand" to="/" aria-label="Silent Cloud home">
              <img className="brand-mark" src="/sunsplosion.png" alt="" />
              <span>silent-cloud</span>
            </Link>
            <nav className="site-nav" aria-label="Main navigation">
              <Link to="/#top">Home</Link>
              <Link to="/#about">About</Link>
              <Link to="/#projects">Projects</Link>
              <Link to="/#resume">Resume</Link>
            </nav>
          </header>
          <div className="site-content">{children}</div>
          <footer className="site-footer">
            <Link className="footer-brand" to="/#top">
              silent-cloud
            </Link>
            <span>Personal projects, built to learn and share.</span>
            <a href="https://github.com/silent-cloud" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </footer>
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="error-page">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
