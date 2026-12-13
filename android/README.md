# Catira.com — preparação Android

Projeto TWA gerado com `@bubblewrap/core` 1.28.1 a partir da marca existente.
Status: **código gerado; AAB ainda não compilado/assinado e app ainda não cadastrado**.

- Nome: Catira.com; identificador proposto: `com.catira.app` (disponibilidade conferida no Play Console em 13/12/2026, ainda não reservado).
- Produção web usada: `https://catiracom.vercel.app/`, verificada no navegador com catálogo carregado. `www.catira.com` consta no Vercel; confirmar acesso e redirects antes de trocar a origem Android.
- Versão: 1.0.0, código 1; mínimo Android 7/API 24; compile/target API 36.
- Sem anúncios de SDK, notificações, geolocalização delegada, billing ou SDK de rastreamento no invólucro Android.
- O conteúdo exige internet e usa a sessão do navegador que suporta TWA. WhatsApp é aberto a partir do contato do anúncio.
- Não foram criadas chaves privadas nem modificados ambientes ou dados de produção.

## Compilar

Requer JDK 17 ou compatível, Android SDK Platform 36 e Build Tools compatíveis com AGP 8.9.1. A instalação do SDK tem licença própria: obter o aceite do responsável antes de aceitá-la. Não usar aceitação automática de licenças.

Configure `ANDROID_HOME` fora do repositório ou `sdk.dir` em `local.properties` (ignorado). Execute:

```sh
cd android
./gradlew --no-daemon :app:bundleRelease :app:assembleRelease
```

Sem as quatro variáveis de assinatura abaixo, a versão é **não assinada** e não deve ser enviada ao Play. Para assinar, mantenha a chave de upload em local seguro fora do repositório e configure `CATIRA_UPLOAD_KEYSTORE`, `CATIRA_UPLOAD_STORE_PASSWORD`, `CATIRA_UPLOAD_KEY_ALIAS` e `CATIRA_UPLOAD_KEY_PASSWORD`. Nenhuma senha deve ser escrita em linha de comando, commit ou documentação.

## Vincular site e app

Antes de distribuição, obter no Play Console o SHA-256 do **certificado de assinatura do aplicativo** (não confundir com certificado da chave de upload). Execute `node scripts/create-assetlinks.mjs '<SHA-256 público>'` nesta pasta. O script gera `../.well-known/assetlinks.json` com validação estrita e preserva entradas de outros pacotes. Confira e publique esse arquivo por Preview e PR, com autorização específica para produção.

Sem Digital Asset Links válidos, a navegação abre em Custom Tab com barra do navegador. Confirmar a associação no aparelho instalado pela Play. Uma instalação APK local pode precisar de certificado adicional; não substitua o certificado da Play pelo de upload.

## Verificação de lançamento

Ver `../docs/google-play/preparacao.md`. Política de privacidade e pedido de exclusão preparados na branch devem estar publicados e acessíveis antes da análise da loja. Não declarar formulários da Play como concluídos sem verificar os fluxos reais.

Fontes: [TWA](https://developer.chrome.com/docs/android/trusted-web-activity/quick-start), [API alvo](https://support.google.com/googleplay/android-developer/answer/11926878), [teste fechado](https://support.google.com/googleplay/android-developer/answer/14151465).
