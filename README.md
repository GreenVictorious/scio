# Scio

Scio est une web app mobile de micro-savoir : un fil vertical de courtes « micas » à faire défiler, en séries pédagogiques de 5, sur 18 thèmes.

## Organisation

- `src/index.html` : l'application (une seule page, avec le style et le code).
- `src/micas.json` : les micas, au format `[thème, titre, texte, source, série]`. On ajoute toujours à la fin : la position d'une mica sert d'identifiant, et les j'aime et la réserve des utilisateurs en dépendent.
- `src/data/*.txt` : les micas sous forme de texte, une par ligne (`thème|série|titre|texte|source`).
- `build.py` : fabrique la web app installable dans `docs/`.
- `docs/` : la web app servie par GitHub Pages. Ne pas la modifier à la main.

## Mettre à jour la web app

```bash
python3 build.py
```

Puis commiter `docs/`.

## Sécurité

- Aucune ressource externe : polices et icônes sont servies avec l'app.
- Politique de sécurité stricte (CSP) : seuls les scripts de l'app s'exécutent.
- Le texte saisi par l'utilisateur est toujours échappé, et les données relues depuis le stockage local sont validées.
- Aucune donnée ne quitte le téléphone : les j'aime et la réserve restent dans le stockage local.

## Licences

Polices Sora et Source Sans 3 sous licence SIL Open Font License, voir `docs/fonts/`.
