import styles from './Features.module.css';

const features = [
    {
        icon: '📊',
        title: 'Dados em Tempo Real',
        description: 'Acompanhe as flutuações do mercado de resinas com atualizações instantâneas e precisas.'
    },
    {
        icon: '🤖',
        title: 'Previsões com IA',
        description: 'Nossos algoritmos preditivos antecipam tendências de preços para que você compre no momento certo.'
    },
    {
        icon: '🚨',
        title: 'Detecção de Anomalias',
        description: 'Receba alertas imediatos sobre comportamentos atípicos no mercado para proteger suas margens.'
    }
];

const Features = () => {
    return (
        <section id="features" className={styles.features}>
            <div className={`container`}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Por que a Resin Intelligence?</h2>
                    <p className={styles.description}>
                        Uma suíte completa de ferramentas projetadas para maximizar sua eficiência na compra e venda de petroquímicos.
                    </p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div key={index} className={styles.card}>
                            <span className={styles.icon}>{feature.icon}</span>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardText}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
