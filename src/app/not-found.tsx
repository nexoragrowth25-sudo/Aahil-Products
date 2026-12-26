import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white min-h-[70vh] flex items-center pt-28 pb-16">
      <div className="mx-auto max-w-[1320px] w-full px-5 sm:px-8 lg:px-10">
        <div className="rounded-[28px] bg-[#F5F5F3] p-12 sm:p-20 text-center max-w-2xl mx-auto">
          <p className="text-[12px] font-medium text-[#7A7E84]">Error 404</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-[#141414]">
            Page <span className="font-editorial">not found</span>
          </h1>
          <p className="mt-4 text-[14.5px] text-[#5F6368]">
            This page may have moved during our redesign. Browse our catalog or return home.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="rounded-full bg-[#141414] px-7 py-3 text-[13px] font-medium text-white hover:bg-[#333538]">
              Back to Home
            </Link>
            <Link href="/products" className="rounded-full border border-black/15 bg-white px-7 py-3 text-[13px] font-medium text-[#141414]">
              Explore Catalog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
