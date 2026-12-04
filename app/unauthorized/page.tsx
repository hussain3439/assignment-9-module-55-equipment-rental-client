import Link from "next/link";
import { ShieldAlert } from "lucide-react";

const UnauthorizedPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-md rounded-2xl border bg-card p-8 text-center shadow-lg">
        {/* Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
          <ShieldAlert className="h-10 w-10 text-red-600" />
        </div>

        {/* লেখা */}
        <p className="mt-6 text-sm font-semibold text-red-600">403 Error</p>
        <h1 className="mt-2 text-3xl font-bold">Access Denied</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Sorry, you do not have permission to view this page.
        </p>

        {/* Button */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Back to Home
          </Link>
          <Link
            href="/login"
            className="rounded-md border px-5 py-2.5 text-sm font-medium hover:bg-muted"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedPage;