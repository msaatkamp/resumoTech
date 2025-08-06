# Guia de Onboarding para Desenvolvimento Web

Este guia tem como objetivo apresentar os conceitos essenciais de **JavaScript**, **React 18**, **Angular** e **PHP** de maneira clara, com explicações detalhadas e exemplos práticos. Incluímos também analogias e comparações com jogos para facilitar o entendimento, especialmente para iniciantes ou jovens aprendizes. Ao final, você encontrará um glossário com termos técnicos explicados de forma simples, além de diagramas visuais para reforçar o aprendizado.

```mermaid
graph TD
  A[Usuário] -->|Interação| B[Frontend: JavaScript, React, Angular]
  B -->|Requisição HTTP| C[Backend: PHP, Node.js]
  C -->|Consulta| D[Banco de Dados]
```

---

## Capítulo 1: JavaScript — A Linguagem da Web

### O que é?

JavaScript é uma linguagem de programação que roda principalmente no navegador. Ela dá vida às páginas web — permitindo que elementos mudem, respondam a cliques, digitadas e interações.

### Como funciona?

O navegador executa o JavaScript linha por linha. O código pode reagir a eventos (como um clique), acessar elementos da página (HTML) e alterar o conteúdo ou estilo.

### Como o usuário interage?

Por meio de ações como clicar em botões, digitar em campos de texto, mover o mouse ou rolar a tela. JavaScript permite reagir a tudo isso.

### Qual parte do sistema o JavaScript faz parte?

JavaScript roda no **cliente**, ou seja, no navegador do usuário. Ele é responsável pelo comportamento e interação da interface com o usuário.

### O que é Node?

Node.js é um ambiente que permite executar JavaScript fora do navegador, geralmente em servidores. É como dar superpoderes ao JavaScript para rodar no backend.

### Qual o papel do package.json?

É um arquivo usado no Node.js (e em projetos com ferramentas modernas) que lista as dependências, scripts e configurações do projeto. Ele ajuda a manter o controle do que o projeto precisa para funcionar.

### 🧠 Conceitos Importantes

* **Tipos primitivos:** string, number, boolean, null, undefined, symbol, bigint

  ```js
  const nome = "Mario"; // string
  const idade = 25; // number
  const ativo = true; // boolean
  const nada = null;
  let indefinido;
  ```

* **Variáveis (let, const):**
  Use `const` por padrão e `let` quando precisar reatribuir. Evite `var` por escopo confuso.

  ```js
  const nome = "Luigi";
  let pontos = 100;
  ```

* **Funções (nomeadas, anônimas, arrow):**

  ```js
  function somar(a, b) { return a + b; } // nomeada
  const subtrair = function(a, b) { return a - b; }; // anônima
  const multiplicar = (a, b) => a * b; // arrow
  ```

* **Escopo e Hoisting:**
  Variáveis declaradas com `var` são içadas (hoisting) e podem causar bugs. Prefira `let`/`const` que respeitam escopo de bloco.

* **Promises & async/await:**
  Lida com operações assíncronas (como chamadas de API).

  ```js
  async function buscarDados() {
    const res = await fetch('/api');
    const dados = await res.json();
  }
  ```

* **Objetos e Arrays:**

  ```js
  const pessoa = { nome: "Peach", idade: 20 };
  const frutas = ["maçã", "banana"];
  ```

* **Desestruturação e spread/rest:**

  ```js
  const { nome } = pessoa;
  const novaFruta = [...frutas, "melão"];
  ```

* **Closures:**
  Uma função que “lembra” do escopo onde foi criada.

  ```js
  function saudacao(nome) {
    return () => console.log("Oi " + nome);
  }
  const oiMario = saudacao("Mario");
  oiMario(); // Oi Mario
  ```

* **Event loop e call stack:**
  O JavaScript é single-threaded. O event loop gerencia a execução de tarefas assíncronas (como `setTimeout`) na fila.

### ✅ Boas práticas

