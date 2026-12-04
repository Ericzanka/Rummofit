# Template de estrutura do styleguide

Este arquivo orienta a criação de `styleguide.html`. Use `projeto.md` e `planejamento_de_identidade_visual.md` para preencher a estrutura abaixo com conteúdo, escolhas e materiais do projeto. Os campos entre colchetes indicam o que deve ser definido pela IA a partir desses documentos. Entregue uma única direção visual consolidada, pronta para orientar a implementação. Complete as decisões visuais com base nas informações disponíveis e explique brevemente seu motivo. A pessoa poderá solicitar ajustes depois.

A composição, a tipografia, as cores e os detalhes visuais devem expressar a identidade do projeto. A estrutura define o que o guia precisa mostrar e explicar. Organize as seções com títulos curtos e navegação por âncoras. Dê mais espaço às amostras visuais e use explicações breves junto dos exemplos.

## Padrão para apresentar cada escolha

Use a mesma sequência ao documentar cores, fontes, composição, imagens, componentes e movimento.

| Campo | Como preencher |
|---|---|
| Amostra | [demonstração visível da escolha aplicada ao conteúdo do projeto] |
| Valor ou regra | [cor, medida, fonte, comportamento ou orientação de enquadramento] |
| Onde usar | [seção, componente ou situação em que a regra se aplica] |
| Motivo | [relação entre a escolha e uma necessidade do público ou intenção do briefing] |
| Origem | [decisão do cliente, escolha registrada no planejamento ou definição feita ao gerar o guia] |

Essa sequência pode aparecer como legendas próximas da amostra. Organize sua apresentação de acordo com a identidade do projeto.

As regras apresentadas formam a direção vigente do guia. Registre a origem das decisões com fidelidade e atribua aprovação do cliente apenas quando ela estiver documentada. Identifique arquivos ausentes no espaço em que devem aparecer. As adaptações para celular e fundos claro e escuro pertencem à mesma identidade.

## 1. Identidade em uso

**Conteúdo**

- Nome do projeto — [nome].
- Intenção — [o que o visitante deve perceber e qual ação precisa encontrar].
- Amostra principal — [uma seção real com título, texto, imagem quando pertinente e ação principal do briefing].
- Direção vigente — [resumo da identidade que será aplicada].

**Demonstração no HTML**

Abra o guia com essa seção já desenhada. Ela apresenta a identidade completa em contexto. Use o conteúdo real disponível e identifique materiais provisórios.

Apresente uma única composição completa da seção. Use a direção do planejamento para definir cores, fontes, proporções e comportamento. Entregue o guia com essas decisões resolvidas. Revisões posteriores atualizam a mesma composição e suas regras.

## 2. Personalidade e característica visual

**Conteúdo**

- Público e contexto — [quem visita e o que procura].
- Característica que torna a página reconhecível — [escolha visual ligada à intenção do projeto].
- Motivo — [como essa escolha ajuda a comunicar a proposta].
- Origem — [preferência do cliente, referência comentada ou definição feita ao gerar o guia].
- Voz — [como a página se dirige a esse público, demonstrado em um título e uma chamada reais].

**Demonstração no HTML**

Mostre a característica em dois contextos. Por exemplo, um elemento que recebe grande destaque na abertura pode reaparecer de forma compacta em uma lista. Use exemplos do projeto e explique o que se repete e o que se adapta.

## 3. Logo e favicon

Inclua sempre espaços próprios para o logo e o favicon, mesmo quando os arquivos ainda estiverem faltando.

| Elemento | Material | Aplicação |
|---|---|---|
| Logo em fundo claro | [arquivo disponível ou espaço com “Colocar aqui”] | [fundo claro definido na paleta] |
| Logo em fundo escuro | [arquivo apropriado disponível ou espaço com “Colocar aqui”] | [fundo escuro definido na paleta] |
| Favicon | [arquivo disponível ou espaço com “Colocar aqui”] | [aba do navegador e visualização em tamanho pequeno] |

