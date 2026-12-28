import CityPage from "../../../views/CityPage";

export async function generateMetadata({ params }) {
  const { location } = await params;
  const readable = location
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title: `Stroboscope Manufacturer & Supplier in ${readable}, India | ImageTech Industries`,
    description: `Leading manufacturer and supplier of LED & Xenon industrial stroboscopes in ${readable} from Delhi, India. Fast delivery and technical support.`,
  };
}

export default function LocationPage() {
  return <CityPage />;
}