* **Use const por padrão, let se precisar reatribuir**
  Garante menos bugs por variáveis sendo reatribuídas sem necessidade.

* **Escreva funções puras e reutilizáveis**
  Funções que não alteram variáveis externas e sempre retornam o mesmo resultado para os mesmos parâmetros.

* **Use === (strict equality)**
  Evita conversões automáticas inesperadas.

  ```js
  1 === "1" // false
  ```

* **Evite variáveis globais**
  Variáveis globais podem ser sobrescritas e causar conflitos. Sempre encapsule seu código.

* **Use try/catch em blocos async/await**
  Para tratar erros de forma segura.

  ```js
  try {
    await buscarDados();
  } catch (err) {
    console.error("Erro ao buscar", err);
  }
  ```

* **Nomeie variáveis e funções de forma descritiva**
  Prefira `obterUsuarios()` a `x()`.

### ❓ FAQ — JavaScript

**1. Qual a diferença entre let, const e var?**

> `const` é constante, `let` permite reatribuição, `var` tem escopo de função e deve ser evitado.

**2. Por que usar === ao invés de ==?**

> Para evitar conversão implícita de tipos e bugs sutis.

**3. Quando usar async/await?**

> Quando for trabalhar com código assíncrono (requisições, delays etc).

**4. O que é o event loop?**

> Um mecanismo do JS que coordena o que roda agora e o que espera (como setTimeout ou promessas).

**5. O que é uma função pura?**

> Uma função que não altera o mundo externo e sempre retorna o mesmo valor para os mesmos argumentos.

### ❓ Questionário — JavaScript

1. Para que serve o `let` em vez de `var`?
2. O que `===` verifica?
3. Dê um exemplo de uma função assíncrona com `await`
4. Como se desestrutura um objeto com nome e idade?
5. O que é closure?

### ✅ Gabarito

1. Para declarar variáveis com escopo de bloco e evitar problemas de hoisting.
2. Verifica igualdade de valor **e tipo**.
3.

```js
async function exemplo() {
  const res = await fetch('/api');
}
```

4.

```js
const { nome, idade } = objeto;
```

5. Uma função que acessa variáveis de seu escopo original mesmo após ser executada fora dele.

---

## Capítulo 2: React — Interfaces como Blocos

### O que é?

React é uma biblioteca JavaScript para construir interfaces de usuário de forma declarativa e reativa. Imagine montar uma interface como se fosse montar peças de LEGO.

### Como funciona?

Você cria pequenos componentes que representam partes da tela. O React atualiza automaticamente o que precisa mudar quando os dados mudam.

### Como o usuário interage?

Através de cliques, digitação e outros eventos em componentes (como botões, formulários etc). O React detecta essas interações e atualiza a interface.

### Qual parte do sistema o React faz parte?

React roda no **cliente**, dentro do navegador, como uma biblioteca de frontend.

### 🧠 Conceitos Importantes

* **Componentes funcionais (function):**
  São funções que retornam JSX. Cada componente é uma parte reutilizável da interface.

  ```jsx
  function Botao() {
    return <button>Clique aqui</button>;
  }
  ```

* **JSX (HTML dentro de JS):**
  É uma extensão da sintaxe do JavaScript que permite escrever HTML dentro do código.

  ```jsx
  const elemento = <h1>Olá, mundo!</h1>;
  ```

* **Hooks (useState, useEffect, useContext, useRef):**
  Funções especiais que permitem usar recursos como estado, efeitos e contexto em componentes.

  ```jsx
  const [contador, setContador] = useState(0);
  useEffect(() => console.log('Montado!'), []);
  ```

* **Props e estado:**
  Props são dados passados para componentes; estado são dados internos controlados pelo componente.

  ```jsx
  function Saudacao({ nome }) {
    return <p>Olá, {nome}!</p>;
  }
  ```

