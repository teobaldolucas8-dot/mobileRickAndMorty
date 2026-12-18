# mobileRickAndMorty

## Identificação

- Aluno: Lucas Teobaldo Cruz
- Matrícula: 01802436
- Disciplina: Mobile
- Atividade: Extra - Segunda Chamada
- Ano: 2026

## Descrição do projeto

O mobileRickAndMorty é uma aplicação móvel híbrida desenvolvida com Ionic, Angular e Capacitor, que permite consultar personagens e episódios da série Rick and Morty.

A aplicação consome dados reais da Rick and Morty API por meio de requisições HTTP, utilizando respostas no formato JSON.

## Objetivo

Desenvolver uma aplicação móvel híbrida com uma interface organizada, responsiva e de fácil utilização, aplicando conceitos de desenvolvimento mobile, consumo de APIs, navegação, busca e paginação.

## Funcionalidades

### Personagens

- Listagem de personagens.
- Exibição de imagens.
- Nome, status, espécie e gênero.
- Origem e localização atual.
- Busca por nome.
- Paginação dos resultados.

### Episódios

- Listagem de episódios.
- Nome do episódio.
- Código de identificação do episódio.
- Data de lançamento.
- Quantidade de personagens.
- Busca por nome.
- Paginação dos resultados.

### Funcionalidades gerais

- Navegação entre personagens e episódios.
- Interface responsiva.
- Indicadores de carregamento.
- Tratamento de ausência de resultados.
- Tratamento de erros de comunicação.
- Consumo de dados reais da API.
- Execução em navegador e emulador Android.

## Tecnologias e versões utilizadas

| Tecnologia | Versão |
|---|---|
| HTML | HTML5 |
| CSS | CSS3 |
| TypeScript | 6.0.3 |
| Node.js | 24.22.0 |
| npm | 11.19.1 |
| Angular | 22.3.3 |
| Angular CLI | 22.3.1 |
| Ionic Framework | 9.1.1 |
| Ionic CLI | 7.2.1 |
| Capacitor Core | 9.2.0 |
| Capacitor CLI | 9.2.0 |
| Capacitor Android | 9.2.0 |
| Capacitor Haptics | 9.0.0 |
| Capacitor Keyboard | 9.0.0 |
| Capacitor Status Bar | 9.0.2 |
| OpenJDK do Android Studio | 25.0.4.1 |
| Gradle | 9.8.2 |
| Android Studio | Rabbit 3 |
| Android SDK de compilação | API 37 |
| Android SDK alvo | API 37 |
| Android SDK mínimo | API 26 |

As demais dependências e suas versões estão registradas nos arquivos package.json e package-lock.json.

## Ambiente de desenvolvimento

O projeto foi desenvolvido e testado no Windows 11, utilizando as seguintes ferramentas:

- Visual Studio Code.
- Git.
- GitHub.
- Node.js.
- npm.
- Ionic CLI.
- Android Studio.
- Android SDK.
- Android Emulator.
- Navegador web.

## Requisitos para execução

Para executar o projeto em outro computador, é necessário possuir:

- Windows 11 ou ambiente compatível com as ferramentas utilizadas.
- Git instalado.
- Node.js 24.22.0.
- npm 11.19.1.
- Ionic CLI 7.2.1.
- Navegador atualizado.
- Conexão com a internet.

Para execução no Android, também são necessários:

- Android Studio Rabbit 3.
- OpenJDK compatível com o Gradle do projeto.
- Android SDK API 37.
- Android SDK Build-Tools.
- Android SDK Platform-Tools.
- Android Emulator.
- Virtualização habilitada para utilização do emulador.

Para execução em dispositivo físico, pode ser necessário instalar o driver USB correspondente ao aparelho.

## Instalação e execução

### 1. Clonar o repositório

Abra o terminal e execute:

```bash
git clone https://github.com/teobaldolucas8-dot/mobileRickAndMorty.git
```

### 2. Acessar a pasta do projeto

```bash
cd mobileRickAndMorty
```

### 3. Instalar o Ionic CLI

```bash
npm install -g @ionic/cli@7.2.1
```

### 4. Instalar as dependências

```bash
npm ci
```

### 5. Executar no navegador

```bash
ionic serve
```

A aplicação estará disponível normalmente no endereço:

http://localhost:8100

O terminal deverá permanecer aberto durante a execução.

