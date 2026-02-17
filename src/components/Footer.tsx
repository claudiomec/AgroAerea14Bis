import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <h2 className={styles.title}>Não deixe seu lucro no rastro do pneu.</h2>
                <p className={styles.subtitle}>
                    Agende uma visita técnica e conheça a revolução aérea em sua lavoura.
                </p>

                <Link href="https://wa.me/5500000000000" className={styles.ctaButton}>
                    Falar com um Especialista via WhatsApp
                </Link>

                <div className={styles.info}>
                    <div className={styles.social}>
                        <Link href="#">Instagram</Link>
                        <Link href="#">LinkedIn</Link>
                        <Link href="#">Facebook</Link>
                    </div>
                    <p>AgroAerea 14-Bis © {new Date().getFullYear()}. Todos os direitos reservados.</p>
                    <p>CNPJ: 00.000.000/0001-00 | Base Operacional: Ribeirão Preto - SP</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
