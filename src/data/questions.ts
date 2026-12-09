import { type Archetype, type Question } from '../types/qcm.js';

export const archetypeProfiles: Record<Archetype, { name: string; description: string; challenge: string; image: string }> = {
    createur: {
        name: 'Le Créateur',
        description: 'Votre activité ou votre entreprise joue un rôle important dans la richesse que vous construisez.',
        challenge: 'Votre force est aussi votre principale fragilité : pensez à diversifier ce que votre activité a permis de bâtir.',
        image: '/Le%20createur.jpg'
    },
    visionnaire: {
        name: 'La Visionnaire',
        description: 'Vous avez une capacité à épargner ou du capital à faire avancer, et vous cherchez à lui donner une direction.',
        challenge: 'Votre argent peut avancer davantage avec une stratégie claire, alignée sur vos projets.',
        image: '/La%20visionnaire.jpg'
    },
    passeur: {
        name: 'Le Passeur',
        description: 'Vous avez construit un patrimoine et réfléchissez à la manière de l’organiser pour qu’il dure.',
        challenge: 'Vous avez construit. Reste à organiser ce qui doit durer et se transmettre.',
        image: '/Le%20passeur.jpg'
    },
    continuateur: {
        name: 'Le Continuateur',
        description: 'Vous avez reçu ou repris un patrimoine et souhaitez le comprendre pour mieux le piloter.',
        challenge: 'Recevoir un patrimoine et le piloter sont deux métiers différents.',
        image: '/Le%20continuateur.jpg'
    },
    semeur: {
        name: 'Le Semeur',
        description: 'Votre patrimoine est en construction et votre temps est un atout précieux pour préparer la suite.',
        challenge: 'Votre principal capital n’est peut-être pas encore votre argent. C’est votre temps.',
        image: '/Le%20semeur.jpg'
    }
};

export const sampleQuestions: Question[] = [
    {
        id: 1,
        question: 'Aujourd’hui, quelle phrase décrit le mieux votre situation patrimoniale ?',
        weight: 2,
        options: [
            { label: 'Je développe une activité qui contribue fortement à mon patrimoine.', archetype: 'createur' },
            { label: 'J’ai de l’épargne ou du capital auquel je veux donner une direction.', archetype: 'visionnaire' },
            { label: 'J’ai constitué un patrimoine et je veux l’organiser pour l’avenir.', archetype: 'passeur' },
            { label: 'J’ai reçu ou repris un patrimoine que je souhaite apprendre à piloter.', archetype: 'continuateur' },
            { label: 'Je commence à construire mon patrimoine et veux bien démarrer.', archetype: 'semeur' }
        ]
    },
    {
        id: 2,
        question: 'Quelle est la prochaine étape qui vous ressemble le plus ?',
        options: [
            { label: 'Développer mon entreprise tout en renforçant mon patrimoine personnel.', archetype: 'createur' },
            { label: 'Mettre mon épargne au service d’un projet qui compte pour moi.', archetype: 'visionnaire' },
            { label: 'Organiser mes biens et préparer leur transmission.', archetype: 'passeur' },
            { label: 'Comprendre les actifs reçus et décider comment les gérer.', archetype: 'continuateur' },
            { label: 'Commencer à épargner ou à investir de façon régulière.', archetype: 'semeur' }
        ]
    },
    {
        id: 3,
        question: 'Qu’aimeriez-vous que votre argent vous aide à accomplir en priorité ?',
        options: [
            { label: 'Faire grandir mon entreprise et ce qu’elle me permet de construire.', archetype: 'createur' },
            { label: 'Financer un projet de vie ou faire croître mon capital.', archetype: 'visionnaire' },
            { label: 'Protéger mes proches et préparer une transmission sereine.', archetype: 'passeur' },
            { label: 'Préserver et faire évoluer le patrimoine dont j’ai la responsabilité.', archetype: 'continuateur' },
            { label: 'Préparer l’avenir en commençant à bâtir une base solide.', archetype: 'semeur' }
        ]
    }
];