Não é necessário abrir diretamente o arquivo index.html.

## Compilação do projeto

Para gerar os arquivos de compilação, execute:

```bash
ionic build
```

## Execução no Android Studio

### 1. Preparar o ambiente Android

Instale o Android Studio e utilize o SDK Manager para instalar:

- Android SDK API 37.
- Android SDK Build-Tools.
- Android SDK Platform-Tools.
- Android Emulator.

### 2. Compilar a aplicação

Na raiz do projeto, execute:

```bash
ionic build
```

### 3. Sincronizar com o Capacitor

```bash
npx cap sync android
```

A plataforma Android já está incluída no projeto.

### 4. Abrir o Android Studio

```bash
npx cap open android
```

Aguarde a sincronização do Gradle.

Caso seja solicitado, configure o caminho do Android SDK e selecione o JDK integrado ao Android Studio nas configurações do Gradle.

### 5. Configurar o emulador

No Android Studio:

1. Abra o Device Manager.
2. Crie um dispositivo virtual.
3. Selecione uma imagem de sistema Android API 37.
4. Finalize a criação do dispositivo.
5. Inicie o emulador.
6. Aguarde o carregamento completo do Android.
7. Selecione o dispositivo na barra superior.
8. Clique no botão Run.

O aplicativo será compilado, instalado e executado no dispositivo virtual.

O emulador utilizado durante o desenvolvimento foi o Medium Phone API 37.0.

## Execução em dispositivo físico

1. Ative as opções de desenvolvedor no aparelho Android.
2. Habilite a depuração USB.
3. Conecte o aparelho ao computador por cabo USB.
4. Autorize a conexão de depuração.
5. Selecione o dispositivo no Android Studio.
6. Clique em Run para compilar e instalar a aplicação.

O dispositivo deverá possuir Android compatível com a API mínima 26.

## Geração do APK

Para gerar um APK de teste pelo Android Studio:

1. Execute ionic build na raiz do projeto.
2. Execute npx cap sync android.
3. Abra o Android Studio.
4. Acesse o menu Build.
5. Selecione a opção de geração de APK.
6. Aguarde a conclusão da compilação.

O APK de depuração normalmente será gerado em:

android/app/build/outputs/apk/debug/app-debug.apk

## API utilizada

A aplicação utiliza a Rick and Morty API para consultar informações reais sobre os personagens e episódios.

- Site oficial:
https://rickandmortyapi.com/

- Documentação:
https://rickandmortyapi.com/documentation

- Endpoint de personagens:
https://rickandmortyapi.com/api/character

- Endpoint de episódios:
https://rickandmortyapi.com/api/episode

A aplicação utiliza requisições HTTP e respostas JSON, com parâmetros de busca e paginação disponibilizados pela API.

Não é necessário desenvolver ou instalar um backend próprio.

## Conexão com a internet

A conexão com a internet é obrigatória para instalar as dependências, baixar os componentes necessários do ambiente Android e consultar os dados da Rick and Morty API durante a execução da aplicação.

## Estrutura do projeto

- src/: código-fonte da aplicação.
- src/app/: componentes, páginas e navegação.
- android/: estrutura nativa Android.
- package.json: dependências e configurações.
- package-lock.json: registro das versões das dependências.
- capacitor.config.ts: configuração do Capacitor.
- angular.json: configuração do Angular.
- README.md: documentação do projeto.
- LICENSE: licença do projeto.
- .gitignore: regras de arquivos ignorados pelo Git.

## Testes de execução

A aplicação foi executada no navegador e no emulador Android pelo Android Studio.

Foram verificadas a exibição de personagens, a navegação entre as telas e a busca de episódios no ambiente Android.

Para validar a instalação em ambiente limpo, deve-se clonar novamente o repositório em uma pasta diferente e seguir as instruções de instalação, compilação e execução descritas neste documento.

Também devem ser verificados os mecanismos de paginação, busca, carregamento, ausência de resultados e tratamento de erros.

## Licença

Este projeto está disponibilizado sob a licença MIT.

O texto completo da licença está disponível no arquivo LICENSE, localizado na raiz do repositório.

## Considerações finais

O projeto foi desenvolvido para aplicar os conhecimentos adquiridos na disciplina de Mobile, utilizando tecnologias de desenvolvimento híbrido e integração com uma API externa.
