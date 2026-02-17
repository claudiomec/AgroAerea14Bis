import styles from './Authority.module.css';

const Authority = () => {
    return (
        <section className={styles.authority}>
            <div className="container">
                <div className={styles.intro}>
                    <h2 className={styles.title}>Precisão validada por quem entende de agro.</h2>
                </div>

                <div className={styles.logos}>
                    {/* Placeholders for logos */}
                    <span className={styles.logoPlaceholder}>Embrapa</span>
                    <span className={styles.logoPlaceholder}>ESALQ/USP</span>
                    <span className={styles.logoPlaceholder}>UNESP</span>
                </div>

                <div className={styles.quoteContainer}>
                    <p className={styles.quote}>
                        "A aplicação aérea via drones não é apenas uma inovação, é uma necessidade para a otimização da janela fitossanitária e preservação do potencial produtivo do solo."
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Authority;
