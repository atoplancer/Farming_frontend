import Link from "next/link";

const LoginPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f6ef] px-6 py-12 text-[#21372b]">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm">
        <Link href="/" className="text-xl font-bold">
          goodground<span className="text-[#72934a]">.</span>
        </Link>

        <h1 className="mt-8 text-3xl font-semibold">Welcome back</h1>
        <p className="mt-2 text-[#647267]">
          Sign in to continue to your local market.
        </p>

        <div className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#cbd3c4] px-4 py-3 outline-none focus:border-[#72934a]"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-[#cbd3c4] px-4 py-3 outline-none focus:border-[#72934a]"
            />
          </div>

          <button
            type="button"
            className="w-full rounded-full bg-[#294d35] px-5 py-3 font-semibold text-white hover:bg-[#1d3b28]"
          >
            Sign in
          </button>
        </div>

        <p className="mt-5 text-sm text-[#788278]">
          This is the page UI only; authentication still needs to be connected.
        </p>

        <p className="mt-6 text-center text-sm text-[#647267]">
          <Link href="/" className="font-medium text-[#45633b] hover:underline">
            Back to home
          </Link>
        </p>
      </section>
    </main>
  );
};

export default LoginPage;