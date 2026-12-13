# Catira.com na Google Play — preparação de 13/12/2026

## Situação

Conta pessoal regularizada: identidade aprovada em 26/11 e telefone confirmado em 13/12. Play Console informa ausência de problemas na conta. Nenhum aplicativo havia sido criado. Formulário preparado: **Catira.com**, português Brasil, app, gratuito, pacote **com.catira.app** disponível. Não foram aceitos os termos nem enviadas declarações ou uma versão.

AAB e APK não assinados compilados com sucesso em [GitHub Actions](https://github.com/vinisalves76-glitch/heavymatch/actions/runs/49176074543), sem instalar SDK nem aceitar licenças automaticamente. Artefato: `catira-android-unsigned-preview`, ID 16701544904. Não é versão pronta para upload/distribuição.

Preview Ready do commit `0a4205aa87b499b68b75003a7d2207b3e46b8a1e`: https://machinematch-ciy9b14cx-vinicius-alves-projects-fdea38e8.vercel.app/. Conferidos no navegador: catálogo com 9 anúncios, abertura de login sem autenticar, links de privacidade e exclusão, navegação até o pedido de exclusão. Nenhum pedido foi enviado e nenhum dado foi apagado.

Sintaxe e links locais passaram. Suíte: 75 testes aprovados de 83; as mesmas 8 falhas ocorrem na main original `b2dba8a`, conferida em checkout separado. As falhas existentes precisam de revisão antes da liberação.

A distribuição gratuita é uma proposta para confirmar: após publicação como gratuito, o Google não permite converter o download do mesmo app em pago. Isso é diferente de futuras funcionalidades pagas internas, que exigem análise própria.

## Ficha da loja proposta

- Nome: Catira.com
- Descrição curta (menos de 80 caracteres): Encontre caminhões, carretas, máquinas, cargas e serviços em um só lugar.
- Categoria sugerida: Compras.
- Suporte público confirmado pelo responsável: vinisalves76@gmail.com.
- Site atualmente verificado: https://catiracom.vercel.app/
- Privacidade proposta: https://catiracom.vercel.app/privacidade.html
- Exclusão proposta: https://catiracom.vercel.app/excluir-conta.html

As duas últimas páginas só podem ser informadas à Play depois da publicação aprovada e de verificar resposta HTTP e conteúdo. Não apresentar URLs de Preview protegida à análise do Google.

### Descrição completa proposta

Seu próximo negócio começa aqui.

No Catira.com, explore caminhões, cavalos mecânicos, carretas e máquinas pesadas. Confira fotos, informações e preços, filtre o catálogo, salve oportunidades e encontre o contato do vendedor para negociar pelo WhatsApp.

O aplicativo também reúne acesso a cargas e serviços de apoio ao motorista. Crie sua conta para preencher seu perfil e usar os recursos disponíveis para sua atividade. A publicação de anúncios e a atuação de prestadores dependem de autorização da equipe.

As negociações e os pagamentos são realizados diretamente entre as partes. O aplicativo exige conexão com a internet.

## Segurança dos dados — inventário para revisão

Não declarar que o aplicativo não coleta dados: o login e os formulários enviam dados ao Supabase e às APIs.

| Tipo | Evidência no código | Finalidade / visibilidade |
| --- | --- | --- |
| Nome, e-mail, telefone, endereço e ID da conta | supabase-integration.js; api/auth/profile.js | Conta, autenticação, contato e gestão |
| Localização informada / rotas | comprador, anúncios e cargas | Perfil de interesse e conteúdo dos anúncios; sem GPS identificado |
| Fotos e conteúdo dos anúncios | equipment-marketplace.js; api/vehicles.js | Conteúdo publicado e fotos de equipamentos |
| Orçamento e condições de compra/troca | buyer-profile-model.js | Campos opcionais privados; revisar classificação de informações financeiras no formulário da Play |
| Atividade e interesses em cargas | api/freight.js | Correspondência e análise pelo agenciador |
| Cadastro de serviços | api/service-providers.js | Análise pelo ADM e publicação autorizada |
| Dados técnicos | infraestrutura Vercel / Supabase | Operação e segurança; verificar configurações efetivas dos fornecedores |

Revisar definições do formulário, terceiros e uso efetivo antes de marcar coleta, compartilhamento, obrigatoriedade e retenção. O invólucro TWA não elimina obrigações sobre dados tratados pelo site.

## Exclusão — procedimento operacional manual

Os links dentro do app e na página pública encaminham pedidos ao e-mail confirmado. O pedido **não apaga automaticamente a conta**. O botão prepara um e-mail, que o usuário precisa enviar. O responsável deve acompanhar a caixa e concluir a exclusão real, após confirmar a titularidade.

Antes de apagar dados: verificar o titular, identificar registros associados e dependências (Auth, profiles, veículos/fotos/Storage, motorista, cargas/interesses e cadastro de serviços). Excluir/anonymizar somente dados do titular conforme o caso. Informar retenções justificadas e conclusão ao usuário. Não executar exclusão por SQL genérico sem conferir o schema e relacionamentos. Desativar acesso, apagar o perfil ou desinstalar o app isoladamente não satisfaz o pedido completo.

## Pendências antes de enviar para revisão

1. Aprovação do cadastro gratuito e do pacote; aceite explícito dos termos de Play App Signing e declarações exigidas pelo formulário.
2. Assinar o AAB já compilado, guardar a chave de upload fora do repositório e configurar Play App Signing. Se uma futura compilação exigir instalar SDK, obter antes o aceite da licença; o build desta preparação usou SDK pré-instalado.
3. Conferir o certificado de assinatura da Play, gerar e publicar Digital Asset Links e validar abertura TWA no aparelho.
4. Revisar textos de privacidade/regras e procedimento de atendimento, testar Preview e aprovar publicação web.
5. Completar moderação de conteúdo gerado por usuários: validar denúncias de anúncios/cargas/usuários e mecanismos de bloqueio aplicáveis, além de aceite das regras antes da publicação de conteúdo. A página de suporte preparada não substitui esses testes nem resolve sozinha todos esses fluxos.
6. Validar login/cadastro/recuperação, câmera/galeria, vendedor, agenciador e ADM no Android. Fornecer acesso de revisão que permita testar áreas restritas, sem usar a conta administrativa pessoal.
7. Criar capturas reais do Android (mínimo exigido pela Play), ícone e imagem de destaque. Não fabricar imagens de funcionalidades inexistentes.
8. Responder classificação indicativa, público-alvo, conteúdo, segurança dos dados, países e demais formulários com informações verificadas.
9. Teste fechado com pelo menos **12 participantes inscritos continuamente por 14 dias**. Obter os e-mails dos participantes ou um grupo real; não cadastrar participantes sem autorização nem simular atividade. Somente depois solicitar acesso à produção.

## Fontes oficiais consultadas

- https://support.google.com/googleplay/android-developer/answer/14151465
- https://support.google.com/googleplay/android-developer/answer/11926878
- https://support.google.com/googleplay/android-developer/answer/10144311
- https://support.google.com/googleplay/android-developer/answer/13327111
- https://developer.chrome.com/docs/android/trusted-web-activity/quick-start
