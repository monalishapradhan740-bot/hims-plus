import sidebarBg from "../assets/images/sidebar-bg.svg";
import sidebarScene from "../assets/images/sidebar-scene.jpg";
import brandLogo from "../assets/images/ircs-odisha-logo.png";

/**
 * Branding used across the application shell (sidebar, header, footer).
 * Change these values to re-brand the app — no component edits needed.
 *
 * logo:         set to an imported image (e.g. IMAGES.ODISHA_LOGO) to show an image;
 *               leave null to show the built-in red cross mark.
 * sidebarImage: background image of the sidebar (a photo works too — a dark
 *               overlay is applied automatically, see --sidebar-overlay in index.css).
 *               Set to null for a plain colour.
 * sidebarScene: illustration at the bottom of the sidebar (null to hide it).
 */
export const BRAND = {
    name: "Indian Red Cross Society",
    shortName: "IRCS",
    tagline: "Humanity · Service · Volunteerism",
    footerMessage: "Together for a safer tomorrow",
    poweredBy: "Aashdit Technologies",
    logo: brandLogo as string | null,
    sidebarImage: sidebarBg as string | null,
    sidebarScene: sidebarScene as string | null,
};
