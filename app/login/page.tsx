
import { login } from "./actions";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function LoginPage({
  searchParams,
}: LoginPageProps) {
  const params = await searchParams;

  const errorMessage =
    params.error === "invalid_input"
      ? "Please enter a valid email and password."
      : params.error === "authentication_failed"
      ? "Unable to sign in. Check your credentials."
      : null;

  return (
    <main className="min-h-screen bg-[#F5F7F4] flex items-center justify-center px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-[#DCE4DF] bg-white p-8 shadow-sm">

        <div className="mb-8 text-center">
          <p className="text-sm font-semibold tracking-widest text-[#239B70]">
            ZIRO AI PATASHALA
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#153D32]">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-[#202923]">
            Sign in to your learning platform.
          </p>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700"
          >
            {errorMessage}
          </div>
        )}

        <form action={login} className="space-y-5">

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#202923]"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              maxLength={254}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-[#DCE4DF] px-4 py-3 text-[#202923] outline-none focus:ring-2 focus:ring-[#239B70]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#202923]"
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={1024}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-[#DCE4DF] px-4 py-3 text-[#202923] outline-none focus:ring-2 focus:ring-[#239B70]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#153D32] py-3 font-semibold text-white transition hover:bg-[#239B70]"
          >
            Sign In
          </button>

        </form>

        <p className="mt-6 text-center text-xs text-[#202923]">
          Secure access for students, parents,
          schools and administrators.
        </p>

      </section>
    </main>
  );
}
