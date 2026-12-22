/// <reference types="astro/client" />

declare module "@vercel/speed-insights/astro" {
  import type { SpeedInsightsProps } from "@vercel/speed-insights";
  type Props = Omit<SpeedInsightsProps, "framework" | "beforeSend">;
  const SpeedInsights: (props: Props) => any;
  export default SpeedInsights;
}

declare module "@vercel/analytics/astro" {
  import type { AnalyticsProps } from "@vercel/analytics";
  type Props = Omit<AnalyticsProps, "framework" | "beforeSend">;
  const Analytics: (props: Props) => any;
  export default Analytics;
}
