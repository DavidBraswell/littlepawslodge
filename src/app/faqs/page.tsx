import { site } from "@/content/site";

export const metadata = {
  title: "FAQs | Callie's Little Paws Lodge",
  description:
    "Answers about cage-free dog boarding in Mobile, AL: meet and greets, daily updates, feeding, medication, payment, and cancellations.",
};

const textHref = site.phoneHref.replace("tel:", "sms:");

function slug(label: string) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default function FAQs() {
  const groups = site.faqCategories
    .map((category) => ({
      category,
      items: site.faqs.filter((faq) => faq.category === category),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <main>
      <section className="bg-sand px-6 py-12 md:py-16">
        <div className="mx-auto max-w-3xl font-body text-ink">
          <h1 className="text-center font-heading text-4xl text-blush md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg">
            Don&apos;t see your question? Text me at{" "}
            <a href={textHref} className="font-semibold text-blush underline">
              {site.phone}
            </a>
            !
          </p>

          <div className="mt-10 space-y-12">
            {groups.map(({ category, items }) => {
              const headingId = `faq-${slug(category)}`;
              return (
                <section key={category} aria-labelledby={headingId}>
                  <h2
                    id={headingId}
                    className="border-b-2 border-tan pb-2 font-heading text-2xl md:text-3xl"
                  >
                    {category}
                  </h2>

                  <div>
                    {items.map((faq) => (
                      <details
                        key={faq.q}
                        className="group border-b border-ink/20"
                      >
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 hover:text-blush transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush [&::-webkit-details-marker]:hidden">
                          <h3 className="text-lg font-bold">{faq.q}</h3>
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="mt-1 h-5 w-5 shrink-0 fill-none stroke-current stroke-2 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </summary>

                        <p className="pb-5 pr-9 leading-relaxed">
                          {faq.a}
                          {faq.link && (
                            <>
                              {" "}
                              <a
                                href={faq.link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-blush-deep underline"
                              >
                                {faq.link.text}
                              </a>
                            </>
                          )}
                          {faq.after}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
