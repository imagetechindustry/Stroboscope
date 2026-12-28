import "./globals.css";
import Providers from "../components/Providers";

export const metadata = {
  metadataBase: new URL("https://www.stroboscopelight.com"),
  title: {
    default: "ImageTech Industries | Industrial Stroboscopes",
    template: "%s | ImageTech Industries",
  },
  description:
    "Leading manufacturer and supplier of LED Handheld Stroboscopes, Xenon Flash Tube Stroboscopes, and print inspection instruments in India.",
  openGraph: {
    siteName: "ImageTech Industries",
    type: "website",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-slate-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
