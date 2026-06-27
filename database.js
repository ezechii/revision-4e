// Base de données éducative pour le site de révisions 4ème (Passage en 3ème)
const database = {
  "français": {
    icon: "📚",
    colorClass: "french",
    chapters: [
      {
        id: "fr-ch1",
        title: "1. Classes & Fonctions de Mots",
        videoUrl: "https://www.youtube.com/embed/g92zG_2tO1A",
        videoKeypoints: [
          "La classe grammaticale (nature) d'un mot correspond à son identité fixe (ex: nom, verbe, adjectif).",
          "La fonction d'un mot représente son rôle grammatical dans la phrase (ex: sujet, COD, COI, attribut).",
          "Les mots variables s'accordent en genre et en nombre, tandis que les mots invariables ne changent jamais."
        ],
        memo: `<h3>Les Classes de Mots (Nature)</h3>
<p>La classe grammaticale d'un mot correspond à son identité, elle ne change jamais (on la trouve dans le dictionnaire).</p>
<ul>
  <li><strong>Les mots variables</strong> :
    <ul>
      <li>Les noms (ex: <span class="interactive-formula">chat</span>, liberté).</li>
      <li>Les déterminants (ex: <span class="interactive-formula">un</span>, ce, mon).</li>
      <li>Les adjectifs (ex: <span class="interactive-formula">grand</span>, bleu).</li>
      <li>Les verbes (ex: <span class="interactive-formula">courir</span>, être).</li>
      <li>Les pronoms (ex: <span class="interactive-formula">il</span>, le mien, qui).</li>
    </ul>
  </li>
  <li><strong>Les mots invariables</strong> :
    <ul>
      <li>Les adverbes (ex: <span class="interactive-formula">demain</span>, très, lentement).</li>
      <li>Les prépositions (ex: <span class="interactive-formula">à</span>, dans, par, pour, sur).</li>
      <li>Les conjonctions de coordination (ex: <span class="interactive-formula">mais</span>, ou, et, donc, or, ni, car).</li>
      <li>Les conjonctions de subordination (ex: <span class="interactive-formula">que</span>, parce que, quand).</li>
    </ul>
  </li>
</ul>
<h3>Les Fonctions de Mots</h3>
<p>C'est le rôle du mot ou du groupe de mots dans la phrase. La fonction dépend du contexte de la phrase.</p>
<ul>
  <li><strong>Le Sujet</strong> : fait l'action du verbe. (Ex: Le <span class="interactive-formula">chat</span> mange. <div class="interactive-example-box">Ici, 'chat' est le sujet du verbe mange.</div>)</li>
  <li><strong>Le COD</strong> (Complément d'Objet Direct) : répond à la question 'qui ?' ou 'quoi ?' posée directement après le verbe. (Ex: Il lit un <span class="interactive-formula">livre</span>. <div class="interactive-example-box">Il lit quoi ? 'un livre'. C'est le COD.</div>)</li>
  <li><strong>Le COI</strong> (Complément d'Objet Indirect) : répond à la question 'à qui/quoi ?' ou 'de qui/quoi ?' introduite par une préposition. (Ex: Il parle <span class="interactive-formula">à son ami</span>. <div class="interactive-example-box">Il parle à qui ? 'à son ami'. C'est le COI.</div>)</li>
  <li><strong>L'Attribut du Sujet</strong> : exprime une caractéristique du sujet par l'intermédiaire d'un verbe d'état (être, sembler, paraître...). (Ex: Ce garçon est <span class="interactive-formula">intelligent</span>. <div class="interactive-example-box">L'adjectif 'intelligent' qualifie le sujet 'Ce garçon' après le verbe d'état 'est'. C'est un attribut du sujet.</div>)</li>
</ul>`,
        flashcards: [
          { question: "Quelle est la différence entre classe grammaticale et fonction ?", answer: "La classe grammaticale est la nature fixe d'un mot (ex: nom). La fonction est son rôle dans une phrase (ex: sujet), qui peut changer selon le contexte." },
          { question: "Cite les conjonctions de coordination.", answer: "Mais, ou, et, donc, or, ni, car (moyen mnémotechnique : 'Mais où est donc Ornicar ?')." },
          { question: "Comment trouve-t-on un COD ?", answer: "On pose la question 'qui ?' ou 'quoi ?' directement après le verbe (ex: Le chat mange quoi ? La souris)." },
          { question: "Quelle est la classe grammaticale du mot 'rapidement' ?", answer: "C'est un adverbe (mot invariable qui modifie le sens d'un verbe ou d'un adjectif)." },
          { question: "Quelle est la fonction du groupe souligné : 'Il téléphone [à sa sœur]' ?", answer: "C'est un COI (Complément d'Objet Indirect), car on pose la question : 'Il téléphone à qui ?'." }
        ],
        quiz: [
          { question: "Dans 'Le petit chat dort', quelle est la classe grammaticale de 'petit' ?", choices: ["Nom", "Adjectif", "Verbe", "Adverbe"], answerIndex: 1, explanation: "'petit' qualifie le nom 'chat', c'est donc un adjectif qualificatif." },
          { question: "Quelle question pose-t-on pour trouver le COD ?", choices: ["Où ?", "À qui ?", "Qui ? ou Quoi ?", "Comment ?"], answerIndex: 2, explanation: "On pose la question 'sujet + verbe + qui/quoi ?' pour identifier le Complément d'Objet Direct." },
          { question: "Dans 'Elle écrit à sa mère', quelle est la fonction de 'à sa mère' ?", choices: ["Sujet", "COD", "COI", "Complément circonstanciel"], answerIndex: 2, explanation: "Le groupe répond à la question 'écrire à qui ?', c'est donc un COI." },
          { question: "Lequel de ces mots est invariable ?", choices: ["Fleur", "Grand", "Toujours", "Courir"], answerIndex: 2, explanation: "'Toujours' est un adverbe, sa forme ne varie jamais." },
          { question: "Dans 'La pluie tombe', quelle est la fonction de 'La pluie' ?", choices: ["COD", "COI", "Sujet", "Attribut"], answerIndex: 2, explanation: "'La pluie' réalise l'action du verbe tomber, c'est le sujet." }
        ]
      },
      {
        id: "fr-ch2",
        title: "2. La Phrase Complexe",
        videoUrl: "https://www.youtube.com/embed/N-0-D8w94w4",
        videoKeypoints: [
          "Une phrase complexe contient au moins deux verbes conjugués, donc deux propositions ou plus.",
          "Les propositions peuvent être indépendantes (juxtaposées ou coordonnées) ou dépendantes (principale et subordonnée).",
          "La proposition subordonnée relative complète un nom antécédent, tandis que la conjonctive complétive complète un verbe."
        ],
        memo: `<h3>La Phrase Simple vs Phrase Complexe</h3>
<p>Une phrase simple contient un seul verbe conjugué (une seule proposition), tandis qu'une <strong>phrase complexe</strong> contient au moins deux verbes conjugués (plusieurs propositions).</p>

<h3>Les 3 Relations entre Propositions</h3>
<ul>
  <li><strong>La Juxtaposition</strong> : Les propositions sont séparées par un signe de ponctuation faible (virgule, point-virgule, deux-points).
    <div class="interactive-example-box">
      Exemple : La nuit tombe, <span class="interactive-formula">les étoiles brillent</span>. Ici, deux propositions indépendantes sont juxtaposées par une virgule.
    </div>
  </li>
  <li><strong>La Coordination</strong> : Les propositions sont reliées par une conjonction de coordination (mais, ou, et, donc, or, ni, car) ou un adverbe de liaison (puis, cependant, alors).
    <div class="interactive-example-box">
      Exemple : Il a faim <span class="interactive-formula">car il n'a pas déjeuné</span>. Les deux propositions sont coordonnées par la conjonction 'car'.
    </div>
  </li>
  <li><strong>La Subordination</strong> : Une proposition subordonnée dépend d'une proposition principale et ne peut pas exister seule. Elle est introduite par :
    <ul>
      <li>Un pronom relatif (qui, que, dont, où...) : c'est une <strong>subordonnée relative</strong> (elle complète un nom).
        <div class="interactive-example-box">
          Exemple : Le livre <span class="interactive-formula">que tu m'as offert</span> est passionnant. 'que tu m'as offert' est une subordonnée relative complétant le nom 'livre'.
        </div>
      </li>
      <li>Une conjonction de subordination (que, parce que, bien que...) : c'est une <strong>subordonnée conjonctive</strong> (souvent complément d'objet ou circonstancielle).
        <div class="interactive-example-box">
          Exemple : Je pense <span class="interactive-formula">que tu vas réussir</span>. 'que tu vas réussir' est une subordonnée conjonctive complétive, COD de 'pense'.
        </div>
      </li>
    </ul>
  </li>
</ul>`,
        flashcards: [
          { question: "Qu'est-ce qu'une phrase complexe ?", answer: "C'est une phrase qui contient au moins deux verbes conjugués, donc deux propositions ou plus." },
          { question: "Comment relie-t-on deux propositions juxtaposées ?", answer: "Par un signe de ponctuation : une virgule, un point-virgule ou deux-points." },
          { question: "Quels mots relient deux propositions coordonnées ?", answer: "Une conjonction de coordination (mais, ou, et, donc, or, ni, car) ou un adverbe de liaison (puis, cependant...)." },
          { question: "Par quoi est introduite une proposition subordonnée relative ?", answer: "Par un pronom relatif (qui, que, quoi, dont, où, lequel...) et elle complète un nom antécédent." },
          { question: "Quelle est la nature de la proposition soulignée : 'Je veux [que tu viennes]' ?", answer: "C'est une proposition subordonnée conjonctive complétive (introduite par 'que', elle complète le verbe 'veux')." }
        ],
        quiz: [
          { question: "Combien de propositions contient la phrase : 'Quand le chat dort, les souris dansent sur la table' ?", choices: ["Une seule", "Deux", "Trois", "Aucune"], answerIndex: 1, explanation: "Il y a deux verbes conjugués ('dort' et 'dansent'), donc deux propositions." },
          { question: "Dans 'Elle travaille ; son frère joue', comment les propositions sont-elles reliées ?", choices: ["Par coordination", "Par subordination", "Par juxtaposition", "Elles ne sont pas reliées"], answerIndex: 2, explanation: "Le point-virgule sépare les propositions, il s'agit donc d'une juxtaposition." },
          { question: "Trouvez la phrase coordonnée.", choices: ["Je viendrai quand tu m'appelleras.", "Il fait beau, nous sortons.", "Le vent souffle et la pluie tombe.", "Le chien que j'ai vu aboie."], answerIndex: 2, explanation: "La conjonction de coordination 'et' relie les deux propositions." },
          { question: "Quelle est la fonction de la subordonnée relative ?", choices: ["Sujet du verbe principal", "Complément du nom antécédent", "Complément circonstanciel de temps", "COD du verbe principal"], answerIndex: 1, explanation: "La relative apporte des précisions sur un nom (l'antécédent), elle a donc pour fonction complément du nom." },
          { question: "Quelle est la nature de la proposition : 'Le garçon dont tu m'as parlé est arrivé' ?", choices: ["Subordonnée relative", "Subordonnée conjonctive complétive", "Indépendante coordonnée", "Subordonnée circonstancielle"], answerIndex: 0, explanation: "Introduite par le pronom relatif 'dont' qui complète le nom 'garçon', c'est une subordonnée relative." }
        ]
      },
      {
        id: "fr-ch3",
        title: "3. Les Temps du Récit",
        videoUrl: "https://www.youtube.com/embed/9BqL9vUom4Q",
        videoKeypoints: [
          "L'imparfait exprime des actions de second plan, des habitudes ou des descriptions dans le passé.",
          "Le passé simple exprime des actions uniques, brèves et soudaines qui font progresser l'intrigue.",
          "Les terminaisons de l'imparfait sont identiques pour tous les verbes (-ais, -ais, -ait, -ions, -iez, -aient)."
        ],
        memo: `<h3>L'Imparfait de l'Indicatif</h3>
<p>L'imparfait s'utilise pour les actions de second plan, les descriptions, les habitudes ou les actions répétées dans le passé.</p>
<ul>
  <li><strong>Terminaisons uniques</strong> pour tous les groupes : <span class="interactive-formula">-ais, -ais, -ait, -ions, -iez, -aient</span>.</li>
  <li><strong>Valeurs principales</strong> :
    <ul>
      <li><strong>La description</strong> (Ex: Le ciel <span class="interactive-formula">était</span> sombre. <div class="interactive-example-box">Décrit l'état du ciel dans le passé.</div>)</li>
      <li><strong>L'habitude</strong> (Ex: Chaque matin, il <span class="interactive-formula">lisait</span>. <div class="interactive-example-box">Action répétée dans le passé.</div>)</li>
    </ul>
  </li>
</ul>
<h3>Le Passé Simple de l'Indicatif</h3>
<p>Le passé simple s'utilise pour les actions de premier plan, soudaines, délimitées dans le temps ou successives dans le passé.</p>
<ul>
  <li><strong>Terminaisons complexes</strong> :
    <ul>
      <li>1er groupe (en -er) : <span class="interactive-formula">-ai, -as, -a, -âmes, -âtes, -èrent</span>.</li>
      <li>2e et 3e groupes (en -ir) : <span class="interactive-formula">-is, -is, -it, -îmes, -îtes, -irent</span>.</li>
      <li>Certains verbes du 3e groupe : <span class="interactive-formula">-us, -us, -ut, -ûmes, -ûtes, -urent</span> (ex: vouloir -> voulus).</li>
      <li>Verbes venir/tenir et dérivés : <span class="interactive-formula">-ins, -ins, -int, -înmes, -întes, -inrent</span>.</li>
    </ul>
  </li>
  <li><strong>Valeurs principales</strong> :
    <ul>
      <li><strong>L'action soudaine</strong> (Ex: Soudain, un cri <span class="interactive-formula">retentit</span>. <div class="interactive-example-box">Action brève et soudaine qui coupe l'arrière-plan.</div>)</li>
      <li><strong>La succession d'actions</strong> (Ex: Il <span class="interactive-formula">prit</span> son sac et <span class="interactive-formula">partit</span>. <div class="interactive-example-box">Actions successives et achevées du récit.</div>)</li>
    </ul>
  </li>
</ul>`,
        flashcards: [
          { question: "Quand utilise-t-on principalement l'imparfait dans un récit ?", answer: "Pour le second plan, le décor, les descriptions, les actions habituelles ou inachevées dans le passé." },
          { question: "Quand utilise-t-on le passé simple dans un récit ?", answer: "Pour le premier plan, les actions soudaines, uniques, achevées ou successives qui font avancer l'histoire." },
          { question: "Quelles sont les terminaisons de l'imparfait ?", answer: "-ais, -ais, -ait, -ions, -iez, -aient (les mêmes pour tous les verbes)." },
          { question: "Conjugue le verbe 'prendre' à la 3e personne du singulier au passé simple.", answer: "Il prit." },
          { question: "Conjugue le verbe 'manger' à la 1re personne du pluriel au passé simple.", answer: "Nous mangeâmes (ne pas oublier l'accent circonflexe sur le a)." }
        ],
        quiz: [
          { question: "Dans 'Le vent soufflait quand la porte claqua', quel verbe exprime l'arrière-plan ?", choices: ["soufflait (imparfait)", "claqua (passé simple)", "les deux", "aucun des deux"], answerIndex: 0, explanation: "L'imparfait 'soufflait' décrit l'arrière-plan météorologique, tandis que l'action soudaine est au passé simple ('claqua')." },
          { question: "Quelle est la terminaison de la 3e personne du pluriel du passé simple pour les verbes en -er ?", choices: ["-aient", "-irent", "-èrent", "-urent"], answerIndex: 2, explanation: "Pour les verbes du 1er groupe comme 'chanter', on dit 'ils chantèrent'." },
          { question: "Conjuguez 'avoir' au passé simple à la 3e personne du singulier.", choices: ["Il avait", "Il eut", "Il aût", "Il out"], answerIndex: 1, explanation: "Le passé simple du verbe avoir fait 'j'eus, tu eus, il eut...'" },
          { question: "Quelle valeur a l'imparfait dans : 'Tous les soirs, il lisait un livre' ?", choices: ["Action soudaine", "Description", "Habitude", "Action future"], answerIndex: 2, explanation: "'Tous les soirs' indique une répétition régulière, c'est l'imparfait d'habitude." },
          { question: "Quelle est la forme correcte de 'nous faire' au passé simple ?", choices: ["nous faisames", "nous fîmes", "nous fûmes", "nous ferons"], answerIndex: 1, explanation: "Le verbe faire au passé simple se conjugue : je fis, tu fis, il fit, nous fîmes..." }
        ]
      },
      {
        id: "fr-ch4",
        title: "4. L'Accord du Participe Passé",
        videoUrl: "https://www.youtube.com/embed/5T5z4oMplkE",
        videoKeypoints: [
          "Le participe passé employé avec l'auxiliaire être s'accorde toujours avec le sujet.",
          "Le participe passé employé avec l'auxiliaire avoir s'accorde avec le COD si et seulement si celui-ci est placé avant le verbe.",
          "Employé sans auxiliaire, le participe passé s'accorde comme un simple adjectif qualificatif."
        ],
        memo: `<h3>Avec l'Auxiliaire ÊTRE</h3>
<p>Le participe passé employé avec l'auxiliaire <strong>être</strong> s'accorde en genre (masculin/féminin) et en nombre (singulier/pluriel) avec le sujet du verbe.</p>
<ul>
  <li>Exemple : Elles sont <span class="interactive-formula">parties</span>. <div class="interactive-example-box">Le sujet 'Elles' est féminin pluriel, donc on ajoute 'es' à 'parti'.</div></li>
</ul>
<h3>Avec l'Auxiliaire AVOIR</h3>
<p>Le participe passé employé avec l'auxiliaire <strong>avoir</strong> ne s'accorde jamais avec le sujet.</p>
<p>Il s'accorde uniquement si le <strong>COD</strong> (Complément d'Objet Direct) est placé <strong>avant</strong> le verbe. Dans ce cas, il s'accorde en genre et en nombre avec ce COD.</p>
<ul>
  <li>Exemple sans accord : Ils ont <span class="interactive-formula">mangé</span> des pommes. <div class="interactive-example-box">Le COD 'des pommes' est placé après le verbe. Pas d'accord.</div></li>
  <li>Exemple avec accord : Les pommes qu'ils ont <span class="interactive-formula">mangées</span> étaient délicieuses. <div class="interactive-example-box">Le pronom relatif 'qu'' représente le COD 'Les pommes' placé avant le verbe. On accorde donc au féminin pluriel ('mangées').</div></li>
</ul>
<h3>Sans Auxiliaire (Employé comme Adjectif)</h3>
<p>Employé seul, le participe passé fonctionne comme un adjectif qualificatif et s'accorde avec le nom qu'il qualifie.</p>
<ul>
  <li>Exemple : Une lettre <span class="interactive-formula">écrite</span>. <div class="interactive-example-box">Le nom 'lettre' est féminin singulier, donc 'écrite' prend un 'e'.</div></li>
</ul>`,
        flashcards: [
          { question: "Comment s'accorde le participe passé employé avec l'auxiliaire 'être' ?", answer: "Il s'accorde toujours en genre (féminin/masculin) et en nombre (singulier/pluriel) avec le sujet du verbe." },
          { question: "Quelle est la règle générale d'accord du participe passé avec l'auxiliaire 'avoir' ?", answer: "Il ne s'accorde jamais avec le sujet, mais il s'accorde en genre et en nombre avec le COD s'il est placé avant le verbe." },
          { question: "Dans 'Elle a écrit des lettres', le participe passé doit-il s'accorder ?", answer: "Non, il reste invariable ('écrit') car le COD 'des lettres' est placé après le verbe." },
          { question: "Dans 'Les lettres qu'elle a écrit...', comment écrit-on le participe passé ?", answer: "'écrites' car le COD représenté par 'qu'' (les lettres, féminin pluriel) est placé avant le verbe." },
          { question: "Comment s'accorde un participe passé employé sans auxiliaire ?", answer: "Il s'accorde comme un simple adjectif avec le nom auquel il se rapporte (ex: des fleurs fanées)." }
        ],
        quiz: [
          { question: "Choisissez la phrase correctement orthographiée :", choices: ["Elles sont arrivés en retard.", "Elles sont arrivées en retard.", "Elles sont arrivé en retard.", "Elles ont arrivées en retard."], answerIndex: 1, explanation: "Avec l'auxiliaire 'être', le participe passé s'accorde avec le sujet 'Elles' (féminin pluriel)." },
          { question: "Complétez : 'Cette chanson, je l'ai ... hier.'", choices: ["entendu", "entendue", "entendus", "entendues"], answerIndex: 1, explanation: "Le COD est le pronom 'l'' placé avant le verbe, il remplace 'Cette chanson' (féminin singulier). Donc accord au féminin singulier." },
          { question: "Complétez : 'Ils ont ... leurs devoirs.'", choices: ["fini", "finis", "finie", "finies"], answerIndex: 0, explanation: "Le COD 'leurs devoirs' est après le verbe. Avec l'auxiliaire avoir, il n'y a pas d'accord dans ce cas." },
          { question: "Choisissez la bonne orthographe : 'Les clés ont été ...'", choices: ["perdu", "perdus", "perdue", "perdues"], answerIndex: 3, explanation: "Ici c'est la voix passive avec l'auxiliaire 'être', le participe s'accorde avec le sujet 'Les clés' (féminin pluriel)." },
          { question: "Dans 'Des fenêtres ... par le vent', comment s'accorde 'ouvrir' (sans auxiliaire) ?", choices: ["ouvrir", "ouvert", "ouverte", "ouvertes"], answerIndex: 3, explanation: "Sans auxiliaire, le participe s'accorde comme un adjectif avec le nom 'fenêtres' (féminin pluriel)." }
        ]
      },
      {
        id: "fr-ch5",
        title: "5. Dire l'Amour & Poésie Lyrique",
        videoUrl: "https://www.youtube.com/embed/e_qKxXn_6kE",
        videoKeypoints: [
          "Le lyrisme est l'expression poétique de sentiments personnels et intimes tels que l'amour ou la mélancolie.",
          "La musicalité du vers (rimes, rythmes, allitérations) est essentielle pour traduire le trouble intérieur du poète.",
          "Les métaphores et les comparaisons sont fréquemment utilisées pour associer le sentiment à la nature ou au feu."
        ],
        memo: `<h3>Qu'est-ce que le Lyrisme ?</h3>
<p>Le mot <strong>lyrisme</strong> vient de la lyre, l'instrument de musique d'Orphée dans la mythologie grecque. C'est un registre littéraire dans lequel l'auteur exprime de manière personnelle ses sentiments intimes : l'amour, la nostalgie, le regret, la peur de la mort ou l'extase devant la nature.</p>

<h3>Les Caractéristiques de la Poésie Lyrique</h3>
<ul>
  <li><strong>Le 'Je' lyrique</strong> : L'auteur parle à la première personne, créant une impression de confidence directe.</li>
  <li><strong>Le rythme et la musicalité</strong> : L'utilisation de vers réguliers (alexandrins, décasyllabes), de rimes et d'allitérations/assonances pour imiter la musique.</li>
  <li><strong>Le champ lexical des émotions</strong> : L'amour, la souffrance, le cœur, le temps qui passe.
    <div class="interactive-example-box">
      Exemple : Ronsard écrit : <span class="interactive-formula">« Cueillez dès aujourd'hui les roses de la vie »</span>. <div class="interactive-example-box">La rose est ici une métaphore de la jeunesse et de la beauté éphémère.</div>
    </div>
  </li>
</ul>

<h3>Les Figures de Style Clés</h3>
<ul>
  <li><strong>La Comparaison</strong> : Rapproche deux éléments avec un mot outil (comme, tel que...).</li>
  <li><strong>La Métaphore</strong> : Rapproche deux éléments directement, sans mot outil.
    <div class="interactive-example-box">
      Exemple : <span class="interactive-formula">« Cet amour est un feu »</span>. <div class="interactive-example-box">Ici, l'amour est directement assimilé au feu pour exprimer sa passion dévorante.</div>
    </div>
  </li>
  <li><strong>L'Hyperbole</strong> : Exagération pour amplifier le sentiment. (Ex: mourir d'amour).</li>
</ul>`,
        flashcards: [
          { question: "D'où vient le mot 'lyrisme' ?", answer: "De la lyre, instrument de musique d'Orphée qui accompagnait le chant des poètes dans l'Antiquité." },
          { question: "Quels sont les thèmes privilégiés de la poésie lyrique ?", answer: "Les sentiments personnels et intimes comme l'amour, la fuite du temps, la nostalgie, la tristesse et la nature." },
          { question: "Quelle figure de style compare deux éléments à l'aide d'un mot-outil comme 'comme' ou 'tel que' ?", answer: "La comparaison." },
          { question: "Qu'est-ce qu'une métaphore ?", answer: "Une figure de style qui compare deux éléments directement, sans mot de comparaison (ex: 'Cette femme est une fleur')." },
          { question: "Qu'est-ce que le topos littéraire du 'carpe diem' ?", answer: "Une invitation poétique à profiter du jour présent et de la jeunesse avant que le temps ne passe (ex: cueillir la rose de la vie)." }
        ],
        quiz: [
          { question: "Dans quel but un poète lyrique utilise-t-il principalement le pronom 'je' ?", choices: ["Pour parler d'histoire générale", "Pour exprimer ses sentiments intimes", "Pour donner des ordres au lecteur", "Pour faire de la description scientifique"], answerIndex: 1, explanation: "Le 'je' permet d'ancrer le texte dans la confidence et l'expression personnelle des émotions." },
          { question: "Dans 'Tes yeux sont des étoiles', quelle figure de style est utilisée ?", choices: ["Une comparaison", "Une métaphore", "Une personnification", "Une hyperbole"], answerIndex: 1, explanation: "Il s'agit d'une comparaison directe sans mot-outil, c'est donc une métaphore." },
          { question: "Quel poète de la Pléiade est célèbre pour ses poèmes d'amour comme 'Mignonne, allons voir si la rose' ?", choices: ["Arthur Rimbaud", "Victor Hugo", "Pierre de Ronsard", "Charles Baudelaire"], answerIndex: 2, explanation: "Pierre de Ronsard est le grand poète lyrique de la Renaissance en France." },
          { question: "Que symbolise souvent la fleur (la rose) en poésie lyrique ?", choices: ["La force et le pouvoir", "La beauté éphémère et la jeunesse", "La jalousie et la colère", "L'immortalité"], answerIndex: 1, explanation: "La rose fleurit et se fane rapidement, ce qui rappelle la brièveté de la vie humaine et de la beauté." },
          { question: "Qu'est-ce qu'une allitération ?", choices: ["La répétition d'un même son voyelle", "La répétition d'un même son consonne", "La fin d'un vers", "Une figure d'exagération"], answerIndex: 1, explanation: "L'allitération est la répétition harmonieuse d'un son consonne pour créer une musicalité." }
        ]
      },
      {
        id: "fr-ch6",
        title: "6. Le Réalisme & le Fantastique",
        videoUrl: "https://www.youtube.com/embed/4x7y8Q1wBsg",
        videoKeypoints: [
          "Le réalisme peint la société du XIXe siècle de façon objective, sans l'idéaliser.",
          "Le fantastique repose sur l'hésitation entre une explication rationnelle et une explication surnaturelle.",
          "Guy de Maupassant est un maître incontournable de ces deux courants littéraires opposés."
        ],
        memo: `<h3>Le Réalisme (XIXe siècle)</h3>
<p>Le réalisme est un mouvement littéraire et artistique qui cherche à représenter la réalité telle qu'elle est, sans l'idéaliser.</p>
<ul>
  <li><strong>Objectifs</strong> : Peindre la société contemporaine, décrire les classes populaires (ouvriers, paysans) et bourgeoises, dénoncer les injustices.</li>
  <li><strong>Procédés</strong> : Descriptions précises et documentées, utilisation du vocabulaire technique, ancrage dans des lieux réels.</li>
  <li><strong>Auteurs clés</strong> : Guy de Maupassant, Gustave Flaubert, Émile Zola. (Ex: Le roman <span class="interactive-formula">Bel-Ami</span> de Maupassant. <div class="interactive-example-box">Illustre l'ascension sociale sans scrupules dans la société parisienne du XIXe.</div>)</li>
</ul>
<h3>Le Fantastique (XIXe siècle)</h3>
<p>Le fantastique naît de l'intrusion du mystère ou du surnaturel dans un cadre quotidien et réaliste.</p>
<ul>
  <li><strong>Le doute fantastique</strong> : Le lecteur et le personnage hésitent entre une explication rationnelle (folie, rêve, illusion) et irrationnelle (magie, fantômes, démons).</li>
  <li><strong>Procédés</strong> : Emploi de la première personne (je) pour accentuer le trouble, champ lexical de la peur et de la folie, ellipses et fins ouvertes.</li>
  <li><strong>Œuvre clé</strong> : <span class="interactive-formula">Le Horla</span> de Maupassant. <div class="interactive-example-box">Le narrateur doute de sa raison face à une présence invisible chez lui.</div></li>
</ul>`,
        flashcards: [
          { question: "Qu'est-ce que le réalisme en littérature ?", answer: "Un mouvement du XIXe siècle visant à décrire fidèlement la société, la vie quotidienne et les classes sociales sans les idéaliser." },
          { question: "Quelle est la caractéristique essentielle du fantastique ?", answer: "L'intrusion d'un événement inexplicable ou surnaturel dans un monde réel et quotidien, créant le doute et la peur." },
          { question: "En quoi le fantastique se distingue-t-on du merveilleux ?", answer: "Dans le fantastique, le surnaturel inquiète et fait douter (ex: fantômes), tandis que dans le merveilleux, il est accepté comme naturel (ex: contes de fées, magie)." },
          { question: "Cite une œuvre fantastique célèbre de Guy de Maupassant.", answer: "'Le Horla' (l'histoire d'un homme hanté par un être invisible)." },
          { question: "Quel procédé d'écriture est souvent utilisé dans les récits fantastiques pour impliquer le lecteur ?", answer: "L'utilisation de la première personne du singulier ('Je') qui permet de vivre le trouble mental du narrateur de l'intérieur." }
        ],
        quiz: [
          { question: "Quel auteur est à la fois célèbre pour ses contes fantastiques et ses récits réalistes ?", choices: ["Victor Hugo", "Guy de Maupassant", "Molière", "Jules Verne"], answerIndex: 1, explanation: "Maupassant a écrit des chefs-d'œuvre réalistes (Boule de suif) et fantastiques (Le Horla)." },
          { question: "Qu'est-ce que le 'doute fantastique' ?", choices: ["Ne pas savoir si le livre est bon", "L'hésitation entre explication logique et surnaturelle", "Le doute sur l'identité du coupable", "La certitude que le diable existe"], answerIndex: 1, explanation: "C'est le cœur du fantastique : est-ce réel ou est-ce une hallucination du personnage ?" },
          { question: "Quel courant littéraire du XIXe siècle étudie scientifiquement l'influence du milieu social sur les individus ?", choices: ["Le Romantisme", "L'Humanisme", "Le Naturalisme", "Le Surréalisme"], answerIndex: 2, explanation: "Le naturalisme (porté par Zola) va plus loin que le réalisme en appliquant une méthode presque scientifique d'observation sociale." },
          { question: "Dans quel cadre commence généralement un récit fantastique ?", choices: ["Un monde féerique", "Un futur lointain avec des robots", "Un cadre quotidien banal et réaliste", "Une époque médiévale imaginaire"], answerIndex: 2, explanation: "Le fantastique nécessite un départ réaliste pour que l'apparition du mystère crée un choc." },
          { question: "Parmi ces auteurs, lequel n'est pas un auteur réaliste ou naturaliste majeur ?", choices: ["Gustave Flaubert", "Émile Zola", "Charles Baudelaire", "Guy de Maupassant"], answerIndex: 2, explanation: "Baudelaire est un poète associé au Symbolisme et à la Modernité poétique, pas un romancier réaliste." }
        ]
      }
    ]
  },
  "mathématiques": {
    icon: "📐",
    colorClass: "math",
    chapters: [
      {
        id: "math-ch1",
        title: "1. Relatifs & Fractions",
        videoUrl: "https://www.youtube.com/embed/tM6q_Lw_4v0",
        videoKeypoints: [
          "Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux.",
          "La règle des signes s'applique : le produit de deux nombres de même signe est positif, de signes contraires est négatif.",
          "Pour diviser par une fraction, on multiplie par son inverse."
        ],
        memo: `<h3>Règle des Signes (Multiplication & Division)</h3>
<p>Pour multiplier ou diviser deux nombres relatifs :</p>
<ul>
  <li>Si les deux nombres ont le <strong>même signe</strong>, le résultat est <strong>positif</strong>.
    <ul>
      <li><span class="interactive-formula">(+) &times; (+) = (+)</span></li>
      <li><span class="interactive-formula">(-) &times; (-) = (+)</span></li>
    </ul>
  </li>
  <li>Si les deux nombres ont des <strong>signes différents</strong>, le résultat est <strong>négatif</strong>.
    <ul>
      <li><span class="interactive-formula">(+) &times; (-) = (-)</span></li>
      <li><span class="interactive-formula">(-) &times; (+) = (-)</span></li>
    </ul>
  </li>
</ul>
<p>Exemple : <span class="interactive-formula">-3 &times; -4 = 12</span> et <span class="interactive-formula">-5 &times; 2 = -10</span>.</p>

<h3>Calculs avec des Fractions</h3>
<ul>
  <li><strong>Addition & Soustraction</strong> : Il faut d'abord mettre les fractions au <strong>même dénominateur</strong>.
    <div class="interactive-example-box">
      Exemple : <span class="interactive-formula">1/3 + 1/6 = 2/6 + 1/6 = (2+1)/6 = 3/6 = 1/2</span>.
    </div>
  </li>
  <li><strong>Multiplication</strong> : On multiplie les numérateurs entre eux et les dénominateurs entre eux.
    <div class="interactive-example-box">
      Exemple : <span class="interactive-formula">2/5 &times; 3/4 = (2&times;3)/(5&times;4) = 6/20 = 3/10</span>.
    </div>
  </li>
  <li><strong>Division</strong> : Diviser par une fraction revient à multiplier par son <strong>inverse</strong>.
    <div class="interactive-example-box">
      Exemple : <span class="interactive-formula">(2/3) / (5/7) = 2/3 &times; 7/5 = 14/15</span>.
    </div>
  </li>
</ul>`,
        flashcards: [
          { question: "Quel est le signe du produit d'un nombre pair de facteurs négatifs ?", answer: "Positif. (Ex: -1 * -2 * -3 * -4 = +24)." },
          { question: "Comment additionne-t-on deux fractions de dénominateurs différents ?", answer: "On les réduit d'abord au même dénominateur avant d'additionner leurs numérateurs." },
          { question: "Quelle est la règle pour diviser une fraction par une autre ?", answer: "On multiplie la première fraction par l'inverse de la seconde (ex: a/b : c/d = a/b * d/c)." },
          { question: "Quel est l'inverse de la fraction -3/4 ?", answer: "-4/3 (le signe reste négatif)." },
          { question: "Calcule et simplifie : 2/3 * 9/4.", answer: "18/12, ce qui se simplifie par 6 pour donner 3/2." }
        ],
        quiz: [
          { question: "Calculez : -5 &times; (-8)", choices: ["-40", "40", "-13", "13"], answerIndex: 1, explanation: "Le produit de deux nombres de même signe (ici négatif) est positif. 5 &times; 8 = 40." },
          { question: "Quelle est la valeur simplifiée de 3/4 + 1/8 ?", choices: ["4/12", "7/8", "5/8", "1"], answerIndex: 1, explanation: "3/4 = 6/8. Donc 6/8 + 1/8 = 7/8." },
          { question: "Calculez : -12 / 3", choices: ["-4", "4", "-9", "9"], answerIndex: 0, explanation: "Signes différents donc résultat négatif. 12 / 3 = 4, donc -4." },
          { question: "Quel est le résultat de 4/5 divisé par 2/3 ?", choices: ["8/15", "5/6", "6/5", "12/10"], answerIndex: 2, explanation: "4/5 / 2/3 = 4/5 * 3/2 = 12/10, ce qui se simplifie en 6/5." },
          { question: "Simplifiez l'expression : -2 &times; 3 &times; (-4) &times; (-1)", choices: ["24", "-24", "10", "-10"], answerIndex: 1, explanation: "Il y a 3 facteurs négatifs (impair), donc le produit est négatif. 2 &times; 3 &times; 4 &times; 1 = 24, le résultat est donc -24." }
        ]
      },
      {
        id: "math-ch2",
        title: "2. Puissances & Racines",
        videoUrl: "https://www.youtube.com/embed/N2-H3oYQ3S8",
        videoKeypoints: [
          "Une puissance de 10 à exposant positif s'écrit avec des 0 après le 1, et à exposant négatif avec des 0 avant le 1.",
          "La racine carrée d'un nombre positif x est le nombre positif dont le carré est égal à x.",
          "L'écriture scientifique s'écrit sous la forme a * 10^n avec a ayant un seul chiffre non nul avant la virgule."
        ],
        memo: `<h3>Les Puissances de 10</h3>
<p>Pour un entier positif $n$, la puissance $10^n$ s'écrit avec un $1$ suivi de $n$ zéros. Pour $10^{-n}$, c'est $1$ précédé de $n$ zéros (dont le zéro avant la virgule).</p>
<ul>
  <li><span class="interactive-formula">10⁴ = 10 000</span> (4 zéros après le 1)</li>
  <li><span class="interactive-formula">10⁻³ = 0,001</span> (3 zéros au total, virgule après le premier)</li>
</ul>

<h3>Écriture Scientifique</h3>
<p>L'écriture scientifique d'un nombre décimal est l'unique écriture de la forme :</p>
<p><span class="interactive-formula">a &times; 10ⁿ</span></p>
<p>où $a$ est un nombre décimal compris entre $1$ (inclus) et $10$ (exclu), et $n$ est un entier relatif.</p>
<div class="interactive-example-box">
  Exemples :
  <ul>
    <li><span class="interactive-formula">54 000 = 5,4 &times; 10⁴</span></li>
    <li><span class="interactive-formula">0,00078 = 7,8 &times; 10⁻⁴</span></li>
  </ul>
</div>

<h3>Racines Carrées</h3>
<p>La <strong>racine carrée</strong> d'un nombre positif $x$, notée $\sqrt{x}$, est le nombre positif dont le carré est égal à $x$.</p>
<ul>
  <li><span class="interactive-formula">√49 = 7</span> car <span class="interactive-formula">7² = 49</span>.</li>
  <li>Carrés parfaits à connaître : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.</li>
</ul>`,
        flashcards: [
          { question: "Combien vaut 10^-4 en écriture décimale ?", answer: "0,0001 (4 zéros avant le 1)." },
          { question: "Donne l'écriture scientifique du nombre 450 000.", answer: "4,5 * 10^5." },
          { question: "Quelle est la racine carrée de 144 ?", answer: "12, car 12 * 12 = 144." },
          { question: "Simplifie 10^5 * 10^3 sous forme d'une seule puissance.", answer: "10^8 (on additionne les exposants : 5 + 3 = 8)." },
          { question: "Combien vaut (10^2)^3 ?", answer: "10^6 (on multiplie les exposants : 2 * 3 = 6)." }
        ],
        quiz: [
          { question: "Quelle est l'écriture décimale de 3,5 &times; 10⁻³ ?", choices: ["3500", "0,035", "0,0035", "0,00035"], answerIndex: 2, explanation: "3,5 &times; 10⁻³ = 3,5 &times; 0,001 = 0,0035." },
          { question: "Parmi ces nombres, lequel est écrit sous forme scientifique ?", choices: ["0,5 &times; 10⁵", "12 &times; 10⁻²", "7,42 &times; 10⁶", "98,1 &times; 10³"], answerIndex: 2, explanation: "La mantisse '7,42' est bien comprise entre 1 et 10 (exclu), ce qui n'est pas le cas des autres." },
          { question: "Quelle est la valeur exacte de √64 ?", choices: ["32", "8", "6,4", "-8"], answerIndex: 1, explanation: "La racine carrée de 64 est 8 car 8² = 64 (et 8 est positif)." },
          { question: "Simplifiez 10⁶ / 10² sous forme d'une puissance de 10.", choices: ["10³", "10⁴", "10⁸", "10¹²"], answerIndex: 1, explanation: "10⁶ / 10² = 10^(6-2) = 10⁴." },
          { question: "Que vaut la racine carrée de 0 ?", choices: ["Elle n'existe pas", "0", "1", "Impossible à calculer"], answerIndex: 1, explanation: "√0 = 0 car 0² = 0." }
        ]
      },
      {
        id: "math-ch3",
        title: "3. Calcul Littéral & Équations",
        videoUrl: "https://www.youtube.com/embed/1vRzszU8k3A",
        videoKeypoints: [
          "Développer c'est transformer un produit en une somme, factoriser c'est l'inverse.",
          "La distributivité double applique (a + b)(c + d) = ac + ad + bc + bd.",
          "Pour résoudre ax + b = c, on soustrait b puis on divise par a de chaque côté."
        ],
        memo: `<h3>La Distributivité Simple & Double</h3>
<p>Développer une expression, c'est transformer un produit en une somme ou une différence.</p>
<ul>
  <li>Distributivité simple : <span class="interactive-formula">k(a + b) = ka + kb</span></li>
  <li>Double distributivité : <span class="interactive-formula">(a + b)(c + d) = ac + ad + bc + bd</span></li>
</ul>
<div class="interactive-example-box">
  Exemple double distributivité : <span class="interactive-formula">(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6</span>.
</div>

<h3>Résoudre une Équation</h3>
<p>Pour résoudre <span class="interactive-formula">ax + b = c</span>, on isole $x$ en effectuant les mêmes calculs des deux côtés.</p>
<div class="interactive-example-box">
  Exemple de résolution : Soit <span class="interactive-formula">3x - 4 = 11</span>.<br>
  3x = 11 + 4 &rArr; 3x = 15 &rArr; <span class="interactive-formula">x = 5</span>.
</div>`,
        flashcards: [
          { question: "Qu'est-ce que développer en calcul littéral ?", answer: "Transformer un produit en une somme ou une différence d'expressions." },
          { question: "Développe l'expression : -2(3x - 4).", answer: "-6x + 8 (attention aux signes : -2 * -4 = +8)." },
          { question: "Quelle est la première étape pour résoudre l'équation : 3x - 7 = 11 ?", answer: "Ajouter 7 des deux côtés pour isoler le terme en x, ce qui donne 3x = 18." },
          { question: "Résous l'équation : 5x = 35.", answer: "x = 7 (en divisant les deux côtés par 5)." },
          { question: "Qu'est-ce qu'une solution d'une équation ?", answer: "C'est une valeur numérique qui, lorsqu'on remplace l'inconnue par celle-ci, rend l'égalité vraie." }
        ],
        quiz: [
          { question: "Développez l'expression : 4(2x - 3)", choices: ["8x - 3", "8x - 12", "6x - 7", "8x + 12"], answerIndex: 1, explanation: "On distribue le 4 : 4 &times; 2x + 4 &times; (-3) = 8x - 12." },
          { question: "Quelle est la solution de l'équation : x + 7 = 3 ?", choices: ["10", "4", "-4", "-10"], answerIndex: 2, explanation: "On soustrait 7 des deux côtés : x = 3 - 7 = -4." },
          { question: "Résolvez l'équation : 3x - 4 = 14", choices: ["x = 6", "x = 5", "x = 10/3", "x = 18"], answerIndex: 0, explanation: "3x = 14 + 4 &rArr; 3x = 18 &rArr; x = 18/3 = 6." },
          { question: "Réduisez l'expression : 5x + 3 - 2x + 7", choices: ["13x", "3x + 10", "3x - 4", "7x + 10"], answerIndex: 1, explanation: "On regroupe les termes en x (5x - 2x = 3x) et les constantes (3 + 7 = 10)." },
          { question: "Si 2x + 3 = x - 5, alors :", choices: ["x = -8", "x = -2", "x = 8", "x = -1.5"], answerIndex: 0, explanation: "On regroupe les x à gauche et les nombres à droite : 2x - x = -5 - 3 &rArr; x = -8." }
        ]
      },
      {
        id: "math-ch4",
        title: "4. Le Théorème de Pythagore",
        videoUrl: "https://www.youtube.com/embed/2uV0G-j9E7k",
        videoKeypoints: [
          "Le théorème de Pythagore relie les longueurs des côtés d'un triangle rectangle : BC² = AB² + AC².",
          "L'hypoténuse est le côté opposé à l'angle droit et est le plus grand côté du triangle.",
          "La réciproque sert à démontrer qu'un triangle est rectangle si l'égalité des carrés est respectée."
        ],
        memo: `<h3>Le Théorème de Pythagore</h3>
<p>Dans un <strong>triangle rectangle</strong>, le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.</p>
<p>L'hypoténuse est le côté le plus long, opposé à l'angle droit.</p>
<p>Si un triangle $ABC$ est rectangle en $A$, alors : <span class="interactive-formula">BC² = AB² + AC²</span></p>
<div class="interactive-example-box">
  <strong>Exemple de calcul de l'hypoténuse</strong> : Soit ABC rectangle en A avec AB = 3 cm et AC = 4 cm.<br>
  BC² = AB² + AC² = 3² + 4² = 9 + 16 = 25.<br>
  BC = √25 = <span class="interactive-formula">5 cm</span>.
</div>

<h3>La Réciproque et la Contraposée</h3>
<p>Elles permettent de vérifier si un triangle est rectangle ou non à partir de ses trois longueurs.</p>
<ul>
  <li><strong>Réciproque</strong> : Si dans un triangle le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors ce triangle est rectangle.</li>
  <li><strong>Contraposée</strong> : Si cette égalité n'est pas vérifiée, alors le triangle n'est pas rectangle.</li>
</ul>`,
        flashcards: [
          { question: "Dans quel type de triangle peut-on appliquer le théorème de Pythagore ?", answer: "Un triangle rectangle." },
          { question: "Qu'est-ce que l'hypoténuse d'un triangle rectangle ?", answer: "C'est le côté opposé à l'angle droit, et c'est aussi le côté le plus long du triangle." },
          { question: "Écris la formule de Pythagore pour un triangle MNP rectangle en M.", answer: "NP² = MN² + MP² (NP étant l'hypoténuse)." },
          { question: "Si AB² = 100, comment trouve-t-on la longueur AB ?", answer: "On calcule la racine carrée de 100, soit AB = √100 = 10." },
          { question: "À quoi sert la réciproque du théorème de Pythagore ?", answer: "Elle sert à démontrer qu'un triangle est rectangle lorsqu'on connaît la longueur de ses trois côtés." }
        ],
        quiz: [
          { question: "Soit RST un triangle rectangle en R tel que RS = 6 et RT = 8. Quelle est la longueur de ST ?", choices: ["10", "14", "100", "48"], answerIndex: 0, explanation: "ST² = RS² + RT² = 6² + 8² = 36 + 64 = 100. Donc ST = √100 = 10." },
          { question: "Comment s'appelle le côté opposé à l'angle droit dans un triangle rectangle ?", choices: ["La base", "La hauteur", "La diagonale", "L'hypoténuse"], answerIndex: 3, explanation: "C'est l'hypoténuse, le côté le plus grand." },
          { question: "Si un triangle a pour longueurs 3 cm, 4 cm et 6 cm, est-il rectangle ?", choices: ["Oui", "Non", "On ne peut pas savoir", "Seulement s'il est isocèle"], answerIndex: 1, explanation: "Le plus grand côté est 6. 6² = 36. La somme des carrés des autres côtés est 3² + 4² = 9 + 16 = 25. Comme 36 ≠ 25, le triangle n'est pas rectangle." },
          { question: "Dans un triangle ABC rectangle en B, quelle est l'égalité correcte ?", choices: ["AB² = AC² + BC²", "AC² = AB² + BC²", "BC² = AB² + AC²", "AC = AB + BC"], answerIndex: 1, explanation: "Puisque le triangle est rectangle en B, l'hypoténuse est AC. L'égalité est donc AC² = AB² + BC²." },
          { question: "Un triangle dont les côtés mesurent 5 cm, 12 cm et 13 cm est-il rectangle ?", choices: ["Oui, car 13² = 5² + 12²", "Non, car 13² ≠ 5² + 12²", "Oui, car c'est un triangle équilatéral", "Non, car il est trop grand"], answerIndex: 0, explanation: "13² = 169. 5² + 12² = 25 + 144 = 169. D'après la réciproque de Pythagore, le triangle est rectangle." }
        ]
      },
      {
        id: "math-ch5",
        title: "5. Pourcentages & Échelles",
        videoUrl: "https://www.youtube.com/embed/f3W1w7vK4tM",
        videoKeypoints: [
          "Appliquer un pourcentage p% à une quantité revient à la multiplier par p/100.",
          "L'échelle d'une carte est le quotient de la distance sur le plan par la distance réelle (dans la même unité).",
          "Les produits en croix permettent de trouver des valeurs manquantes dans un tableau de proportionnalité."
        ],
        memo: `<h3>Proportionnalité et Produits en Croix</h3>
<p>Deux grandeurs sont proportionnelles si l'on peut passer de l'une à l'autre en multipliant par un coefficient constant.</p>
<p>Produit en croix : dans un tableau [a, b ; c, x], on a <span class="interactive-formula">x = (b &times; c) / a</span>.</p>

<h3>Les Pourcentages</h3>
<p>Appliquer $p\%$ à une quantité $X$ revient à calculer : <span class="interactive-formula">X &times; p/100</span>.</p>

<h3>Les Échelles</h3>
<p>L'échelle d'une carte est le rapport : <span class="interactive-formula">Échelle = Distance sur la carte / Distance réelle</span> (avec les deux distances dans la même unité !).</p>
<div class="interactive-example-box">
  Exemple : Une échelle de <span class="interactive-formula">1 / 50 000</span> signifie que 1 cm sur la carte représente 50 000 cm (soit 500 m) dans la réalité.
</div>`,
        flashcards: [
          { question: "Comment s'exprime l'échelle d'une carte ?", answer: "Échelle = Distance sur le plan / Distance réelle (dans la même unité)." },
          { question: "Sur un plan à l'échelle 1 / 10 000, quelle distance réelle correspond à 3 cm sur le plan ?", answer: "3 * 10 000 = 30 000 cm = 300 m." },
          { question: "Applique une réduction de 20% sur un objet à 50 €.", answer: "La réduction est de 10 €, le nouveau prix est 40 €." },
          { question: "Qu'est-ce qu'un tableau de proportionnalité ?", answer: "C'est un tableau où les noms des deux grandeurs s'associent et dont les lignes sont multipliées par un coefficient constant." },
          { question: "Comment calcule-t-on une vitesse moyenne ?", answer: "Vitesse = Distance / Temps (v = d / t)." }
        ],
        quiz: [
          { question: "Un pantalon vaut 50 €. Il est en solde à -30%. Quelle est la réduction en euros ?", choices: ["15 €", "35 €", "30 €", "5 €"], answerIndex: 0, explanation: "La réduction est de 50 &times; 30/100 = 15 €. Le prix final sera de 35 €." },
          { question: "Une voiture roule à 80 km/h pendant 2h30. Quelle distance parcourt-elle ?", choices: ["160 km", "200 km", "240 km", "180 km"], answerIndex: 1, explanation: "2h30 = 2,5 heures. d = v &times; t = 80 &times; 2,5 = 200 km." },
          { question: "Si 4 cahiers coûtent 6 €, combien coûtent 10 cahiers ?", choices: ["12 €", "15 €", "10 €", "24 €"], answerIndex: 1, explanation: "Par produit en croix : (6 &times; 10) / 4 = 60 / 4 = 15 €." },
          { question: "Un gâteau de 400g contient 15% de sucre. Quelle est la masse de sucre dans ce gâteau ?", choices: ["15g", "60g", "40g", "30g"], answerIndex: 1, explanation: "Masse de sucre = 400 &times; 15/100 = 60g." },
          { question: "Un coureur parcourt 10 km en 30 minutes. Quelle est sa vitesse moyenne en km/h ?", choices: ["5 km/h", "15 km/h", "20 km/h", "30 km/h"], answerIndex: 2, explanation: "30 minutes correspond à 0,5 heure. v = d / t = 10 / 0,5 = 20 km/h." }
        ]
      },
      {
        id: "math-ch6",
        title: "6. Statistiques & Probabilités",
        videoUrl: "https://www.youtube.com/embed/J72lT2rVd0E",
        videoKeypoints: [
          "La moyenne d'une série de valeurs est la somme des valeurs divisée par leur nombre total.",
          "Une probabilité est un nombre compris entre 0 (événement impossible) et 1 (événement certain).",
          "En cas d'équiprobabilité, la probabilité vaut le nombre d'issues favorables divisé par le nombre total d'issues."
        ],
        memo: `<h3>Les Statistiques : La Moyenne</h3>
<p>La <strong>moyenne</strong> d'une série de données est le quotient de la somme de ces données par l'effectif total.</p>
<div class="interactive-example-box">
  Exemple : Un élève a obtenu les notes suivantes : 12, 15, 8 et 13.<br>
  Moyenne = <span class="interactive-formula">(12 + 15 + 8 + 13) / 4 = 48 / 4 = 12</span>.
</div>

<h3>Les Probabilités</h3>
<p>Une <strong>probabilité</strong> est un nombre compris entre 0 (événement impossible) et 1 (événement certain).</p>
<p>On l'exprime sous forme de fraction, de décimal ou de pourcentage.</p>

<h3>Calcul sous Équiprobabilité</h3>
<p>Si toutes les issues ont la même chance de se produire (par exemple, lancer un dé équilibré à 6 faces) :</p>
<p><span class="interactive-formula">P(Événement) = Nombre d'issues favorables / Nombre d'issues totales</span></p>
<div class="interactive-example-box">
  Exemple : Obtenir un nombre pair avec un dé à 6 faces. Les issues favorables sont {2, 4, 6} (3 issues). Le nombre total d'issues est 6.<br>
  Probabilité = <span class="interactive-formula">3/6 = 0,5</span> (soit 50%).
</div>`,
        flashcards: [
          { question: "Comment calcule-t-on la moyenne d'une série de valeurs ?", answer: "On additionne toutes les valeurs et on divise le résultat par l'effectif total (le nombre de valeurs)." },
          { question: "Quelle est l'échelle des probabilités ?", answer: "Toute probabilité est un nombre compris entre 0 (impossible) et 1 (certain)." },
          { question: "Quelle est la probabilité d'obtenir pile en lançant une pièce de monnaie équilibrée ?", answer: "1/2 (soit 0,5 ou 50%)." },
          { question: "Que signifie 'équiprobabilité' ?", answer: "Toutes les issues d'une expérience aléatoire ont exactement la même chance de se produire." },
          { question: "Dans un jeu de 52 cartes, quelle est la probabilité de tirer un cœur ?", answer: "13/52, ce qui se simplifie en 1/4 (soit 0,25 ou 25%)." }
        ],
        quiz: [
          { question: "Quelle est la moyenne des valeurs suivantes : 10, 15, 20 ?", choices: ["12", "15", "16", "45"], answerIndex: 1, explanation: "(10 + 15 + 20) / 3 = 45 / 3 = 15." },
          { question: "Un événement dont la probabilité est égale à 0 est un événement :", choices: ["Certain", "Aléatoire", "Impossible", "Équiprobable"], answerIndex: 2, explanation: "Une probabilité de 0 signifie que l'événement ne peut absolument pas se produire." },
          { question: "Quelle est la probabilité de tirer une boule rouge dans une urne contenant 3 boules rouges et 7 boules vertes ?", choices: ["3/7", "3/10", "7/10", "1/3"], answerIndex: 1, explanation: "Il y a 3 boules rouges (issues favorables) sur un total de 3 + 7 = 10 boules (issues totales). La probabilité est donc 3/10." },
          { question: "La somme des probabilités de toutes les issues d'une expérience aléatoire est toujours égale à :", choices: ["0", "0,5", "1", "100"], answerIndex: 2, explanation: "La somme de toutes les probabilités des issues possibles vaut toujours 1 (l'événement certain)." },
          { question: "Dans un dé à 6 faces, quelle est la probabilité d'obtenir un multiple de 3 ?", choices: ["1/6", "2/6 (soit 1/3)", "3/6 (soit 1/2)", "4/6"], answerIndex: 1, explanation: "Les multiples de 3 sur un dé à 6 faces sont 3 et 6 (soit 2 issues). La probabilité est de 2/6, simplifiée en 1/3." }
        ]
      }
    ]
  },
  "histoire-géographie": {
    icon: "🌍",
    colorClass: "history",
    chapters: [
      {
        id: "hg-ch1",
        title: "1. Commerce & Traites au XVIIIe",
        videoUrl: "https://www.youtube.com/embed/r9K3-352yQ4",
        videoKeypoints: [
          "Le commerce maritime mondial se structure autour de l'Europe et de ses colonies d'outre-mer.",
          "Le commerce triangulaire déporte des millions d'esclaves africains pour travailler dans les plantations américaines.",
          "Les grands ports de l'Atlantique (Nantes, Bordeaux) s'enrichissent et modifient l'urbanisme européen."
        ],
        memo: `<h3>L'Essor du Commerce Maritime</h3>
<p>Au XVIIIe siècle, les puissances européennes (Royaume-Uni, France, Espagne, Provinces-Unies) dominent les échanges mondiaux grâce à leurs empires coloniaux. La demande de produits coloniaux (sucre, café, tabac, cacao) explose en Europe.</p>

<h3>Le Commerce Triangulaire et la Traite Atlantique</h3>
<p>Pour exploiter les plantations de ces colonies, les Européens mettent en place la <strong>traite négrière atlantique</strong> sous forme de commerce triangulaire :</p>
<ul>
  <li>Des navires partent d'Europe chargés de produits manufacturés (tissus, armes, alcool) échangés en Afrique contre des captifs.</li>
  <li>Les captifs sont déportés à travers l'Atlantique dans des conditions inhumaines.</li>
  <li>En Amérique, ils sont vendus comme esclaves pour travailler dans les plantations. Les navires retournent en Europe chargés de produits tropicaux.</li>
</ul>
<div class="interactive-example-box">
  Le bilan humain : <span class="interactive-formula">Plus de 12 millions d'Africains</span> ont été déportés vers les Amériques entre le XVIe et le XIXe siècle, dont le pic se situe au XVIIIe siècle.
</div>

<h3>L'enrichissement des ports européens</h3>
<p>De grands ports de commerce européens se développent et s'enrichissent considérablement grâce à ce trafic.</p>
<div class="interactive-example-box">
  Exemples en France : <span class="interactive-formula">Nantes</span> et <span class="interactive-formula">Bordeaux</span> voient la construction de magnifiques façades en pierre de taille, financées par de riches négociants et armateurs de bateaux négriers.
</div>`,
        flashcards: [
          { question: "Qu'est-ce que le commerce triangulaire ?", answer: "Un circuit commercial maritime reliant l'Europe, l'Afrique (échange de marchandises contre des esclaves) et l'Amérique (vente d'esclaves et retour de sucre/café)." },
          { question: "Quels grands ports français se sont enrichis grâce à la traite négrière au XVIIIe siècle ?", answer: "Nantes (premier port négrier de France) et Bordeaux." },
          { question: "Comment appelle-t-on le système agricole basé sur l'esclavage dans les colonies ?", answer: "L'économie de plantation." },
          { question: "Quel est l'ordre de grandeur du nombre de captifs africains déportés par la traite atlantique ?", answer: "Environ 12 millions de personnes." },
          { question: "Quel produit tropical importé des Amériques était particulièrement prisé en Europe au XVIIIe siècle ?", answer: "Le sucre de canne." }
        ],
        quiz: [
          { question: "Quel continent est le point de départ des navires négriers chargés de captifs ?", choices: ["L'Europe", "L'Afrique", "L'Amérique", "L'Asie"], answerIndex: 1, explanation: "Les esclaves sont achetés ou capturés sur les côtes d'Afrique avant d'être déportés." },
          { question: "Quelle ville fut le premier port négrier français en nombre d'expéditions ?", choices: ["Marseille", "Le Havre", "Nantes", "Bordeaux"], answerIndex: 2, explanation: "Nantes a organisé à elle seule près de 45% des expéditions négrières françaises." },
          { question: "Dans quel type d'exploitation travaillaient principalement les esclaves en Amérique ?", choices: ["Les mines de charbon", "Les plantations agricoles", "Les usines textiles", "Les chantiers navals"], answerIndex: 1, explanation: "Ils cultivaient la canne à sucre, le tabac, le café ou le coton." },
          { question: "Comment appelle-t-on le voyage maritime des esclaves de l'Afrique vers l'Amérique ?", choices: ["Le Grand Tour", "La traversée du milieu (Middle Passage)", "La route des Indes", "L'exode maritime"], answerIndex: 1, explanation: "C'est la deuxième étape du commerce triangulaire, redoutable pour sa mortalité élevée." },
          { question: "Au XVIIIe siècle, quelle colonie française des Antilles est appelée la 'perle des Antilles' ?", choices: ["La Martinique", "La Guadeloupe", "Saint-Domingue (actuel Haïti)", "La Réunion"], answerIndex: 2, explanation: "Saint-Domingue était la colonie la plus riche du monde grâce au travail de centaines de milliers d'esclaves." }
        ]
      },
      {
        id: "hg-ch2",
        title: "2. Révolution Française & Empire",
        videoUrl: "https://www.youtube.com/embed/c-Z72vO294c",
        videoKeypoints: [
          "L'année 1789 marque la rupture définitive avec l'Ancien Régime et l'abolition des privilèges de classe.",
          "La Première République est le théâtre d'affrontements intenses et de la période de la Terreur républicaine.",
          "Napoléon Bonaparte institue le Code Civil en 1804 et redéfinit la carte européenne sous l'Empire."
        ],
        memo: `<h3>La Fin de l'Ancien Régime (1789)</h3>
<p>L'année 1789 marque la rupture avec la monarchie absolue et la société d'ordres (Noblesse, Clergé, Tiers-État).</p>
<ul>
  <li><strong>5 mai 1789</strong> : Ouverture des États Généraux par Louis XVI.</li>
  <li><strong>14 juillet 1789</strong> : Prise de la Bastille (symbole de l'arbitraire royal).</li>
  <li><strong>4 août 1789</strong> : Abolition des privilèges de la noblesse et du clergé.</li>
  <li><strong>26 août 1789</strong> : Déclaration des Droits de l'Homme et du Citoyen (DDHC).</li>
</ul>
<h3>La Première République et la Terreur (1792-1794)</h3>
<p>En septembre 1792, la République est proclamée. Le roi Louis XVI est guillotiné en janvier 1793. Face aux menaces extérieures et intérieures, les révolutionnaires menés par Robespierre instaurent la <strong>Terreur</strong>.</p>
<h3>L'Empire Napoléonien (1799-1815)</h3>
<p>Napoléon Bonaparte prend le pouvoir par un coup d'État le 18 brumaire (1799) puis se fait sacrer Empereur des Français en 1804 sous le nom de Napoléon Ier.</p>
<ul>
  <li><strong>Réformes</strong> : Création des lycées, du Code Civil (1804), du Franc Germinal.</li>
  <li><strong>Fin de l'Empire</strong> : Défaites militaires successives et défaite finale de <span class="interactive-formula">Waterloo (1815)</span>.</li>
</ul>`,
        flashcards: [
          { question: "Quel événement marque le début officiel de la Révolution populaire en France ?", answer: "La prise de la Bastille le 14 juillet 1789." },
          { question: "Qu'abolit la nuit du 4 août 1789 ?", answer: "Les privilèges de la noblesse et du clergé, mettant fin à la société féodale d'Ancien Régime." },
          { question: "Quand la Première République française a-t-elle été proclamée ?", answer: "En septembre 1792, après la chute du roi Louis XVI." },
          { question: "Qui dirige le Comité de salut public durant la période de la Terreur (1793-1794) ?", answer: "Maximilien de Robespierre." },
          { question: "Quel recueil de lois promulgué par Napoléon en 1804 unifie le droit sur tout le territoire français ?", answer: "Le Code Civil (ou Code Napoléon)." }
        ],
        quiz: [
          { question: "À quelle date précise est votée la Déclaration des Droits de l'Homme et du Citoyen ?", choices: ["14 juillet 1789", "4 août 1789", "26 août 1789", "21 septembre 1792"], answerIndex: 2, explanation: "La DDHC a été votée par l'Assemblée nationale constituante le 26 août 1789." },
          { question: "Comment s'appelle le coup d'État par lequel Napoléon Bonaparte s'empare du pouvoir ?", choices: ["Le coup d'État du 18 Brumaire", "La prise de la Bastille", "La Terreur", "Les Trois Glorieuses"], answerIndex: 0, explanation: "Le 18 Brumaire de l'an VIII (9 novembre 1799), Bonaparte renverse le Directoire et établit le Consulat." },
          { question: "Quel roi de France a été exécuté en 1793 ?", choices: ["Henri IV", "Louis XIV", "Louis XVI", "Charles X"], answerIndex: 2, explanation: "Louis XVI a été jugé pour trahison et guillotiné le 21 janvier 1793." },
          { question: "Où Napoléon subit-il sa défaite militaire finale et définitive en 1815 ?", choices: ["Austerlitz", "Moscou", "Trafalgar", "Waterloo"], answerIndex: 3, explanation: "Le 18 juin 1815, la défaite de Waterloo en Belgique scelle la fin définitive du Premier Empire." },
          { question: "Quels sont les trois ordres qui composaient la société d'Ancien Régime ?", choices: ["Patriciens, Plébéiens, Esclaves", "Noblesse, Clergé, Tiers-État", "Bourgeoisie, Prolétariat, Noblesse", "Royauté, Église, Peuple"], answerIndex: 1, explanation: "La société d'ordres était divisée entre les privilégiés (Noblesse et Clergé) et la majorité de la population (Tiers-État)." }
        ]
      },
      {
        id: "hg-ch3",
        title: "3. La Révolution Industrielle",
        videoUrl: "https://www.youtube.com/embed/8vB83a3WpE4",
        videoKeypoints: [
          "La machine à vapeur (Watt, 1769) remplace la force humaine et animale par la force motrice du charbon.",
          "Les usines attirent des millions de paysans vers les villes, marquant le début de l'exode rural.",
          "Deux classes sociales s'affrontent sur le plan économique : la bourgeoisie détentrice du capital et le prolétariat."
        ],
        memo: `<h3>Les Innovations Techniques (XIXe siècle)</h3>
<p>La révolution industrielle débute au Royaume-Uni à la fin du XVIIIe siècle avant de s'étendre à l'Europe occidentale.</p>
<ul>
  <li>L'invention majeure est la <strong>machine à vapeur</strong> de James Watt (1769), alimentée par le <strong>charbon</strong> (première industrialisation).</li>
  <li>À la fin du XIXe siècle, la seconde industrialisation s'appuie sur le <strong>pétrole</strong> et l'<strong>électricité</strong>.</li>
</ul>
<h3>La Métamorphose Sociale</h3>
<p>Le développement des usines et des mines entraîne l'apparition de deux nouvelles classes sociales opposées :</p>
<ul>
  <li><strong>La Bourgeoisie industrielle et financière</strong> : elle possède les usines, les banques et le capital.</li>
  <li><strong>Le Prolétariat (ouvriers)</strong> : ils vendent leur force de travail contre un salaire dans des conditions de vie et de sécurité déplorables.</li>
</ul>
<p>Cette urbanisation massive provoque un fort <span class="interactive-formula">exode rural</span> (les paysans quittent les campagnes pour travailler dans les villes industrielles). <div class="interactive-example-box">Des villes comme Le Creusot ou Manchester se développent entièrement autour de leurs usines de sidérurgie et de textile.</div></p>`,
        flashcards: [
          { question: "Qui a perfectionné la machine à vapeur en 1769 ?", answer: "James Watt." },
          { question: "Quelle est la source d'énergie principale de la première révolution industrielle ?", answer: "Le charbon (la houille)." },
          { question: "Qu'est-ce que l'exode rural ?", answer: "Le déplacement massif et durable de populations quittant les campagnes pour s'installer en ville, souvent pour travailler dans les usines." },
          { question: "Comment appelle-t-on la classe sociale composée des ouvriers d'usine au XIXe siècle ?", answer: "Le prolétariat." },
          { question: "Quelles sont les deux nouvelles sources d'énergie de la deuxième révolution industrielle à la fin du XIXe siècle ?", answer: "Le pétrole et l'électricité." }
        ],
        quiz: [
          { question: "Dans quel pays a commencé la révolution industrielle ?", choices: ["France", "Allemagne", "États-Unis", "Royaume-Uni"], answerIndex: 3, explanation: "La Révolution industrielle est née au Royaume-Uni au cours du XVIIIe siècle grâce à l'industrie textile et métallurgique." },
          { question: "Quelle doctrine économique défend la liberté d'entreprise et la non-intervention de l'État dans l'économie ?", choices: ["Le socialisme", "Le communisme", "Le libéralisme", "Le féodalisme"], answerIndex: 2, explanation: "Le libéralisme économique, très influent au XIXe siècle, repose sur la libre concurrence et le marché libre." },
          { question: "Qui a écrit le 'Manifeste du Parti communiste' en 1848 pour défendre le prolétariat ?", choices: ["Karl Marx et Friedrich Engels", "Adam Smith", "Napoléon III", "Jean Jaurès"], answerIndex: 0, explanation: "Marx et Engels y analysent la lutte des classes et théorisent le socialisme scientifique." },
          { question: "Quel nouveau moyen de transport terrestre révolutionne le XIXe siècle en reliant rapidement les villes ?", choices: ["L'automobile", "Le train à vapeur", "Le canal de navigation", "La diligence"], answerIndex: 1, explanation: "Le chemin de fer permet de transporter rapidement le charbon, les marchandises et les hommes." },
          { question: "Quel droit fondamental les ouvriers français obtiennent-ils en 1864 ?", choices: ["Le droit de vote des femmes", "Le droit de grève", "La semaine de 40 heures", "Les congés payés"], answerIndex: 1, explanation: "La loi Ollivier de 1864 supprime le délit de coalition et autorise la grève sous certaines conditions." }
        ]
      },
      {
        id: "hg-ch4",
        title: "4. Urbanisation & Métropoles",
        videoUrl: "https://www.youtube.com/embed/uGv22rLSkf0",
        videoKeypoints: [
          "Depuis 2007, plus de la moitié de l'humanité réside dans les villes (urbanisation mondiale).",
          "La métropolisation concentre les richesses, pouvoirs politiques et fonctions tertiaires supérieures.",
          "Les métropoles s'étalent géographiquement en intégrant des banlieues et des zones périurbaines."
        ],
        memo: `<h3>Une Planète de Citadins</h3>
<p>Depuis 2007, plus de 50 % de la population mondiale vit en ville. L'urbanisation est un phénomène mondial mais inégal.</p>
<ul>
  <li><strong>Métropole</strong> : Une grande ville qui concentre la population, les activités économiques et de décision (politique, financier, culturel) et qui exerce son influence sur un vaste territoire.</li>
  <li><strong>Mégalopole</strong> : Une immense région urbaine qui s'étend sur des centaines de kilomètres et relie plusieurs métropoles (Ex: la mégalopole du Nord-Est des États-Unis de Boston à Washington ou <span class="interactive-formula">BosWash</span>).</li>
</ul>
<h3>L'Étalement Urbain</h3>
<p>L'étalement urbain correspond à la croissance de la superficie des villes au détriment des espaces ruraux périphériques.</p>
<div class="interactive-example-box">
  <strong>La structure d'une métropole moderne</strong> :
  <ul>
    <li>Le <strong>CBD</strong> (Central Business District) : gratte-ciels, banques et sièges sociaux (ex: Manhattan).</li>
    <li>Les <strong>banlieues</strong> et la <strong>périurbanisation</strong> : quartiers résidentiels individuels nécessitant des transports quotidiens.</li>
    <li>Dans les pays en développement, cette croissance rapide crée des <strong>bidonvilles</strong> (favelas au Brésil, slums en Inde).</li>
  </ul>
</div>`,
        flashcards: [
          { question: "Qu'est-ce qu'une métropole ?", answer: "Une ville très peuplée qui concentre des fonctions de commandement économique, politique et culturel et influence le territoire autour d'elle." },
          { question: "Qu'est-ce que le CBD ?", answer: "Central Business District (quartier d'affaires), caractérisé par ses gratte-ciels et ses bureaux financiers." },
          { question: "Qu'est-ce que la périurbanisation ?", answer: "L'extension de la ville dans les espaces ruraux environnants, sous forme de lotissements et de zones d'activités." },
          { question: "Quelle est la différence entre métropolisation et urbanisation ?", answer: "L'urbanisation est la croissance de la population des villes. La métropolisation est la concentration des hommes et des activités de décision dans les plus grandes villes." },
          { question: "Cite une mégalopole mondiale majeure.", answer: "La mégalopole japonaise (Tokyo-Osaka), la mégalopole européenne (Londres-Milan) ou la mégalopole américaine BosWash." }
        ],
        quiz: [
          { question: "Quel pourcentage approximatif de la population mondiale vit aujourd'hui en ville ?", choices: ["25 %", "40 %", "Plus de 55 %", "90 %"], answerIndex: 2, explanation: "L'humanité a franchi le seuil des 50 % de citadins en 2007, et ce taux continue d'augmenter." },
          { question: "Comment appelle-t-on le phénomène d'extension géographique des villes ?", choices: ["L'étalement urbain", "L'exode urbain", "La gentrification", "La centralisation"], answerIndex: 0, explanation: "Il se traduit par l'expansion des banlieues et des zones pavillonnaires." },
          { question: "Qu'est-ce qu'une 'Shrinking City' ?", choices: ["Une ville construite sous terre", "Une ville en déclin démographique et économique", "Une ville de gratte-ciels", "Une ville réservée aux piétons"], answerIndex: 1, explanation: "Exemple typique : Détroit aux États-Unis, affectée par la désindustrialisation." },
          { question: "Où se trouvent généralement les bidonvilles dans les métropoles des pays en développement ?", choices: ["Dans le CBD", "Dans le centre historique", "En périphérie ou sur des zones à risques", "Dans les parcs nationaux"], answerIndex: 2, explanation: "Les populations pauvres s'installent sur des terrains vacants, souvent insalubres ou instables (pentes, marécages)." },
          { question: "Quelle métropole est la plus peuplée du monde avec près de 37 millions d'habitants ?", choices: ["New York", "Paris", "Tokyo", "Lagos"], answerIndex: 2, explanation: "L'aire urbaine du Grand Tokyo reste la plus grande agglomération de la planète." }
        ]
      },
      {
        id: "hg-ch5",
        title: "5. Mobilités Transnationales",
        videoUrl: "https://www.youtube.com/embed/9Bv_3wN9K8Q",
        videoKeypoints: [
          "Les mobilités humaines transnationales incluent les flux migratoires (économiques, politiques) et le tourisme.",
          "Les migrants internationaux représentent environ 3% de la population mondiale et transfèrent des ressources importantes vers leur pays d'origine.",
          "Les frontières sont sélectives : ouvertes pour les flux de capitaux et touristes aisés, mais fermées pour les migrants pauvres."
        ],
        memo: `<h3>Des Mobilités en Pleine Croissance</h3>
<p>Dans un monde mondialisé, les déplacements de population d'un pays à un autre (mobilités transnationales) ont fortement augmenté grâce à la baisse des coûts de transport et aux télécommunications.</p>

<h3>Les Migrations Internationales</h3>
<p>Les migrants internationaux représentent environ 3 % de la population mondiale (plus de 280 millions de personnes). Les motifs de départ sont variés :</p>
<ul>
  <li><strong>Économiques</strong> : Recherche d'un emploi et de meilleures conditions de vie.</li>
  <li><strong>Politiques ou Sécuritaires</strong> : Fuir la guerre, les persécutions (les migrants deviennent alors des <strong>réfugiés</strong> ou demandeurs d'asile).</li>
  <li><strong>Environnementaux</strong> : Catastrophes naturelles, montée des eaux.</li>
</ul>
<p>Les principaux flux migratoires s'effectuent des pays en développement vers les pays développés, mais aussi entre pays en développement (migrations Sud-Sud).</p>

<h3>Le Tourisme International</h3>
<p>Le tourisme international est une mobilité temporaire de loisir. Il concerne plus de 1,4 brillant de personnes par an.</p>
<div class="interactive-example-box">
  <strong>Les bassins touristiques majeurs</strong> :
  <ul>
    <li>Les pays émetteurs de touristes sont principalement les pays riches (Europe, Amérique du Nord, Asie de l'Est).</li>
    <li>Les destinations majeures sont l'Europe (la <span class="interactive-formula">France</span> est le pays le plus visité au monde) et le bassin méditerranéen.</li>
  </ul>
</div>

<h3>Des Frontières Sélectives</h3>
<p>Les frontières mondiales se ferment pour contrôler l'immigration clandestine (murs, visas, patrouilles de surveillance), tandis qu'elles s'ouvrent pour faciliter le passage des marchandises, des capitaux et des touristes solvables.</p>`,
        flashcards: [
          { question: "Qu'est-ce qu'un migrant international ?", answer: "Une personne qui vit en dehors de son pays d'origine pour une durée d'au moins un an." },
          { question: "Quelle est la différence entre un migrant économique et un réfugié ?", answer: "Le migrant économique part pour chercher un travail. Le réfugié fuit un danger vital (guerre, persécution) et est protégé par le droit international." },
          { question: "Quel pays du monde accueille le plus grand nombre de touristes internationaux ?", answer: "La France." },
          { question: "Que désigne l'expression 'remises' (ou transferts d'argent) des migrants ?", answer: "L'argent envoyé par les migrants à leur famille restée dans le pays d'origine, représentant une aide économique majeure." },
          { question: "Quelle est la principale région émettrice et réceptrice de touristes dans le monde ?", answer: "L'Europe." }
        ],
        quiz: [
          { question: "Quelle proportion de la population mondiale représentent les migrants internationaux ?", choices: ["Environ 3 %", "Environ 15 %", "Environ 30 %", "Plus de 50 %"], answerIndex: 0, explanation: "La grande majorité des êtres humains vit dans son pays de naissance." },
          { question: "Quelle convention internationale définit le statut de réfugié ?", choices: ["La convention de Montego Bay", "La convention de Genève (1951)", "Le traité de Versailles", "Les accords de Schengen"], answerIndex: 1, explanation: "La convention de Genève garantit le droit d'asile pour les personnes persécutées." },
          { question: "Les flux migratoires dits 'Sud-Sud' désignent des déplacements :", choices: ["Des pays riches vers les pays pauvres", "Entre pays en développement", "Vers le pôle Sud", "De l'hémisphère Nord vers l'hémisphère Sud"], answerIndex: 1, explanation: "Ces flux représentent une part très importante des migrations mondiales (ex: entre pays d'Afrique ou d'Asie)." },
          { question: "Quel facteur n'a pas contribué à l'explosion du tourisme mondial ?", choices: ["La baisse des prix des billets d'avion", "L'élévation du niveau de vie", "La fermeture généralisée des frontières", "Le développement des plateformes de réservation en ligne"], answerIndex: 2, explanation: "La fermeture des frontières freine le tourisme." },
          { question: "Que signifie le terme 'brain drain' (fuite des cerveaux) ?", choices: ["Une maladie tropicale", "L'émigration de travailleurs hautement qualifiés (médecins, ingénieurs) vers des pays plus riches", "La perte de mémoire liée aux voyages", "La robotisation des usines"], answerIndex: 1, explanation: "Ce phénomène prive les pays en développement de leurs cadres qualifiés." }
        ]
      },
      {
        id: "hg-ch6",
        title: "6. Mers, Océans & Mondialisation",
        videoUrl: "https://www.youtube.com/embed/8eWzP4w9t5A",
        videoKeypoints: [
          "Le transport maritime transporte plus de 85% du commerce mondial de marchandises.",
          "La conteneurisation a standardisé et accéléré le chargement des porte-conteneurs géants.",
          "Les détroits et les canaux artificiels (Suez, Panama) constituent des passages géostratégiques cruciaux."
        ],
        memo: `<h3>Des Espaces Clés de la Mondialisation</h3>
<p>Plus de 85 % du commerce mondial de marchandises s'effectue par voie maritime. Les mers et océans sont les autoroutes de l'économie mondiale.</p>
<ul>
  <li><strong>La conteneurisation</strong> : L'invention du <strong>conteneur</strong> (boîte métallique standardisée) dans les années 1950 a révolutionné le transport en facilitant le chargement et le déchargement rapide des navires (porte-conteneurs géants).</li>
</ul>
<h3>Les Points de Passages Stratégiques</h3>
<p>Les routes maritimes mondiales empruntent des canaux artificiels et des détroits naturels qu'il faut sécuriser :</p>
<ul>
  <li><strong>Canaux artificiels</strong> : <span class="interactive-formula">Canal de Suez</span> (Égypte, reliant Asie et Europe) et <span class="interactive-formula">Canal de Panama</span> (reliant Atlantique et Pacifique).</li>
  <li><strong>Détroits naturels</strong> : Détroit de Malacca (Asie), Détroit d'Ormuz (Moyen-Orient), Détroit de Gibraltar.</li>
</ul>
<h3>La Maritimisation de l'Économie</h3>
<p>Ce phénomène se traduit par la concentration des populations et des activités économiques sur les littoraux (littoralisation), et le développement de gigantesques <strong>ZIP</strong> (Zones Industrialo-Portuaires) comme à Shanghai, Rotterdam ou <span class="interactive-formula">Le Havre</span>. <div class="interactive-example-box">Les ports disposent de terminaux spécialisés connectés à l'arrière-pays par des voies ferrées ou autoroutes.</div></p>`,
        flashcards: [
          { question: "Quel objet standardisé a révolutionné le transport maritime mondial après la Seconde Guerre mondiale ?", answer: "Le conteneur (boîte métallique de taille standardisée)." },
          { question: "Qu'est-ce qu'une ZIP ?", answer: "Une Zone Industrialo-Portuaire (espace regroupant des activités industrielles et des infrastructures portuaires)." },
          { question: "Cite les deux canaux artificiels les plus importants du commerce maritime mondial.", answer: "Le canal de Suez (Égypte) et le canal de Panama (Panama)." },
          { question: "Qu'est-ce que la littoralisation ?", answer: "La concentration des populations, des activités économiques et des grandes infrastructures sur les côtes et littoraux." },
          { question: "Quel détroit asiatique reliant l'océan Indien et la mer de Chine méridionale voit passer la majorité du pétrole vers le Japon et la Chine ?", answer: "Le détroit de Malacca." }
        ],
        quiz: [
          { question: "Quelle part du commerce mondial de marchandises passe par les océans ?", choices: ["Environ 10 %", "Environ 50 %", "Plus de 80 %", "Uniquement les produits de luxe"], answerIndex: 2, explanation: "Le transport maritime est le moins coûteux et le plus adapté pour les gros volumes de marchandises." },
          { question: "Quel pays possède la majorité des plus grands ports à conteneurs du monde ?", choices: ["Les États-Unis", "La Chine", "La France", "Le Brésil"], answerIndex: 1, explanation: "La Chine domine le top 10 des ports mondiaux avec des ports géants comme Shanghai, Ningbo-Zhoushan ou Shenzhen." },
          { question: "Qu'est-ce qu'une ZEE (Zone Économique Exclusive) ?", choices: ["Une zone portuaire interdite d'accès", "Un espace maritime s'étendant jusqu'à 200 milles marins où un État côtier est souverain pour exploiter les ressources", "Une route maritime réservée aux navires de guerre", "Une zone de libre-échange terrestre"], answerIndex: 1, explanation: "Définie par la Convention de Montego Bay en 1982, elle permet l'exploitation de la pêche et du pétrole offshore." },
          { question: "Quel canal relie la mer Méditerranée à la mer Rouge ?", choices: ["Le canal de Panama", "Le canal de Corinthe", "Le canal de Suez", "Le canal du Midi"], answerIndex: 2, explanation: "Inauguré en 1869 en Égypte, il évite de contourner l'Afrique par le Cap de Bonne-Espérance." },
          { question: "Quel grand port européen est la principale porte d'entrée maritime du continent ?", choices: ["Le Havre", "Marseille", "Rotterdam", "Londres"], answerIndex: 2, explanation: "Rotterdam aux Pays-Bas est le plus grand port d'Europe et dessert un immense arrière-pays européen." }
        ]
      }
    ]
  },
  "sciences-technologie": {
    icon: "🧬",
    colorClass: "science",
    chapters: [
      {
        id: "sci-ch1",
        title: "1. Atomes, Molécules & Chimie",
        videoUrl: "https://www.youtube.com/embed/2X6_2JjK_Wc",
        videoKeypoints: [
          "L'atome est neutre et se compose d'un noyau positif entouré d'un nuage d'électrons négatifs.",
          "Les molécules s'écrivent avec des formules chimiques représentant les atomes constitutifs (ex: H₂O).",
          "Lors des transformations chimiques, les atomes se réarrangent : la masse totale est conservée."
        ],
        memo: `<h3>La Structure de l'Atome</h3>
<p>La matière qui nous entoure est constituée d'atomes. Un atome est composé :</p>
<ul>
  <li>D'un <strong>noyau</strong> central (contenant des protons chargés positivement et des neutrons électriquement neutres).</li>
  <li>De <strong>nuages d'électrons</strong> (chargés négativement) qui gravitent autour du noyau.</li>
  <li>Un atome est <strong>électriquement neutre</strong> : il possède autant de protons (charges +) que d'électrons (charges -).</li>
</ul>
<h3>Les Molécules</h3>
<p>Une molécule est un assemblage d'atomes reliés par des liaisons chimiques. Sa composition est donnée par sa <strong>formule chimique</strong> :</p>
<ul>
  <li>Eau : <span class="interactive-formula">H₂O</span> (2 atomes d'Hydrogène, 1 d'Oxygène).</li>
  <li>Dioxyde de carbone : <span class="interactive-formula">CO₂</span> (1 atome de Carbone, 2 d'Oxygène).</li>
  <li>Dioxygène : <span class="interactive-formula">O₂</span> (2 atomes d'Oxygène).</li>
</ul>
<h3>La Conservation de la Masse et Réactions</h3>
<p>Lors d'une réaction chimique, les atomes se réarrangent mais ne disparaissent pas (Rien ne se perd, rien ne se crée, tout se transforme).</p>
<div class="interactive-example-box">
  <strong>Équilibrer une équation-bilan</strong> : Combustion du carbone :<br>
  <span class="interactive-formula">C + O₂ &rarr; CO₂</span> (Équilibrée : 1 C et 2 O de chaque côté).
</div>`,
        flashcards: [
          { question: "De quoi est constitué le noyau d'un atome ?", answer: "De protons (charges positives) et de neutrons (neutres), appelés collectivement les nucléons." },
          { question: "Quelle est la charge globale d'un atome ?", answer: "Elle est nulle (neutre), car un atome possède exactement autant d'électrons (négatifs) que de protons (positifs)." },
          { question: "Quelle est la formule chimique du méthane ?", answer: "CH₄ (1 atome de carbone et 4 atomes d'hydrogène)." },
          { question: "Écris la formule chimique de la molécule de dioxyde de carbone.", answer: "CO₂." },
          { question: "Équilibre l'équation suivante : H₂ + O₂ -> H₂O.", answer: "2 H₂ + O₂ -> 2 H₂O (pour conserver le nombre d'atomes d'oxygène et d'hydrogène)." }
        ],
        quiz: [
          { question: "Quelle est la charge électrique d'un électron ?", choices: ["Positive", "Négative", "Neutre", "Variable"], answerIndex: 1, explanation: "Les électrons orbitent autour du noyau et possèdent une charge élémentaire négative." },
          { question: "Combien d'atomes d'hydrogène contient une molécule de formule C₂H₆O ?", choices: ["1", "2", "6", "9"], answerIndex: 2, explanation: "L'indice placé après le H est 6, ce qui signifie qu'il y a 6 atomes d'Hydrogène dans cette molécule d'éthanol." },
          { question: "Qui a formulé la maxime 'Rien ne se perd, rien ne se crée, tout se transforme' ?", choices: ["Albert Einstein", "Antoine Lavoisier", "Marie Curie", "Dmitri Mendeleïev"], answerIndex: 1, explanation: "Lavoisier a posé les bases de la chimie moderne en montrant la conservation de la masse lors des réactions chimiques." },
          { question: "Quel gaz éteint une allumette enflammée et trouble l'eau de chaux ?", choices: ["Le dioxygène (O₂)", "Le diazote (N₂)", "Le dioxyde de carbone (CO₂)", "Le dihydrogène (H₂)"], answerIndex: 2, explanation: "Le test à l'eau de chaux est le test caractéristique de mise en évidence du dioxyde de carbone." },
          { question: "Quel est le bon coefficient pour équilibrer : ... Fe + 3 O₂ -> 2 Fe₂O₃ ?", choices: ["2", "3", "4", "6"], answerIndex: 2, explanation: "Il y a 2 &times; 2 = 4 atomes de fer (Fe) dans les produits. Il faut donc 4 Fe dans les réactifs." }
        ]
      },
      {
        id: "sci-ch2",
        title: "2. Électricité & Loi d'Ohm",
        videoUrl: "https://www.youtube.com/embed/Pj15b6N-3zE",
        videoKeypoints: [
          "La tension U (en Volts) et l'intensité I (en Ampères) mesurent le courant électrique.",
          "La loi d'Ohm s'écrit U = R x I, reliant la tension, la résistance et l'intensité.",
          "La puissance s'exprime par P = U x I et l'énergie par E = P x t."
        ],
        memo: `<h3>Tension, Intensité et Résistance</h3>
<p>Un circuit électrique est caractérisé par plusieurs grandeurs physiques :</p>
<ul>
  <li>La <strong>tension électrique $U$</strong> : différence de potentiel électrique entre deux points, mesurée en <strong>Volts (V)</strong> à l'aide d'un voltmètre branché en dérivation.</li>
  <li>L'<strong>intensité du courant $I$</strong> : débit des charges électriques dans le fil, mesurée en <strong>Ampères (A)</strong> avec un ampèremètre branché en série.</li>
  <li>La <strong>résistance $R$</strong> : capacité d'un dipôle à s'opposer au passage du courant, mesurée en <strong>Ohms (&Omega;)</strong>.</li>
</ul>

<h3>La Loi d'Ohm</h3>
<p>Pour un conducteur ohmique (résistance), la tension $U$ à ses bornes est proportionnelle à l'intensité $I$ qui le traverse :</p>
<p><span class="interactive-formula">U = R &times; I</span></p>
<div class="interactive-example-box">
  Exemple de calcul : Une résistance de 10 &Omega; est traversée par un courant de 0,5 A. La tension à ses bornes est :<br>
  <span class="interactive-formula">U = 10 &times; 0,5 = 5 V</span>.
</div>

<h3>Puissance et Énergie Électriques</h3>
<ul>
  <li>La <strong>puissance électrique $P$</strong> consommée par un appareil est le produit de la tension par l'intensité :
    <div class="interactive-example-box">
      <span class="interactive-formula">P = U &times; I</span> (avec $P$ en Watts (W), $U$ en Volts (V), $I$ en Ampères (A)).
    </div>
  </li>
  <li>L'<strong>énergie électrique $E$</strong> consommée dépend de la puissance de l'appareil et de sa durée d'utilisation $t$ :
    <div class="interactive-example-box">
      <span class="interactive-formula">E = P &times; t</span> (avec $E$ en Joules (J) si $t$ est en secondes, ou en <strong>Wattheures (Wh)</strong> / kilowattheures (kWh) si $t$ est en heures).
    </div>
  </li>
</ul>`,
        flashcards: [
          { question: "Quelle est l'unité de mesure de la résistance électrique et son symbole ?", answer: "L'Ohm, symbole Ω (Oméga)." },
          { question: "Écris la formule de la loi d'Ohm.", answer: "U = R * I." },
          { question: "Comment se branche un voltmètre dans un circuit ?", answer: "En dérivation (ou en parallèle) aux bornes du dipôle dont on veut mesurer la tension." },
          { question: "Calcule la puissance d'un appareil sous une tension de 230 V traversé par un courant de 2 A.", answer: "P = U * I = 230 * 2 = 460 W." },
          { question: "Quelle formule relie l'énergie E, la puissance P et le temps t ?", answer: "E = P * t." }
        ],
        quiz: [
          { question: "Quelle est la tension aux bornes d'un conducteur ohmique de résistance R = 100 Ω traversé par un courant de I = 0,2 A ?", choices: ["500 V", "20 V", "0,002 V", "100,2 V"], answerIndex: 1, explanation: "U = R &times; I = 100 &times; 0,2 = 20 V." },
          { question: "Dans quel type de branchement insère-t-on un ampèremètre ?", choices: ["En dérivation", "En série", "Au hasard", "En court-circuit"], answerIndex: 1, explanation: "L'ampèremètre doit mesurer le courant qui traverse le circuit, il se branche donc en série." },
          { question: "Si U = R &times; I, quelle est la formule correcte pour trouver I ?", choices: ["I = R / U", "I = U / R", "I = U &times; R", "I = U - R"], answerIndex: 1, explanation: "En divisant les deux côtés par R, on obtient I = U / R." },
          { question: "Quelle est l'unité de la puissance électrique ?", choices: ["Le Joule (J)", "Le Volt (V)", "Le Watt (W)", "L'Ampère (A)"], answerIndex: 2, explanation: "La puissance s'exprime en Watts (symbole W)." },
          { question: "Un radiateur de 2000 W fonctionne pendant 3 heures. Quelle énergie consomme-t-il ?", choices: ["6000 Wh (soit 6 kWh)", "666 Wh", "2003 Wh", "600 J"], answerIndex: 0, explanation: "E = P &times; t = 2000 W &times; 3 h = 6000 Wh, soit 6 kWh." }
        ]
      },
      {
        id: "sci-ch3",
        title: "3. Vitesse & Mouvements",
        videoUrl: "https://www.youtube.com/embed/R96F0zYm0jQ",
        videoKeypoints: [
          "Le mouvement se définit par une trajectoire et une variation de la vitesse au cours du temps.",
          "La force est modélisée par un vecteur exprimant une direction, un sens et une valeur en Newtons.",
          "La masse est invariable, alors que le poids dépend de l'intensité de pesanteur (P = m x g)."
        ],
        memo: `<h3>La Description du Mouvement</h3>
<p>Le mouvement d'un objet se caractérise par sa <strong>trajectoire</strong> (droite, cercle, courbe) et sa <strong>vitesse</strong>.</p>
<ul>
  <li>Mouvement <strong>rectiligne</strong> : la trajectoire est une droite.</li>
  <li>Mouvement <strong>uniforme</strong> : la vitesse reste constante.</li>
  <li>Mouvement <strong>accéléré</strong> : la vitesse augmente au cours du temps.</li>
</ul>
<h3>La Vitesse et sa Formule</h3>
<p>La vitesse $v$ se calcule avec la formule : <span class="interactive-formula">v = d / t</span></p>
<div class="interactive-example-box">
  Unités de vitesse : si $d$ est en mètres (m) et $t$ en secondes (s), alors $v$ est en <strong>mètres par seconde (m/s)</strong>. Si $d$ est en kilomètres (km) et $t$ en heures (h), $v$ est en <strong>km/h</strong>.
</div>

<h3>Le Concept de Force et Gravitation</h3>
<p>Une interaction entre deux objets est modélisée en physique par une <strong>force</strong>. Une force est représentée par un vecteur ayant une direction, un sens et une valeur en <strong>Newton (N)</strong>.</p>
<ul>
  <li><strong>La Gravitation</strong> : Force d'attraction mutuelle qui s'exerce entre deux objets ayant une masse. Elle régit le mouvement des planètes.</li>
  <li><strong>Poids vs Masse</strong> :
    <ul>
      <li>La masse $m$ (en kg) mesure la quantité de matière (invariable).</li>
      <li>Le poids $P$ (en N) est la force de pesanteur exercée par la Terre sur l'objet.</li>
      <li>Formule : <span class="interactive-formula">P = m &times; g</span> (où $g$ est l'intensité de la pesanteur, environ 9,8 N/kg sur Terre).</li>
    </ul>
  </li>
</ul>`,
        flashcards: [
          { question: "Quelle est l'unité légale de la force en physique ?", answer: "Le Newton (symbole N)." },
          { question: "Quelle est la différence fondamentale entre le poids et la masse d'un objet ?", answer: "La masse est la quantité de matière (en kg) et ne change pas. Le poids est la force d'attraction (en N) et dépend de l'astre où l'on se trouve." },
          { question: "Écris la formule reliant le poids P, la masse m et l'intensité de la pesanteur g.", answer: "P = m * g." },
          { question: "Si un mouvement se fait en ligne droite et à vitesse constante, comment qualifie-t-on ce mouvement ?", answer: "Rectiligne et uniforme." },
          { question: "Quelle est la vitesse en m/s d'un coureur qui parcourt 100 mètres en 10 secondes ?", answer: "v = 100 / 10 = 10 m/s." }
        ],
        quiz: [
          { question: "Avec quel appareil mesure-t-on la valeur d'une force en physique ?", choices: ["Un thermomètre", "Une balance", "Un dynamomètre", "Un ampèremètre"], answerIndex: 2, explanation: "Le dynamomètre mesure les forces en Newton. La balance mesure la masse en kg." },
          { question: "Si la masse d'un astronaute est de 70 kg sur Terre, quelle sera sa masse sur la Lune ?", choices: ["Plus faible", "Plus élevée", "70 kg", "0 kg"], answerIndex: 2, explanation: "La masse ne dépend pas de l'endroit, elle est constante. C'est son poids (force) qui sera environ 6 fois plus faible sur la Lune." },
          { question: "Calculez le poids sur Terre d'un objet de masse m = 5 kg (avec g = 10 N/kg).", choices: ["0.5 N", "15 N", "50 N", "2 N"], answerIndex: 2, explanation: "P = m &times; g = 5 kg &times; 10 N/kg = 50 N." },
          { question: "Un cycliste roule à la vitesse constante de 25 km/h. Quel est le type de son mouvement ?", choices: ["Rectiligne accéléré", "Uniforme", "Ralenti", "Circulaire"], answerIndex: 1, explanation: "Puisque la vitesse est constante, le mouvement est qualifié d'uniforme." },
          { question: "Quel scientifique a énoncé la loi de la gravitation universelle au XVIIe siècle ?", choices: ["Albert Einstein", "Isaac Newton", "Galilée", "Copernic"], answerIndex: 1, explanation: "Isaac Newton a formulé la loi de la gravitation universelle après avoir observé la chute des corps sur Terre." }
        ]
      },
      {
        id: "sci-ch4",
        title: "4. Tectonique, Volcans & Séismes",
        videoUrl: "https://www.youtube.com/embed/Rk_eNcsP2c8",
        videoKeypoints: [
          "La lithosphère terrestre est découpée en plaques rigides flottant sur l'asthénosphère ductile.",
          "Les séismes se déclenchent à partir d'un foyer souterrain, propageant des ondes destructrices à l'épicentre.",
          "Les volcans se divisent en deux types distincts : effusifs (lave fluide) et explosifs (nuées ardentes)."
        ],
        memo: `<h3>La Dérive des Continents et Plaques</h3>
<p>La surface de la Terre est découpée en morceaux rigides appelés <strong>plaques lithosphériques</strong> qui se déplacent très lentement les unes par rapport aux autres (quelques centimètres par an).</p>
<ul>
  <li><strong>Divergence</strong> : Les plaques s'écartent au niveau des dorsales océaniques, créant de la nouvelle croûte.</li>
  <li><strong>Convergence</strong> : Les plaques se rapprochent au niveau des fosses de subduction ou des chaînes de montagnes (collisions).</li>
</ul>
<h3>Les Séismes</h3>
<p>Un séisme est une secousse brutale du sol provoquée par la rupture de roches en profondeur sous l'effet de contraintes mécaniques.</p>
<ul>
  <li>Le point de rupture des roches s'appelle le <strong>foyer</strong>.</li>
  <li>L'<strong>épicentre</strong> est le point de la surface terrestre situé à la verticale du foyer, là où les secousses sont les plus fortes.</li>
</ul>
<h3>Le Volcanisme</h3>
<p>Il existe deux grands types d'éruptions volcaniques :</p>
<ul>
  <li><strong>Effusif (volcans rouges)</strong> : Lave fluide qui s'écoule facilement, faible dangerosité immédiate (Ex: Le Piton de la Fournaise).</li>
  <li><strong>Explosif (volcans gris)</strong> : Lave visqueuse qui bouche le cratère, provoquant des explosions dévastatrices avec émission de <span class="interactive-formula">nuées ardentes</span> (gaz chauds et cendres). <div class="interactive-example-box">Exemple : Le Vésuve ou la Montagne Pelée.</div></li>
</ul>`,
        flashcards: [
          { question: "Quelle théorie développée par Alfred Wegener explique le mouvement des continents ?", answer: "La dérive des continents (théorie de la tectonique des plaques)." },
          { question: "Qu'est-ce que l'épicentre d'un séisme ?", answer: "Le point à la surface de la Terre situé directement à la verticale du foyer, où les secousses et les dégâts sont généralement les plus intenses." },
          { question: "Quelles sont les deux grandes zones de contact entre les plaques tectoniques ?", answer: "Les zones de divergence (écartement au niveau des dorsales) et les zones de convergence (rapprochement/subduction/collision)." },
          { question: "Décris une éruption volcanique explosive.", answer: "Éruption caractérisée par une lave très visqueuse, de violentes explosions, la projection de cendres et la formation de nuées ardentes (nuages pyroclastiques)." },
          { question: "Quel appareil mesure et enregistre les ondes sismiques ?", answer: "Un sismographe (qui produit un tracé appelé sismogramme)." }
        ],
        quiz: [
          { question: "Comment s'appelle l'appareil qui enregistre les vibrations du sol lors d'un séisme ?", choices: ["Un baromètre", "Un sismographe", "Un altimètre", "Un anémomètre"], answerIndex: 1, explanation: "Le sismographe capte les ondes sismiques et enregistre un sismogramme." },
          { question: "Quel type de volcanisme rejette des nuées ardentes mortelles ?", choices: ["Le volcanisme effusif", "Le volcanisme admissif", "Le volcanisme sous-marin", "Le volcanisme explosif"], answerIndex: 3, explanation: "Les volcans explosifs (gris) rejettent des nuées ardentes de gaz brûlants et de cendres à très haute vitesse." },
          { question: "Comment s'appelle le point précis en profondeur où se produit la rupture de la roche lors d'un séisme ?", choices: ["L'épicentre", "Le foyer", "Le cratère", "La faille"], answerIndex: 1, explanation: "Le foyer (ou hypocentre) est le point de départ de la rupture rocheuse et des ondes sismiques." },
          { question: "Quel scientifique a proposé le premier l'idée de la dérive des continents en 1912 ?", choices: ["Charles Darwin", "Alfred Wegener", "Louis Pasteur", "Albert Einstein"], answerIndex: 1, explanation: "Alfred Wegener a remarqué la complémentarité des côtes de l'Amérique du Sud et de l'Afrique." },
          { question: "Qu'est-ce que la subduction ?", choices: ["Le glissement d'une plaque océanique sous une autre plaque", "La création d'une île volcanique", "L'écartement de deux plaques", "L'érosion des falaises"], answerIndex: 0, explanation: "La subduction se produit lorsqu'une plaque lithosphérique océanique dense plonge sous une plaque continentale moins dense." }
        ]
      },
      {
        id: "sci-ch5",
        title: "5. Système Nerveux & Puberté",
        videoUrl: "https://www.youtube.com/embed/Q4Z1jZ-jG0I",
        videoKeypoints: [
          "La puberté est déclenchée par des hormones cérébrales stimulant les testicules ou les ovaires.",
          "Les hormones sexuelles (testostérone, œstrogènes) circulent par le sang pour agir sur les organes cibles.",
          "Le système nerveux transmet des signaux électriques (influx) par les neurones et chimiques via les synapses."
        ],
        memo: `<h3>La Puberté et les Hormones</h3>
<p>La <strong>puberté</strong> est l'étape du développement où le corps change pour acquérir la capacité de se reproduire. Ces transformations sont déclenchées par des <strong>hormones</strong> (molécules messagères voyageant par le sang) :</p>
<ul>
  <li>Le cerveau (hypophyse) sécrète des hormones qui activent les organes reproducteurs (testicules chez le garçon, ovaires chez la fille).</li>
  <li>Les testicules produisent de la <strong>testostérone</strong>, provoquant la production de spermatozoïdes et les caractères secondaires (voix qui mue, poils, croissance musculaire).</li>
  <li>Les ovaires produisent des <strong>œstrogènes</strong> et de la <strong>progestérone</strong>, déclenchant l'ovulation, les règles et le développement des seins.</li>
</ul>

<h3>Le Système Nerveux</h3>
<p>Le système nerveux permet de percevoir l'environnement, de réfléchir et de commander les mouvements. Il comprend :</p>
<ul>
  <li>Les **organes sensoriels** (yeux, oreilles...) qui captent des stimuli.</li>
  <li>Les **centres nerveux** : le <strong>cerveau</strong> et la <strong>moelle épinière</strong> qui analysent les messages.</li>
  <li>Les <strong>nerfs</strong> qui transmettent les messages sous forme de signaux électriques rapides appelés <strong>messages nerveux</strong>.</li>
</ul>
<div class="interactive-example-box">
  <strong>Le fonctionnement d'un neurone</strong> :
  Les neurones sont des cellules spécialisées. Au niveau d'une <span class="interactive-formula">synapse</span>, le message passe d'un neurone à un autre grâce à des messagers chimiques appelés <strong>neurotransmetteurs</strong>.
</div>`,
        flashcards: [
          { question: "Qu'est-ce qu'une hormone ?", answer: "Une substance chimique produite par une glande, libérée dans le sang, qui modifie le fonctionnement d'un organe cible." },
          { question: "Quelle hormone sexuelle principale est produite par les testicules chez le garçon ?", answer: "La testostérone." },
          { question: "De quoi est composé le système nerveux central ?", answer: "Du cerveau et de la moelle épinière." },
          { question: "Comment les neurones communiquent-ils entre eux au niveau des synapses ?", answer: "Grâce à des molécules chimiques appelées neurotransmetteurs." },
          { question: "Qu'est-ce qu'un message nerveux ?", answer: "Un signal électrique circulant le long des fibres nerveuses (axones)." }
        ],
        quiz: [
          { question: "Quelle glande située dans le cerveau lance le signal hormonal de la puberté ?", choices: ["L'hypophyse", "La thyroïde", "Le pancréas", "Le foie"], answerIndex: 0, explanation: "L'hypophyse sécrète les hormones cérébrales qui stimulent les testicules et les ovaires." },
          { question: "Quelle hormone est principalement responsable du développement des caractères sexuels secondaires chez la fille ?", choices: ["La testostérone", "L'insuline", "L'œstrogène", "L'adrénaline"], answerIndex: 2, explanation: "Les œstrogènes produits par les ovaires guident le développement pubertaire féminin." },
          { question: "Par quelle voie circulent les hormones dans tout le corps ?", choices: ["Par les nerfs", "Par les vaisseaux sanguins", "Par l'appareil digestif", "Par l'air"], answerIndex: 1, explanation: "Les hormones sont transportées par le sang (système cardiovasculaire)." },
          { question: "Comment appelle-t-on le signal électrique qui se propage le long des fibres nerveuses ?", choices: ["Une décharge statique", "Un influx nerveux (ou message nerveux)", "Un flux hormonal", "Un courant continu"], answerIndex: 1, explanation: "Le message nerveux est de nature électrique le long des axones." },
          { question: "Quelle est la fonction d'un nerf moteur ?", choices: ["Transmettre les odeurs", "Transmettre les ordres de mouvement du cerveau vers les muscles", "Transmettre la douleur vers le cerveau", "Sécréter de la testostérone"], answerIndex: 1, explanation: "Les nerfs moteurs transmettent les messages nerveux efférents vers les effecteurs (les muscles) pour réaliser une action." }
        ]
      },
      {
        id: "sci-ch6",
        title: "6. Réseaux & Programmation Scratch",
        videoUrl: "https://www.youtube.com/embed/f9N2QpD-wK8",
        videoKeypoints: [
          "Un réseau informatique lie des machines identifiées par des adresses IP uniques.",
          "Le routeur a pour rôle d'acheminer les paquets de données d'un sous-réseau à un autre.",
          "Dans Scratch, les boucles répètent des scripts et les variables stockent des données modifiables."
        ],
        memo: `<h3>Les Réseaux Informatiques</h3>
<p>Un réseau permet à plusieurs machines (ordinateurs, smartphones, serveurs) de communiquer entre elles.</p>
<ul>
  <li><strong>Adresse IP</strong> : Identifiant unique attribué à chaque appareil connecté sur un réseau (ex: 192.168.1.1).</li>
  <li><strong>Le Routeur</strong> : Appareil qui aiguille les données (découpées en paquets) entre différents réseaux pour les acheminer à destination.</li>
</ul>

<h3>Algorithmique avec Scratch</h3>
<p>Scratch est un langage visuel par blocs qui permet d'apprendre la logique de programmation.</p>
<ul>
  <li><strong>Variables</strong> : Des boîtes mémoires nommées stockant une valeur modifiable.
    <div class="interactive-example-box">
      Exemple : <span class="interactive-formula">mettre [score] à [0]</span>.
    </div>
  </li>
  <li><strong>Structures Conditionnelles</strong> :
    <div class="interactive-example-box">
      Si <span class="interactive-formula">touche [espace] pressée ?</span> alors faire... Sinon faire...
    </div>
  </li>
  <li><strong>Boucles</strong> : Permettent de répéter des instructions (Répéter 10 fois, Répéter indéfiniment, Répéter jusqu'à ce que).</li>
</ul>`,
        flashcards: [
          { question: "Qu'est-ce qu'une adresse IP ?", answer: "Un numéro unique qui identifie chaque appareil connecté à un réseau informatique." },
          { question: "Quel est le rôle d'un routeur dans un réseau ?", answer: "Il dirige les paquets de données entre différents réseaux pour qu'ils atteignent leur destination." },
          { question: "Dans Scratch, comment appelle-t-on le bloc 'Répéter indéfiniment' ?" , answer: "Une boucle infinie." },
          { question: "Qu'est-ce qu'une variable ?", answer: "Une boîte en mémoire avec un nom qui stocke une donnée (nombre ou texte) pouvant changer au cours du programme." },
          { question: "À quoi sert une structure conditionnelle 'Si... Alors... Sinon' ?", answer: "À n'exécuter certaines instructions que si une condition est vérifiée, et d'autres sinon." }
        ],
        quiz: [
          { question: "Quel bloc Scratch sert de point de départ habituel pour lancer un script de jeu ?", choices: ["Quand je reçois un message", "Quand le drapeau vert est cliqué", "Répéter indéfiniment", "Mettre score à 0"], answerIndex: 1, explanation: "Le drapeau vert lance l'exécution globale de la plupart des projets Scratch." },
          { question: "Si une variable 'X' vaut 5, et qu'on applique l'instruction 'ajouter 2 à X', combien vaut 'X' ensuite ?", choices: ["2", "5", "7", "10"], answerIndex: 2, explanation: "'Ajouter 2' augmente la valeur actuelle de 5, ce qui donne 7 (5 + 2 = 7)." },
          { question: "Quelle forme géométrique ont les blocs de conditions dans Scratch ?", choices: ["Ronde", "Ovale", "Rectangulaire", "Hexagonale (six côtés)"], answerIndex: 3, explanation: "Les blocs hexagonaux représentent des conditions booléennes (qui renvoient Vrai ou Faux)." },
          { question: "Si une boucle 'Répéter 5 fois' contient le bloc 'ajouter 10 à XP', combien d'XP sera ajouté au total ?", choices: ["10 XP", "5 XP", "50 XP", "15 XP"], answerIndex: 2, explanation: "L'instruction est répétée 5 fois, donc 5 &times; 10 = 50 XP." },
          { question: "Qu'est-ce qu'un algorithme ?", choices: ["Un logiciel de dessin", "Une suite d'instructions précises et ordonnées pour résoudre un problème", "Un composant matériel de l'ordinateur", "Un type de virus informatique"], answerIndex: 1, explanation: "C'est la recette logique étape par étape qui sera traduite en programme informatique." }
        ]
      }
    ]
  }
};
