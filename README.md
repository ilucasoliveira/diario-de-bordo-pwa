# Diário de Bordo • análise de performance

PWA para registrar atividades por título, descrição e data. Os registros ficam no navegador e o service worker permite consultar e remover entradas offline.

## Comparação

Lighthouse 12.8.2, perfil móvel padrão, Chromium 138, servidor HTTP local, navegação inicial com armazenamento limpo e diário vazio. Uma execução por versão. Os tempos são simulados e sujeitos a variação.

| Métrica | Antes | Depois |
|---|---:|---:|
| Performance / 100 | 100 | 100 |
| FCP (ms) | 758 | 802 |
| LCP (ms) | 908 | 802 |
| Transferência total (bytes) | 13221 | 11006 |
| CLS | 0.0018 | 0 |

![Lighthouse antes](relatorios/antes.png)

![Lighthouse depois](relatorios/depois.png)

## Diagnóstico e mudanças

O CSS já era compacto, mas sua requisição separada bloqueava a primeira pintura. O build incorpora os estilos no HTML e minifica HTML, CSS e os dois scripts. O JavaScript da página passou de 5.098 para 4.056 bytes aproximadamente. O ícone de interface, exibido com 40 ou 56 pixels, passou de um PNG de 192 pixels (947 bytes) para WebP de 112 pixels (176 bytes). A imagem secundária usa carregamento preguiçoso. Os PNGs do manifesto atendem à instalação. O precache agora armazena o documento inicial uma única vez. A aplicação usa APIs nativas, sem bibliotecas em tempo de execução.

O ganho verificável é a redução dos bytes e a eliminação de uma requisição bloqueante. As mudanças foram medidas em conjunto, por isso o teste não atribui uma fração do tempo a cada técnica.

## Execução e reprodução

Na raiz, execute `python -m http.server 8000` e abra `http://localhost:8000`. Para editar, use os arquivos em `src/`, execute `npm ci` e `npm run build`. A raiz já contém a versão pronta. Para repetir a auditoria, sirva o ZIP original e esta versão separadamente, limpe os dados do site e use Lighthouse em modo Navigation, Mobile, Performance nas duas medições.

Validação funcional no Chromium: criação de entrada, persistência após recarregamento offline e remoção offline.
