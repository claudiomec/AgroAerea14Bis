'use client';
import { useState } from 'react';
import styles from './ROICalculator.module.css';

const ROICalculator = () => {
    const [culture, setCulture] = useState('soja');
    const [hectares, setHectares] = useState('');
    const [productivity, setProductivity] = useState('');
    const [result, setResult] = useState<number | null>(null);

    const calculateROI = (e: React.FormEvent) => {
        e.preventDefault();
        const ha = parseFloat(hectares);
        const prod = parseFloat(productivity);

        if (ha && prod) {
            // Logic: 6% gain on productivity * hectares * average price (mocked)
            // Assuming Price: Soja ~R$130/sc
            const price = culture === 'soja' ? 130 : 60; // Mock prices
            const gainBags = (prod * 0.06); // 6% gain in bags/ha
            const totalBags = gainBags * ha;
            const totalValue = totalBags * price;

            setResult(totalValue);
        }
    };

    return (
        <section id="calculator" className={styles.roi}>
            <div className="container">
                <div className={styles.intro}>
                    <h2 className={styles.title}>Quanto a AgroAerea 14-Bis pode salvar na sua próxima safra?</h2>
                    <p className={styles.subtitle}>
                        Descubra o potencial de lucro escondido na eliminação do amassamento.
                    </p>
                </div>

                <div className={styles.calculatorContainer}>
                    <form onSubmit={calculateROI}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Cultura Principal</label>
                            <select
                                className={styles.input}
                                value={culture}
                                onChange={(e) => setCulture(e.target.value)}
                            >
                                <option value="soja">Soja</option>
                                <option value="milho">Milho</option>
                                <option value="cana">Cana-de-Açúcar</option>
                            </select>
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Área Total (Hectares)</label>
                            <input
                                type="number"
                                className={styles.input}
                                placeholder="Ex: 500"
                                value={hectares}
                                onChange={(e) => setHectares(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Produtividade Média (Sacas/ha)</label>
                            <input
                                type="number"
                                className={styles.input}
                                placeholder="Ex: 60"
                                value={productivity}
                                onChange={(e) => setProductivity(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className={styles.button}>
                            Calcular meu Ganho Estimado
                        </button>
                    </form>

                    {result !== null && (
                        <div className={styles.result}>
                            <p className={styles.resultTitle}>Seu Potencial de Ganho Extra:</p>
                            <p className={styles.resultValue}>
                                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(result)}
                            </p>
                            <p className={styles.resultSubtitle}>
                                *Considerando redução de 6% no amassamento.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ROICalculator;
