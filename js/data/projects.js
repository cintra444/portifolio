window.PortfolioData = window.PortfolioData || {};

/**
 * Dados centralizados dos projetos exibidos no portfólio.
 * Para adicionar links ou capturas reais (ex: ServiceGo), preencha os campos abaixo;
 * os botões de demonstração e código são exibidos automaticamente quando há URL válida e pública.
 */
window.PortfolioData.projects = [
  {
    id: "servicego",
    nome: "ServiceGo",
    destaque: true,
    categoria: ["Full Stack", "Backend", "Frontend", "Mobile"],
    status: "Finalizado",
    descricao:
      "Aplicação voltada à gestão financeira e operacional de motoristas de aplicativos e viagens particulares, integrando versões web e mobile para controle de viagens, receitas, despesas, rentabilidade e organização financeira.",
    imagem: "", // TODO: Inserir caminho da captura real em assets/ (ex: "assets/servicego-web.png")
    imagens: [
      // TODO: Adicione objetos { src: "assets/...", alt: "..." } quando inserir capturas reais
    ],
    tecnologias: ["Java", "PostgreSQL", "React", "React Native"],
    repoPrivado: false,
    // TODO: Preencha as URLs abaixo após publicar o deploy e o repositório do ServiceGo
    urlDemo: "",
    urlRepositorio: "",
    pilares: [
      {
        icone: "fa-route",
        titulo: "Viagens",
        texto: "Registro e controle operacional das corridas"
      },
      {
        icone: "fa-wallet",
        titulo: "Financeiro",
        texto: "Controle de receitas, despesas e organização"
      },
      {
        icone: "fa-chart-line",
        titulo: "Rentabilidade",
        texto: "Acompanhamento de ganhos e resultados"
      }
    ],
    detalhes: {
      visaoGeral:
        "Ecossistema completo com versões web e mobile voltado à gestão financeira e operacional de motoristas de aplicativos e viagens particulares.",
      problema:
        "Motoristas precisam acompanhar não apenas o faturamento bruto, mas também despesas operacionais e o resultado real por viagem para manter a organização financeira.",
      objetivo:
        "Centralizar o controle de viagens, receitas, despesas e rentabilidade em uma solução integrada entre backend, web e mobile.",
      funcionalidades: [
        "Registro e acompanhamento de viagens",
        "Controle de receitas e despesas operacionais",
        "Organização financeira e análise de rentabilidade",
        "Integração entre backend em Java/PostgreSQL, frontend web em React e app mobile em React Native"
      ],
      arquitetura:
        "Backend desenvolvido em Java com banco de dados relacional PostgreSQL, frontend web em React e aplicativo mobile em React Native.",
      observacao:
        "As capturas reais e as URLs públicas de demonstração e repositório serão adicionadas assim que forem publicadas."
    }
  },
  {
    id: "escribo",
    nome: "Escribo — Gerador de Plano de Aula",
    destaque: false,
    categoria: ["Full Stack", "Frontend"],
    status: "Finalizado",
    descricao:
      "Aplicação web que gera planos de aula personalizados utilizando a API Gemini da Google e armazena os resultados no Supabase.",
    imagem: "assets/escribo.jpg",
    imagens: [
      {
        src: "assets/escribo.jpg",
        alt: "Tela da aplicação Escribo Gerador de Plano de Aula"
      }
    ],
    tecnologias: ["JavaScript", "HTML", "CSS", "Google Gemini API", "Supabase"],
    repoPrivado: false,
    urlDemo: "https://cintra444.github.io/escribo-gerar-aulas-ia/",
    urlRepositorio: "https://github.com/cintra444/escribo-gerar-aulas-ia",
    detalhes: {
      visaoGeral:
        "Aplicação web construída para o Desafio Escribo com foco na geração automatizada e armazenamento de planos de aula.",
      problema:
        "Reduzir o esforço manual de elaboração de planos de aula mantendo histórico estruturado para consulta.",
      objetivo:
        "Permitir que educadores gerem planos personalizados com IA e persistam os dados em banco na nuvem.",
      funcionalidades: [
        "Geração de planos de aula personalizados com a API Gemini da Google",
        "Persistência e armazenamento dos planos gerados no Supabase"
      ],
      arquitetura:
        "Interface web em HTML, CSS e JavaScript comunicando diretamente com a Google Gemini API e banco Supabase."
    }
  },
  {
    id: "petropolis-participa",
    nome: "Petrópolis Participa (API + Site)",
    destaque: false,
    categoria: ["Full Stack", "Backend", "Frontend"],
    status: "Projeto em grupo",
    descricao:
      "Plataforma desenvolvida em equipe para cidadãos de Petrópolis se cadastrarem e solicitarem serviços emergenciais diretamente às secretarias da prefeitura.",
    imagem: "assets/petropolis.png",
    imagens: [
      {
        src: "assets/petropolis.png",
        alt: "Interface web do projeto Petrópolis Participa"
      },
      {
        src: "assets/petropolis_api.png",
        alt: "Documentação da API REST do Petrópolis Participa"
      }
    ],
    tecnologias: ["Java", "Spring Boot", "PostgreSQL", "JWT", "Springdoc OpenAPI", "React", "APIs REST"],
    repoPrivado: false,
    urlDemo: "",
    urlRepositorio: "https://github.com/serratec/2024_2_Petropolis-Participa-PMP_FrontEnd",
    urlRepositorioSecundario: "https://github.com/serratec/2024_2_Petropolis-Participa-PMP_Backend",
    labelRepositorioPrincipal: "Código Frontend",
    labelRepositorioSecundario: "Código Backend",
    detalhes: {
      visaoGeral:
        "Projeto colaborativo desenvolvido durante a residência no Serratec, composto por API REST em Java/Spring Boot e interface web em React.",
      problema:
        "Centralizar e agilizar o canal de solicitação de serviços emergenciais entre cidadãos e secretarias municipais.",
      objetivo:
        "Oferecer um fluxo web responsivo conectado a uma API REST segura para cadastro de cidadãos e envio de solicitações.",
      funcionalidades: [
        "Cadastro e autenticação de cidadãos com JWT",
        "Solicitação de serviços emergenciais direcionados às secretarias",
        "Documentação de endpoints com Springdoc OpenAPI"
      ],
      arquitetura:
        "Backend em Java com Spring Boot e PostgreSQL; frontend em React consumindo a API REST."
    }
  },
  {
    id: "gerenciador-eventos",
    nome: "Gerenciador de Eventos (Desafio Neki)",
    destaque: false,
    categoria: ["Full Stack", "Backend", "Frontend"],
    status: "Finalizado",
    descricao:
      "Sistema completo de gerenciamento de eventos com API REST em Spring Boot (autenticação JWT, upload de imagens e usuários) e interface web responsiva em React.",
    imagem: "assets/desafioNeki.png",
    imagens: [
      {
        src: "assets/desafioNeki.png",
        alt: "Interface web do Gerenciador de Eventos"
      },
      {
        src: "assets/Neki_api.png",
        alt: "Documentação da API REST do Gerenciador de Eventos"
      }
    ],
    tecnologias: ["Java", "Spring Boot", "PostgreSQL", "JWT", "Springdoc OpenAPI", "React", "APIs REST"],
    repoPrivado: false,
    urlDemo: "",
    urlRepositorio: "https://github.com/cintra444/desafio_residencia-FRONT-END_Gerenciador_eventos",
    urlRepositorioSecundario: "https://github.com/cintra444/desafio_Neki",
    labelRepositorioPrincipal: "Código Frontend",
    labelRepositorioSecundario: "Código Backend",
    detalhes: {
      visaoGeral:
        "Solução Full Stack desenvolvida para o desafio Neki, unindo API REST robusta e painel web responsivo.",
      problema:
        "Disponibilizar um ambiente administrativo seguro para cadastro e manutenção de eventos com imagens e controle de usuários.",
      objetivo:
        "Integrar autenticação, gestão de usuários, upload de imagens e listagem interativa em uma arquitetura desacoplada.",
      funcionalidades: [
        "Login e autenticação com JWT",
        "Cadastro e administração de eventos e usuários",
        "Upload de imagens e documentação Swagger/OpenAPI"
      ],
      arquitetura:
        "API REST em Java/Spring Boot com PostgreSQL e frontend em React."
    }
  },
  {
    id: "fruttyoog",
    nome: "Fruttyoog (API REST + App Mobile)",
    destaque: false,
    categoria: ["Full Stack", "Backend", "Mobile"],
    status: "Em desenvolvimento",
    descricao:
      "Sistema em desenvolvimento para gestão de empresa de produtos caseiros: API REST em Java/Spring Boot (JWT, Twilio, iText) e aplicativo em React Native com TypeScript.",
    imagem: "assets/fruttyoog.png",
    imagens: [
      {
        src: "assets/fruttyoog.png",
        alt: "Estrutura da API REST Fruttyoog"
      },
      {
        src: "assets/app.png",
        alt: "Telas do aplicativo mobile FruttyoogApp"
      }
    ],
    tecnologias: ["Java", "Spring Boot", "PostgreSQL", "JWT", "Twilio SDK", "iText", "React Native", "TypeScript"],
    repoPrivado: true,
    urlDemo: "",
    urlRepositorio: "",
    detalhes: {
      visaoGeral:
        "Ecossistema em desenvolvimento para controle comercial de produtos caseiros variados, unindo backend CRUD em Spring Boot e aplicativo mobile.",
      problema:
        "Organizar categorias de produtos, clientes, fornecedores, compras e pedidos em um fluxo unificado.",
      objetivo:
        "Automatizar o gerenciamento comercial via API segura com emissão de PDFs e notificações, consumida por app mobile tipado.",
      funcionalidades: [
        "CRUD completo de produtos, categorias, clientes, fornecedores, pedidos e compras",
        "Autenticação JWT e documentação Springdoc OpenAPI",
        "Geração de relatórios PDF com iText e integração com Twilio SDK",
        "Aplicativo mobile em React Native com TypeScript"
      ],
      arquitetura:
        "API REST em Java/Spring Boot + PostgreSQL integrada ao app React Native (TypeScript).",
      observacao:
        "O código-fonte do projeto Fruttyoog é mantido em repositório privado."
    }
  },
  {
    id: "popcornhub",
    nome: "PopCornHub",
    destaque: false,
    categoria: ["Mobile"],
    status: "Projeto em grupo",
    descricao:
      "Aplicativo mobile desenvolvido em grupo com React Native consumindo API externa de cinema, com busca por títulos, navegação por categorias e lista de favoritos.",
    imagem: "assets/reactNative.png",
    imagens: [
      {
        src: "assets/reactNative.png",
        alt: "Telas do aplicativo PopCornHub em React Native"
      }
    ],
    tecnologias: ["React Native", "JavaScript", "APIs REST"],
    repoPrivado: false,
    urlDemo: "",
    urlRepositorio: "https://github.com/joaocfw/GP1_ReactNative",
    detalhes: {
      visaoGeral:
        "Aplicativo mobile colaborativo focado em descoberta de filmes populares e organização de favoritos.",
      problema:
        "Permitir consulta rápida a lançamentos e títulos populares com filtragem por categoria no celular.",
      objetivo:
        "Praticar consumo de APIs externas e navegação mobile fluida em React Native.",
      funcionalidades: [
        "Listagem dos filmes populares do momento via API externa",
        "Busca por títulos e navegação por categorias",
        "Lista personalizada de filmes favoritos"
      ],
      arquitetura:
        "Aplicativo React Native integrado a API externa de catálogo de filmes."
    }
  },
  {
    id: "caso-corunas",
    nome: "Caso-Corunas (G4 Enigmas)",
    destaque: false,
    categoria: ["Frontend"],
    status: "Projeto em grupo",
    descricao:
      "Jogo interativo no estilo detetive desenvolvido em grupo com HTML, CSS e JavaScript, no qual o jogador investiga desaparecimentos na cidade de Corunas.",
    imagem: "assets/curunas.png",
    imagens: [
      {
        src: "assets/curunas.png",
        alt: "Interface do jogo interativo Caso-Corunas"
      }
    ],
    tecnologias: ["HTML", "CSS", "JavaScript"],
    repoPrivado: false,
    urlDemo: "https://caso-corunas.netlify.app/index.html",
    urlRepositorio: "https://github.com/arcarreiro/G4_enigmas",
    detalhes: {
      visaoGeral:
        "Jogo narrativo de investigação desenvolvido em equipe (G4_Enigmas), publicado na Netlify.",
      problema:
        "Criar uma experiência envolvente de mistério e exploração interativa diretamente no navegador.",
      objetivo:
        "Combinar narrativa, interatividade em JavaScript e envio de teorias dos jogadores por e-mail.",
      funcionalidades: [
        "Exploração de páginas interativas de investigação",
        "Sistema de envio de teorias e perguntas para a equipe"
      ],
      arquitetura:
        "Aplicação web estática construída com HTML, CSS e JavaScript."
    }
  },
  {
    id: "concessionaria",
    nome: "Sistema de Concessionária (Java POO)",
    destaque: false,
    categoria: ["Backend"],
    status: "Finalizado",
    descricao:
      "Sistema em Java para administração de concessionárias e veículos, com criação de relatórios, armazenamento e recuperação de dados, filtragem e comparação.",
    imagem: "assets/poo.png",
    imagens: [
      {
        src: "assets/poo.png",
        alt: "Execução do sistema de concessionária em Java"
      }
    ],
    tecnologias: ["Java", "POO"],
    repoPrivado: false,
    urlDemo: "como-executar.html",
    demoLabel: "Como executar (.jar)",
    demoMesmaAba: true,
    urlRepositorio:
      "https://github.com/cintra444/poo_individuall/tree/main/trabalho_individual_carro_concessionaria",
    detalhes: {
      visaoGeral:
        "Sistema individual em Java aplicando conceitos de Programação Orientada a Objetos para gestão de concessionárias.",
      problema:
        "Estruturar dados de veículos e lojas permitindo consultas, comparações e emissão de relatórios.",
      objetivo:
        "Consolidar modelagem orientada a objetos, manipulação de arquivos e regras de negócio em Java.",
      funcionalidades: [
        "Armazenamento e recuperação de dados",
        "Filtragem e comparação entre concessionárias e veículos",
        "Geração de relatórios e empacotamento executável (.jar)"
      ],
      arquitetura:
        "Aplicação Java desktop/console distribuída em pacote executável .jar."
    }
  }
];
