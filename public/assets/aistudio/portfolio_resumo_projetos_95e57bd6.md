# Resumo Profissional, Experiência Cloud e Portfólio de Projetos

> **Propósito deste documento:** Base de contexto consolidada para criação de um site de portfólio profissional (combinada com o currículo oficial). Reúne o mapeamento técnico dos projetos desenvolvidos na pasta `Projetos`, competências em Cloud (AWS e Oracle Cloud), DevOps, arquitetura de software e histórico profissional.

---

## 1. Perfil Profissional

- **Nome:** Douglas Eduardo Guimarães Pereira
- **Atuação:** Desenvolvedor Full Stack | Tech Lead & Arquitetura de Sistemas | Cloud & DevOps
- **Localização:** Curitiba, PR – Brasil
- **Formação:** Graduação em Análise e Desenvolvimento de Sistemas — UniDomBosco (2023–2025)
- **GitHub:** https://github.com/edutronicos
- **LinkedIn:** https://www.linkedin.com/in/edutronicos/

### Resumo Executivo
Profissional de tecnologia com mais de 13 anos de trajetória na área de TI — evoluindo de infraestrutura, redes e suporte de campo para implantação de ERPs e desenvolvimento Full Stack. Atua hoje como desenvolvedor e **líder técnico (Tech Lead / Arquiteto de Sistemas e Infraestrutura)** na **PH Recursos Humanos** (atendendo também empresas coligadas do grupo em facilities e eventos), conduzindo sistemas ponta a ponta: levantamento de requisitos, modelagem de banco de dados, desenvolvimento backend/frontend/mobile, containerização, deploy em nuvem e mentoria técnica de desenvolvedores e analistas juniores.

### Filosofia de Engenharia e Diferenciais
- **Visão Ponta a Ponta (Hardware → Rede → Código → Cloud):** Capacidade rara de resolver desde problemas de infraestrutura local, servidores e bancos legados até arquiteturas web/mobile modernas e deploys em nuvem.
- **Otimização de Custos e Self-Hosting Estratégico:** Forte foco em construir soluções modulares próprias e containerizadas (eliminando custos recorrentes por transação de SaaS de terceiros) e em otimizar gastos de nuvem combinando AWS e Oracle Cloud (OCI).
- **Adoção Pragmática de IA:** Integração direta de modelos de IA (como **Google Gemini 2.5 Flash Lite**) em fluxos reais de produção (OCR, validação e extração de dados de documentos), além de uso de assistentes de IA no ciclo de desenvolvimento.

---

## 2. Experiência em Cloud, DevOps e Infraestrutura

### Amazon Web Services (AWS)
Experiência prática em arquitetura, configuração, deploy e manutenção de sistemas corporativos em produção na AWS:
- **Computação e Deploy (`EC2` e `Amplify`):** Hospedagem de aplicações PHP/Docker em instâncias EC2 (estratégia *Lift and Shift* com Docker Compose) e publicação de frontends.
- **Banco de Dados Gerenciado (`RDS`):** Migração e desacoplamento de bancos MySQL locais para instâncias RDS gerenciadas, configuração de Security Groups e conectividade segura com aplicações.
- **Armazenamento de Objetos (`S3`):** Integração nativa via `aws/aws-sdk-php` para armazenamento seguro de holerites, documentos admissionais e anexos de candidatos, substituindo armazenamento efêmero em disco local e aplicando boas práticas de integridade/retenção.
- **Segurança e Automação (`IAM` e `CI/CD`):** Gestão de permissões e chaves de acesso (IAM), rotinas de rotação de credenciais e pipelines de deploy automatizado com **GitHub Actions**.

### Oracle Cloud Infrastructure (OCI)
Experiência prática em provisionamento, hardening e operação de infraestrutura na Oracle Cloud (região `sa-saopaulo-1`):
- **Instâncias ARM (`VM.Standard.A1.Flex`):** Provisionamento e administração de servidor VPS ARM (2 OCPUs / 4 vCPUs, 12 GB RAM, 200 GB de armazenamento) rodando **Ubuntu 24.04 LTS**.
- **Consolidação de Cargas e FinOps:** Utilização da OCI como host Docker otimizado em custos para hospedar sistemas corporativos internos, reduzindo dependência e custos fixos de serviços externos.
- **Rede, Segurança e Web Server:** Configuração de VCN, Subnets e Security Lists, regras customizadas de firewall (`iptables`), hardening de acesso SSH via chaves, configuração de servidor web **Apache2** e emissão/renovação de certificados SSL/TLS com **Let's Encrypt / Certbot**.

