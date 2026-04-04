import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/lib/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TheUSDOX — TWUSD DApp | Swap for Transparent Stablecoin",
  description: "Swap ETH, USDT, or USDC for TWUSD on Ethereum Mainnet. Real Uniswap integration. No fake buttons, no custody, real DeFi.",
  keywords: ["TWUSD", "TheUSDOX", "Ethereum", "Uniswap", "Swap", "DeFi", "Stablecoin"],
  openGraph: {
    title: "TheUSDOX — TWUSD DApp",
    description: "Swap for TWUSD on Ethereum Mainnet via Uniswap",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const VERCEL_ANALYTICS_ID = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS_ID;
  return (
    <html lang="en">
      <head>
        {VERCEL_ANALYTICS_ID ? (
          <script
            async
            data-website-id={VERCEL_ANALYTICS_ID}
            src="https://analytics.vercel-insights.com/script.js"
          ></script>
        ) : null}
      </head>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
