import styles from './Maintenance.module.css';

const Maintenance = () => {
    return (
        <section className={styles.maintenance}>
            <div className="container">
                <div className={styles.intro}>
                    <h2 className={styles.title}>Tecnologia Brasileira. Zero Downtime.</h2>
                    <p className={styles.description}>
                        Sua operação nunca para. Possuímos oficina própria e gestão técnica de baterias, garantindo que sua safra não espere.
                    </p>
                </div>

                <div className={styles.features}>
                    <div className={styles.feature}>
                        <span className={styles.icon}>🛠️</span>
                        <h3 className={styles.featureTitle}>Oficina Própria</h3>
                        <p>Reparos rápidos para manter seus drones voando.</p>
                    </div>
                    <div className={styles.feature}>
                        <span className={styles.icon}>🔋</span>
                        <h3 className={styles.featureTitle}>Gestão de Baterias</h3>
                        <p>Ciclos otimizados para máxima eficiência em campo.</p>
                    </div>
                    <div className={styles.feature}>
                        <span className={styles.icon}>🇧🇷</span>
                        <h3 className={styles.featureTitle}>DNA 14-Bis</h3>
                        <p>Espírito pioneiro com suporte 100% nacional.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Maintenance;