**Demonstração no HTML**

Mostre o logo nos dois fundos, preservando proporção, área de respiro e legibilidade. Use as variantes disponíveis e indique qual arquivo corresponde a cada aplicação. Para cada material ausente, mostre literalmente **“Colocar aqui”**, com o nome do elemento ao lado. Mantenha esses espaços estáveis no layout e com identificação acessível.

Mostre o favicon em uma representação da aba do navegador sobre superfícies clara e escura, com amostras em 16 e 32 pixels e uma ampliação para inspeção. Quando o arquivo existir, use-o também como favicon do próprio guia. Quando faltar, mantenha o espaço identificado. Logo e favicon devem vir dos arquivos fornecidos, com campos preparados para substituição posterior.

## 4. Biblioteca de ícones do projeto

Inclua sempre uma recomendação de **uma biblioteca pública de ícones**, compatível com a linguagem visual e a tecnologia do projeto. Se já houver uma biblioteca definida no planejamento, use-a. Verifique a documentação oficial e as condições de uso da escolha.

| Campo | Conteúdo |
|---|---|
| Biblioteca | [nome da biblioteca escolhida] |
| Documentação e licença | [links oficiais e condições de uso relevantes] |
| Motivo | [como o desenho dos ícones combina com o projeto] |
| Estilo | [contorno ou preenchimento, espessura quando aplicável e tamanhos] |
| Cor e alinhamento | [regras para superfícies clara e escura e relação com o texto] |

**Demonstração no HTML**

Selecione e renderize um conjunto pequeno de ícones que corresponda às funções e ao conteúdo reais da página. Cada ícone deve aparecer com seu nome exato na biblioteca, significado no projeto e local de uso. Exemplos possíveis são uma data de evento, localização, contato ou navegação, conforme o briefing.

Mostre ícones junto de texto e em um controle real quando esse uso fizer sentido. Controles que usam apenas um ícone precisam de um nome acessível. Preserve um tratamento consistente em todo o conjunto. Inclua caminhos, versão utilizada e forma de carregar os ícones nos detalhes de implementação.

## 5. Cores por função

| Função | Em fundo claro | Em fundo escuro | Uso |
|---|---|---|---|
| Fundo | [cor clara] | [cor escura] | [seções em que aparece] |
| Superfície de apoio | [cor] | [cor] | [grupo ou componente] |
| Texto principal | [cor] | [cor] | [títulos e corpo] |
| Texto de apoio | [cor] | [cor] | [informação secundária] |
| Ação principal | [fundo e texto] | [fundo e texto] | [controle do projeto] |
| Destaque da identidade | [cor] | [cor] | [onde usar] |
| Foco e feedback pertinentes | [cores e sinais visuais] | [cores e sinais visuais] | [estados que comunicam] |

**Demonstração no HTML**

Apresente sempre as aplicações sobre fundo claro e sobre fundo escuro. Use a mesma identidade, conteúdo e componentes para mostrar como texto, links, botões, ícones e marca funcionam nas duas superfícies. Identifique a superfície principal escolhida para a página e os contextos de uso da outra.

Exiba os códigos e funções das cores junto das combinações reais. Confira o contraste em ambos os fundos, incluindo os estados de foco e interação. Essas aplicações documentam o uso das superfícies. Um seletor de tema na página do projeto deve seguir o escopo do briefing.

## 6. Tipografia e hierarquia

| Papel | Família e alternativa | Peso | Tamanho e entrelinha | Aplicação |
|---|---|---|---|---|
| Título de abertura | [fontes] | [peso] | [valores amplo e estreito ou regra fluida] | [título real] |
| Título de seção | [fontes] | [peso] | [valores] | [título real] |
| Corpo | [fontes] | [peso] | [valores e largura de leitura] | [parágrafo real] |
| Ações e legendas | [fontes] | [peso] | [valores] | [rótulos reais] |

**Demonstração no HTML**

