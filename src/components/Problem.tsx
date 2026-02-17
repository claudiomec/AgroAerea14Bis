import styles from './Problem.module.css';

const painPoints = [
    {
        icon: '🚫',
        title: 'Amassamento',
        description: 'Perda de 3% a 6% da área útil produtiva causado pelo rastro das máquinas pesadas.'
    },
    {
        icon: '💧',
        title: 'Desperdício de Água',
        description: 'Aplicações convencionais usam até 150L de água por hectare sem necessidade fitossanitária.'
    },
    {
        icon: '⏳',
        title: 'Janela de Aplicação',
        description: 'O solo úmido impede a entrada do trator, atrasando o controle de pragas. Nossos drones não param.'
    }
];

const Problem = () => {
    return (
        <section className={styles.problem}>
            <div className="container">
                <div className={styles.intro}>
                    <h2 className={styles.title}>O que o seu trator esmaga, o seu lucro sente.</h2>
                    <p className={styles.subtitle}>
                        Cada passagem de máquina pesada custa caro. Além do combustível e da compactação do solo, você perde sacas valiosas.
                    </p>
                </div>

                <div className={styles.grid}>
                    {painPoints.map((point, index) => (
                        <div key={index} className={styles.card}>
                            <span className={styles.icon}>{point.icon}</span>
                            <h3 className={styles.cardTitle}>{point.title}</h3>
                            <p className={styles.cardText}>{point.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Problem;
