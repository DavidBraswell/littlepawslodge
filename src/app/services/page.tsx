import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata = {
  title: "Services | Callie's Little Paws Lodge",
  description: "Overnight stays, daycare, drop-in visits, and more at Callie's Little Paws Lodge.",
};

export default function Services() {
return (
 
    <main>
      <section className="bg-sand px-6 py-10">
          <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 lg:grid-cols-3">
            <article className="md:py-10">
              <h2 className="font-heading text-3xl text-blush">
                Services:
              </h2>

              <ul className="mt-2 space-y-4 font-body text-lg text-ink">
                <li>
                  Regular Boarding - $45 per night
                  <p>(discount for more than 1 pup)</p>
                </li>

                <li>Holiday Boarding - $60 per night</li>

                <li>
                  Puppy Boarding (18 months and under)
                  <p>- $55 per night</p>
                </li>

                <li>
                  Daycare - $40 per day (subject to availability)
                </li>
              </ul>

              <p className="mt-4 text-sm text-ink">
                **Ask about our multi-dog discount for households
                with more than one pup!
              </p>
            </article>

            <article className="md:py-10">
              <h2 className="font-heading text-3xl text-blush">
                New Client Requirements:
              </h2>

              <ul className="mt-2 list-disc space-y-4 pl-5 font-body text-lg text-ink">
                <li>
                  Submit new client intake form —{" "}
                  <a href="https://forms.gle/NMdWxy4AZL1V5wuHA" className="text-blush underline">
                    click here
                  </a>

                  <ul className="mt-2 list-[circle] space-y-2 pl-8">
                    <li>
                      When you finish the intake form, please text me
                      at 251-583-7185 to check availability and to see
                      about scheduling a meet & greet
                    </li>
                  </ul>
                </li>

                <li>
                  New dogs must tolerate other dogs (can provide
                  separate accommodations upon request)
                </li>

                <li>
                  Proof of vaccinations (or titer tests) required
                </li>
              </ul>
            </article>

            <Image
            src="/dogsplaying.webp"
            alt="Callie with Max and Joey"
            width={1875}
            height={1871}
            priority
            className="mx-auto h-auto w-full max-w-md object-cover py-5 lg:max-w-xl"
          />          
          </div>
      </section>
    </main>
)}