* **Renderização condicional:**
  Exibe elementos com base em condições.

  ```jsx
  {logado ? <p>Bem-vindo!</p> : <p>Faça login</p>}
  ```

* **Chaveamento em listas:**
  Para renderizar listas, cada item deve ter uma chave única.

  ```jsx
  itens.map(item => <li key={item.id}>{item.nome}</li>)
  ```

* **Gerenciamento de contexto:**
  Compartilha dados entre componentes sem passar props manualmente.

  ```jsx
  const TemaContext = React.createContext();
  ```

### ✅ Boas práticas

* **Componentes pequenos e reutilizáveis:**
  Evite componentes gigantes; divida em partes lógicas reutilizáveis.

* **Evitar lógica pesada dentro do render:**
  Faça cálculos fora do retorno JSX.

  ```jsx
  const total = itens.reduce(...);
  return <p>Total: {total}</p>
  ```

* **Nome de componente com letra maiúscula:**
  Componentes devem começar com letra maiúscula.

  ```jsx
  function MeuComponente() {}
  ```

* **Evitar efeitos colaterais fora do useEffect:**
  Chamadas de API ou alterações no DOM devem estar no useEffect.

* **Use key única e estável em listas:**
  Evite usar índices como chave em `.map()`.

* **Controle de estado apenas onde necessário:**
  Não crie estado em todos os componentes; centralize se possível.

### ❓ FAQ — React

**1. O que é um hook?**

> Uma função que permite adicionar recursos como estado ou efeito em componentes funcionais.

**2. Quando usar useEffect?**

> Quando você precisa rodar código ao montar/desmontar o componente ou após alguma alteração no estado ou props.

**3. Posso ter múltiplos useState?**

> Sim! Você pode usar quantos quiser em um componente.

**4. Por que usar keys em listas?**

> Para ajudar o React a identificar quais itens mudaram, foram adicionados ou removidos.

**5. Qual a diferença entre props e estado?**

> Props vêm de fora e não mudam; estado pertence ao componente e pode mudar.

### ❓ Questionário — React

1. O que é JSX?
2. Dê um exemplo de uso do useState.
3. Como evitar efeitos colaterais fora do render?
4. Por que devemos usar chave (key) em listas?
5. O que são props?

### ✅ Gabarito

1. Uma sintaxe que permite escrever HTML dentro do JavaScript.
2. `const [valor, setValor] = useState(0);`
3. Usando o hook `useEffect()`.
4. Para o React identificar quais elementos mudaram na lista.
5. Dados passados de um componente pai para um filho.

---

(... segue com os conceitos importantes, boas práticas, exemplos e questionário de React ...)

---

## Capítulo 3: Angular — O Framework Completo

### O que é?

Angular é um framework completo para desenvolvimento de aplicações web com TypeScript. Ele fornece ferramentas poderosas como roteamento, formulários, serviços e injeção de dependência.

### Como funciona?

Você constrói a aplicação usando componentes, que são ligados por meio de templates, serviços e módulos. O Angular cuida da ligação entre dados e interface.

### Como o usuário interage?

Interage por meio de formulários, botões e inputs ligados via data binding com variáveis do componente.

### Qual parte do sistema o Angular faz parte?

Angular roda no **cliente**, como framework frontend, mas pode se integrar com backends (como PHP ou Node.js).

### 🧠 Conceitos Importantes

* **Módulos, Componentes e Templates:**
  Módulos organizam a aplicação; componentes representam partes da interface; templates definem o HTML com bindings.

  ```ts
  @Component({
    selector: 'app-exemplo',
    template: '<p>Olá Angular!</p>'
  })
  export class ExemploComponent {}
  ```

* **Data Binding:**
  Permite comunicação entre a view (HTML) e a lógica (TypeScript).

  ```html
  {{ nome }} <!-- Interpolação -->
  <input [value]="nome"> <!-- Property Binding -->
  <button (click)="salvar()">Salvar</button> <!-- Event Binding -->
  <input [(ngModel)]="nome"> <!-- Two-way Binding -->
  ```

