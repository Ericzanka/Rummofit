# Rummofit

Site da academia **Rummofit**, em Vicência (PE): uma vitrine digital moderna e interativa para apresentar a academia, atrair novos alunos e dar mais comodidade a quem já treina.

> Este README resume o briefing do projeto. O briefing completo, com escopo, decisões e perguntas em aberto, está em [`projeto.md`](projeto.md).

**Situação:** prévia de desenvolvimento. A identidade visual foi aplicada à página inicial; textos institucionais, fotos reais e várias decisões ainda dependem da academia (veja [Pendências](#pendências)).

---

## Sobre a academia

| | |
|---|---|
| **Endereço** | R. 13 de Maio, 103 - Centro, Vicência - PE, 55850-000 |
| **Funcionamento** | Segunda a sexta, 06:00–21:30 · Sábado, 06:00–13:00 · Domingo fechado |
| **WhatsApp da recepção** | +55 81 8936-3077 |
| **Imagem que quer passar** | Inovação, profissionalismo e evolução |
| **Tom** | Acolhedor, motivador e acessível: saúde, bem-estar, qualidade de vida e desenvolvimento físico |

## Por que o site existe

Hoje não dá para conhecer a estrutura da Rummofit sem ir até lá, consultar e pagar mensalidades gera atrito, e vários processos ainda exigem atendimento presencial.

**Objetivos**
1. Fortalecer a presença digital da academia.
2. Atrair novos alunos.
3. Facilitar processos internos.
4. Dar mais comodidade aos alunos atuais.

**Para quem**
- **Visitantes e futuros alunos**, de iniciantes a quem já treina: conhecer a academia, ver os planos e dar o primeiro passo.
- **Alunos atuais:** pagamentos, consultas, contato com a equipe e acompanhamento da própria evolução.
- **Funcionários:** moderar perfis, montar fichas de treino, validar prêmios e acompanhar alunos (módulo de contas, fase ainda não definida).

**Ação principal:** agendar uma aula experimental **ou** contratar um plano. O atendimento consultivo (dúvidas, planos personalizados e corporativos, avaliações físicas) continua pelo WhatsApp da recepção.

## Escopo da primeira versão (MVP)

| Item | Situação no briefing |
|---|---|
| Contato pelo WhatsApp da recepção, em qualquer página | Requisito |
| Consulta de planos, mensalidades e promoções | Requisito |
| Carrosséis com fotos reais da estrutura, equipamentos e espaços | Requisito |
| Experiência 3D ou animada ligada à rolagem | Requisito (formato em aberto) |
| Layout responsivo (computador, tablet e celular) | Requisito |
| Modalidades e protocolos, equipe com qualificações, eventos, horários e localização, perguntas frequentes | Conteúdo previsto |
| Agendamento de aula experimental | Condicional |
| Contratação e pagamento online | Possibilidade, ainda não decidida |

**Fora do MVP ou sem fase definida:** cadastro completo do aluno, biometria, foto do aluno, atendimento direto pelo site, integração com sistema de gestão (EVO, Tecnofit ou Pacto) e o **Sistema de contas e Área do Aluno** (perfil e evolução, diário de hábitos, ficha de treino, clube de pontos e painel da equipe). Esse módulo exige servidor, banco de dados e login, e está especificado em [`projeto.md`](projeto.md#sistema-de-contas-e-área-do-aluno).

## O que já está feito

- **Página inicial** (`index.html`) com os seis capítulos da página: Início, Estrutura, Treinos (modalidades, equipe e eventos), Planos, Aula experimental e Local (horários, endereço e perguntas frequentes).
- **Pedido de aula experimental pelo WhatsApp:** o formulário monta a mensagem e abre a conversa com a recepção; nenhum dado é salvo no site.
- **Privacidade, termos e cookies** (`privacidade.html`, `termos.html`, `cookies.html`): LGPD, direito de arrependimento de 7 dias (art. 49 do CDC), cancelamento e como pedir reembolso. São rascunhos para revisão da academia e de um advogado.
- **Aviso de cookies:** ao abrir, só o essencial funciona. O mapa do Google só carrega com permissão. Os botões Recusar, Aceitar e Configurar têm o mesmo destaque, e a escolha pode ser mudada pelo rodapé ("Preferências de cookies").
- **Planos** com valor no Pix e no cartão separados, valor da renovação e fidelidade. Botões visíveis para **cancelar o plano** e **pedir reembolso**, que abrem o WhatsApp com o pedido escrito.
- **Formulário** com caixa de consentimento obrigatória. Pede só o que a recepção usa: nome, se já treina e o melhor período.
- **Rodapé** com razão social, CNPJ, endereço, contatos e links para os documentos.
- **Guia de estilo** (`styleguide.html`): paleta grafite, amarelo e branco; fontes Clash Display e Satoshi; componentes, ícones, movimento e regras de adaptação para celular.
- **Logo modernizada e favicon** (`img/logo/`), com versões para fundo claro e escuro. Aguardam aprovação do dono da academia.
- **Tour 3D** (seção "Tour 3D", logo depois de Estrutura): um modelo low poly da academia montado a partir das fotos, da planta desenhada pelo dono e de vídeos do Instagram. Ao rolar a página, a câmera passa por 9 espaços (fachada, entrada, recepção e catraca, salão, fundo, cardio, alongamento, banheiros e sala de avaliação física, academia inteira), cada um com um cartão de texto. Medidas estimadas; os aparelhos ainda serão colocados.
- **Movimento** com três níveis (completo, leve e mínimo), que respeitam aparelhos mais simples e a preferência por movimento reduzido. A página funciona sem internet, só sem as bibliotecas.

## Como abrir

Não há instalação nem etapa de build: é um site estático em HTML, CSS e JavaScript.

1. Baixe ou clone o repositório.
2. Abra `index.html` no navegador. Para o guia, abra `styleguide.html`.

Com internet, a página carrega as fontes (Fontshare) e as bibliotecas de movimento e 3D (jsDelivr). Sem internet, usa as fontes do sistema e as alternativas sem bibliotecas.

O tour 3D vem num arquivo só (`js/tour3d.bundle.js`, com o Three.js dentro) e funciona até abrindo o `index.html` direto do computador, sem internet. Com movimento reduzido ou sem suporte a WebGL, os cartões do tour aparecem em grade com imagens paradas (`img/tour/`).

## Estrutura

```
index.html                 Página inicial
styleguide.html            Guia de estilo (identidade, componentes, movimento)
css/estilo.css             Estilos da página
js/config.js               Dados editáveis: WhatsApp, endereço, horários, planos, fotos, FAQ...
js/app.js                  Conteúdo, carrosséis, formulário e WhatsApp
js/consentimento.js        Aviso e preferências de cookies (todas as páginas)
js/legal.js                Dados da empresa no rodapé e nas páginas legais, botões de cancelar e reembolso
privacidade.html           Política de privacidade
termos.html                Termos de uso (preços, renovação, cancelamento, arrependimento, reembolso)
cookies.html               Política de cookies
js/home.js                 Níveis de movimento, entradas, título que carrega, 3D da capa
js/tour3d.js               Fonte do tour 3D (modelo da academia + câmera guiada pela rolagem)
js/tour3d.bundle.js        Tour 3D empacotado, é o que a página carrega
img/tour/                  Imagens paradas de cada parada do tour (modo sem animação)
img/logo/                  Logo, favicon e ícones de aplicativo
img/amostras/              Fotos de amostra dos carrosséis (provisórias)
img/provisorio/            Foto de fundo da capa (provisória)
projeto.md                 Briefing completo
perguntas_sobre_o_projeto.md          Respostas originais do questionário
planejamento_de_identidade_visual.md  Planejamento da identidade visual
modelo_de_styleguide.md               Modelo usado para o guia de estilo
materiais_da_marca/, referencias/     Materiais da marca e referências visuais
```

**Para mudar o tour 3D**, edite `js/tour3d.js` e gere o pacote de novo (é preciso o [esbuild](https://esbuild.github.io/) e o Three.js r187 instalado como `three`):

```
esbuild js/tour3d.js --bundle --format=iife --minify --loader:.svg=text --outfile=js/tour3d.bundle.js
```

**Para atualizar o conteúdo**, edite `js/config.js`. Lista vazia ou campo em branco aparece no site como **Pendente**, em vez de texto inventado.

## Pendências

Dependem da academia:
- Lista ou fotos dos aparelhos de cada espaço, para colocar no tour 3D.
- Fotos reais da estrutura, dos equipamentos e da equipe. As imagens atuais da capa e dos carrosséis são **referências provisórias e não são da Rummofit**.
- Textos institucionais aprovados, dados da equipe, eventos, planos, preços e promoções.
- Respostas das perguntas frequentes.
- Razão social, CNPJ, e-mail e responsável pelos dados pessoais (`empresa` em `js/config.js`).
- Regras de renovação, cancelamento (aviso prévio, fidelidade, multa) e prazos de reembolso (`regras` em `js/config.js`).
- Valores no Pix, no cartão e de renovação de cada plano.
- Revisão jurídica das páginas de privacidade, termos e cookies, e a data da revisão (`politicasAtualizadasEm`).
- Logotipo em alta resolução ou em vetor, para conferir a versão modernizada.
- Códigos oficiais das cores e manual de marca, se houver.

Decisões em aberto (detalhes em [`projeto.md`](projeto.md#decisões-em-aberto)):
- Se o pagamento online e o agendamento automático entram no MVP.
- Qual sistema de gestão e qual CRM serão usados.
- Aparelhos de cada espaço no tour 3D.
- Fase e base técnica do sistema de contas.
- Prazo, orçamento, hospedagem e domínio (não informados).

## Restrições

- **LGPD:** dados pessoais, de saúde, de pagamento e biometria precisam de tratamento seguro, finalidade informada e consentimento.
- **Menores de idade:** a matrícula só é ativada com autorização registrada de um responsável.
- **Integrações** dependem da compatibilidade do sistema de gestão adotado.
- **A experiência 3D** precisa funcionar também no celular e no tablet.

## Créditos e licenças de terceiros

- Ícones: [Phosphor Icons](https://github.com/phosphor-icons/core) (MIT), embutidos na página.
- Fontes: [Clash Display e Satoshi](https://www.fontshare.com), pela Fontshare (ITF Free Font License).
- Bibliotecas carregadas pela jsDelivr: [GSAP](https://gsap.com) com ScrollTrigger, [Lenis](https://github.com/darkroomengineering/lenis) (MIT) e [Three.js](https://threejs.org) (MIT).
- As imagens em `img/amostras/`, `img/provisorio/` e `referencias/` são referências de terceiros, usadas só durante o desenvolvimento, e serão substituídas por material da academia.
