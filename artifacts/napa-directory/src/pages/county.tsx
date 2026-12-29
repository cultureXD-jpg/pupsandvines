import { Link } from "wouter";
import { PawPrint, MapPin } from "lucide-react";
import { useListWineries } from "@workspace/api-client-react";
import { WineryCard } from "@/components/winery-card";
import { GoogleAd } from "@/components/google-ad";
import { PageMeta } from "@/components/page-meta";

const SONOMA_REGIONS = new Set(["Sonoma County", "Dry Creek Valley"]);

export function countyOf(region: string | null | undefined): "napa" | "sonoma" {
  return SONOMA_REGIONS.has(region ?? "") ? "sonoma" : "napa";
}

const COPY = {
  napa: {
    path: "/napa-valley-dog-friendly-wineries",
    name: "Napa Valley",
    title: "Dog-Friendly Wineries in Napa Valley",
    description:
      "Every dog-friendly winery in Napa Valley in one place: St. Helena, Rutherford, Yountville, Calistoga, Carneros and Napa. See dog policies, ratings and photos before you go.",
    intro:
      "Planning a day of wine tasting in Napa Valley with your dog? These wineries welcome pups on their patios, lawns and in some tasting rooms. Each listing shows the dog policy, ratings and location, so you know what to expect before you arrive.",
    other: { path: "/sonoma-county-dog-friendly-wineries", name: "Sonoma County" },
  },
  sonoma: {
    path: "/sonoma-county-dog-friendly-wineries",
    name: "Sonoma County",
    title: "Dog-Friendly Wineries in Sonoma County",
    description:
      "Every dog-friendly winery in Sonoma County in one place: Healdsburg, Dry Creek Valley, Sonoma, Glen Ellen, Kenwood, Santa Rosa and more. See dog policies, ratings and photos.",
    intro:
      "Sonoma County is one of the most dog-friendly wine regions in California. These wineries welcome pups on their patios, picnic lawns and in some tasting rooms. Each listing shows the dog policy, ratings and location, so you can plan your visit.",
    other: { path: "/napa-valley-dog-friendly-wineries", name: "Napa Valley" },
  },
} as const;

export default function CountyPage({ county }: { county: "napa" | "sonoma" }) {
  const c = COPY[county];
  const { data: all, isLoading } = useListWineries({});
  const wineries = (all ?? []).filter((w) => countyOf(w.region) === county);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <PageMeta title={c.title} description={c.description} canonical={c.path} />

      <div className="mb-10 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{c.title}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">{c.intro}</p>
        <div className="flex flex-wrap gap-3 mt-6">
          <Link href="/map" className="inline-flex items-center gap-1.5 text-sm font-semibold rounded-full border border-border px-4 py-2 hover:bg-secondary">
            <MapPin className="w-4 h-4" /> See them on the map
          </Link>
          <Link href={c.other.path} className="inline-flex items-center gap-1.5 text-sm font-semibold rounded-full border border-border px-4 py-2 hover:bg-secondary">
            <PawPrint className="w-4 h-4" /> Dog-friendly wineries in {c.other.name}
          </Link>
        </div>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Loading wineries…</p>
      ) : (
        <>
          <p className="mb-6 text-sm text-muted-foreground">
            <strong className="text-foreground">{wineries.length}</strong> verified dog-friendly wineries in {c.name}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {wineries.map((winery, index) => (
              <div key={winery.id} className="contents">
                <WineryCard winery={winery} />
                {(index + 1) % 6 === 0 && (
                  <div className="col-span-1 md:col-span-2" style={{ maxHeight: "144px", overflow: "hidden" }}>
                    <GoogleAd />
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