* **Diretivas:**
  Instruções especiais no HTML para controlar comportamento visual.

  ```html
  <div *ngIf="mostrar">Exibe se verdadeiro</div>
  <li *ngFor="let item of lista">{{ item }}</li>
  ```

* **Services e Injeção de Dependência:**
  Serviços armazenam lógica de negócio e podem ser compartilhados entre componentes via injeção.

  ```ts
  constructor(private meuServico: MeuServico) {}
  ```

* **Routing com RouterModule:**
  Define as rotas da aplicação e qual componente será exibido.

  ```ts
  const routes: Routes = [
    { path: 'home', component: HomeComponent },
  ];
  ```

* **Forms: Template-driven e Reactive Forms:**
  Duas abordagens para criar formulários — a primeira mais simples, a segunda mais controlada.

  ```html
  <form #f="ngForm">
    <input name="email" ngModel>
  </form>
  ```

* **Lifecycle Hooks:**
  Métodos especiais executados em certos momentos do ciclo de vida do componente.

  ```ts
  ngOnInit() { console.log('Iniciado!'); }
  ngOnDestroy() { console.log('Destruído!'); }
  ```

### ✅ Boas práticas

* **Use services para lógica de negócios (não nos componentes):**
  Evita componentes pesados e melhora a manutenção.

* **Use async pipe com observables:**
  Evita o uso manual de `.subscribe()` e previne vazamento de memória.

  ```html
  <p>{{ dados$ | async }}</p>
  ```

* **Organize o projeto em módulos bem definidos:**
  Modularização facilita escalabilidade e organização.

* **Evite lógica nos templates:**
  Mantenha cálculos e filtros no TypeScript, não dentro do HTML.

* **Escreva interfaces para tipagem clara:**
  Melhora a legibilidade e evita erros de tipo em objetos.

  ```ts
  interface Usuario {
    nome: string;
    idade: number;
  }
  ```

* **Nome de arquivos com sufixos adequados:**
  Ex: `home.component.ts`, `auth.service.ts`, etc. Ajuda na identificação dos papéis no projeto.

### ❓ FAQ — Angular

**1. O que é o NgModule?**

> É a unidade de organização do Angular, responsável por agrupar componentes, serviços e outras dependências.

**2. Quando usar template-driven vs reactive forms?**

> Use template-driven para formulários simples e reactive para validações mais complexas e controle total.

**3. Para que serve o async pipe?**

> Para lidar com observables sem precisar fazer `.subscribe()` manualmente.

**4. O que são diretivas estruturais?**

> São diretivas que mudam a estrutura do DOM, como `*ngIf` e `*ngFor`.

**5. O que é injeção de dependência?**

> Um padrão onde os serviços são "injetados" nos componentes sem que eles mesmos criem as instâncias.

### ❓ Questionário — Angular

1. Qual a diferença entre `*ngIf` e `*ngFor`?
2. Como é feita a ligação de um botão ao método `salvar()`?
3. O que é `ngOnInit()`?
4. O que representa o `[(ngModel)]`?
5. Por que evitar lógica dentro do HTML/template?

### ✅ Gabarito

1. `*ngIf` exibe condicionalmente, `*ngFor` itera sobre uma lista.
2. Através de `(click)="salvar()"`.
3. Um lifecycle hook chamado quando o componente é inicializado.
4. Ligação bidirecional entre o valor do input e a variável no TS.
5. Para manter a view limpa e centralizar a lógica no componente. para desenvolvimento de aplicações web com TypeScript. Ele fornece ferramentas poderosas como roteamento, formulários, serviços e injeção de dependência.

---

---

## Capítulo 4: PHP — O Motor por Trás do Servidor

### O que é?

PHP é uma linguagem de programação executada no **servidor** para gerar páginas dinâmicas na web. É como um cozinheiro nos bastidores preparando o prato (HTML) antes de servir ao cliente (navegador).

