# Diário de Bordo — PWA

Aplicação de registro de atividades diárias em HTML, CSS e JavaScript puro. Crie, liste e remova entradas com título, descrição e data; os dados ficam no `localStorage` do navegador. Sem dependências externas, backend ou banco de dados.

## Executar localmente

Na pasta do projeto, com Python instalado:

```powershell
python -m http.server 8000
```

Acesse http://localhost:8000/ no Chrome ou Edge. Não abra o HTML por `file://`: o service worker exige um contexto seguro (HTTPS ou localhost).

## Arquitetura

- `index.html`: estrutura semântica e formulário.
- `style.css`: interface responsiva.
- `script.js`: operações de criação, listagem, remoção, persistência e instalação.
- `manifest.json`: metadados, escopo, modo standalone e ícones.
- `service-worker.js`: precache do app shell, estratégia cache-first e limpeza de versões anteriores do cache do próprio app.
- `icons/`: imagens PNG de 192×192 e 512×512.

O enunciado exige criar, listar e remover; edição não foi incluída. Os registros não são sincronizados entre dispositivos e podem ser perdidos se os dados do navegador forem limpos. Não use o diário para armazenar informações confidenciais: o localStorage não oferece criptografia própria. A primeira visita deve ocorrer online para preencher o cache. Em cada publicação que alterar recursos essenciais, incremente `VERSION` em `service-worker.js` para atualizar o app shell. O cache de arquivos e o localStorage são independentes.

## Validação no Chrome

1. Abra a aplicação online e aguarde a mensagem de disponibilidade offline.
2. Registre uma entrada. Recarregue a página e confirme que ela continua lá.
3. Pressione F12 → Application → Manifest; confira os dados e os ícones.
4. Em Application → Service Workers, confirme que o worker está ativado e controla a página. Se necessário, recarregue uma vez.
5. Em Network, selecione Offline, recarregue a página e teste criação, remoção e nova recarga. Volte para Online.
6. Em Application → Local Storage, inspecione os registros. Em Cache Storage, inspecione o app shell.
7. Clique em Instalar app quando o navegador disponibilizar o botão, ou use o menu de instalação do Chrome/Edge. O evento beforeinstallprompt depende do suporte e critérios do navegador. Em iOS, use o menu Compartilhar → Adicionar à Tela de Início, quando disponível.
8. Teste no modo de dispositivos móveis e rode o Lighthouse para desempenho, acessibilidade e boas práticas. A categoria PWA foi removida das versões atuais do Lighthouse; use Application e os testes offline para validar PWA.

Referência oficial: https://developer.chrome.com/blog/update-install-criteria

## Publicar no GitHub

Crie no GitHub um repositório público vazio chamado `diario-de-bordo-pwa` (sem README inicial). Execute na pasta deste projeto, substituindo `SEU_USUARIO`:

```powershell
git init
git add .
git commit -m "feat: implement offline-first diary PWA"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/diario-de-bordo-pwa.git
git push -u origin main
```

Para hospedar: Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save. Use HTTPS. Os caminhos relativos permitem publicar em um subdiretório do GitHub Pages.

Entregue o endereço do repositório público conforme as instruções da plataforma.
