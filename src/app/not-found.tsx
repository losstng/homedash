import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-surface-gray">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="flex justify-center mb-4">
          <Image src="/logo.png" alt="HomeDash" width={48} height={48} className="w-12 h-12" />
        </div>
        <p className="text-7xl font-bold text-primary-200">404</p>
        <h1 className="mt-4 text-2xl font-bold text-primary-900">Page not found</h1>
        <p className="mt-2 text-gray-500">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <p className="mt-4 text-sm text-gray-400">
          Looking for{" "}
          <Link href="/listings" className="text-primary-500 hover:text-primary-700 font-medium">Listings</Link>
          {" "}or{" "}
          <Link href="/dashboard" className="text-primary-500 hover:text-primary-700 font-medium">Dashboard</Link>?
        </p>
        <Link
          href="/"
          className="inline-block mt-6 px-6 py-2.5 bg-primary-900 text-white font-medium text-sm rounded-lg hover:bg-primary-700 transition-colors"
        >
          Go to Homepage
        </Link>
      </div>
    </main>
  );
}
