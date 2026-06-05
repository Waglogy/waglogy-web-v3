"use client";

export default function ReachOut() {
  return (
    <section
      id="reach-out"
      className="w-full bg-white dark:bg-neutral-600 py-16 md:py-24 border-t border-neutral-50 dark:border-neutral-500"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left — Form */}
          <div>
            <h3 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-1">
              Get in Touch.
            </h3>
            <p className="text-neutral-300 dark:text-neutral-100 text-sm font-medium mb-8">
              Fill out the form and our team will reach out within 48 hours.
            </p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold text-neutral-400 dark:text-neutral-100 mb-1.5 uppercase tracking-wider">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full bg-neutral-50 dark:bg-neutral-500 border border-neutral-100 dark:border-neutral-500 rounded-lg px-4 py-3 text-neutral-600 dark:text-white placeholder-neutral-200 focus:outline-none focus:border-primary-200 focus:ring-1 focus:ring-primary-200 transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-400 dark:text-neutral-100 mb-1.5 uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-neutral-50 dark:bg-neutral-500 border border-neutral-100 dark:border-neutral-500 rounded-lg px-4 py-3 text-neutral-600 dark:text-white placeholder-neutral-200 focus:outline-none focus:border-primary-200 focus:ring-1 focus:ring-primary-200 transition-colors"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-400 dark:text-neutral-100 mb-1.5 uppercase tracking-wider">
                  Project Details
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-neutral-50 dark:bg-neutral-500 border border-neutral-100 dark:border-neutral-500 rounded-lg px-4 py-3 text-neutral-600 dark:text-white placeholder-neutral-200 focus:outline-none focus:border-primary-200 focus:ring-1 focus:ring-primary-200 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button className="w-full bg-neutral-600 dark:bg-white text-white dark:text-neutral-600 font-bold text-base py-3.5 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-200 dark:hover:text-white transition-colors">
                Submit Request
              </button>
            </form>

            {/* WhatsApp link — simple, inline */}
            <div className="mt-6 flex items-center gap-3 pt-6 border-t border-neutral-100 dark:border-neutral-500">
              <span className="text-sm text-neutral-300 dark:text-neutral-200">
                Prefer to chat?
              </span>
              <a
                href="https://wa.me/9733814168"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#25D366] hover:underline"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Message on WhatsApp
              </a>
            </div>
          </div>

          {/* Right — Map + Contact Info */}
          <div className="flex flex-col gap-6">
            {/* Embedded Google Map */}
            <div className="w-full h-72 md:h-80 rounded-2xl overflow-hidden border border-neutral-100 dark:border-neutral-500">
              <iframe
                title="Waglogy Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9723.883543845237!2d88.58661149428748!3d27.319847043410004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e429bddf391c81%3A0xce3f453c207a3ebf!2sTech%20Waglogy%20LLP!5e0!3m2!1sen!2sin!4v1780586080598!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-neutral-50 dark:bg-neutral-500 rounded-xl p-5">
                <p className="text-xs font-bold text-neutral-300 dark:text-neutral-200 uppercase tracking-wider mb-2">
                  Office
                </p>
                <p className="text-sm font-medium text-neutral-500 dark:text-white leading-relaxed">
                  Tadong Metro Point,
                  <br />
                  Gangtok, Sikkim – 737102
                </p>
              </div>

              <div className="bg-neutral-50 dark:bg-neutral-500 rounded-xl p-5">
                <p className="text-xs font-bold text-neutral-300 dark:text-neutral-200 uppercase tracking-wider mb-2">
                  Contact
                </p>
                <p className="text-sm font-medium text-neutral-500 dark:text-white">
                  +91 97338 14168
                </p>
                <p className="text-sm font-medium text-primary-200 mt-1">
                  contact@waglogy.in
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-center gap-3 bg-neutral-50 dark:bg-neutral-500 rounded-xl px-5 py-4">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <p className="text-sm font-medium text-neutral-400 dark:text-neutral-100">
                Open Mon – Sun · 9 AM to 7 PM IST
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