### Containers, Sistemas Operacionais e Redes
- **Docker & Docker Compose:** Padronização de ambientes de desenvolvimento e produção com múltiplos containers (PHP-FPM/Apache, Nginx, MySQL 8.0/8.4, Redis 7, Queue Workers, Schedulers de tarefas periódicas, MailHog e montagem de volumes de rede corporativa SMB/CIFS).
- **Administração de Sistemas:** Ubuntu Linux Server, Windows Server (2019/2022, Active Directory, GPO, WinRM, PowerShell), macOS (compilação iOS via Xcode).
- **Redes e Segurança:** Planejamento de sub-redes/CIDR, VPN mesh com **Tailscale**, manipulação e conversão de certificados digitais com **OpenSSL** (PFX/PEM), gestão de backups e permissões NTFS/SMB.

---

## 3. Stack Técnica (Skills)

- **Backend:** PHP 8.2 / 8.3 / 8.4, Adianti Framework (7.x–8.6), Laravel 11, C# / .NET (manutenção de ERP), Python, Node.js, APIs REST, JWT, Swagger / OpenAPI 3.0, Webhooks, PHPUnit.
- **Frontend:** Vue 3 (Composition API), Angular 21, TypeScript, JavaScript (ES6+), Vite, Pinia, Tailwind CSS, Bootstrap 5, HTML5, CSS3, AngularJS (legado).
- **Mobile:** Ionic 8 + Vue 3 + Capacitor 8 (Android e iOS com biometria nativa e geolocalização), compilação e publicação Android (Google Play) e iOS (Xcode); vivência com Android nativo (Java/Kotlin, CameraX, ML Kit / TensorFlow Lite em arquitetura de ponto biométrico).
- **Bancos de Dados:** MySQL (8.0 / 8.4), SQL Server, PostgreSQL, Redis 7; modelagem relacional, otimização de consultas e manutenção em produção (DBeaver, SSMS, MySQL Workbench).
- **Processamento de Documentos e IA:** Google Gemini API (`gemini-2.5-flash-lite` para OCR e validação visual), `FPDI`, `TCPDF`, `DOMPDF`, `smalot/pdfparser`, `PhpSpreadsheet`, `OpenSpout`.
- **Cloud, DevOps e Ferramentas:** AWS (EC2, RDS, S3, IAM, Amplify), Oracle Cloud (OCI), Docker, Docker Compose, Nginx, Apache, Linux (Ubuntu), Git, GitHub Actions, Tailscale, OpenSSL.
- **ERP e Regras Fiscais (experiência prévia):** Implantação e suporte de ERPs Web e Delphi, parametrização fiscal, NFe, NFCe, devoluções, remessas e testes de QA.

---

## 4. Resumo dos Projetos (Pasta `Projetos`)

Os projetos abaixo representam soluções reais desenvolvidas para digitalizar processos de Recursos Humanos, gestão interna corporativa, controle de jornada e integração com sistemas legados.

---

### 4.1. Ecossistema de Captura e Validação de Documentos com IA (Onboarding Digital)
Solução completa (Backend + Frontend Público Mobile-First + Painel Administrativo) para coleta digital de documentos de candidatos e titulares, com **validação visual e extração automática de dados (OCR) via Inteligência Artificial** em tempo real.

- **Repositórios envolvidos:**
  - `capturaDocumentos` — **Backend & API REST**
  - `capturaDocumentosPublic` — **Aplicação Web Pública Mobile-First (B2C)**
  - `capturaDocumentosFront` — **Interface Administrativa / Portal (Angular)**

