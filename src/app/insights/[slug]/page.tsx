import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function InsightDetailPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-black text-neutral-600 dark:text-white mb-4">
            Insights
          </h1>
          <p className="text-neutral-300 dark:text-neutral-200">
            Coming soon.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
