import Image from "next/image";

// Photos live in public/grid/1.jpg ... 9.jpg.
const photos: { src: string; alt?: string; position?: string }[] = Array.from(
  { length: 9 }, // change length to however many photos are added
  (_, i) => ({ src: `/grid/${i + 1}.jpg` })
);

export default function PhotoGrid() {
  return (
    <ul
      aria-label="Photos of the dogs at Callie's Little Paws Lodge"
      className="mx-auto grid max-w-5xl grid-cols-3 gap-1.5 sm:gap-2 md:grid-cols-4 md:gap-3"
    >
      {photos.map((photo, i) => {
        const featured = i === 0; // first photo is large 
        return (
          <li
            key={photo.src}
            className={`relative aspect-square overflow-hidden rounded-lg bg-cream md:rounded-xl ${
              featured ? "md:col-span-2 md:row-span-2 md:aspect-auto" : ""
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt ?? ""}
              fill
              priority
              sizes={
                featured
                  ? "(min-width: 1024px) 512px, (min-width: 768px) 50vw, 33vw"
                  : "(min-width: 1024px) 256px, (min-width: 768px) 25vw, 33vw"
              }
              style={photo.position ? { objectPosition: photo.position } : undefined}
              className="object-cover"
            />
          </li>
        );
      })}
    </ul>
  );
}
