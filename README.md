# heryaliaga-web

Web personal de Hery Aliaga. HTML + CSS + JS, sin frameworks.

## Estructura

```
heryaliaga-web/
├── docs/                    ← TODO lo que se publica (GitHub Pages publica solo esta carpeta)
│   ├── index.html           ← Home · About · Books (EN / ES / PT)
│   ├── assets/              ← css, js e imágenes
│   ├── 404.html             ← página de error
│   ├── .nojekyll            ← publica los archivos tal cual
│   └── robots.txt
└── README.md                ← este archivo (no se publica)
```

## Ver en local
Doble clic en `Documents\heryaliaga-web-guardado\iniciar.bat` (fuera del repositorio).

## Publicar un cambio
GitHub Desktop → Commit → Push origin. GitHub Pages actualiza la web en 1-2 minutos.

## Configuración en GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → Branch: `main` / carpeta `/docs`.

## Textos en tres idiomas (index.html)
Cada texto existe tres veces: `<span lang="en">…</span>`, `<span lang="es">…</span>` y `<span lang="pt">…</span>`. Cambia los tres.

## Reglas
- Nunca subir claves, contraseñas ni archivos `.env`.
- Nunca usar datos del trabajo en gráficos o artículos: solo datos públicos.
