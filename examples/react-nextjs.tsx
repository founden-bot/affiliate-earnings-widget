import { useEffect } from "react";

export interface AffiliateComparatorProps {
  niche?: "saas" | "ai-tools" | "hosting" | "finance" | "all";
  traffic?: number;
  limit?: number;
  theme?: "light" | "dark";
  compact?: boolean;
  sort?: "earnings12m" | "epc";
}

export function AffiliateEarningsComparator({
  niche = "saas",
  traffic = 25000,
  limit = 6,
  theme = "light",
  compact = false,
  sort = "earnings12m",
}: AffiliateComparatorProps) {
  useEffect(() => {
    const id = "bap-widget-loader";
    if (!document.getElementById(id)) {
      const s = document.createElement("script");
      s.id = id;
      s.async = true;
      s.src = "https://bestaffiliateprograms.cc/embed/widget.js";
      document.body.appendChild(s);
    }
  }, []);

  return (
    <div
      data-bap-widget="commission-comparator"
      data-niche={niche}
      data-traffic={String(traffic)}
      data-limit={String(limit)}
      data-theme={theme}
      data-compact={compact ? "1" : "0"}
      data-sort={sort}
    />
  );
}
