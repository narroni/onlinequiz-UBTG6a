const questions = {
  html: {
    title: "Kuizi HTML",
    questions: [
      {
        question: "Cili tag perdoret per titullin kryesor me te madh ne HTML?",
        options: ["<h6>", "<p>", "<h1>", "<title>"],
        correct: 2
      },
      {
        question: "Cili element HTML perdoret per te shkruar nje paragraf teksti?",
        options: ["<p>", "<pg>", "<text>", "<para>"],
        correct: 0
      },
      {
        question: "Cili tag dhe atribut perdoren per te krijuar nje link ne HTML?",
        options: ["<link src>", "<a href>", "<a src>", "<url href>"],
        correct: 1
      },
      {
        question: "Cili atribut i tag-ut <img> tregon rrugen e imazhit qe duhet te shfaqet?",
        options: ["href", "link", "alt", "src"],
        correct: 3
      },
      {
        question: "Cili tag perdoret per te krijuar nje liste te parenditur (me pika) ne HTML?",
        options: ["<ol>", "<ul>", "<li>", "<list>"],
        correct: 1
      },
      {
        question: "Cila pjese e dokumentit HTML permban titullin e faqes dhe lidhjet me fajllat CSS?",
        options: ["<body>", "<header>", "<head>", "<meta>"],
        correct: 2
      },
      {
        question: "Ku vendoset permbajtja qe shihet direkt nga perdoruesi ne shfletues?",
        options: [
          "Brenda tag-ut <body>",
          "Brenda tag-ut <head>",
          "Brenda tag-ut <title>",
          "Brenda tag-ut <style>"
        ],
        correct: 0
      },
      {
        question: "Cili element semantik i HTML5 perdoret per menune kryesore te navigimit?",
        options: ["<section>", "<aside>", "<menu-bar>", "<nav>"],
        correct: 3
      },
      {
        question: "Cila vlere e atributit type ne <input> i fsheh karakteret qe shkruan perdoruesi?",
        options: [
          "type=\"hidden\"",
          "type=\"secret\"",
          "type=\"password\"",
          "type=\"text\""
        ],
        correct: 2
      },
      {
        question: "Cili tag perdoret brenda <ul> ose <ol> per te shtuar nje element te listes?",
        options: ["<item>", "<li>", "<tr>", "<dd>"],
        correct: 1
      }
    ]
  },
  java: {
    title: "Kuizi Java",
    questions: [
      {
        question: "Cila fjale kyce perdoret ne Java per te deklaruar nje klase?",
        options: ["function", "class", "struct", "object"],
        correct: 1
      },
      {
        question: "Si quhet metoda kryesore nga e cila fillon ekzekutimi i nje programi ne Java?",
        options: ["start()", "run()", "init()", "main()"],
        correct: 3
      },
      {
        question: "Me cilin simbol perfundon zakonisht nje rresht udhezimi (statement) ne Java?",
        options: [";", ":", ".", ","],
        correct: 0
      },
      {
        question: "Cila komande shfaq tekst ne ekran dhe kalon ne rresht te ri ne Java?",
        options: ["console.log()", "print.line()", "System.out.println()", "echo()"],
        correct: 2
      },
      {
        question: "Cili tip te dhenash perdoret ne Java per te ruajtur nje numer te plote?",
        options: ["double", "int", "String", "char"],
        correct: 1
      },
      {
        question: "Cili tip perdoret ne Java per te ruajtur nje tekst, si psh. \"Pershendetje\"?",
        options: ["int", "boolean", "float", "String"],
        correct: 3
      },
      {
        question: "Cilat vlera mund t'i marre nje variabel e tipit boolean ne Java?",
        options: ["true ose false", "0 ose 1", "\"po\" ose \"jo\"", "Vetem numra pozitive"],
        correct: 0
      },
      {
        question: "Cili simbol perdoret per te shkruar nje koment te vetem (nje rresht) ne Java?",
        options: ["<!-- -->", "#", "//", "**"],
        correct: 2
      },
      {
        question: "Cili operator perdoret ne Java per te krahasuar nese dy numra jane te barabarte?",
        options: ["=", "==", "!=", "equals"],
        correct: 1
      },
      {
        question: "Cfare rezultati jep shprehja 7 / 2 ne Java kur te dy numrat jane te tipit int?",
        options: ["3.5", "4", "3", "2"],
        correct: 2
      }
    ]
  }
};

