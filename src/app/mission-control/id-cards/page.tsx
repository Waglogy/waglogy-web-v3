import { Outfit } from "next/font/google";
import IdCardMaker from "./IdCardMaker";

// Wordmark face on the card — matches the lettering of the Waglogy logo.
const outfit = Outfit({ subsets: ["latin"], weight: ["600"], variable: "--font-idcard-logo", display: "swap" });

export const metadata = {
  title: "ID Cards · Mission Control",
  robots: { index: false, follow: false },
};

export default function IdCardsPage() {
  return <IdCardMaker fontClass={outfit.variable} />;
}