Renderize os textos com as fontes escolhidas. Mostre título, explicação e ação juntos para que a ordem de leitura seja perceptível. Inclua um título mais longo e sua quebra em uma tela estreita. Registre a origem das fontes e como carregá-las no projeto.

## 7. Composição e espaçamento

**Conteúdo**

- Largura do conteúdo — [regra].
- Margens laterais — [regra para telas largas e estreitas].
- Espaço entre elementos relacionados — [valor].
- Espaço entre grupos e seções — [valores].
- Alinhamento e proporção de texto e imagem — [regra com motivo].
- Bordas, cantos e sombras — [tratamentos adotados e locais de uso].

**Demonstração no HTML**

Use uma pequena composição anotada para mostrar agrupamentos e distâncias. Registre uma escala curta de espaçamento que possa ser repetida. Mostre como as colunas se reorganizam e qual conteúdo vem primeiro no celular.

## 8. Direção de imagem

Preencha esta seção conforme o uso de fotografia, ilustração, ícones ou outros materiais no projeto.

**Conteúdo**

- Assunto e intenção — [o que mostrar e o que a imagem comunica].
- Linguagem — [luz, enquadramento, cor e tratamento].
- Materiais — [arquivos disponíveis, origem e pendências].
- Recorte — [proporção por área e ponto focal].
- Relação com o texto — [posição e espaço que precisa ficar livre].
- Elementos gráficos recorrentes — [formas, ícones ou texturas que fazem parte da identidade].

**Demonstração no HTML**

Mostre o material dentro de uma composição. Se houver foto, compare o recorte amplo e o estreito com o assunto principal visível. Identifique a intenção de uma imagem ainda pendente para orientar sua escolha posterior.

## 9. Componentes em uso

Inclua os componentes que o projeto utiliza, como botão principal, link, cartão, campo de formulário, menu ou acordeão. Priorize os que aparecem nas amostras.

| Componente | Função | Regra visual | Estados pertinentes |
|---|---|---|---|
| [nome] | [ação ou informação que oferece] | [cores, tipografia, espaço e forma] | [repouso, hover, foco, ativo, erro ou outros aplicáveis] |

**Demonstração no HTML**

Monte os componentes em HTML utilizável. O botão deve receber foco, o campo deve aceitar texto e o acordeão deve abrir quando esses elementos fizerem parte do guia. Demonstre a ação principal junto de uma ação secundária quando ambas existirem. Identifique comportamentos simulados.

## 10. Movimento e bibliotecas

Preencha uma ficha por efeito que faça parte do planejamento.

| Campo | Conteúdo |
|---|---|
| Efeito e finalidade | [nome e o que ajuda o visitante a perceber] |
| Gatilho | [entrada, clique, foco ou rolagem] |
| Regra de movimento | [duração, deslocamento e ritmo pertinentes] |
| Implementação sugerida | [CSS, JavaScript nativo ou biblioteca e sua função] |
| Motivo da escolha | [vantagem concreta para este projeto e compatibilidade com a estrutura existente] |
| Documentação oficial | [link da solução escolhida] |
| Alternativas | [como funciona por toque e com movimento reduzido] |
| Origem | [decisão do cliente, escolha registrada no planejamento ou definição feita ao gerar o guia] |

Avalie se CSS ou JavaScript nativo atendem ao comportamento. Quando uma biblioteca facilitar a implementação, escolha uma opção adequada ao projeto e verifique sua documentação oficial para confirmar a capacidade necessária. Registre o nome, a versão utilizada e o resultado da verificação de compatibilidade.

**Demonstração no HTML**

Permita experimentar o efeito em uma amostra pequena e repetir a animação quando isso ajudar a observá-la. Demonstre a resposta por teclado ou toque conforme a interação e mantenha a informação disponível com movimento reduzido. Mostre perto da amostra a finalidade e o gatilho. Coloque detalhes de instalação e integração na área recolhível de implementação.

