# Diário de Bordo · PWA offline

Aplicativo web progressivo (PWA) para registrar atividades do dia com título, descrição e data. Os registros ficam no navegador e o app continua funcionando sem internet.

**No ar:** https://ilucasoliveira.github.io/diario-de-bordo-pwa/

Exercício do curso da EBAC sobre PWA e performance.

## Funcionalidades

- Criar e remover entradas do diário.
- Dados salvos no `localStorage`, sem servidor.
- Service worker com cache: o app abre, lista e remove entradas offline.
- Instalável no celular e no computador pelo `manifest.json`.
- Indicador de status online ou offline.

## Otimização de performance

Medi a versão inicial e a otimizada com o Lighthouse (perfil móvel, uma execução por versão).

| Métrica | Antes | Depois |
|---|---:|---:|
| Performance | 100 | 100 |
| FCP (ms) | 758 | 802 |
| LCP (ms) | 908 | 802 |
| Transferência total (bytes) | 13.221 | 11.006 |
| CLS | 0,0018 | 0 |

O que mudou:

- O CSS passou a ser incorporado no HTML, o que tira uma requisição que bloqueava a primeira pintura.
- HTML, CSS e os scripts são minificados no build.
- O ícone da interface trocou um PNG de 947 bytes por um WebP de 176 bytes.
- A imagem secundária usa carregamento preguiçoso (`loading="lazy"`).
- O precache guarda o documento inicial uma única vez.

Os relatórios completos estão em [`relatorios/`](relatorios/).

## Tecnologias

- HTML, CSS e JavaScript, sem framework
- Service Worker, Cache API e Web App Manifest
- Build com `html-minifier-terser` e `terser`

## Como rodar

A raiz do repositório já tem a versão pronta. Sirva a pasta com qualquer servidor estático, por exemplo:

```bash
python -m http.server 8000
```

Abra http://localhost:8000. O service worker só funciona em `localhost` ou HTTPS.

Para editar, altere os arquivos em `src/` e gere a versão final:

```bash
npm ci
npm run build
```

## Estrutura

```text
src/                # código-fonte editável
index.html          # versão gerada pelo build
script.js
service-worker.js
manifest.json
icons/              # ícones do PWA
relatorios/         # capturas do Lighthouse antes e depois
build.cjs           # script de minificação
```

## Autor

Feito por **Lucas de Oliveira**, desenvolvedor back-end Python.

[ilucasoliveira.dev](https://ilucasoliveira.dev) · [LinkedIn](https://www.linkedin.com/in/ilucasoliveira/) · [GitHub](https://github.com/ilucasoliveira)
