import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function InsightNotFound() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] pt-28 pb-20 flex items-center justify-center">
        <div className="text-center px-6">
          <h1 className="text-3xl md:text-4xl font-black text-navy dark:text-white mb-4">
            Insight not found
          </h1>
          <p className="text-body dark:text-[#94A3B8] mb-8">
            The article you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-primary dark:text-primary-light font-bold hover:gap-3 transition-all"
          >
            ← Back to Insights
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
