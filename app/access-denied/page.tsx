
export default function AccessDeniedPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F5F7F4] px-4">
      <section className="w-full max-w-md rounded-2xl border border-[#DCE4DF] bg-white p-8 text-center">

        <h1 className="text-3xl font-bold text-[#153D32]">
          Access Denied
        </h1>

        <p className="mt-4 text-[#202923]">
          Your account does not have the required
          access permissions.
        </p>

        <p className="mt-2 text-sm text-gray-600">
          Please contact your school or platform
          administrator.
        </p>

        <form
          action="/auth/logout"
          method="POST"
          className="mt-6"
        >
          <button
            type="submit"
            className="w-full rounded-lg bg-[#153D32] px-6 py-3 text-white"
          >
            Sign Out
          </button>
        </form>

      </section>
    </main>
  );
}
