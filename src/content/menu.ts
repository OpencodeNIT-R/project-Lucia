export const menuItems = ["REGISTER NOW", "EVENT MAP", "GALLERY", "ABOUT HACKNITR", "SPONSORS", "CONTACT"] as const;
export type MenuItem = (typeof menuItems)[number];

export const menuDetails: Record<string, [heading: string, body: string]> = {
  "REGISTER NOW": ["Your next move starts here.", "Registration details and the official signup link will be announced by the HACKNITR team."],
  "ABOUT HACKNITR": ["A city-sized challenge.", "HACKNITR brings builders together for a hands-on hackathon hosted by NIT Rourkela. Find a team, follow an idea, and make something real."],
  SPONSORS: ["The people backing the build.", "Sponsor information is being prepared. Check back for partner announcements."],
  CONTACT: ["Get in touch.", "Official organiser contact details will be announced soon. Follow HACKNITR channels for updates."],
};

export const galleryTitles = ["NIGHT SHIFT", "THE CREW", "BUILD MODE", "CITY LIGHTS", "IDEA IN MOTION", "AFTER HOURS"];
