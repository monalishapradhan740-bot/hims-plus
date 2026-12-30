/**
 * Minimal allow-list HTML sanitizer for CMS-authored content shown on the
 * public website. Keeps basic formatting tags and safe links/images; removes
 * scripts, styles, event handlers and javascript: URLs.
 */
const ALLOWED_TAGS = new Set([
    "H1", "H2", "H3", "H4", "H5", "H6", "P", "BR", "HR", "UL", "OL", "LI",
    "STRONG", "B", "EM", "I", "U", "SMALL", "SPAN", "BLOCKQUOTE", "A", "IMG",
    "TABLE", "THEAD", "TBODY", "TR", "TH", "TD", "DIV", "FIGURE", "FIGCAPTION",
]);

const ALLOWED_ATTRS: Record<string, string[]> = {
    A: ["href", "title", "target", "rel"],
    IMG: ["src", "alt", "title", "width", "height"],
    TD: ["colspan", "rowspan"],
    TH: ["colspan", "rowspan"],
};

const SAFE_URL = /^(https?:|mailto:|tel:|\/|#)/i;

export function sanitizeHtml(html: string): string {
    if (typeof window === "undefined" || !html) return "";
    const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
    const root = doc.body.firstElementChild as HTMLElement | null;
    if (!root) return "";

    let changed = false;
    const walk = (node: Element) => {
        Array.from(node.children).forEach((child) => {
            if (!ALLOWED_TAGS.has(child.tagName)) {
                // Drop dangerous elements entirely, unwrap unknown ones
                changed = true;
                if (["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "FORM", "INPUT", "BUTTON", "TEXTAREA", "SELECT"].includes(child.tagName)) {
                    child.remove();
                    return;
                }
                const parent = child.parentNode;
                while (child.firstChild) parent?.insertBefore(child.firstChild, child);
                child.remove();
                return;
            }
            const allowed = ALLOWED_ATTRS[child.tagName] ?? [];
            Array.from(child.attributes).forEach((attr) => {
                const name = attr.name.toLowerCase();
                if (!allowed.includes(name)) {
                    child.removeAttribute(attr.name);
                } else if ((name === "href" || name === "src") && !SAFE_URL.test(attr.value.trim())) {
                    child.removeAttribute(attr.name);
                }
            });
            if (child.tagName === "A" && child.getAttribute("target") === "_blank") {
                child.setAttribute("rel", "noopener noreferrer");
            }
            walk(child);
        });
    };

    // Repeat until stable: unwrapping an element can expose new children to check
    let passes = 0;
    do {
        changed = false;
        walk(root);
        passes += 1;
    } while (changed && passes < 10);
    return root.innerHTML;
}