### Como funciona?

Ao acessar uma URL, o servidor executa scripts PHP que podem acessar bancos de dados, processar formulários e gerar HTML para o navegador. Ele roda antes do navegador exibir qualquer coisa.

### Como o usuário interage?

Indiretamente, através de formulários, logins, envios de dados. O PHP processa essas ações e devolve uma resposta para o usuário.

### Qual parte do sistema o PHP faz parte?

Faz parte do **backend**, ou seja, roda no servidor, lidando com regras de negócio e banco de dados.

### 🧠 Conceitos Importantes

* **Sintaxe básica e tipos:**
  PHP usa `$` para declarar variáveis e suporta tipos como string, int, float, bool.

  ```php
  $nome = "Mario";
  $idade = 25;
  $ativo = true;
  ```

* **Interpolação de strings:**
  Permite incluir variáveis diretamente dentro de strings usando aspas duplas.

  ```php
  echo "Olá, $nome!";
  ```

* **Arrays associativos:**
  Arrays com chaves nomeadas em vez de índices numéricos.

  ```php
  $usuario = ["nome" => "Luigi", "idade" => 30];
  ```

* **Funções e escopo:**
  Funções são blocos reutilizáveis e possuem escopo local.

  ```php
  function saudacao($nome) {
    return "Olá, $nome";
  }
  ```

* **Include/require:**
  Incluem arquivos externos no código atual.

  ```php
  include 'cabecalho.php';
  ```

* **Sessões e cookies:**
  Armazenam dados do usuário entre requisições.

  ```php
  session_start();
  $_SESSION['usuario'] = 'Mario';
  ```

* **PDO para acesso a banco de dados:**
  Uma interface segura e flexível para interagir com bancos de dados.

  ```php
  $pdo = new PDO('mysql:host=localhost;dbname=test', 'root', '');
  $stmt = $pdo->prepare('SELECT * FROM usuarios');
  $stmt->execute();
  ```

* **Orientação a Objetos (OOP):**
  Organização do código em classes e objetos.

  ```php
  class Usuario {
    public $nome;
    function __construct($nome) {
      $this->nome = $nome;
    }
  }
  ```

### ✅ Boas práticas

* **Evite SQL direto: use PDO com prepared statements**
  Previne injeção de SQL.

  ```php
  $stmt = $pdo->prepare('SELECT * FROM usuarios WHERE id = :id');
  $stmt->execute(['id' => 1]);
  ```

* **Não misture HTML e lógica de negócio**
  Separe arquivos PHP da lógica do backend e da visualização.

* **Sanitize inputs com filter\_var, htmlspecialchars, etc**
  Evita falhas de segurança como XSS.

  ```php
  $email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
  ```

* **Evite variáveis globais**
  Prefira variáveis locais ou protegidas dentro de funções ou classes.

* **Use namespaces e autoloading**
  Organização moderna com PSR-4 e Composer.

* **Separe responsabilidades (MVC, por exemplo)**
  Separe arquivos por Modelo (dados), Visão (HTML) e Controle (lógica).

### ❓ FAQ — PHP

**1. Qual a diferença entre include e require?**

> `require` gera erro fatal se o arquivo não for encontrado; `include` gera um aviso.

**2. Por que usar PDO em vez de mysqli ou mysql?**

> PDO é mais seguro, suporta prepared statements e múltiplos bancos.

**3. Para que serve session\_start()?**

> Para iniciar uma sessão e permitir o uso de `$_SESSION`.

**4. O que é orientação a objetos?**

> Um modelo de organizar código baseado em classes e objetos com atributos e métodos.

**5. Como evitar falhas de segurança com inputs?**

> Usando funções de sanitização como `filter_var`, `htmlspecialchars` e prepared statements.

### ❓ Questionário — PHP

1. Como declarar uma variável em PHP?
2. Qual a diferença entre aspas simples e duplas?
3. Para que serve `session_start()`?
4. Dê um exemplo de prepared statement com PDO.
5. Como representar um array associativo?

