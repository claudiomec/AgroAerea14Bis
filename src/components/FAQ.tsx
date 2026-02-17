'use client';
import { useState } from 'react';
import styles from './FAQ.module.css';

const questions = [
    {
        q: 'O drone substitui o meu autopropelido?',
        a: 'Ele complementa em áreas de difícil acesso, solo úmido e aplicações de precisão, muitas vezes pagando-se apenas pela área que o autopropelido deixaria de colher.'
    },
    {
        q: 'Funciona em qualquer relevo?',
        a: 'Sim, nossa tecnologia de sensores de terreno permite voos precisos até em áreas altamente acidentadas, mantendo a altura de aplicação constante.'
    },
    {
        q: 'Qual a autonomia de voo?',
        a: 'Nossos drones operam com baterias de alta capacidade e sistema de troca rápida (Hot Swap), garantindo operação contínua com paradas mínimas.'
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className={styles.faq}>
            <div className="container">
                <div className={styles.intro}>
                    <h2 className={styles.title}>Perguntas Frequentes</h2>
                </div>

                <div className={styles.list}>
                    {questions.map((item, index) => (
                        <div key={index} className={styles.item} onClick={() => toggle(index)}>
                            <div className={styles.question}>
                                {item.q}
                                <span className={styles.icon}>{openIndex === index ? '−' : '+'}</span>
                            </div>
                            {openIndex === index && <div className={styles.answer}>{item.a}</div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
