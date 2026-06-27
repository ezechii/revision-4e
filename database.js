// Base de données éducative pour le site de révisions 4ème (Passage en 3ème)
const database = {
  "français": {
    icon: "📚",
    colorClass: "french",
    chapters: [
      {
        id: "fr-ch1",
        title: "1. Classes & Fonctions de Mots",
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
        title: "2. Temps du Récit (Imparfait & Passé Simple)",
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
        id: "fr-ch3",
        title: "3. Accord du Participe Passé",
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
        id: "fr-ch4",
        title: "4. Réalisme & Fantastique",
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
  <li><strong>Œuvre clé</strong> : <span class="interactive-formula">Le Horla</span> de Maupassant. <div class="interactive-example-box">Le narrateur doute de sa raison face à une présence invisible chez lui.</div>)</li>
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
        title: "1. Nombres Relatifs & Fractions",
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
        title: "2. Théorème de Pythagore",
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
        id: "math-ch3",
        title: "3. Calcul Littéral & Équations",
        memo: `<h3>La Distributivité Simple</h3>
<p>Développer une expression, c'est transformer un produit en une somme ou une différence.</p>
<p>Formule de la distributivité simple : <span class="interactive-formula">k &times; (a + b) = k &times; a + k &times; b</span></p>
<div class="interactive-example-box">
  Exemple de développement : <span class="interactive-formula">3(x + 5) = 3 &times; x + 3 &times; 5 = 3x + 15</span>.
</div>

<h3>Résoudre une Équation du Premier Degré</h3>
<p>Résoudre l'équation <span class="interactive-formula">ax + b = c</span> consiste à trouver la valeur de l'inconnue $x$ pour laquelle l'égalité est vraie.</p>
<p>Règle d'or : On effectue <strong>les mêmes opérations</strong> des deux côtés du signe égal.</p>
<div class="interactive-example-box">
  Exemple de résolution : Soit <span class="interactive-formula">2x + 5 = 13</span>.<br>
  1) On soustrait 5 des deux côtés : 2x = 13 - 5 &rArr; 2x = 8.<br>
  2) On divise par 2 des deux côtés : x = 8 / 2 &rArr; <span class="interactive-formula">x = 4</span>.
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
        title: "4. Proportionnalité & Pourcentages",
        memo: `<h3>Proportionnalité et Produits en Croix</h3>
<p>Deux grandeurs sont proportionnelles si l'on peut passer de l'une à l'autre en multipliant par un coefficient constant.</p>
<p>Pour trouver une valeur manquante (quatrième proportionnelle) dans un tableau :</p>
<table>
  <tr><td>a (Ex: 3)</td><td>b (Ex: 15)</td></tr>
  <tr><td>c (Ex: 4)</td><td>x (Inconnu)</td></tr>
</table>
<p>On applique le produit en croix : <span class="interactive-formula">x = (b &times; c) / a</span></p>
<div class="interactive-example-box">
  Exemple : <span class="interactive-formula">x = (15 &times; 4) / 3 = 60 / 3 = 20</span>.
</div>

<h3>Les Pourcentages</h3>
<ul>
  <li><strong>Calculer un pourcentage</strong> : Appliquer $p\%$ à une quantité $X$ revient à calculer : <span class="interactive-formula">X &times; p/100</span>.
    <div class="interactive-example-box">
      Exemple : Une réduction de 20% sur un article à 80 €. Le montant de la remise est : <span class="interactive-formula">80 &times; 20/100 = 16 €</span>.
    </div>
  </li>
</ul>

<h3>Vitesse Moyenne</h3>
<p>La vitesse moyenne $v$ est égale à la distance $d$ parcourue divisée par la durée du parcours $t$ :</p>
<p><span class="interactive-formula">v = d / t</span> (formules dérivées : <span class="interactive-formula">d = v &times; t</span> et <span class="interactive-formula">t = d / v</span>)</p>`,
        flashcards: [
          { question: "Comment calcule-t-on une quatrième proportionnelle avec le produit en croix pour un tableau [a, b ; c, x] ?", answer: "x = (b * c) / a." },
          { question: "Comment applique-t-on un pourcentage de 30% sur un prix de 60 € ?", answer: "On calcule 60 * (30/100) = 18 €." },
          { question: "Écris la formule de la vitesse moyenne en fonction de la distance d et du temps t.", answer: "v = d / t." },
          { question: "Convertis une vitesse de 2 heures pour 120 km en km/h.", answer: "v = 120 / 2 = 60 km/h." },
          { question: "Si un prix augmente de 10% puis de 10%, l'augmentation globale est-elle de 20% ?", answer: "Non, elle est de 21% car les hausses successives se multiplient (1,10 * 1,10 = 1,21)." }
        ],
        quiz: [
          { question: "Un pantalon vaut 50 €. Il est en solde à -30%. Quelle est la réduction en euros ?", choices: ["15 €", "35 €", "30 €", "5 €"], answerIndex: 0, explanation: "La réduction est de 50 &times; 30/100 = 15 €. Le prix final sera de 35 €." },
          { question: "Une voiture roule à 80 km/h pendant 2h30. Quelle distance parcourt-elle ?", choices: ["160 km", "200 km", "240 km", "180 km"], answerIndex: 1, explanation: "2h30 = 2,5 heures. d = v &times; t = 80 &times; 2,5 = 200 km." },
          { question: "Si 4 cahiers coûtent 6 €, combien coûtent 10 cahiers ?", choices: ["12 €", "15 €", "10 €", "24 €"], answerIndex: 1, explanation: "Par produit en croix : (6 &times; 10) / 4 = 60 / 4 = 15 €." },
          { question: "Un gâteau de 400g contient 15% de sucre. Quelle est la masse de sucre dans ce gâteau ?", choices: ["15g", "60g", "40g", "30g"], answerIndex: 1, explanation: "Masse de sucre = 400 &times; 15/100 = 60g." },
          { question: "Un coureur parcourt 10 km en 30 minutes. Quelle est sa vitesse moyenne en km/h ?", choices: ["5 km/h", "15 km/h", "20 km/h", "30 km/h"], answerIndex: 2, explanation: "30 minutes correspond à 0,5 heure. v = d / t = 10 / 0,5 = 20 km/h." }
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
        title: "1. Révolution Française & Empire",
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
  <li><strong>Fin de l'Empire</strong> : Défaites militaires successives (Campagne de Russie) et défaite finale de <span class="interactive-formula">Waterloo (1815)</span>.</li>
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
        id: "hg-ch2",
        title: "2. Révolution Industrielle",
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
        id: "hg-ch3",
        title: "3. Urbanisation du Monde",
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
          { question: "Qu'est-ce qu'une 'Shrinking City' ?", choices: ["Une ville construite sous terre", "Une ville en déclin démographique et économique", "Une ville réservée aux piétons", "Une ville de gratte-ciels"], answerIndex: 1, explanation: "Exemple typique : Détroit aux États-Unis, affectée par la désindustrialisation." },
          { question: "Où se trouvent généralement les bidonvilles dans les métropoles des pays en développement ?", choices: ["Dans le CBD", "Dans le centre historique", "En périphérie ou sur des zones à risques", "Dans les parcs nationaux"], answerIndex: 2, explanation: "Les populations pauvres s'installent sur des terrains vacants, souvent insalubres ou instables (pentes, marécages)." },
          { question: "Quelle métropole est la plus peuplée du monde avec près de 37 millions d'habitants ?", choices: ["New York", "Paris", "Tokyo", "Lagos"], answerIndex: 2, explanation: "L'aire urbaine du Grand Tokyo reste la plus grande agglomération de la planète." }
        ]
      },
      {
        id: "hg-ch4",
        title: "4. Mers, Océans & Mondialisation",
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
        title: "2. Vitesse & Interactions",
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
        id: "sci-ch3",
        title: "3. Tectonique, Volcans & Séismes",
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
        id: "sci-ch4",
        title: "4. Algorithmes & Scratch",
        memo: `<h3>Les Variables</h3>
<p>Une variable est comme une boîte dans la mémoire de l'ordinateur, contenant une valeur (texte ou nombre) qui peut changer au cours de l'exécution du programme.</p>
<div class="interactive-example-box">
  Exemple Scratch : <span class="interactive-formula">mettre [score] à [0]</span> ou <span class="interactive-formula">ajouter [1] à [score]</span>.
</div>

<h3>Les Structures Conditionnelles</h3>
<p>Elles permettent d'exécuter certaines instructions seulement si une condition est remplie.</p>
<ul>
  <li>Structure <strong>Si... Alors... Sinon...</strong> :
    <div class="interactive-example-box">
      <strong>Exemple</strong> :<br>
      Si <span class="interactive-formula">score &gt; 10</span> alors<br>
      &nbsp;&nbsp;dire [Gagné !]<br>
      Sinon<br>
      &nbsp;&nbsp;dire [Continuez...]
    </div>
  </li>
</ul>

<h3>Les Boucles (Répétitions)</h3>
<p>Une boucle répète un bloc d'instructions plusieurs fois ou jusqu'à ce qu'une condition soit validée.</p>
<ul>
  <li><strong>Répéter 10 fois</strong> : boucle à compteur fixe.</li>
  <li><strong>Répéter indéfiniment</strong> : boucle infinie (ex: pour écouter des événements).</li>
  <li><strong>Répéter jusqu'à ce que [condition]</strong> : boucle conditionnelle.</li>
</ul>`,
        flashcards: [
          { question: "Qu'est-ce qu'une variable en informatique ?", answer: "Un espace de stockage nommé en mémoire qui permet de conserver une donnée (nombre ou texte) pouvant changer durant le programme." },
          { question: "Comment fonctionne le bloc 'Si [condition] Alors... Sinon...' ?", answer: "Si la condition est vraie, le code dans la partie 'Alors' est exécuté. Si elle est fausse, c'est le code de la partie 'Sinon' qui est lancé." },
          { question: "Dans Scratch, quel type de bloc permet de répéter des instructions un nombre précis de fois ?", answer: "La boucle 'Répéter (N) fois'." },
          { question: "Qu'est-ce qu'un événement dans Scratch ?", answer: "Un déclencheur qui démarre un script, comme 'Quand le drapeau vert est cliqué' ou 'Quand la touche espace est pressée'." },
          { question: "À quoi sert un opérateur de comparaison dans un algorithme ?", answer: "À comparer deux valeurs (ex: inférieur à, supérieur à, égal) pour renvoyer un résultat Vrai ou Faux utilisable dans une condition." }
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
