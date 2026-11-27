import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  businessName: "Scribes Creative Solutions",
  tagline:
    "Brand, Design and Print — built to make your business look the part.",
  phone: "+254116351761",
  phoneDisplay: "0116 351 761",
  whatsappNumber: "254116351761",
  email: "creativesoltn@gmail.com",
  hours: [
    { days: "Monday – Friday", time: "8:30 AM – 7:30 PM" },
    { days: "Saturday", time: "Closed" },
    { days: "Sunday", time: "9:30 AM – 7:00 PM" },
  ],
  address: "Opposite Huduma Center Eldoret, Kenya", // TODO: exact street address for the map + LocalBusiness schema
  latitude: 0.5189776,
  longitude: 35.2713036,
  facebookUrl: "https://www.facebook.com/profile.php?id=61595596377351",  
  instagramUrl: "https://instagram.com/scribescreativesolutions",
  tiktokUrl: "https://tiktok.com/@scribescreative",
};
