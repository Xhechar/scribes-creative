import { placeholderImage } from "@/lib/utils/placeholders";

/**
 * Service images: the ONE place to change them.
 *
 * Every service card and service page looks its picture up here by the
 * service's slug. These are not in the database, so no admin upload, no
 * migration: edit a line, redeploy, done.
 *
 * Landscape photos work best (the frame is 3:2 on cards and 4:3 on the service
 * page, and crops to fit), about 1600px wide.
 *
 * HOW TO SWITCH A SERVICE TO A REAL PHOTO
 *   1. Upload the photo to Cloudinary (any folder).
 *   2. Replace its line, either way works:
 *        "logo-design": cloud("scribes/services/logo-design.jpg"),   // path inside your Cloudinary account
 *        "logo-design": "https://res.cloudinary.com/<your-cloud>/image/upload/v123/logo.jpg",  // full URL
 *   Lines you haven't changed keep showing a placeholder photo (`ph(...)`).
 *
 * Order of precedence: an image uploaded on the service in the admin panel
 * (if you ever use that field) wins, then this list, then a generated placeholder.
 */

/** A Cloudinary image from your account: cloud("folder/name.jpg"). */
export function cloud(path: string): string {
  const name = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  return name
    ? `https://res.cloudinary.com/${name}/image/upload/${path.replace(/^\//, "")}`
    : placeholderImage(`scribes-svc-${path}`, 1600, 1067);
}

/** Placeholder photo, stable per slug. Replace with a real one as you go. */
const ph = (slug: string) => placeholderImage(`scribes-svc-${slug}`, 1600, 1067);

export const serviceImages: Record<string, string> = {
  // Branding & Identity
  "logo-design": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795798777/u6eqeqkb9rbbtlvg7hlo.png",
  "business-cards": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795798819/t9nyqbmoymalksh0cmkw.png",
  "letterheads": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795798864/k37edbve5ufdqmrv8hjx.png",
  "compliment-slips": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795798901/wd6pwsow1eswftnngr6h.png",
  "loyalty-cards": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799040/fnffwabuywbrvjmsrfnz.jpg",
  "company-profiles": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795798993/xiuvf0bsg3wsuyz9cbxu.png",

  // Print & Signage
  "flyers-posters": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799162/ds0dsukovjmub4nz6kzi.jpg",
  "banners": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799136/cq19irzqwjszeiqb8wve.png",
  "brochures-catalogs": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799187/uhhalvcbrr5di8ohuxzz.png",
  "shop-signage": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799338/hi7wqhwdp6l6b6jmt4ri.png",
  "vehicle-branding": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799628/qlpvrswjxbpwpptxbrv4.png",
  "large-format-printing": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799467/l3wnqp5yobkb5xl5vihq.jpg",

  // Events, Weddings & Memorials
  "invitation-cards": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799662/jyuovastomubmli1laya.png",
  "event-programs": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799691/kdyevblh6jaqguc2evvc.png",
  "wedding-suites": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799691/kdyevblh6jaqguc2evvc.png",
  "funeral-memorial": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799721/ih7exevmagyo4fm3ow84.png",

  // Branded Merchandise
  "t-shirt-printing": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799802/pxt2im19fh6mofjvwfk9.png",
  "caps-bags": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799825/gzp0lhlfprohxmd29sre.png",
  "diaries-notebooks": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799860/pputhagqpbs5qrft00ly.png",
  "jerseys": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799895/keg5qrplwf5xoyr8vpvh.png",

  // Photography
  "event-photography": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799995/kmwrsukracf2zia5ffxy.png",
  "photo-frames-mounts": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795800023/cnlhzcr9hg3escg2ul0r.png",
  "product-photography": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795799995/kmwrsukracf2zia5ffxy.png",
  "passport-photos": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795800068/hvpdy07qvzyxxytmxov6.png",

  // Web Development
  "website-design-development": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795800263/daupra4hoc2itkaogai8.png",
  "website-maintenance": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795800449/hi50mijnmohpeljaaq58.png",
  "domain-and-email-hosting": "https://res.cloudinary.com/dakyiye2e/image/upload/v1795800573/s6onxyboxjocxpcszzvl.png",
};

/**
 * The picture for a service. `dbImage` is the optional image saved on the
 * service in the admin panel; it overrides the list above when present.
 */
export function getServiceImage(slug: string, dbImage?: string | null): string {
  return dbImage || serviceImages[slug] || ph(slug);
}