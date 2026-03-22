import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Not Found</h1>
        <p>The page you are looking for does not exist.</p>

        <div className="flex items-center gap-2 justify-center mt-4">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="bg-emerald-500 text-white px-2 py-1 rounded text-sm"
          >
            Go Back
          </button>
          <Link
            to="/"
            className="bg-cyan-600 text-white px-2 py-1 rounded text-sm"
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
