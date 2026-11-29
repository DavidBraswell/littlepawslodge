import { site } from "@/content/site";


function toOffer(rate: { name: string; price: string; note?: string }) {
  const amount = rate.price.match(/\d+(\.\d+)?/)?.[0];
  const unit = rate.price.match(/per\s+(\w+)/i)?.[1]?.toLowerCase();

  return {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: rate.name,
      ...(rate.note ? { description: rate.note } : {}),
    },
    ...(amount
      ? {
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: amount,
            priceCurrency: "USD",
            ...(unit ? { unitText: unit } : {}),
          },
        }
      : {}),
  };
}

export default function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/logo.webp`,
    logo: `${site.url}/logo.webp`,
    telephone: site.phoneHref.replace("tel:", ""),
    email: site.email,
    priceRange: site.priceRange,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "US",
    },
    areaServed: {
      "@type": "City",
      name: `${site.address.city}, ${site.address.state}`,
    },
    sameAs: [site.instagram, site.facebook],
    makesOffer: site.rates.map(toOffer),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
