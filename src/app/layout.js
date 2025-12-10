import Footer from "@/components/home/Footer";
import "./globals.css";
import  Header  from "@/components/home/Header";

export const metadata = {
  title: "BoroBazar",
  description: "O mercado que vende de tudo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="pt-40">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
