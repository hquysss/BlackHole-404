import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Blackhole 404</h1>
      <Link href="/404-demo" prefetch={false}>Xem trang 404 →</Link>
    </main>
  );
}
