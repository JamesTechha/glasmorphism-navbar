# Glasmorphism Navbar

Une collection de barres de navigation aux effets glassmorphism, avec des fonds colorés, du flou d’arrière-plan et des animations d’état actif.

Le dépôt rassemble plusieurs variantes réalisées en HTML/CSS/JavaScript ainsi que avec React et Vite.

## Aperçu des variantes

| Variante | Technologies | Description |
| --- | --- | --- |
| `version 1` | HTML, CSS, JavaScript, Font Awesome | Navigation mobile avec bouton central mis en avant et barre de recherche |
| `version 1.1` | HTML, CSS, JavaScript, Font Awesome | Navigation organique avec indicateur animé se déplaçant sous l’onglet actif |
| `glasmorphism` | React, Vite, Tailwind CSS, Lucide | Implémentation React du modèle avec indicateur fluide |
| `version 2/mon-projet-glass` | React, Vite | Prototype expérimental basé sur le modèle Vite |

## Fonctionnalités

- Effet verre givré avec `backdrop-filter`
- Fonds dynamiques composés de halos colorés
- État actif visible sur les éléments de navigation
- Indicateur animé pour les variantes avec onglets
- Mise en page responsive adaptée aux écrans mobiles
- Icônes avec Font Awesome ou Lucide React

## Lancer une variante HTML

Les dossiers `version 1` et `version 1.1` ne nécessitent aucune installation.

Depuis la racine du dépôt :

```bash
cd "version 1"
python3 -m http.server 8000
```

Ouvrez ensuite `http://localhost:8000`. Pour tester `version 1.1`, remplacez le dossier dans la commande ci-dessus.

## Lancer la variante React

La variante principale React se trouve dans `glasmorphism/`.

```bash
cd glasmorphism
npm install
npm run dev
```

Vite affiche dans le terminal l’adresse locale à ouvrir, généralement `http://localhost:5173`.

### Construire pour la production

```bash
npm run build
npm run preview
```

## Projet React `version 2`

Un second prototype React est disponible dans `version 2/mon-projet-glass/`.

```bash
cd "version 2/mon-projet-glass"
npm install
npm run dev
npm run build
```

## Structure

```text
.
├── version 1/                 # Variante HTML/CSS/JavaScript 1
├── version 1.1/               # Variante avec indicateur fluide
├── glasmorphism/              # Application React, Vite et Tailwind
└── version 2/
    └── mon-projet-glass/      # Prototype React expérimental
```

## Prérequis

- Navigateur moderne prenant en charge `backdrop-filter`
- Node.js pour les variantes React
- npm pour installer les dépendances et lancer Vite
