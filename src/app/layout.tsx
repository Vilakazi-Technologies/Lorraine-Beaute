import type { Metadata } from "next";
import { Caveat, Cormorant_Garamond, DM_Sans, Great_Vibes } from "next/font/google";
import { StoreShell } from "@/components/store-shell";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-cursive",
  display: "block",
  preload: true,
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lorraine Beauté | Korean Skincare",
  description:
    "Authentic Korean skincare and colour from Anua, Isntree, rom&nd, Laneige, and Sulwhasoo. Shipped worldwide from Lorraine Beauté. Complimentary over R900.",
  icons: {
    icon: "/brand/lorraine-mark.png",
    apple: "/brand/lorraine-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-ZA"
      data-preloader="on"
      className={`${cormorant.variable} ${dmSans.variable} ${greatVibes.variable} ${caveat.variable}`}
    >
      <body className="antialiased">
        <div id="route-veil" aria-hidden="true">
          <p className="route-veil-wordmark">Lorraine Beauté</p>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var p=location.pathname;var w=document.querySelector(".route-veil-wordmark");if(!w)return;var t;if(p==="/about")t="Our story";else if(p==="/journal"||p.indexOf("/journal/")===0)t="The house journal";else if(p==="/quiz")t="Find your ritual";else if(p==="/shop")t="Shop";else if(p==="/devices")t="Tools";else if(p==="/checkout")t="Checkout";else if(p==="/skin-analysis")t="SI Skin Analysis";if(t){w.textContent=t;w.setAttribute("data-variant","page");}})();`,
          }}
        />
        <StoreShell>{children}</StoreShell>
      </body>
    </html>
  );
}
