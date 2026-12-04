# Rummofit

## Briefing

> **Fontes usadas:** respostas ao questionário do projeto (`perguntas_sobre_o_projeto.md`) e informações dadas na conversa com o desenvolvedor em 30/11/2026, incluindo o número do WhatsApp da recepção, o logotipo e a especificação do sistema de contas.
> **Fontes que ainda não existem:** troca de e-mails com o dono da academia e mídias da academia (fotos da estrutura e dos equipamentos, logotipo em alta resolução).
> Quando um tema não aparece nessas fontes, ele está marcado como **não informado** em vez de ser preenchido com suposições.

---

### 1. O que será criado

Um site moderno e interativo para a academia **Rummofit**, que hoje não tem uma presença digital estruturada.

O site reúne quatro papéis:

- **Vitrine:** apresentar a estrutura, os equipamentos, o ambiente, os profissionais e os serviços.
- **Conversão:** levar o visitante a agendar uma aula experimental ou contratar um plano.
- **Serviço ao aluno:** atendimento digital, consulta de planos e pagamento de mensalidades online.
- **Área do aluno e da equipe:** contas com login, onde o aluno pagante registra hábitos, segue a ficha de treino e acumula pontos trocáveis por prêmios, e onde os funcionários moderam perfis, validam prêmios e gerenciam alunos. Ver [Sistema de contas e Área do Aluno](#sistema-de-contas-e-área-do-aluno).

### 2. Contexto

- A Rummofit fica em Vicência (PE), na R. 13 de Maio, 103 - Centro.
- Funciona 6 dias por semana: segunda a sexta, das 06:00 às 21:30; sábado, das 06:00 às 13:00; domingo fechada.
- **Problemas que o site deve resolver:**
  - Hoje não dá para conhecer a estrutura da academia sem visitá-la presencialmente.
  - Consultar, contratar e pagar mensalidades gera atrito.
  - Vários processos ainda exigem atendimento presencial.
- **Imagem que a academia quer passar:** inovação, profissionalismo e evolução, mostrando que investe em melhorias contínuas.

### 3. Para quem

O público é amplo, sem restrição de idade, de experiência com exercícios ou de nível de condicionamento, e vai de iniciantes a pessoas que já treinam. Divide-se em dois grupos:

| Grupo | Necessidade principal |
|---|---|
| **Visitantes / futuros alunos** | Conhecer a academia, ver os planos e dar o primeiro passo para se matricular |
| **Alunos atuais** | Mais comodidade: pagamentos, consultas e contato com a equipe; acompanhar a própria evolução e ganhar pontos pela constância |
| **Funcionários (administração, professores, recepção)** | Moderar perfis, montar fichas de treino, validar prêmios e acompanhar alunos |

**Tom da experiência:** acolhedor, motivador e acessível. A academia se posiciona em torno de saúde, bem-estar, qualidade de vida e desenvolvimento físico.

### 4. Objetivos

1. Fortalecer a presença digital da academia.
2. Atrair novos alunos.
3. Facilitar processos internos.
4. Dar mais comodidade aos alunos atuais.

### 5. O que as pessoas precisam entender ou fazer

**O visitante precisa entender:**
- Como é a academia por dentro: estrutura, equipamentos e ambiente.
- Quem são os profissionais e quais são suas qualificações.
- Quais modalidades e protocolos de treino existem.
- Quais são os planos, preços e promoções vigentes.
- Horários, localização e funcionamento.

**O visitante precisa conseguir:**
- Navegar e explorar a academia de forma visual.
- Consultar os planos.
- Falar com a equipe, principalmente pelo WhatsApp da recepção.
- Realizar a ação principal (ver item 6).

**O aluno atual precisa conseguir:**
- Pagar a mensalidade online.
- Consultar informações dos planos e pagamentos.
- Falar com a recepção e, conforme a disponibilidade, com professores e equipe.

### 6. Ação principal

**Ação:** agendar uma aula experimental **ou** contratar um plano.

| | Agendar aula experimental | Contratar plano |
|---|---|---|
| **Resultado esperado** | Horário agendado e lead registrado | Plano contratado e pago online (checkout) |
| **Automação prevista** | Agendamento automático e envio do lead para CRM ou WhatsApp | Checkout online integrado ao sistema de gestão, se compatível |
| **Próximos passos (manuais)** | A equipe confirma e faz o acompanhamento pelo WhatsApp | Dúvidas específicas, planos personalizados e corporativos são tratados pelo WhatsApp |

> O briefing condiciona o agendamento de aula experimental: "caso seja implementado na primeira versão". Ver as decisões em aberto.

Etapas que continuam **manuais** (atendimento consultivo):
- Dúvidas específicas pelo WhatsApp.
- Negociação de planos personalizados.
- Planos corporativos.
- Confirmação de horários de avaliações físicas.
- Suporte individual quando o processo exigir uma pessoa.

### 7. Como saberemos que deu certo

As fontes **não definem metas numéricas** como número de leads, taxa de conversão ou volume de pagamentos online. Os sinais que se podem tirar dos objetivos são:

- Visitantes agendam aulas experimentais e/ou contratam planos pelo site.
- Leads chegam ao WhatsApp da recepção ou ao CRM.
- Alunos pagam mensalidades online.
- Diminuem as dúvidas e os processos que hoje exigem atendimento presencial.

A forma de medir esses sinais e as metas estão em aberto (ver as perguntas no fim).

---

## Escopo da primeira versão (MVP)

### Conteúdo

- Protocolos e modalidades de treino.
- Funcionários e professores, com qualificações.
- Eventos realizados pela academia.
- Planos, mensalidades e promoções vigentes.
- Horários, localização e funcionamento.
- Seções de ambientação sobre espaços, equipamentos e infraestrutura.
- **Perguntas frequentes** (pedido em 30/11/2026): como se matricular e o que levar; se há professores na sala de musculação; se é preciso avaliação física antes de começar. Horário e localização ficam só na seção "Horários e local". As respostas sobre matrícula, professores e avaliação física estão pendentes.

### Funcionalidades

| Funcionalidade | Status no briefing |
|---|---|
| Contato pelo WhatsApp (recepção) | Requisito do MVP |
| Consulta de planos | Requisito do MVP |
| Contratação e pagamento online | Listada no MVP como "possibilidade" |
| Agendamento de aula experimental | Condicional: "caso seja implementado na primeira versão" |
| Carrosséis de fotos reais | Requisito do MVP |
| Experiência 3D interativa ligada à rolagem (vídeo, animação ou ambiente 3D) | Requisito do MVP; formato não definido |
| Layout responsivo (computador, tablet e celular) | Requisito do MVP |

### Fora do MVP ou sem definição de fase

Estes itens aparecem no briefing como funcionalidades desejadas, mas **não** estão na lista da primeira versão:

- Cadastro completo do aluno: identificação, contato e endereço, contato de emergência e responsáveis, meios de pagamento.
- Biometria para controle de acesso.
- Fotografia do aluno (opcional).
- Atendimento direto pelo site (além do WhatsApp).
- Contato direto com professores.
- Integração com sistema de gestão (EVO, Tecnofit ou Pacto).
- Automação de pagamentos e processos administrativos.

### Materiais

O briefing lista estes materiais como disponíveis. Segundo o desenvolvedor, **as mídias ainda não foram recebidas**.

| Material | Situação |
|---|---|
| Logotipo | Recebido na conversa (`img/logo.png`, 438 × 390 px). Versão em alta resolução pendente |
| Número do WhatsApp da recepção | Recebido: +55 81 8936-3077. Falta confirmar se precisa do 9 (98936-3077) |
| Fotos reais da estrutura | Pendente (mídia não recebida) |
| Fotos dos equipamentos e ambientes | Pendente (mídia não recebida) |
| Tabela atualizada de preços e planos | Listada como disponível; não está na pasta do projeto |
| Endereço da academia | Recebido: R. 13 de Maio, 103 - Centro, Vicência - PE, 55850-000 |
| Horários de funcionamento | Recebidos: segunda a sexta 06:00–21:30; sábado 06:00–13:00; domingo fechado |
| Textos institucionais aprovados | Listados como disponíveis; não estão na pasta do projeto |
| Fotos ou vídeos para a experiência 3D | Não mencionados |
| Dados da equipe (nomes, qualificações) e dos eventos | Não mencionados |

### Direção visual

- **Requisitos:**
  - Seguir a identidade visual oficial da Rummofit: cores oficiais e fontes compatíveis com a marca.
  - Usar fotos reais da estrutura, do ambiente, dos equipamentos, dos profissionais e dos alunos.
- **Preferências:**
  - Estética tecnológica, moderna e envolvente, sem perder a identidade da academia.
  - Impacto visual nos primeiros segundos.
  - Inspiração em sites de academias e projetos do setor para composição, navegação, animações e UX. **Nenhuma referência específica foi indicada.**
- **Ainda não definidos:** os códigos das cores oficiais, as fontes e o manual de marca, se houver.

### Restrições

- **LGPD:** dados pessoais, biometria e dados de pagamento devem ser tratados com segurança e conforme a LGPD.
- **Biometria:** não deve ser armazenada nem usada sem uma necessidade claramente definida e medidas de proteção adequadas. O uso fica restrito à identificação e ao controle de acesso dentro da academia.
- **Integrações:** dependem de compatibilidade e disponibilidade do sistema de gestão adotado.
- **Experiência 3D:** precisa funcionar também no layout responsivo (celular e tablet).

---

## Sistema de contas e Área do Aluno

> **Fonte:** especificação enviada pelo desenvolvedor na conversa de 30/11/2026.
> **Fase:** ainda não definida. Este módulo não está na lista da primeira versão (MVP) acima. Ele depende de decisões que também estão em aberto: o pagamento online e a base técnica com servidor e banco de dados.

### 1. Tipos de conta e níveis de acesso

| Conta | Quem | Acesso | Como é liberada |
|---|---|---|---|
| **Gratuita (lead / visitante)** | Quem ainda não é aluno | Informações institucionais, planos, horários de aulas e agendamento de aula experimental | Cadastro livre |
| **Aluno ativo** | Aluno com matrícula ou mensalidade paga | Painel completo: perfil e evolução, diário de hábitos, ficha de treino e clube de pontos | **Automaticamente** após a confirmação do pagamento. Sem integração com pagamento, um funcionário ativa manualmente (ver seção 6) |
| **Funcionário / moderação** | Administração e professores (a recepção aparece nas tarefas de resgate de prêmios) | Painel administrativo separado, com permissões por função | Criada pela administração (processo não informado) |

### 1.1 Matrícula de menores de idade (autorização do responsável)

Quem tem menos de 18 anos só tem a conta de aluno ativada depois que um pai, mãe ou responsável legal autoriza. O questionário original já previa coletar "contato de emergência e responsáveis".

**Fluxo:**

1. **Cadastro:** o sistema pede a data de nascimento. Se a pessoa tiver menos de 18 anos, a conta fica no status **"Aguardando autorização do responsável"**.
2. **Indicação do responsável:** o menor informa o nome e o WhatsApp ou e-mail do responsável.
3. **Autorização on-line:** o responsável recebe um link e, nele:
   - informa nome completo, CPF e grau de parentesco;
   - lê o termo de matrícula e o termo de uso de dados. O uso de **dados de saúde** (peso, altura, alimentação) e de **fotos** aparece em destaque, separado do resto;
   - marca "Autorizo" e confirma.
4. **Registro da autorização:** o sistema guarda quem autorizou, a data e a hora, e a versão do termo aceito.
5. **Alternativa presencial:** para quem não usa o link, o responsável assina o termo na recepção, e um funcionário marca "Autorizado" no painel da equipe, registrando quem fez a validação.
6. **Conferência (recomendada):** na primeira visita do aluno, a recepção confere o documento do responsável ou o termo assinado.

**Enquanto a autorização não chega**, o menor só tem acesso da conta gratuita. Ele não ativa a matrícula, não envia foto e não registra dados de saúde.

**Proteções para contas de menores:**
- A **galeria de evolução** (fotos de "antes e depois") fica **desativada** para menores.
- A foto de perfil passa pela fila de aprovação, como a de qualquer aluno.
- O perfil do menor não fica visível para outros alunos.

**Depois da autorização:**
- O responsável pode **revogar** a autorização a qualquer momento, pelo link ou na recepção. A conta volta a ser gratuita e ele pode pedir a exclusão dos dados.
- Quando o aluno faz 18 anos, ele passa a ser o titular da conta e aceita os termos em nome próprio.

### 2. Área do Aluno: seções do painel

#### A. Perfil e evolução

| Item | Descrição | Status |
|---|---|---|
| Foto de perfil | Envio com recorte quadrado ou circular. Toda foto nova passa pela fila de aprovação da equipe | Requisito |
| Dados do perfil | Nome, objetivo principal (hipertrofia, emagrecimento, condicionamento) e status da matrícula | Requisito |
| Registro de medidas | Peso atual e altura, com cálculo automático de IMC e gráfico de linha da evolução mensal | Requisito |
| Galeria de evolução (privada) | Fotos de "antes e depois", visíveis só para o aluno e o instrutor dele | Opcional ("não obrigatório") |

#### B. Diário de hábitos (check-in diário)

| Item | Descrição | Status |
|---|---|---|
| Hidratação | Botões rápidos de soma (`+250 ml`, `+500 ml`) e barra de progresso até a meta diária, sugerida como **35 ml × peso corporal (kg)**. Exemplo: 70 kg → 2.450 ml | Opcional ("não obrigatório") |
| Diário alimentar | Registro por refeição (café, almoço, lanche, jantar) com texto livre ou com a escolha "Segui o plano" / "Refeição livre". **Sem pesagem nem contagem de calorias**, para o aluno não abandonar o app | Opcional ("não obrigatório") |
| Check-in de treino | Um **QR code** leva ao site, que mostra a opção de concluir o treino do dia e ganhar pontos. O botão "Concluir" deve ser interativo e bonito e, ao ser tocado, mostrar o sinal **✔** | Requisito |

#### C. Ficha de treino interativa

- Divisão por treinos (A, B, C), montada pelo professor.
- Para cada exercício: vídeo curto de execução, séries, repetições e tempo de descanso, com **cronômetro integrado**.
- Campo para o aluno anotar a carga usada em cada aparelho.

#### D. Clube de pontos e recompensas

- **Carteira de pontos:** saldo atual, histórico de ganhos e barra de progresso até o próximo prêmio.
- **Vitrine de prêmios:** coqueteleira, camiseta, toalha, avaliação física extra e desconto na mensalidade.
- **Resgate:** o botão gera um voucher (código) que o aluno apresenta na recepção para retirar o prêmio.
- O preço em pontos foi definido só para a coqueteleira (ver seção 3). Os demais prêmios ainda não têm preço.

### 3. Pontuação: cálculo da meta da coqueteleira

> **Decidido em 30/11/2026:** a academia abre **6 dias por semana**. Os valores diários propostos foram mantidos e o preço da coqueteleira foi ajustado para que o prêmio saia em 60 dias.

**Objetivo:** um aluno que cumpre todas as atividades consegue a coqueteleira depois de **2 meses inteiros (60 dias)**, e não antes.

**Pontuação:**

| Atividade | Pontos | Quando conta |
|---|---|---|
| Bater a meta de água do dia | 15 | Todos os dias, inclusive o dia em que a academia fecha |
| Registrar as refeições do dia | 15 | Todos os dias, inclusive o dia em que a academia fecha |
| Concluir o treino do dia (check-in) | 20 | Só nos 6 dias de funcionamento, no máximo 1 por dia |
| Atualizar peso e medidas | 50 | 1 vez a cada ciclo de 7 dias |
| Sequência perfeita (*streak*) | 100 | Ao fim de cada ciclo de 7 dias perfeito |

**Regras de contagem:**
- **Ciclo de 7 dias:** é contado a partir do primeiro registro do aluno, e não pela semana do calendário. Assim, todos têm as mesmas chances, qualquer que seja o dia em que começam.
- **Ciclo perfeito:** água e refeições registradas nos 7 dias, e treino concluído em todos os dias em que a academia abriu.
- **Dia fechado:** é descanso. Não dá pontos de treino e **não quebra** a sequência.

**Cálculo do aluno que cumpre tudo:**
- Um ciclo perfeito vale 7 × 30 (água e refeições) + 6 × 20 (treinos) + 50 (peso) + 100 (sequência) = **480 pontos**.
- Em 60 dias, o total fica entre **4.020 e 4.040 pontos**, conforme o dia da semana em que o aluno começou. Isso acontece porque os 60 dias incluem 8 ou 9 dias fechados.
- No dia 59, o total máximo possível é 3.990 pontos.

**Preço da coqueteleira: 4.000 pontos.** Simulei os 7 dias possíveis de início, e em todos o aluno que cumpre tudo atinge 4.000 pontos **exatamente no dia 60**.

| Perfil do aluno | Pontos em 60 dias | Quando resgata a coqueteleira |
|---|---|---|
| Cumpre tudo | 4.020 a 4.040 | Dia 60 |
| "Quase disciplinado"\* | 3.040 a 3.080 | Dia 78 ou 79 (cerca de 11 semanas) |

\* Registra água e refeições todos os dias, treina 5 dos 6 dias, atualiza o peso todo ciclo e nunca completa uma sequência perfeita.

**Na versão anterior deste briefing**, o preço era de 3.000 pontos, e com ele o aluno disciplinado resgatava no dia 42. A opção de reduzir os pontos diários foi descartada.

**Outros prêmios:** ainda sem preço. Como referência de escala, um ciclo perfeito vale 480 pontos.

**Cuidado:** se hidratação e diário alimentar (marcados como "não obrigatório") ficarem fora da versão, o máximo diário cai para 20 pontos e o preço precisa ser recalculado.

### 4. Painel do funcionário (moderação e equipe)

| Função | Descrição |
|---|---|
| **Fila de aprovação de mídia** | Toda foto de perfil nova ou trocada entra numa lista. O funcionário **aprova** ou **recusa**; na recusa, o aluno é notificado de que a foto viola as regras da academia |
| **Auditoria de pontos** | Histórico de atividades de cada aluno, para identificar tentativas de burlar o sistema |
| **Dar baixa em prêmio** | A recepção digita ou lê o código do voucher, confere e registra a entrega do prêmio físico |
| **Gestão de alunos** | Busca por nome ou CPF; ativar ou desativar o status de pagante, se o pagamento não for integrado |
| **Gestão de treinos** | Criar e editar as fichas de treino (A, B, C) |
| **Retenção** | Lista de alunos **inativos há mais de 7 dias**, para a equipe agir |
| **Autorizações de menores** | Lista de contas aguardando autorização do responsável; registro da autorização presencial; consulta de quem autorizou e quando; revogação |

As permissões de cada função (administração, professor, recepção) não foram detalhadas.

### 5. Restrições específicas deste módulo

- **Dados de saúde:** peso, altura, IMC, alimentação e fotos de corpo são dados pessoais sensíveis pela LGPD. Precisam de consentimento específico e destacado do aluno, acesso restrito (aluno e instrutor) e possibilidade de exclusão. *Isto não é aconselhamento jurídico: recomenda-se revisão por um especialista.*
- **Menores de idade:** só são ativados com autorização registrada de um responsável (ver seção 1.1). A galeria de evolução fica desativada para eles.
- **Galeria de evolução:** visível só para o aluno e o instrutor dele.
- **Meta de água:** é uma sugestão de referência, não uma prescrição.
- **Check-in por QR code:** *decidido em 30/11/2026*: o QR code será fixo, e o risco de fraude foi considerado baixo e aceito. As únicas proteções serão o limite de 1 check-in por dia e o log de atividades, disponível para auditoria.
- **Base técnica:** o site atual é estático (HTML, CSS e JavaScript). Contas, login, envio de fotos, pontos e o painel da equipe exigem servidor, banco de dados, armazenamento de arquivos e autenticação. Essa base ainda não foi definida.

### 6. Dependências

- **Liberação automática da conta de aluno:** depende da integração com o pagamento ou com o sistema de gestão. Sem ela, a ativação é manual, pelo painel da equipe.
- **Desconto na mensalidade como prêmio:** depende de como a cobrança é feita.
- **Vídeos de execução da ficha:** material não informado (quem grava e quando).

---

## Requisitos, preferências e decisões em aberto

### Requisitos
- Site responsivo com apresentação visual imersiva da academia.
- Fotos reais e identidade visual oficial.
- Contato pelo WhatsApp da recepção.
- Consulta de planos.
- Conteúdo institucional: modalidades, equipe, eventos, planos, horários e localização.
- Conformidade com a LGPD.

### Preferências
- Experiência tecnológica, moderna e envolvente.
- Tom acolhedor, motivador e acessível.
- Inspiração em sites do setor.

### Decisões em aberto
- Se a contratação e o pagamento online entram no MVP.
- Se o agendamento de aula experimental entra no MVP.
- Qual sistema de gestão será usado (EVO, Tecnofit, Pacto ou outro) e se ele é compatível.
- Se os leads vão para um CRM, para o WhatsApp ou para os dois.
- Qual será o formato da experiência 3D: vídeo, animação ou ambiente 3D.
- Em que fase entram o cadastro de alunos, a biometria e a foto.
- **Sistema de contas:** em que fase entra e qual base técnica será usada (servidor, banco de dados, login).
- **Pontuação:** a coqueteleira foi definida em 4.000 pontos; falta o preço dos outros prêmios.
- **Opcionais da Área do Aluno:** se hidratação, diário alimentar e galeria de evolução entram na mesma fase.

---

## Prazos, integrações e responsáveis

| Tema | Informação |
|---|---|
| Prazo de entrega | Não informado |
| Etapas e cronograma | Não informados |
| Integrações citadas | Sistema de gestão (EVO, Tecnofit ou Pacto); WhatsApp da recepção (+55 81 8936-3077); CRM; meios de pagamento online, também usados para liberar a conta de aluno automaticamente |
| Desenvolvimento | O autor do briefing (desenvolvedor) |
| Responsável na academia (aprovação, conteúdo, mídias) | Não informado |
| Atendimento no WhatsApp | Recepção da academia (pessoa responsável não informada) |
| Hospedagem e domínio | Não informados |
| Orçamento | Não informado |

---

## Critérios de avaliação da entrega

A primeira versão poderá ser considerada entregue quando:

1. O site abre e funciona em computador, tablet e celular, sem quebra de layout.
2. A home mostra a academia com fotos reais e a experiência 3D ou animada acompanhando a rolagem.
3. Existem carrosséis com fotos reais da estrutura, dos equipamentos e dos espaços.
4. As seções de modalidades e protocolos, equipe com qualificações, eventos, planos e promoções, e horários, localização e funcionamento estão publicadas com o conteúdo fornecido pela academia.
5. A partir de qualquer página, o visitante consegue abrir uma conversa com o WhatsApp da recepção.
6. O visitante consegue ver os planos e preços vigentes sem precisar entrar em contato.
7. Cores, logotipo e fontes seguem a identidade oficial da Rummofit.
8. Se aprovados para o MVP: o visitante consegue concluir um agendamento de aula experimental e/ou uma contratação com pagamento online, e a academia recebe o registro.
9. Nenhum dado pessoal é coletado sem informar a finalidade, conforme a LGPD.

### Sistema de contas (quando a fase for definida)

10. Um visitante com conta gratuita não consegue abrir o painel do aluno. Depois que o pagamento é confirmado, ou que um funcionário ativa a conta, o mesmo login passa a abrir o painel completo.
11. O aluno envia uma foto de perfil, recorta em quadrado ou círculo, e ela só aparece publicamente depois de aprovada no painel da equipe. Na recusa, o aluno recebe um aviso.
12. Ao registrar peso e altura, o IMC aparece calculado. Com pelo menos 2 meses de registros, o gráfico mostra a evolução mensal.
13. Ao ler o QR code e tocar em "Concluir", aparece o ✔ e o saldo sobe os pontos do treino. Um segundo check-in no mesmo dia não soma pontos.
14. Um aluno de teste que cumpre todas as atividades atinge 4.000 pontos exatamente no dia 60, e não antes, comece ele em qualquer dia da semana. O dia em que a academia fecha não quebra a sequência.
15. O resgate gera um código. Na recepção, o código é validado, a baixa é registrada e o mesmo código não pode ser usado de novo.
16. O log de pontos de um aluno mostra cada ganho com data, hora e origem.
17. A lista de inativos mostra os alunos sem nenhum registro há mais de 7 dias.
18. A galeria de evolução de um aluno não pode ser vista por outro aluno nem por um funcionário que não seja o instrutor dele.
19. Uma pessoa cadastrada com menos de 18 anos não consegue ativar a matrícula, enviar foto nem registrar dados de saúde enquanto o responsável não autorizar, pelo link ou na recepção.
20. Depois da autorização, o painel da equipe mostra quem autorizou, a data e a hora e a versão do termo. Revogar a autorização volta a conta para gratuita.
21. Numa conta de menor, a galeria de evolução não aparece.

---

## Perguntas que ainda podem mudar o desenvolvimento

**Escopo**
1. A contratação e o pagamento online entram na primeira versão ou ficam para depois?
2. O agendamento de aula experimental entra na primeira versão?
3. O cadastro de alunos, a biometria e a foto fazem parte deste site ou do sistema de gestão da academia?
4. Além do WhatsApp, deve haver um "atendimento direto pelo site" (chat ou formulário)?

**Sistemas e integrações**
5. A academia já usa algum sistema de gestão? Qual?
6. Esse sistema tem API ou checkout próprio que o site possa usar?
7. Qual meio de pagamento será usado (gateway, Pix, cartão, recorrência)?
8. Os leads devem ir para um CRM? Qual?

**Conteúdo e materiais**
9. Quando as mídias (logotipo, fotos da estrutura e dos equipamentos) serão entregues, e por quem?
10. Existe manual de marca com cores e fontes oficiais?
11. Haverá material próprio (vídeo ou fotos 360°) para a experiência 3D, ou ela será feita a partir de fotos comuns?
12. Quem fornece os dados da equipe, dos eventos e das promoções, e quem mantém essas informações atualizadas?
12a. Quais são as respostas das perguntas frequentes sobre matrícula (e documentos), professores na sala de musculação e avaliação física?

**Gestão do projeto**
13. Quem, na academia, aprova o conteúdo e as entregas?
14. Qual é o prazo para a primeira versão?
15. Há orçamento definido, inclusive para hospedagem, domínio e mensalidade de ferramentas?
16. Quais sites de academias servem de referência?
17. Como o sucesso será medido (número de leads, contratações online, outra meta)?

**Sistema de contas e pontos**
18. O sistema de contas entra na primeira versão ou numa fase seguinte?
19. Onde o site e o banco de dados vão ficar hospedados, e quem paga e mantém isso?
20. Em que lugar da academia o QR code do check-in ficará afixado?
21. Quem paga a matrícula de um menor: o próprio aluno ou o responsável? O responsável deve ter acesso a alguma informação da conta do menor?
22. O termo de matrícula e o termo de uso de dados já existem, ou precisam ser redigidos (de preferência com apoio jurídico)?
23. Quanto custa em pontos cada um dos outros prêmios (camiseta, toalha, avaliação extra, desconto)? Qual é o valor do desconto?
24. Os pontos expiram? O que acontece com eles se o aluno parar de pagar?
25. Quem grava os vídeos de execução dos exercícios?
26. Quais funções existem na equipe (administração, professor, recepção) e o que cada uma pode fazer no painel?
27. A conta gratuita oferece algo além do que o site já mostra sem login? A seção "horários de aulas" se refere a aulas coletivas?
28. As fotos da galeria de evolução também passam por moderação, ou só a foto de perfil?
