# Catira.com — preparação Android

Projeto TWA gerado com `@bubblewrap/core` 1.28.1 a partir da marca existente.
Status: **versão 1.0.0 assinada, enviada e publicada em teste interno na Google Play**.

Cadastro: Catira.com, pacote `com.catira.app`, app ID `4975541780563865073`. Teste interno ativo em 13/12/2026, 20:12 (Brasília): https://play.google.com/apps/internaltest/4701462730625974659. Somente o e-mail do responsável está autorizado. O nome temporário `com.catira.app (unreviewed)` pode aparecer até a configuração e revisão do cadastro. Teste fechado e publicação pública continuam pendentes; o responsável optou por reunir a lista de testadores depois.

Build verificado em [GitHub Actions #1](https://github.com/vinisalves76-glitch/heavymatch/actions/runs/49176074543), commit `0a4205aa87b499b68b75003a7d2207b3e46b8a1e`, usando JDK 17 e SDK 36 pré-instalado. [Artefato de revisão](https://github.com/vinisalves76-glitch/heavymatch/actions/runs/49176074543/artifacts/16701544904), expira em 27/12/2026. São arquivos não assinados e não prontos para distribuição.

- Nome: Catira.com; identificador cadastrado na Play: `com.catira.app`.
- Produção web usada: `https://catiracom.vercel.app/`, verificada no navegador com catálogo carregado. `www.catira.com` consta no Vercel; confirmar acesso e redirects antes de trocar a origem Android. A URL de produção confirmada pelo responsável é `https://catiracom.vercel.app/`.
- Versão: 1.0.0, código 1; mínimo Android 7/API 24; compile/target API 36.
- Sem anúncios de SDK, notificações, geolocalização delegada, billing ou SDK de rastreamento no invólucro Android.
- O conteúdo exige internet e usa a sessão do navegador que suporta TWA. WhatsApp é aberto a partir do contato do anúncio.
- A chave privada de upload foi criada e guardada em backup privado fora do repositório. Não foram alterados dados ou permissões do Supabase.

## Compilar

Requer JDK 17 ou compatível, Android SDK Platform 36 e Build Tools compatíveis com AGP 8.9.1. A instalação do SDK tem licença própria: obter o aceite do responsável antes de aceitá-la. Não usar aceitação automática de licenças.

Configure `ANDROID_HOME` fora do repositório ou `sdk.dir` em `local.properties` (ignorado). Execute:

```sh
cd android
./gradlew --no-daemon :app:bundleRelease :app:assembleRelease
```

Sem as quatro variáveis de assinatura abaixo, a versão é **não assinada** e não deve ser enviada ao Play. Para assinar, mantenha a chave de upload em local seguro fora do repositório e configure `CATIRA_UPLOAD_KEYSTORE`, `CATIRA_UPLOAD_STORE_PASSWORD`, `CATIRA_UPLOAD_KEY_ALIAS` e `CATIRA_UPLOAD_KEY_PASSWORD`. Nenhuma senha deve ser escrita em linha de comando, commit ou documentação. Para a versão enviada, o AAB foi assinado localmente com a chave de upload; o backup privado está fora do repositório.

## Vincular site e app

Antes de distribuição, obter no Play Console o SHA-256 do **certificado de assinatura do aplicativo** (não confundir com certificado da chave de upload). Execute `node scripts/create-assetlinks.mjs '<SHA-256 público>'` nesta pasta. O script gera `../.well-known/assetlinks.json` com validação estrita e preserva entradas de outros pacotes. Confira e publique esse arquivo por Preview e PR, com autorização específica para produção.

Sem Digital Asset Links válidos, a navegação abre em Custom Tab com barra do navegador. Confirmar a associação no aparelho instalado pela Play. Uma instalação APK local pode precisar de certificado adicional; não substitua o certificado da Play pelo de upload.

## Verificação de lançamento

Ver `../docs/google-play/preparacao.md`. Política de privacidade e pedido de exclusão preparados na branch devem estar publicados e acessíveis antes da análise da loja. Não declarar formulários da Play como concluídos sem verificar os fluxos reais.

Fontes: [TWA](https://developer.chrome.com/docs/android/trusted-web-activity/quick-start), [API alvo](https://support.google.com/googleplay/android-developer/answer/11926878), [teste fechado](https://support.google.com/googleplay/android-developer/answer/14151465).
