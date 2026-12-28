import "./globals.css";

export const metadata = { title: "Blackhole 404" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="vi"><body>{children}</body></html>;
}