Se o projeto usar apenas interações simples, esta seção pode ser curta e mostrar o comportamento dos próprios componentes.

## 11. Adaptação e limites

**Conteúdo**

- O que se repete — [regras que mantêm a identidade].
- O que pode variar — [composição, escala ou tratamento conforme a tarefa].
- Caso que exige ajuste — [título longo, muitas opções, foto vertical ou outra situação do projeto].
- Solução — [adaptação e motivo].

**Demonstração no HTML**

Mostre a mesma escolha em uma seção de destaque e em uma seção mais simples, incluindo suas adaptações ao celular. Explique quais regras se repetem e quais medidas ou posições variam conforme a tarefa.

Registre os cuidados para manter a identidade nas adaptações, como preservar o tratamento das imagens, a forma dos botões e a hierarquia dos textos. Use exemplos corretos aplicados ao próprio projeto.

## 12. Resumo das regras do projeto

Reúna em um bloco compacto a direção visual consolidada.

| Regra | Valor definido | Uso |
|---|---|---|
| Fontes | [famílias e papéis] | [títulos, corpo e ações] |
| Cores por função | [valores] | [fundos, texto e ação] |
| Espaçamentos | [escala e margens] | [grupos e seções] |
| Formas | [cantos, bordas e sombras] | [componentes] |
| Imagens | [tratamento e recortes] | [áreas da página] |

Faça o resumo e as amostras refletirem os mesmos valores compartilhados. Atualize ambos quando uma decisão mudar. Inclua também os arquivos da marca, a biblioteca de ícones e as aplicações em fundo claro e escuro.

## 13. Decisões, materiais e aplicação

| Decisão | Motivo relacionado ao briefing | Origem | Onde repetir |
|---|---|---|---|
| [escolha] | [justificativa] | [cliente, planejamento ou definição no guia] | [áreas do projeto] |

Registre também os materiais usados nas amostras.

| Material | Arquivo ou origem | Situação | Próxima ação |
|---|---|---|---|
| [foto, fonte, ícone ou outro material] | [caminho ou link] | [disponível ou a fornecer] | [confirmação ou substituição necessária, se houver] |

Finalize com uma orientação curta para a próxima implementação, indicando as regras a reutilizar e as pendências que afetam a página. Quando a pessoa pedir uma alteração, atualize as regras, o resumo e todas as amostras afetadas.

## 14. Detalhes de implementação

Use uma área recolhível com o rótulo “Detalhes de implementação”, fechada inicialmente e acessível pelo teclado. Reúna nela as variáveis CSS por função, os caminhos dos arquivos utilizados, o carregamento das fontes e as dependências com versões e links oficiais.

Relacione os nomes técnicos às escolhas visíveis do guia. Mostre o que a IA deve reutilizar para implementar outra seção e quais detalhes ainda precisam de verificação. Mantenha amostras, motivos e locais de uso visíveis junto dos exemplos.

## Orientações para gerar o arquivo

- Gere um HTML leve e responsivo, com as amostras e suas regras no mesmo arquivo. Use os materiais disponíveis na pasta por caminhos válidos.
- Organize os valores compartilhados em variáveis CSS nomeadas por função. Faça as amostras usarem esses mesmos valores.
- Use as decisões do cliente e o planejamento como base. Resolva as escolhas visuais necessárias e registre seus motivos. As lacunas de materiais ficam identificadas nos espaços correspondentes.
- Adapte a quantidade de exemplos à complexidade do projeto. Logo, favicon, superfícies clara e escura e biblioteca de ícones têm sempre uma seção. Imagens, componentes e movimento recebem os exemplos necessários ao projeto.
- Use títulos e rótulos compreensíveis para quem vai consultar o guia. Explique como aplicar e repetir cada regra.
- Confira imagens, carregamento de fontes, leitura em largura estreita, contraste, foco pelo teclado e movimento reduzido quando aplicável. Informe o que foi testado e o que ainda depende de materiais ou validação.
