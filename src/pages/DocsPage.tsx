import { useParams } from "react-router-dom";
import { MarketingLayout } from "../components/marketing/MarketingLayout";

export default function DocsPage() {
  const { slug } = useParams<{ slug?: string }>();
  return (
    <MarketingLayout
      title="Dokumentasi Developer — Crave Pay"
      description="Dokumentasi teknis API v2 Crave Pay: panduan integrasi, popup checkout, webhook, dan referensi API."
    >
      <div className="max-w-[1220px] mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold">Dokumentasi: {slug || "Pengenalan"}</h1>
      </div>
    </MarketingLayout>
  );
}
