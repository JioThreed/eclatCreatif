import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Espace compte et back-office : garde l'en-tête du starter (connexion, thème).
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}
