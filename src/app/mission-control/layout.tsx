import "./mission-control.css";
import AuthProvider from "@/context/AuthProvider";

export const metadata = {
  title: "Mission Control",
  robots: { index: false, follow: false },
};

export default function MissionControlLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthProvider><div className="mc-theme">{children}</div></AuthProvider>;
}
