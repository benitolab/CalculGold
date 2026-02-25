# Guide de Publication sur le Google Play Store (Via Capacitor)

Ce guide vous explique comment transformer votre application web "Calcul Gold" en application Android native prête pour le Play Store.

## Prérequis
1. **Android Studio** : Vous devez l'installer sur votre ordinateur (c'est le logiciel officiel de Google pour créer des apps Android).
   - [Télécharger Android Studio](https://developer.android.com/studio)
2. **Compte Google Play Console** : Pour publier, vous devez créer un compte développeur (frais unique de 25$).
   - [Google Play Console](https://play.google.com/console)

---

## Étape 1 : Installation de Capacitor (Je peux le faire pour vous)
Dans votre terminal (à la racine du projet) :

```bash
# Installe les dépendances de base
npm install @capacitor/core
npm install -D @capacitor/cli

# Initialise Capacitor (Nom de l'app, et "Package ID" ex: com.ben.calculgold)
npx cap init "Calcul Gold" com.ben.calculgold

# Installe le module Android
npm install @capacitor/android
npx cap add android
```

## Étape 2 : Préparer l'application
Avant chaque mise à jour vers le mobile, vous devez "construire" votre site React :

1. **Configurer Vite** :
   Assurez-vous que dans `vite.config.js`, le dossier de sortie est bien `dist` (c'est le défaut).

2. **Builder le projet** :
```bash
npm run build
```

3. **Synchroniser avec Android** :
   Cette commande copie votre site "buildé" dans le dossier Android natif.
```bash
npx cap sync
```

## Étape 3 : Tester et Générer l'application (APK / Bundle)
C'est ici qu'Android Studio intervient.

1. **Ouvrir le projet Android** :
```bash
npx cap open android
```
   Cela va lancer Android Studio.

2. **Tester sur votre téléphone** :
   - Branchez votre téléphone Android en USB.
   - Cliquez sur le bouton "Run" (flèche verte) dans Android Studio.
   - L'application devrait s'installer sur votre téléphone !

3. **Générer le fichier pour le Store** :
   - Dans Android Studio, allez dans le menu **Build** > **Generate Signed Bundle / APK**.
   - Choisissez **Android App Bundle** (c'est le format requis par Google aujourd'hui, pas APK).
   - Vous devrez créer une "Key store" (une clé de signature). **Gardez ce fichier précieusement**, si vous le perdez, vous ne pourrez plus mettre à jour votre app !
   - Suivez les étapes pour générer le fichier `.aab` (généralement dans `android/app/release/`).

## Étape 4 : Publication sur le Store
1. Connectez-vous à la [Google Play Console](https://play.google.com/console).
2. Cliquez sur **Créer une application**.
3. Remplissez les infos (Titre, Description, Screenshots, etc.).
4. Dans la section "Production", uploadez votre fichier `.aab` généré à l'étape 3.
5. Répondez aux questionnaires de classification (PEGI, contenu, etc.).
6. Envoyez pour examen ! (La validation prend quelques jours).

---

## Mettre à jour l'application plus tard
Si vous faites des modifications dans le code React (App.jsx...) :
1. `npm run build`
2. `npx cap sync`
3. Ouvrir Android Studio -> Générer un nouveau Bundle (en augmentant le n° de version dans `build.gradle` ou via l'interface).
