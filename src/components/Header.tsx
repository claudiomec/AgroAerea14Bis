import Link from 'next/link';
import styles from './Header.module.css';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={`container ${styles.nav}`}>
                <Link href="/" className={styles.logo}>
                    AgroAerea <span>14-Bis</span>
                </Link>

                <nav className={styles.links}>
                    <Link href="#solutions" className={styles.link}>Soluções</Link>
                    <Link href="#calculator" className={styles.link}>Calculadora ROI</Link>
                    <Link href="#faq" className={styles.link}>Dúvidas</Link>
                    <Link href="#contact" className={styles.cta}>
                        Falar com Especialista
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
