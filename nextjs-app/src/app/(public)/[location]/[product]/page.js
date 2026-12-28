import CityProductPage from "../../../../views/CityProductPage";

export async function generateMetadata({ params }) {
  const { location, product } = await params;
  const loc = location
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const prod = product
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return {
    title: `${prod} in ${loc} | Manufacturer in Delhi, India | ImageTech Industries`,
    description: `Buy ${prod} in ${loc} directly from ImageTech Industries (Delhi, India). High-precision industrial stroboscopes with fast dispatch and support.`,
  };
}

export default function LocationProductPage() {
  return <CityProductPage />;
}