- **Problema resolvido:** Eliminar o envio manual e desorganizado de fotos de documentos por WhatsApp/e-mail e a digitação manual de dados cadastrais no RH, garantindo qualidade de imagem antes mesmo do envio final.
- **Principais funcionalidades:**
  - **API REST completa e documentada em OpenAPI 3.0 / Swagger:** Gestão de empresas parceiras, processos de titulares, solicitações de coleta (`CollectionRequests`), tipos de documentos aceitos e histórico de **Webhooks** assíncronos.
  - **Segurança em duas camadas:** Autenticação de gateway (`Basic Auth` / `JWT`) combinada com isolamento de domínio por `api_key` e tokens temporários com expiração para acesso público sem login.
  - **Validação e OCR em tempo real com IA (`Gemini 2.5 Flash Lite`):** Ao capturar a foto pela câmera traseira do celular (`capture="environment"`), a IA verifica nitidez, enquadramento e se o documento corresponde ao tipo solicitado (ex.: RG, CPF, CNH, Comprovante de Residência). Fotos ruins são recusadas na hora com feedback amigável; fotos aprovadas têm os campos extraídos automaticamente em JSON, dispensando digitação manual.
  - **Máquina de estados finitos no frontend:** Controle rigoroso do fluxo (carregamento, token inválido/expirado, captura, análise IA, aprovação/rejeição e envio em lote via `multipart/form-data`).
  - **Armazenamento em nuvem:** Integração com **AWS S3** (`aws/aws-sdk-php`).
- **Tecnologias:**
  - *Backend:* PHP 8.4, Adianti Framework, MySQL 8.4, AWS SDK (S3), JWT, TCPDF, DOMPDF, PhpSpreadsheet, Swagger/OpenAPI, Docker Compose.
  - *Frontend Público:* Vue 3 (Composition API), TypeScript, Vite, Pinia, Vue Router, Axios, Google Gemini API, design Mobile-First.
  - *Frontend Administrativo:* Angular 21, TypeScript, RxJS, `ngx-mask`, Vitest, Docker.

---

### 4.2. Ecossistema de Holerites e Documentos Trabalhistas (Web + Apps Android/iOS)
Plataforma completa para distribuição digital de holerites e documentos trabalhistas para colaboradores externos, composta por backend/portal administrativo e aplicativos mobile híbridos publicados para Android e compilados para iOS.

- **Repositórios envolvidos:**
  - `projetoholerite` — **Backend, Portal Web e API REST**
  - `agilityapp` — **App Mobile "Agility" (Ionic + Vue + Capacitor)**
  - `phrhapp` — **App Mobile "PHRH" (Ionic + Vue + Capacitor)**

- **Problema resolvido:** Automatizar a entrega mensal de contracheques para centenas de colaboradores alocados em clientes externos, substituindo processos manuais/impressos por acesso seguro via celular com comprovação de recebimento.
- **Principais funcionalidades:**
  - **Processamento e divisão automática de PDFs multipáginas:** Importação de lotes de holerites em PDF com extração de texto (`smalot/pdfparser`) e separação/carimbo individual por colaborador (`setasign/fpdi` e `tecnickcom/tcpdf`).
  - **Armazenamento e infraestrutura na AWS:** Deploy estruturado com **AWS EC2, RDS (MySQL) e S3** (`aws/aws-sdk-php`).
  - **Experiência Mobile com segurança e auditoria:** Consulta de holerites, perfil e alteração de senha; suporte a **biometria nativa** (`capacitor-native-biometric` no app Agility) e captura de **geolocalização** (`@capacitor/geolocation`) com tutorial guiado para registro de ciência/recebimento de documentos.
  - **Qualidade e gestão:** Relatórios de acompanhamento de entregas/leituras, exclusão em lote, testes automatizados (PHPUnit no backend; Vitest e Cypress nos apps).
- **Tecnologias:** PHP, Adianti Framework, MySQL, AWS (EC2, RDS, S3), `FPDI`, `TCPDF`, `PdfParser`, `PhpSpreadsheet`, JWT, PHPUnit, Ionic 8, Vue 3, Capacitor 8, Vite, Axios, TypeScript/JavaScript, Android & iOS (Xcode).

---

