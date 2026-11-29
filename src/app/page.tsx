import Image from "next/image";
import { site } from "@/content/site";
import Link from "next/link";
import PhotoGrid from "@/components/PhotoGrid"
export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-blush text-cream">
        <div className="mx-auto grid max-w-7xl items-end sm:gap-0 md:gap-8 px-4 md:grid-cols-2">
          <div className="py-10 md:self-center md:mt-10 ">
            <h1 className="font-heading text-4xl md:text-6xl [text-shadow:0_2px_4px_rgba(0,0,0,0.5),0_4px_16px_rgba(0,0,0,0.4)]">
              Your dog’s dream vacation!
            </h1>
            <p className="mt-4 max-w-xl font-body text-2xl text-cream [text-shadow:0_2px_4px_rgba(0,0,0,0.5),0_4px_16px_rgba(0,0,0,0.4)]">
              Leaving your pets is never easy… I’m here to help! I provide an all-inclusive, luxury boarding experience, where your pet receives full attention from me. Your dog will have a chance to make friends, or have their own private space away from the others. It truly is catered to the dog’s needs. 
            </p>
            <p className="mt-4 max-w-xl text-2xl font-body text-cream [text-shadow:0_2px_4px_rgba(0,0,0,0.5),0_4px_16px_rgba(0,0,0,0.4)]">
              My goal for every guest is a happy, comfortable, and safe stay. You can expect updates about your pet during their stay. Lots of love and kisses are provided, always free of charge.
            </p>
            
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Link
                href={site.intakeFormUrl}
                className="bg-cream hover:bg-cream/70 text-blush text-2xl font-semibold py-4 px-8 rounded-lg transition duration-200"
              >
                Request a stay!
              </Link>
            </div>
          </div>

          <Image
            src="/callie.jpg"
            alt="Happy doggy"
            width={1440}
            height={1813}
            fetchPriority="high"
            priority
            className="mx-auto h-auto w-128 py-10 md:w-full md:max-w-xl"
          />
        </div>
      </section>
      {/* Photos from Instagram*/}
        <section className="bg-sand">
          <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="mx-auto text-center font-semibold font-body max-w-3xl text-blush decoration-amber/60 text-3xl">Check out what the pups are up to at Callie’s Little Paws Lodge by following our Instagram and Facebook!</h2>  
            <div className="flex justify-center py-8 gap-4">
              <a href="https://www.instagram.com/callieslittlepawslodge">  
                  <Image
                    src="/instagram.png"
                    alt="Instagram logo"
                    width={40}
                    height={40}
                    className="rounded-lg mx-auto"
                  />
              </a>
              <a href="https://www.facebook.com/profile.php?id=100092504297029">  
                  <Image
                    src="/facebook.png"
                    alt="Facebook logo"
                    width={40}
                    height={40}
                    className="rounded-lg mx-auto"
                  /> 
              </a>
            </div>
              <PhotoGrid/>
            </div>
        </section>
       
    </main>
  );
}