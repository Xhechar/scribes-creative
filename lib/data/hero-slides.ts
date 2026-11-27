import { placeholderImage } from "@/lib/utils/placeholders";

export interface HeroSlideConfig {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const heroSlideConfig: Record<string, HeroSlideConfig> = {
  "branding-design": {
    title: "Branding & identity that makes you look established",
    description:
      "Logos, business cards, letterheads and full brand kits, designed so customers remember you and trust you on sight.",
    image: "https://res.cloudinary.com/dakyiye2e/image/upload/v1795706850/qvahqc5frd4bn5n1klfd.png",
    alt: "Logo concepts, business cards and stationery laid out on a studio desk",
  },
  "print-signage": {
    title: "Banners, stickers, signs and prints that stop people walking past",
    description:
      "Flyers, posters, flex banners, brochures and shopfront signage, printed large and sharp so your business gets noticed.",
    image: "https://res.cloudinary.com/dakyiye2e/image/upload/v1795706985/ypm1wu69es6zprgh5ytr.png",
    alt: "A printed banner and shop sign being installed",
  },
  "events-occasions": {
    title: "Invitations, programs and backdrops for the moments that matter",
    description:
      "Weddings, graduations, memorials and launches: invitation cards, programs, tickets and pull-up banners made with care.",
    image: "https://res.cloudinary.com/dakyiye2e/image/upload/v1795708099/hholjlyymjtbcaj7eslk.png",
    alt: "Wedding invitation suite and printed event programs",
  },
  "branded-merchandise": {
    title: "T-shirts, caps and gifts with your name on them",
    description:
      "Custom T-shirts, caps, bags, mugs and diaries for your team, your event or your customers, printed to last.",
    image: "https://res.cloudinary.com/dakyiye2e/image/upload/v1795706812/a0fmjnf2a10x0hbng6vc.png",
    alt: "Printed T-shirts, caps and mugs displayed together",
  },
  photography: {
    title: "Photography for events, portraits and products",
    description:
      "Event coverage, portrait sessions, product shoots and passport photos, shot and edited by people who care how you look.",
    image: "https://res.cloudinary.com/dakyiye2e/image/upload/v1795707017/rrtlty0otwwarvslie2m.png",
    alt: "A photographer shooting a product on a studio table",
  },
  "web-development": {
    title: "A website that brings your brand online",
    description:
      "Fast, good-looking websites that match your new identity and make it easy for customers to find you and get in touch.",
    image: "https://res.cloudinary.com/dakyiye2e/image/upload/v1795707116/eyshmew6xh6atfr5h19f.png",
    alt: "A business website open on a laptop next to printed brand materials",
  },
  "digital-marketing": {
    title: "Social media and digital marketing that keeps you visible",
    description:
      "Content, campaigns and page management that keep your brand in front of the people most likely to buy.",
    image: "https://res.cloudinary.com/dakyiye2e/image/upload/v1795707070/ew78mdbmnfzuzhb7fmy0.png",
    alt: "Social media posts planned on a screen",
  },
};