### 4.3. Sistemas de Controle de Ponto Eletrônico (Evolução de Arquitetura: Produção → SaaS Multi-Tenant)
Conjunto de três projetos que demonstram a evolução arquitetural de um sistema completo de controle de jornada eletrônica — desde a operação atual em PHP/Adianti até a especificação trabalhista/arquitetural e a construção da nova geração SaaS em Laravel 11 + Vue 3.

- **Repositórios envolvidos:**
  - `projetoPontoV2` — **Sistema Web, Gestão de RH e API REST (PHP / Adianti 8.2)**
  - `SoftwarePontoCompleto` — **Nova Geração SaaS Multi-Tenant (Laravel 11 + Vue 3 + Redis + Docker)**
  - `SoftwarePontoEletronico` — **Especificação de Regras de Negócio e Modelagem de Banco de Dados**

- **Problema resolvido:** Gerenciar jornadas complexas de empresas de terceirização, facilities, segurança e limpeza (incluindo escalas 12x36, jornadas noturnas que atravessam meia-noite e múltiplos contratos/clientes) com rastreabilidade legal.
- **Principais funcionalidades e marcos de engenharia:**
  - **`projetoPontoV2` (Tech Lead):** Sistema multi-empresa/multi-unidade com cadastro completo de funcionários, múltiplos contratos, histórico salarial, benefícios, gestão e comunicação com **REPs biométricos**, espelho de ponto, relatórios gerenciais em PDF/Excel, API REST autenticada via JWT e deploy automatizado (GitHub Actions / Docker).
  - **`SoftwarePontoEletronico` (Engenharia de Requisitos e Modelagem):** Documentação completa de regras de negócio (alinhada à Portaria 671/MTE), separação estrita entre *marcação bruta imutável*, *tratamento auditável*, *motor de cálculo incremental* e *fechamento mensal*, além de modelagem completa de banco de dados multi-tenant.
  - **`SoftwarePontoCompleto` (Arquitetura SaaS Moderna):** Stack containerizada completa com 8 serviços Docker (`PHP 8.3 FPM`, `Nginx`, `MySQL 8`, `Redis 7`, `Node 20/Vite`, `Queue Worker`, `Scheduler` e `MailHog`), Laravel 11 (Sanctum, Spatie Permission), Vue 3 + Pinia + Tailwind CSS e script de instalação automatizada.
- **Tecnologias:** PHP 8.2 / 8.3, Laravel 11, Adianti Framework 8.2, Vue 3, Vite, Tailwind CSS, Pinia, Bootstrap 5, MySQL 8, Redis 7, Nginx, Docker Compose, JWT, Sanctum, Spatie Permission, GitHub Actions.

---

### 4.4. Sistema de Controle Interno Corporativo e Gestão de Certificados
Plataforma modular interna desenvolvida para centralizar rotinas operacionais de TI, administrativo, recepção e RH da empresa, substituindo planilhas dispersas e ferramentas pagas.

- **Repositórios envolvidos:**
  - `controle-interno` — **Plataforma Corporativa Modular (em evolução contínua)**
  - `controleInternoCerts` — **Módulo/Base focada em Certificados Digitais, Patrimônio e Logística**

- **Problema resolvido:** Centralizar em um único portal interno o controle de ativos de TI, estoque de uniformes e chips corporativos, atendimentos de recepção, vencimento de certificados digitais e consultas rápidas em bases de candidatos.
- **Principais funcionalidades:**
  - **Gestão de Estoque e Patrimônio:** Controle de equipamentos de TI, chips de operadora, uniformes, movimentação/rastreio logístico de envios e relatórios gerenciais.
  - **Módulo de Recepção:** Controle de visitantes/recepção, registro de envios e recebimentos, controle de ligações e relatórios consolidados.
  - **Gestão de Certificados Digitais:** Cadastro e monitoramento de certificados digitais corporativos (incluindo rotinas de validação e vencimento).
  - **Fichas, Contratos e Dashboards:** Cadastro de empresas, contratos e funcionários com gráficos gerenciais (pizza e barra).
  - **Pesquisa em Planilhas de Candidatos:** Busca otimizada em arquivos Excel de grande volume utilizando `phpoffice/phpspreadsheet` e `openspout/openspout`.
  - **Infraestrutura Integrada:** Containerização com **Docker Compose** incluindo serviço dedicado de `scheduler` (execução periódica de rotinas a cada 5 minutos) e montagem nativa de pastas compartilhadas da rede corporativa via **CIFS/SMB**.
