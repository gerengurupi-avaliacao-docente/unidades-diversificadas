// Unidades diversificadas de 2027/1, extraídas das propostas dos professores (pasta "UD_s 2027_1").
// Só é usado uma vez: na área do gestor, aba Unidades, botão "Carregar as unidades das propostas".
// Depois disso tudo fica na planilha Google e é editado pelo site (horário, vagas, textos...).
// series: '' = todas; '1' = só 1ª série. cursos: '' = todos; 'Agropecuária' = só esse curso.
window.UNIDADES_PADRAO = [
  {
    id: 'robotica', titulo: 'Robótica com Arduino', professor: 'Ageu Pereira de Almeida',
    dia: 'Quinta-feira', horario: '13:30 às 15:00', vagas: 10, series: '', cursos: '', ch: '30 h', local: 'Laboratório Maker', icone: '🤖',
    resumo: 'Monte e programe robôs de verdade com Arduino: carrinhos autônomos, braços mecânicos e sistemas que monitoram o ambiente. Em duplas ou trios, você vai do primeiro teste até a mostra dos projetos na Feira de Ciências. Quem fez a primeira edição entra como mentor de quem está começando.',
    aprender: ['Programar o Arduino', 'Controlar motores DC, servomotores e motores de passo', 'Usar sensores ultrassônicos, infravermelhos, de temperatura e giroscópios', 'Comunicação por Bluetooth e Wi-Fi', 'A física por trás do robô: eletricidade, movimento, engrenagens'],
    aulas: 'Quase todas as aulas são práticas (34 de 40), no Laboratório Maker, que já tem os kits. A avaliação considera a participação, os protótipos e a apresentação final.',
    area: 'Física', ods: '4, 9, 11', ativa: true, obs: ''
  },
  {
    id: 'quimica-mol', titulo: 'Do Zero ao Mol: destravando os cálculos da Química', professor: 'Thiago Sampaio Castro',
    dia: 'Terça-feira', horario: '13:30 às 15:00', vagas: 15, series: '', cursos: '', ch: '30 h', local: '', icone: '⚗️',
    resumo: 'Para quem trava nas contas da Química. A unidade revisa, passo a passo, a matemática que a Química usa e aplica cada conteúdo em quantidade de matéria, concentração e estequiometria, com questões do ENEM e de vestibulares.',
    aprender: ['Operações com números decimais e potências de dez', 'Notação científica e conversão de unidades', 'Regra de três aplicada à Química', 'Mol e constante de Avogadro', 'Concentração das soluções e estequiometria'],
    aulas: 'Exemplos resolvidos passo a passo, listas de exercícios, atividades práticas e questões do ENEM, do mais simples ao mais difícil.',
    area: 'Ciências da Natureza (com Matemática)', ods: '4, 10', ativa: true, obs: ''
  },
  {
    id: 'espanhol', titulo: 'Espanhol Básico', professor: 'Wilken Figueredo Matos',
    dia: 'Quinta-feira', horario: '15:10 às 16:40', vagas: 25, series: '', cursos: '', ch: '30 h', local: '', icone: '🗣️',
    resumo: 'Primeiros passos para se comunicar em espanhol: apresentar-se, cumprimentar, pedir informações, falar da rotina e do que você gosta. As aulas usam diálogos, músicas, vídeos e situações do dia a dia, com contato com a cultura dos países de língua espanhola.',
    aprender: ['Apresentações, saudações e pedidos de informação', 'Descrever pessoas, lugares e a rotina', 'Vocabulário do dia a dia', 'Compreensão e produção oral e escrita', 'Cultura e diversidade do mundo hispânico'],
    aulas: 'Método comunicativo: você pratica a língua em situações reais ou simuladas, com músicas, vídeos, textos e atividades interativas.',
    area: 'Linguística, Letras e Artes', ods: '3, 4, 5, 8', ativa: true, obs: ''
  },
  {
    id: 'informatica', titulo: 'Informática Básica', professor: 'Claudio Rodrigues de Oliveira',
    dia: 'Terça-feira', horario: '13:30 às 15:00', vagas: 20, series: '1', cursos: '', ch: '30 h', local: 'Laboratório de informática', icone: '💻',
    resumo: 'Para usar o computador com confiança nos estudos e no trabalho: como ele funciona por dentro, sistema operacional, arquivos e pastas, internet e os programas de escritório (texto, planilha e apresentação).',
    aprender: ['Partes do computador e como elas trabalham', 'Sistema operacional Windows e seus utilitários', 'Editor de texto (Word / Writer)', 'Planilha eletrônica (Excel / Calc)', 'Apresentações de slides', 'Internet como ferramenta de estudo'],
    aulas: 'Aulas no laboratório de informática, com exercícios práticos orientados e material de apoio.',
    area: 'Informática', ods: '4', ativa: true, obs: ''
  },
  {
    id: 'iniciacao-cientifica', titulo: 'Iniciação Científica', professor: 'Virgílio Lourenço Silva Neto',
    dia: 'Terça-feira', horario: '15:10 às 16:40', vagas: 20, series: '1', cursos: '', ch: '30 h', local: '', icone: '🔬',
    resumo: 'Aprenda a fazer pesquisa científica: formular uma boa pergunta, buscar fontes confiáveis, planejar e executar uma pesquisa em grupo e apresentar os resultados. Uma boa porta de entrada para feiras de ciências e projetos de iniciação científica.',
    aprender: ['O que é ciência e como se faz pesquisa', 'Formular pergunta e objetivo de pesquisa', 'Encontrar fontes confiáveis e fazer referências', 'Montar um plano de pesquisa', 'Apresentar os resultados'],
    aulas: 'Aulas dialogadas, oficinas práticas e orientação em pequenos grupos, em que cada grupo desenvolve a própria pesquisa.',
    area: 'Interdisciplinar', ods: '1, 3, 4, 8', ativa: true, obs: ''
  },
  {
    id: 'libras', titulo: 'Libras', professor: 'Kely Tatiane Dal Bem Silva',
    dia: 'Quinta-feira', horario: '15:10 às 16:40', vagas: 35, series: '', cursos: '', ch: '30 h', local: '', icone: '🤟',
    resumo: 'Introdução à Língua Brasileira de Sinais para conversar com pessoas surdas. Aulas práticas e divertidas, com dinâmicas, dramatizações, jogos e vídeos com surdos sinalizantes, e uma apresentação pública em Libras no final.',
    aprender: ['Sinais básicos e conversação do dia a dia', 'Cultura e identidade da comunidade surda', 'Inclusão e acessibilidade na escola'],
    aulas: '100% presenciais e práticas: situações-problema, dinâmicas em grupo, dramatizações e jogos. Termina com uma culminância em Libras.',
    area: 'Linguagens', ods: '4, 10, 16', ativa: true, obs: ''
  },
  {
    id: 'matematica', titulo: 'Matemática para todos', professor: 'Reginaldo Naves dos Reis',
    dia: 'Quinta-feira', horario: '13:30 às 15:00', vagas: 10, series: '', cursos: '', ch: '30 h', local: '', icone: '➗',
    resumo: 'Reforço da matemática do ensino fundamental que faz falta no ensino médio. Começa com uma avaliação diagnóstica e foca no que a turma mais precisa.',
    aprender: ['Conjuntos numéricos e as quatro operações', 'Potências e raízes', 'Expressões numéricas', 'Equações do 1º e do 2º grau', 'Regra de três e porcentagem'],
    aulas: 'Aulas dialogadas, jogos, pesquisas e softwares educativos. A avaliação é contínua, ao longo do semestre.',
    area: 'Matemática', ods: '4, 10', ativa: true, obs: ''
  },
  {
    id: 'meliponicultura', titulo: 'Meliponicultura', professor: 'Ismael de Oliveira Pinto',
    dia: 'Terça-feira', horario: '15:10 às 16:40', vagas: 20, series: '', cursos: '', ch: '30 h', local: '', icone: '🐝',
    resumo: 'Criação de abelhas nativas sem ferrão, que são dóceis e seguras. Você vai capturar enxames, transferi-los para caixas e cuidar de um meliponário de forma segura e sustentável, conhecendo as espécies do Cerrado e a importância delas para a polinização.',
    aprender: ['Espécies de abelhas sem ferrão do Brasil e do Cerrado', 'Captura de enxames com iscas', 'Transferência para caixa racional (modelo INPA)', 'Alimentação, inimigos naturais e doenças', 'Mel, polinização e regras da atividade'],
    aulas: 'Oficinas práticas e atividades de campo, com registro em caderno de campo.',
    area: 'Ciências Agrárias e Biológicas', ods: '2, 4, 8, 15', ativa: true, obs: ''
  },
  {
    id: 'primeiros-socorros', titulo: 'Noções Básicas em Primeiros Socorros', professor: 'Regiane Cristina Neto Okochi',
    dia: 'Terça-feira', horario: 'a confirmar', vagas: 20, series: '', cursos: '', ch: '30 h', local: '', icone: '⛑️',
    resumo: 'Saiba o que fazer numa emergência até o socorro chegar. Aulas teóricas e práticas, com simulações e participação do Corpo de Bombeiros de Gurupi.',
    aprender: ['Reanimação cardiopulmonar (RCP)', 'Convulsão, hemorragias e choque elétrico', 'Engasgo e asfixia', 'Queimaduras e afogamentos', 'Fraturas, entorses e luxações', 'Acidentes com animais peçonhentos'],
    aulas: 'Aulas teórico-práticas com simulações de atendimento e duas avaliações.',
    area: 'Ambiente e Saúde', ods: '1, 3, 4', ativa: true,
    obs: 'A proposta (outro formulário) não informa vagas nem horário, só terças-feiras. Coloquei 20 vagas: confirmar com a professora.'
  },
  {
    id: 'leite-a', titulo: 'Processamento de Leite e Derivados – Turma A', professor: 'Paulo Victor Gomes Sales',
    dia: 'Quinta-feira', horario: '13:30 às 15:00', vagas: 20, series: '', cursos: 'Agropecuária', ch: '30 h', local: '', icone: '🧀',
    resumo: 'Do leite ao queijo: qualidade do leite e fabricação artesanal de queijos, iogurtes, leites fermentados e doce de leite, com boas práticas de higiene. Metade das aulas é prática.',
    aprender: ['Composição e qualidade do leite', 'Boas práticas de fabricação', 'Fabricação de queijos', 'Iogurtes e leites fermentados', 'Doce de leite', 'Custos e agregação de valor'],
    aulas: '50% teoria e 50% prática, com produção dos derivados no campus.',
    area: 'Ciências Agrárias', ods: '2, 4, 8, 12', ativa: true,
    obs: 'Proposta é para alunos do Técnico em Agropecuária (todas as séries). Turma A = quinta 13:30 e B = quinta 15:10 (as duas marcadas na proposta): confirmar.'
  },
  {
    id: 'leite-b', titulo: 'Processamento de Leite e Derivados – Turma B', professor: 'Paulo Victor Gomes Sales',
    dia: 'Quinta-feira', horario: '15:10 às 16:40', vagas: 20, series: '', cursos: 'Agropecuária', ch: '30 h', local: '', icone: '🧀',
    resumo: 'Do leite ao queijo: qualidade do leite e fabricação artesanal de queijos, iogurtes, leites fermentados e doce de leite, com boas práticas de higiene. Metade das aulas é prática.',
    aprender: ['Composição e qualidade do leite', 'Boas práticas de fabricação', 'Fabricação de queijos', 'Iogurtes e leites fermentados', 'Doce de leite', 'Custos e agregação de valor'],
    aulas: '50% teoria e 50% prática, com produção dos derivados no campus.',
    area: 'Ciências Agrárias', ods: '2, 4, 8, 12', ativa: true,
    obs: 'Ver a observação da Turma A.'
  },
  {
    id: 'quem-somos', titulo: 'Quem somos na história que contamos? Contribuições negras e indígenas para o Brasil', professor: 'Adailson Costa dos Santos',
    dia: 'Quinta-feira', horario: '13:30 às 15:00', vagas: 20, series: '', cursos: '', ch: '30 h', local: '', icone: '🥁',
    resumo: 'Inspirada no samba-enredo da Mangueira de 2019 ("a história que a história não conta"), a unidade investiga artistas e personalidades negras e indígenas que ajudaram a formar a cultura brasileira. Cada etapa parte de uma pergunta provocadora e mistura apreciação, pesquisa, debate e criação.',
    aprender: ['Memória e território: quem decide o que é lembrado?', 'Literatura e teatro', 'Música e dança', 'Artes visuais e cinema', 'Criação artística a partir do que foi estudado'],
    aulas: 'Sete unidades temáticas, cada uma dedicada a uma linguagem artística, com apreciação de obras, investigação, discussão e experiências de criação.',
    area: 'Linguagens e suas Tecnologias', ods: '4, 10, 11', ativa: true,
    obs: 'O campo de vagas da proposta está em branco; o texto da proposta diz 20 vagas.'
  },
  {
    id: 'saude-planetaria', titulo: 'Saúde Planetária: Meio Ambiente, Sociedade e Qualidade de Vida', professor: 'Regiane Cristina Neto Okochi',
    dia: 'Terça-feira', horario: '13:30 às 15:00', vagas: 25, series: '', cursos: '', ch: '30 h', local: '', icone: '🌎',
    resumo: 'Como a saúde das pessoas depende da saúde do planeta: mudanças climáticas, poluição, perda de biodiversidade, saneamento e qualidade de vida. Com convidados da saúde e do meio ambiente (enfermeiro, médicas e engenheiro agrônomo).',
    aprender: ['O que é Saúde Planetária', 'Clima, poluição e biodiversidade x saúde humana', 'Doenças ligadas ao ambiente', 'Saúde mental e qualidade de vida', 'Atitudes sustentáveis no dia a dia'],
    aulas: 'Metodologias ativas: aulas dialogadas, estudos de caso, oficinas e projetos investigativos.',
    area: 'Ambiente e Saúde', ods: '1, 3, 4', ativa: true, obs: ''
  },
  {
    id: 'saude-em-foco', titulo: 'Saúde em Foco: Biologia, Prevenção e Autocuidado', professor: 'Shayanne Dantas de Oliveira',
    dia: 'Terça-feira', horario: 'a confirmar', vagas: 30, series: '', cursos: '', ch: '30 h', local: '', icone: '🩺',
    resumo: 'A Biologia aplicada à saúde do adolescente: conheça o próprio corpo, reconheça sinais de alerta e saiba onde buscar atendimento no SUS. No final, a turma produz campanhas para a escola.',
    aprender: ['Parasitoses, higiene e saneamento', 'Doenças endêmicas do Tocantins e como prevenir', 'Saúde mental e rede de apoio', 'Saúde íntima e prevenção de IST', 'Métodos contraceptivos e planejamento familiar'],
    aulas: 'Quizzes, gincanas, mitos e verdades, júri simulado, debates e rodas de conversa com profissionais de saúde.',
    area: 'Ciências Biológicas e da Saúde', ods: '3, 4, 5, 6', ativa: true,
    obs: 'A proposta marcou terça 13:30 e terça 15:10: definir um dos dois.'
  },
  {
    id: 'panificacao', titulo: 'Tecnologia e Processamento de Produtos de Panificação', professor: 'Paulo Victor Gomes Sales',
    dia: 'Terça-feira', horario: '15:10 às 16:40', vagas: 20, series: '', cursos: 'Agropecuária', ch: '30 h', local: '', icone: '🥖',
    resumo: 'Pães, bolos e biscoitos: como cada ingrediente funciona, as etapas de produção, boas práticas e custos. Metade das aulas é prática, com produção de pães tradicionais, integrais e de leite, bolos e biscoitos.',
    aprender: ['Ingredientes e o papel de cada um', 'Etapas da panificação: mistura, fermentação, forno', 'Pães tradicionais, integrais e com farinhas alternativas', 'Bolos e biscoitos', 'Boas práticas e custos de produção'],
    aulas: '50% teoria e 50% prática, na agroindústria do campus.',
    area: 'Ciência e Tecnologia de Alimentos', ods: '2, 4, 8, 12', ativa: true,
    obs: 'Proposta é para alunos do Técnico em Agropecuária (todas as séries): confirmar.'
  },
  {
    id: 'xadrez', titulo: 'Xadrez I', professor: 'Marcos Junio Graciano de Souza e Jorge Luiz Rodrigues Mota Júnyor',
    dia: 'Terça-feira', horario: '15:10 às 16:40', vagas: 16, series: '', cursos: '', ch: '30 h', local: '', icone: '♟️',
    resumo: 'Introdução ao xadrez para quem nunca jogou ou joga pouco. Além das regras e estratégias, o xadrez treina concentração, memória e tomada de decisão.',
    aprender: ['História do xadrez no mundo e no Brasil', 'Tabuleiro, peças, movimentos e capturas', 'Xeque, xeque-mate e empates', 'Jogadas especiais (roque, en passant, promoção)', 'Anotação das partidas'],
    aulas: 'Aulas leves e práticas, com muitas partidas.',
    area: 'Educação Física', ods: '4, 10', ativa: true, obs: ''
  },
  {
    id: 'cine-historia', titulo: 'Cine História', professor: 'Reinaldo Santos Souza',
    dia: 'Terça-feira', horario: '15:10 às 16:40', vagas: 10, series: '', cursos: '', ch: '40 h', local: 'Auditório ou sala multimídia', icone: '🎬',
    resumo: 'Filmes como fonte para entender a História. A turma assiste, debate e analisa filmes, aprendendo a perceber estereótipos, anacronismos e o ponto de vista de quem conta a história. Temas: trabalho, Cerrado e Amazônia, direitos humanos e memória brasileira.',
    aprender: ['Ler um filme de forma crítica', 'Diferença entre o passado e a versão do cinema', 'Estereótipos e relações de poder nas telas', 'História do Brasil e do mundo pelos filmes'],
    aulas: 'Aula-oficina: você deixa de ser só espectador e investiga o filme com a mediação do professor.',
    area: 'Ciências Humanas – História', ods: '4, 5, 10, 16', ativa: true,
    obs: 'A proposta fala em 20 encontros de 2 horas (40 h), mas marcou o horário de 1h30 (terça 15:10): conferir a carga horária.'
  }
];
