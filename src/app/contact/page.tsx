import Image from "next/image";
import { site } from "@/content/site";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Callie's Little Paws Lodge",
  description:
    "Contact Callie's Little Paws Lodge about cage-free dog boarding in Mobile, AL. Send a message, call, or email.",
};

export default function Contact() {
  return (
    <main>
      <section className="bg-sand px-6 py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="font-heading text-5xl text-ink md:text-6xl">
              Contact Us
            </h1>

            <p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-ink">
              If you have any questions at all, please don’t hesitate
              to reach out and let me know how I can help! We look
              forward to hearing from you!
            </p>

            <div className="mt-5 space-y-3 font-body text-lg text-ink">
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-blush-deep hover:underline"
                >
                  {site.email}
                </a>
              </p>

              <p>
                <a
                  href={site.phoneHref}
                  className="hover:text-blush-deep hover:underline"
                >
                  {site.phone}
                </a>
              </p>
            </div>

            <ContactForm />
          </div>

          {/* Logo */}
          <div className="flex justify-center">
            <Image
              src="/logo.webp"
              alt="Callie's Little Paws Lodge"
              width={700}
              height={500}
              className="h-auto w-full max-w-2xl object-contain"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