### ✅ Gabarito

1. Com o símbolo `$`, ex: `$nome = "Mario";`
2. Aspas duplas interpretam variáveis; aspas simples não.
3. Inicia uma sessão para uso de variáveis persistentes.
4.

```php
$stmt = $pdo->prepare('SELECT * FROM usuarios WHERE id = :id');
$stmt->execute(['id' => 1]);
```

5.

```php
$usuario = ["nome" => "Mario", "idade" => 25];
```

PHP é uma linguagem de programação executada no **servidor** para gerar páginas dinâmicas na web.


## 📘 Glossário de Termos Técnicos

**API (Application Programming Interface)**
Conjunto de funções e definições que permitem a comunicação entre sistemas. É como um cardápio de restaurante: você faz um pedido e recebe o prato, sem saber como foi feito.

**Array**
Lista ordenada de valores. Ex: `[1, 2, 3]` ou `['maçã', 'banana']`

**Assíncrono**
Operações que ocorrem em segundo plano, sem travar o restante do programa. Ex: carregar dados da internet.

**Backend**
Parte do sistema que roda no servidor. Responsável por lógica, banco de dados e regras de negócio.

**Bind / Binding**
Ligação entre elementos da interface e valores no código. Ex: exibir o nome do usuário em tempo real.

**Callback**
Função passada como argumento para ser executada depois. Ex: quando algo terminar, chame essa função.

**Classe**
Modelo para criar objetos com propriedades e métodos (em OOP).

**Closure**
Função que lembra do escopo onde foi criada, mesmo quando usada fora dele.

**Componente**
Bloco reutilizável de interface em React/Angular. Ex: botão, card, modal.

**DOM (Document Object Model)**
Representação da estrutura de uma página HTML. JS pode interagir com ele.

**Escopo**
Onde uma variável existe e pode ser acessada (bloco, função, global).

**Event Loop**
Mecanismo que organiza a execução de código assíncrono no JavaScript.

**Framework**
Conjunto de ferramentas para desenvolvimento. Angular é um framework.

**Função Pura**
Função que sempre retorna o mesmo resultado para os mesmos argumentos e não altera nada fora dela.

**Hoisting**
Comportamento onde declarações são "içadas" para o topo do escopo.

**JSON (JavaScript Object Notation)**
Formato leve de troca de dados. Ex: `{ "nome": "Mario" }`

**MVC (Model-View-Controller)**
Padrão que separa dados (Model), interface (View) e lógica (Controller).

**Node.js**
Ambiente que permite rodar JavaScript no servidor.

**OOP (Programação Orientada a Objetos)**
Paradigma baseado em objetos que encapsulam dados e comportamento.

**Package.json**
Arquivo que descreve dependências e scripts de um projeto Node.js.

**Promise**
Objeto que representa uma operação assíncrona. Pode ser resolvida (sucesso) ou rejeitada (erro).

**Props**
Propriedades passadas de um componente pai para um filho no React.

**Renderização Condicional**
Exibição de elementos com base em condições (if/else no JSX).

**Scope**
Contexto onde variáveis e funções são acessíveis.

**SPA (Single Page Application)**
Aplicação web que carrega uma única página e atualiza dinamicamente com JS.

**State (Estado)**
Informação interna de um componente React que pode mudar com o tempo.

**Template**
Estrutura HTML com marcações que será preenchida dinamicamente.

**TypeScript**
Superset do JavaScript com tipagem estática.

**useState, useEffect**
Hooks do React para lidar com estado e efeitos colaterais.

**Variável Global**
Variável acessível de qualquer lugar do código — geralmente deve ser evitada.

---

# Glossário Segmentado por Capítulo
---

## 📘 Capítulo 1: JavaScript

**Assíncrono**
Execução de código que ocorre de forma independente do fluxo principal. Ex: uma chamada de API pode demorar, mas o código continua rodando.

