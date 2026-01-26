import { Header } from "@/components/header";
import { Policy } from "@/components/policy";
import { Footer } from "@/components/footer";

export default function PolicyPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Policy />
      </main>
      <Footer />
    </>
  );
}