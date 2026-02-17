import Link from 'next/link';
import styles from './Pricing.module.css';

const plans = [
    {
        name: 'Básico',
        price: 'R$ 499',
        features: ['Dados de mercado (D+1)', 'Histórico de 30 dias', 'Dashboard básico'],
        highlight: false,
        cta: 'Começar Agora'
    },
    {
        name: 'Profissional',
        price: 'R$ 999',
        features: ['Dados em tempo real', 'Histórico completo', '10 alertas de IA', 'Relatórios semanais'],
        highlight: true,
        cta: 'Teste Grátis'
    },
    {
        name: 'Enterprise',
        price: 'Sob Consulta',
        features: ['API dedicada', 'Previsões personalizadas', 'Alertas ilimitados', 'Gerente de conta'],
        highlight: false,
        cta: 'Fale Conosco'
    }
];

const Pricing = () => {
    return (
        <section id="pricing" className={styles.pricing}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Planos Flexíveis</h2>
                    <p className={styles.description}>
                        Escolha o plano ideal para escalar sua operação de commodities com inteligência.
                    </p>
                </div>

                <div className={styles.grid}>
                    {plans.map((plan, index) => (
                        <div key={index} className={`${styles.card} ${plan.highlight ? styles.highlight : ''}`}>
                            <h3 className={styles.planName}>{plan.name}</h3>
                            <div className={styles.price}>
                                {plan.price !== 'Sob Consulta' && <span className={styles.period}>/mês</span>}
                                {plan.price === 'Sob Consulta' ? 'Enterprise' : plan.price} {/* Quick fix for layout */}
                                {plan.price !== 'Sob Consulta' && <span style={{ display: 'none' }}>{plan.price}</span>}
                            </div>
                            {/* Correcting structure for price display */}
                            <div style={{ marginBottom: '1rem' }}>
                                {plan.price !== 'Sob Consulta' ? (
                                    <>
                                        <span style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--text-primary)' }}>{plan.price}</span>
                                    </>
                                ) : (
                                    <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>Sob Consulta</span>
                                )}
                            </div>

                            <ul className={styles.featureList}>
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className={styles.featureItem}>{feature}</li>
                                ))}
                            </ul>

                            <Link href="#contact" className={styles.cta}>
                                {plan.cta}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
