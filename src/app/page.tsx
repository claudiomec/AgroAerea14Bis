import styles from "./page.module.css";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solutions from "@/components/Solutions";
import Authority from "@/components/Authority";
import ROICalculator from "@/components/ROICalculator";
import Maintenance from "@/components/Maintenance";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <Hero />
        <Problem />
        <Solutions />
        <Authority />
        <ROICalculator />
        <Maintenance />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
