import { createRoot, type Root } from "react-dom/client";
import css from "./styles.css?inline";
import latinUrl from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url";
import latinExtUrl from "@fontsource-variable/geist/files/geist-latin-ext-wght-normal.woff2?url";
import { isLang, type Lang } from "./i18n";
import type { PaymentMode } from "./data";
import { Widget } from "./Widget";

/**
 * <rental-booking client-id="…" lang="en" payment-mode="deposit" ink="#16020F">
 *
 * Shadow DOM keeps the shop's CSS out and ours in. @font-face is ignored inside a
 * shadow root, so the font is declared once on the document, under a private name.
 */
function ensureFont() {
  if (document.getElementById("rb-font")) return;
  const style = document.createElement("style");
  style.id = "rb-font";
  style.textContent = `
@font-face{font-family:"RB Geist";font-style:normal;font-display:swap;font-weight:100 1000;src:url(${latinExtUrl}) format("woff2-variations");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"RB Geist";font-style:normal;font-display:swap;font-weight:100 1000;src:url(${latinUrl}) format("woff2-variations");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}`;
  document.head.appendChild(style);
}

const modes: PaymentMode[] = ["prepay", "deposit", "request"];

class RentalBooking extends HTMLElement {
  static observedAttributes = ["lang", "payment-mode", "ink"];
  private root: Root | undefined;

  connectedCallback() {
    ensureFont();
    const shadow = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    if (!this.root) {
      shadow.replaceChildren();
      const style = document.createElement("style");
      style.textContent = css;
      const mount = document.createElement("div");
      shadow.append(style, mount);
      this.root = createRoot(mount);
    }
    this.render();
  }

  attributeChangedCallback() {
    if (this.root) this.render();
  }

  disconnectedCallback() {
    this.root?.unmount();
    this.root = undefined;
  }

  private render() {
    const lang: Lang = isLang(this.getAttribute("lang")) ? (this.getAttribute("lang") as Lang) : "en";
    const m = this.getAttribute("payment-mode") as PaymentMode | null;
    // In production the payment mode comes from the shop's settings; the attribute is for the prototype.
    const mode: PaymentMode = m && modes.includes(m) ? m : "deposit";
    // key: switching language or mode in the prototype starts a fresh booking.
    this.root!.render(<Widget key={`${lang}-${mode}`} lang={lang} mode={mode} ink={this.getAttribute("ink")} />);
  }
}

if (!customElements.get("rental-booking")) customElements.define("rental-booking", RentalBooking);
