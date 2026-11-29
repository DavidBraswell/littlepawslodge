import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata = {
  title: "About | Callie's Little Paws Lodge",
  description: 
    "Cage-free, at-home luxury boarding in Mobile, AL, where your dog gets one-on-one human attention.",
};

export default function About() {
return (
 
    <main>
      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-7xl items-start sm:gap-0 md:gap-8 px-4 md:grid-cols-2">
          <div className="py-10 md:py-24">
            <h1 className="font-heading text-4xl md:text-6xl [text-shadow:0_2px_4px_rgba(0,0,0,0.5),0_4px_16px_rgba(0,0,0,0.4)]">
              About Us
            </h1>
            <p className="mt-4 max-w-xl font-body text-2xl text-cream [text-shadow:0_2px_4px_rgba(0,0,0,0.5),0_4px_16px_rgba(0,0,0,0.4)]">
                These 2 boys started it all for me. After working in and out of the pet industry for over a decade, I decided to take a chance and make a change in the industry… opening my home to other guests.
            </p>
            <p className="mt-8 max-w-xl text-2xl font-body text-cream [text-shadow:0_2px_4px_rgba(0,0,0,0.5),0_4px_16px_rgba(0,0,0,0.4)]">
                Barking, crying, and soiling bedding is not uncommon, especially when human contact is minimal. But not here! While your dog stays in my home, they will have as close to an “at-home” experience as possible, from someone with the knowledge, resources, and certifications to make it successful.             </p>
            
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Link
                href="/services"
                className="bg-blush hover:bg-blush/70 text-ink font-semibold py-4 px-8 rounded-lg transition duration-200"
              >
                Services Offered
              </Link>
            </div>
          </div>

          <Image
            src="/calliewmax.webp"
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