- **Tecnologias:** PHP 8.4, Adianti Framework, MySQL 8.4, Docker Compose (App + Scheduler + DB + Volumes SMB/CIFS), AWS SDK, PhpSpreadsheet, OpenSpout, TCPDF, DOMPDF, JWT.

---

### 4.5. Integração com Sistema Legado Financeiro (`ConsultaSige`)
Aplicação web de consulta desenvolvida para modernizar o acesso a informações armazenadas em um banco de dados de sistema legado financeiro (`sigepag`).

- **Repositório:** `ConsultaSige`
- **Problema resolvido:** Permitir que a equipe interna consulte de forma rápida, segura e controlada dados cadastrais, bancários e histórico de pagamentos de colaboradores sem precisar operar diretamente o sistema legado.
- **Principais funcionalidades:**
  - Busca unificada por nome ou CPF com paginação otimizada e filtros de negócio (restrição de visualização por empresa via subqueries SQL).
  - Geração de relatórios de pagamentos em PDF (`DOMPDF` / `FPDF`).
  - Controle de acesso por usuários, grupos e logs de auditoria, rodando em ambiente containerizado.
- **Tecnologias:** PHP, Adianti Framework, SQL / MySQL 8.0 (integração com base legada `sigepag`), DOMPDF, Docker Compose.

---

### 4.6. Laboratório / Estudos (`php`)
- **Nota para a IA do portfólio:** A pasta `php` contém apenas um script simples de estudo de API REST em PHP puro (`index.php` com retorno JSON). **Não precisa ser destacada como projeto de portfólio**, servindo apenas como registro de estudo.

---

## 5. Sugestão de Estrutura para o Site Portfólio (Guia para a IA)

Para montar uma apresentação de alto impacto combinando este documento com o currículo:
1. **Posicionamento Principal (Hero):** Apresentar Douglas Eduardo como **Desenvolvedor Full Stack (PHP, Laravel, Vue.js) & Especialista em Cloud/DevOps (AWS, Oracle Cloud, Docker)**, destacando a combinação de desenvolvimento de software + visão de infraestrutura e liderança técnica.
2. **Projetos em Destaque (Top 4 Cases):**
   - **Case 1:** *Plataforma de Captura de Documentos com IA (Gemini 2.5 Flash Lite)* — destaca IA aplicada, API REST/OpenAPI, Vue 3 Mobile-First, Angular 21 e AWS S3.
   - **Case 2:** *Ecossistema de Holerites Web & Mobile (Android/iOS)* — destaca produto em produção na AWS (EC2, RDS, S3), processamento avançado de PDFs e apps híbridos (Ionic/Vue/Capacitor com biometria e geolocalização).
   - **Case 3:** *Sistema de Controle de Ponto Eletrônico (do Legado/Adianti ao SaaS Laravel 11 + Vue 3)* — destaca liderança técnica, regras de negócio complexas, arquitetura multi-tenant, Redis e Docker.
   - **Case 4:** *Plataforma de Controle Interno & Certificados Digitais* — destaca visão de negócio, self-hosting, automação com Docker Scheduler e integração com rede corporativa (SMB/CIFS).
3. **Seção Cloud & Infraestrutura:** Dar destaque visual à experiência prática com **AWS (EC2, RDS, S3, IAM, CI/CD)**, **Oracle Cloud (VPS ARM, FinOps/Self-hosting, Apache, SSL, iptables)** e **Docker**, pois esse conjunto diferencia o perfil de desenvolvedores puramente focados em código.
4. **Linha do Tempo Profissional:** Cruzar os projetos acima com as experiências do currículo (Edutronicos → PH Recursos Humanos Suporte/Infra → RALTEC ERP/C#/AngularJS/Fiscal → PH Recursos Humanos Desenvolvedor/Tech Lead).
