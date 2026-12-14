# Configurando o ranking compartilhado (Firebase, gratuito)

1. Acesse https://console.firebase.google.com e crie um projeto.
2. **Authentication** > Começar > método de login **E-mail/senha** > ativar.
3. **Firestore Database** > Criar banco de dados (modo produção, região `southamerica-east1`).
4. Firestore > aba **Regras** > cole o conteúdo de `firestore.rules` > Publicar.
5. Configurações do projeto > **Seus apps** > adicionar app **Web** (`</>`) e copie o `firebaseConfig`.
6. Cole `apiKey`, `authDomain`, `projectId` e `appId` em `firebase-config.js`.
7. Authentication > Configurações > **Domínios autorizados**: adicione o domínio onde o jogo ficará hospedado
   (`localhost` já vem liberado). Para publicar: Firebase Hosting, GitHub Pages ou Netlify.

Abra o jogo por um servidor (ex.: `npx serve` ou a extensão Live Server do VS Code), não por `file://`,
porque os módulos do Firebase são carregados pela internet.

## Limitação
A pontuação é calculada no navegador. As regras impedem que alguém altere a pontuação de outro jogador
ou diminua a própria, mas um jogador técnico ainda poderia enviar uma pontuação falsa.
Para evitar isso seria preciso validar as respostas em um servidor (Cloud Functions).

