import styles from './Solutions.module.css';

const services = [
    {
        badge: '-90% de água | Zero Amassamento',
        title: 'Pulverização Ultra Eficiente',
        description: 'Aplicação precisa na planta, sem deriva e sem esmagar sua cultura.'
    },
    {
        badge: '-40% custo operacional',
        title: 'Controle Biológico',
        description: 'Dispersão de agentes biológicos com alta densidade e sustentabilidade.'
    },
    {
        badge: 'Antecipe em 14 dias',
        title: 'Mapeamento e Diagnóstico NDVI',
        description: 'Identificação de pragas e doenças muito antes do olho humano perceber.'
    },
    {
        badge: '99% de acurácia',
        title: 'Auditoria de Plantio',
        description: 'Contagem de falhas milimétrica para garantir o estande ideal.'
    },
    {
        badge: '10x mais rápido',
        title: 'Semeadura e Reflorestamento',
        description: 'Dispersão de sementes veloz para cobertura de solo e áreas de preservação.'
    }
];

const Solutions = () => {
    return (
        <section id="solutions" className={styles.solutions}>
            <div className="container">
                <div className={styles.intro}>
                    <h2 className={styles.title}>Tecnologia Aeroagrícola Completa</h2>
                </div>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <div key={index} className={styles.card}>
                            <span className={styles.badge}>{service.badge}</span>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardText}>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Solutions;
