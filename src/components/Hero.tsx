import Link from 'next/link';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.background} />
            <div className={`container ${styles.content}`}>
                <span className={styles.tagline}>Tecnologia Aérea de Precisão</span>
                <h1 className={styles.title}>
                    Recupere até <span className={styles.highlight}>6% da sua produtividade</span> eliminando o "Imposto do Amassamento".
                </h1>
                <p className={styles.subtitle}>
                    Reduza custos com insumos em até 30% com a fundamentação técnica da Embrapa e ESALQ.
                </p>
                <Link href="#calculator" className={styles.ctaButton}>
                    Quero uma Simulação de Lucratividade Livre
                </Link>
            </div>
        </section>
    );
};

export default Hero;