**Array**
Estrutura para armazenar múltiplos valores em uma única variável.

**Callback**
Função passada como argumento para ser executada mais tarde.

**Closure**
Função que "lembra" das variáveis de seu escopo de origem, mesmo fora dele.

**DOM**
Estrutura em árvore que representa o HTML carregado em uma página.

**Event Loop**
Mecanismo que lida com execução de tarefas assíncronas, como timeouts e Promises.

**Função Pura**
Função sem efeitos colaterais, sempre com a mesma saída para os mesmos parâmetros.

**Hoisting**
Comportamento do JavaScript de mover declarações para o topo do escopo atual.

**JSON**
Formato leve de dados baseado em texto, usado para comunicação entre sistemas.

**Promise**
Objeto que representa o eventual resultado de uma operação assíncrona.

**Variável Global**
Variável acessível de qualquer lugar no código — potencialmente perigosa se não for bem gerida.

**Scope (Escopo)**
Contexto onde uma variável é acessível — pode ser global, de bloco ou de função.

**TypeScript**
Superset do JavaScript com tipagem estática, opcional e forte.

---

## ⚛️ Capítulo 2: React

**Componentes**
Unidades reutilizáveis de UI com lógica e visual próprios.

**JSX**
Sintaxe que mistura HTML com JavaScript, usada para criar elementos React.

**Hooks (useState, useEffect, etc.)**
Funções que permitem gerenciar estado e efeitos colaterais em componentes funcionais.

**Props**
Valores passados de um componente pai para seus filhos.

**Renderização Condicional**
Técnica para renderizar elementos de acordo com uma condição booleana.

**State (Estado)**
Dados que afetam a renderização do componente e que podem ser atualizados ao longo do tempo.

**SPA (Single Page Application)**
Aplicação que carrega uma única página HTML e atualiza a interface via JavaScript sem recarregar.

**useState, useEffect**
Hooks nativos do React para lidar com estado e efeitos como requisições ou timers.

---

## 🅰️ Capítulo 3: Angular

**Binding (Data Binding)**
Conexão entre a camada lógica (TS) e a camada de visualização (HTML).

**Componente**
Classe com HTML e CSS associados, que define uma parte da interface.

**Diretivas**
Comandos especiais no HTML Angular (como `*ngIf`, `*ngFor`) que controlam lógica de apresentação.

**Injeção de Dependência**
Padrão que fornece automaticamente instâncias de classes/serviços quando necessário.

**Lifecycle Hooks**
Métodos executados em fases do ciclo de vida do componente (`ngOnInit`, `ngOnDestroy`, etc.).

**Módulo**
Grupo de funcionalidades organizadas logicamente em um arquivo ou conjunto de arquivos (`AppModule`).

**Reactive Forms**
Abordagem baseada em modelo para lidar com formulários e validações no Angular.

**Routing (RouterModule)**
Mecanismo para navegação entre páginas/componentes com base na URL.

---

## 🐘 Capítulo 4: PHP

**Backend**
Parte do sistema que roda no servidor, processa lógica, acessa banco de dados e envia respostas.

**Classe / Orientação a Objetos (OOP)**
Organização de código usando classes, objetos, atributos e métodos.

**Interpolação de Strings**
Inserção de variáveis dentro de uma string usando aspas duplas.

**PDO (PHP Data Objects)**
Interface segura para acessar banco de dados usando prepared statements.

**Prepared Statement**
Forma segura de executar queries SQL com parâmetros, evitando SQL injection.

**Sanitização**
Limpeza de dados de entrada para evitar falhas de segurança como XSS e injeções.

**Session**
Recurso usado para manter dados persistentes entre diferentes páginas (ex: usuário logado).

**Superglobais**
Variáveis pré-definidas em PHP como `$_POST`, `$_GET`, `$_SESSION`.

**Template / View**
Parte da aplicação responsável por exibir dados na tela — geralmente arquivos HTML com marcações PHP.

---

