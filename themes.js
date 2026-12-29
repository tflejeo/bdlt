// Tout le contenu du site. Un thème = un terrier, un élément de `levels` = un niveau.
// facets : [ce qu'on raconte, ce qu'on a étudié, l'avis du sceptique, ce qui reste ouvert]
const THEMES = [
  {
    id: 'corps', name: 'Sortir de son corps', hint: 'Voyage astral, rêve lucide, Gateway',
    belief: 'Peut-on vraiment sortir de son corps ?',
    levels: [
      {
        title: 'La chute dans le lit',
        lead: "Tu t'endors, le sol se dérobe, tu sursautes. Ton corps vient de t'envoyer une fausse information, et tu y as cru.",
        ask: "Ça t'est déjà arrivé ?",
        answers: [
          ['Oui, souvent', "Comme à énormément de monde. Personne n'en conclut qu'il est vraiment tombé : garde cette idée pour la suite."],
          ['Une fois ou deux', "C'est banal dans la plupart des cas. L'intéressant est ailleurs : la sensation était convaincante."],
          ['Jamais', "Ou tu ne t'en souviens pas : l'endormissement laisse peu de traces en mémoire."],
        ],
        facets: [
          "Une marche ratée, un trou, une chute de quelques mètres. Parfois une image ou un bruit accompagne le sursaut.",
          "On parle de sursaut hypnique : une contraction brève des muscles à la frontière entre veille et sommeil.",
          "Le cerveau change de régime et interprète mal les signaux du corps. Rien de mystérieux.",
          "On ne sait pas précisément pourquoi il existe, ni pourquoi il prend si souvent la forme d'une chute.",
        ],
        tease: 'Plus bas : le corps dort, toi non.',
      },
      {
        title: 'Le corps dort, toi non',
        lead: "Réveillé, incapable de bouger, avec parfois la certitude que quelqu'un est dans la pièce. Ou l'inverse : endormi, et conscient de rêver.",
        ask: 'Lequel as-tu vécu ?',
        answers: [
          ['La paralysie du sommeil', 'Impressionnant, mais connu. Beaucoup de récits de sortie du corps commencent exactement là.'],
          ['Le rêve lucide', "Tu sais donc qu'on peut être lucide dans un monde fabriqué par son cerveau. C'est l'argument des sceptiques, et le terrain de jeu des explorateurs."],
          ['Aucun des deux', 'Tu descends donc en terrain inconnu.'],
        ],
        facets: [
          "Une présence, un poids sur la poitrine, des vibrations, puis la sensation de flotter au-dessus du lit.",
          "Une synthèse sur plus de 36 000 personnes estime qu'environ 8 % de la population générale connaît au moins un épisode de paralysie. Le rêve lucide a été démontré en laboratoire par des signaux des yeux convenus d'avance avec les dormeurs.",
          "En sommeil paradoxal, les muscles sont bloqués. Si l'esprit se réveille avant eux, le rêve déborde dans la chambre.",
          "Un rêve très réaliste et une « sortie » sont-ils la même expérience ? Ceux qui disent avoir vécu les deux répondent souvent non.",
        ],
        sources: [['Sharpless et Barber, synthèse sur la paralysie du sommeil', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3156892/']],
        tease: "Plus bas : une électrode, et la patiente se voit d'en haut.",
      },
      {
        title: "L'interrupteur",
        lead: "En 2002, des médecins suisses examinent une patiente épileptique. Ils stimulent un point précis de son cerveau, et elle se voit allongée dans son lit, d'en haut.",
        ask: "Qu'est-ce que ça prouve, pour toi ?",
        answers: [
          ['Que tout se passe dans le cerveau', "C'est la lecture la plus économe. Mais déclencher une expérience ne dit pas toujours tout de son origine."],
          ['Que le cerveau ouvre une porte', "C'est la réponse des croyants. L'idée est séduisante, mais personne n'a trouvé comment la tester."],
          ['Pas grand-chose encore', "Position solide. Il s'agit d'une seule patiente."],
        ],
        facets: [
          "Se voir de dessus, léger, calme, avec une vue nette de la pièce. Environ une personne sur dix dit l'avoir vécu, selon les chiffres repris dans la presse.",
          "Stimuler le gyrus angulaire droit a reproduit l'effet plusieurs fois. En 2007, Henrik Ehrsson a créé une illusion voisine chez des volontaires en bonne santé, avec des caméras et des lunettes vidéo.",
          "Se sentir « dans » son corps est une construction du cerveau, à partir de la vue, du toucher et de l'équilibre. Quand le montage rate, on se retrouve ailleurs.",
          "Les illusions de laboratoire restent plus faibles que les récits spontanés. Différence de degré, ou de nature ?",
        ],
        sources: [['Blanke et ses collègues, Nature, 2002', 'https://www.nature.com/articles/419269a'], ['Ehrsson, Science, 2007', 'https://pubmed.ncbi.nlm.nih.gov/17717177/'], ['Une personne sur dix, ScienceDaily', 'https://www.sciencedaily.com/releases/2007/08/070823141057.htm']],
        tease: 'Plus bas : un rapport militaire, et une page qui manque.',
      },
      {
        title: 'La page 25',
        lead: "En 1983, un officier de l'armée américaine rend un rapport très sérieux sur la méthode Gateway, faite pour modifier la conscience et sortir de son corps. On le retrouve plus tard dans les archives de la CIA. Il manque une page.",
        ask: 'Ta première réaction ?',
        answers: [
          ["S'ils ont enquêté, il y a quelque chose", "Un document officiel prouve que quelqu'un s'est posé la question, pas que la réponse est oui."],
          ["L'armée a testé n'importe quoi", "La guerre froide a en effet financé des pistes étranges, par peur que l'autre camp les trouve en premier."],
          ['Où est la page 25 ?', "La CIA a répondu ne pas l'avoir. Une copie a refait surface plus tard, sans authentification officielle."],
        ],
        facets: [
          "Robert Monroe, homme de radio, dit avoir commencé à quitter son corps en 1958, sans l'avoir cherché. Il en tire un livre, un institut et une méthode sonore : le « Gateway ».",
          "L'étude AWARE a suivi 2 060 arrêts cardiaques dans 15 hôpitaux. Sur 101 survivants interrogés en détail, 2 % gardaient un souvenir précis de la réanimation, et un seul récit a pu être recoupé avec les faits.",
          "Le rapport de 1983 est une analyse théorique, pas une expérience contrôlée. Et un seul récit vérifié, c'est trop peu pour conclure.",
          "Ce patient semble avoir été conscient pendant l'arrêt cardiaque. Souvenir réel, ou formé juste avant ou après ? La question reste débattue.",
        ],
        sources: [["Le rapport Gateway et l'enquête sur la page 25", 'https://www.theblackvault.com/documentarchive/stargate-collection-analysis-and-assessment-of-gateway-process-9-june-1983/'], ["L'étude AWARE, université de Southampton", 'https://www.southampton.ac.uk/news/2014/10/07-worlds-largest-near-death-experiences-study.page']],
        tease: 'Plus bas : les carnets de ceux qui essaient.',
      },
      {
        title: 'Ceux qui essaient',
        lead: "Ici, plus de consensus. Des gens s'entraînent, tiennent des carnets et reviennent avec des récits.",
        ask: "Et si on te proposait d'essayer ?",
        answers: [
          ['Je tente', "Commence par un carnet de rêves au réveil : ça ne t'engage à rien."],
          ['Je préfère lire', 'La pile est juste en dessous.'],
          ['Sans moi', "Très bien. Un terrier se visite aussi depuis l'entrée."],
        ],
        facets: [
          "Corps endormi, esprit éveillé, puis une vibration et un décollage. Les méthodes varient, le scénario se ressemble.",
          "Le test qui trancherait : lire, depuis le plafond, une image cachée que personne dans la pièce ne connaît. AWARE avait prévu ce dispositif, mais aucun patient n'a permis de le vérifier.",
          "On trouve ce qu'on s'entraîne à trouver. Des récits semblables peuvent venir de cerveaux semblables.",
          "Pourquoi cette expérience change-t-elle parfois la vie de ceux qui la vivent, qu'elle soit « réelle » ou non ?",
        ],
        shelves: [
          { title: 'Les méthodes du carnet', items: [
            ['La technique indirecte', "Se réveiller après six heures de sommeil, se recoucher, puis imaginer un mouvement à chaque réveil : nager, tourner, se frotter les mains. Avoir décidé à l'avance quoi faire une fois « dehors »."],
            ['Le trajet imaginé', "La visualisation sensori-motrice de Michael Raduga : parcourir en pensée le chemin du lit à la rue, étape par étape, en touchant trois objets à chaque fois."],
            ['Le mouvement intérieur', "S'asseoir et se recoucher, de moins en moins, jusqu'à ne garder que l'intention du geste."],
            ['Le son aigu', "Écouter le sifflement ténu qu'on perçoit au calme, et rester dessus."],
            ['Yoga nidra, état vibratoire, Gateway', "Trois familles d'exercices : relaxation guidée, attention promenée dans le corps, sons dans un casque."],
          ] },
          { title: 'À lire', items: [
            ['Les Thanatonautes, Bernard Werber', "Un roman : des explorateurs cartographient l'au-delà."],
            ['Le Voyage hors du corps, Robert Monroe', 'Le témoignage fondateur.'],
            ['Adventures Beyond the Body, William Buhlman', 'Un récit et des techniques, en anglais.'],
            ['Seeing Myself, Susan Blackmore', 'Une psychologue vit une sortie du corps, enquête et devient sceptique. En anglais.'],
          ] },
          { title: 'À voir et à écouter', items: [
            ['Méditation guidée pour le voyage astral', 'Gaia Meditation, YouTube.', 'https://www.youtube.com/watch?v=cS-mwDX2Syo'],
            ['Astral Projection 3D Experience', 'Your Youniverse, YouTube, en anglais. Au casque.', 'https://www.youtube.com/watch?v=jHCTJyFjPk4'],
            ['Yoga Nidra for Astral Projection', 'RosalieYoga, YouTube, en anglais.', 'https://www.youtube.com/watch?v=upOJc8OSEBA'],
            ["Sortie hors du corps : la technique VELO", 'Borvo voyageur de la conscience, YouTube.', 'https://www.youtube.com/watch?v=m4V_DBqTIQU'],
          ] },
        ],
        care: "Évite ces pratiques si tu traverses une période fragile, si tu as des antécédents de psychose ou de dissociation, ou si tu dors mal. Une expérience qui t'angoisse ou se répète mérite d'en parler à un médecin.",
      },
    ],
  },
  {
    id: 'souffle', name: 'Le souffle et les sons', hint: 'Wim Hof, 963 Hz, kundalini',
    belief: 'Un souffle ou un son peut-il changer ta conscience ?',
    levels: [
      {
        title: 'Une minute de silence',
        lead: "Expire plus longtemps que tu n'inspires, cinq ou six fois. Quelque chose ralentit. Aucune croyance n'a été nécessaire.",
        ask: "Tu l'as fait ?",
        answers: [
          ['Oui, et ça marche', "Ton souffle est l'une des rares commandes du corps à la fois automatiques et volontaires. C'est ce qui le rend intéressant."],
          ['Oui, et rien', "Normal aussi : l'effet est discret, et varie d'une personne à l'autre."],
          ["J'ai triché", "Le lapin l'a vu."],
        ],
        facets: [
          "Le souffle est partout : prânâyâma en Inde, prière répétée, chant, méditation. L'idée qu'il porte plus que de l'air est très ancienne.",
          "Une respiration lente, autour de six cycles par minute, amplifie les variations naturelles du rythme cardiaque. L'effet se mesure bien.",
          "Se calmer en respirant est de la physiologie. Rien n'oblige à y ajouter une énergie.",
          "Pourquoi autant de traditions, sans contact connu, ont-elles fait du souffle une porte vers autre chose ?",
        ],
        tease: "Plus bas : un homme, de la glace et une injection.",
      },
      {
        title: "L'homme de glace",
        lead: "Wim Hof prétend agir sur son système immunitaire par le froid et le souffle. En 2014, des chercheurs néerlandais le prennent au mot.",
        ask: 'Ton pari sur le résultat ?',
        answers: [
          ['Ça a marché', "En partie, oui : les volontaires entraînés ont produit plus d'adrénaline et ressenti moins de symptômes."],
          ["Ça n'a rien donné", "Raté : la différence était nette. Reste que l'essai était petit."],
          ["Tout dépend de l'effectif", "Bon réflexe : 24 hommes jeunes et en bonne santé, dont 12 entraînés."],
        ],
        facets: [
          "D'autres vont plus loin. La respiration holotropique de Stanislav Grof, rapide et prolongée, donne des visions et des émotions très fortes.",
          "On a injecté à tous un composant de bactérie qui provoque des symptômes de grippe. Le groupe entraîné au froid, au souffle et à la méditation a eu une réponse inflammatoire atténuée.",
          "Respirer trop vite fait chuter le CO2 dans le sang : vertiges, fourmillements, sensations étranges. Pas besoin d'un autre monde.",
          "Quelle part revient au souffle, au froid, à l'attente ? Et cela aiderait-il des malades ? L'étude ne le dit pas.",
        ],
        sources: [['Kox et ses collègues, PNAS, 2014', 'https://pubmed.ncbi.nlm.nih.gov/24799686/']],
        care: "Jamais d'hyperventilation ni d'apnée dans l'eau, dans le bain ou au volant : on peut perdre connaissance sans prévenir. À éviter en cas de grossesse, d'épilepsie ou de problème cardiaque. Se scotcher la bouche la nuit est déconseillé sans avis médical, surtout en cas d'apnée du sommeil.",
        tease: 'Plus bas : des fréquences dites sacrées.',
      },
      {
        title: 'La fréquence des dieux',
        lead: "174, 285, 396… jusqu'à 963 hertz. Chaque nombre aurait son pouvoir : soulager, libérer, éveiller.",
        ask: "Tu as déjà lancé une vidéo « 963 Hz » ?",
        answers: [
          ["Oui, ça m'apaise", "L'effet sur toi peut être réel sans que le chiffre y soit pour quelque chose."],
          ['Oui, par curiosité', "Essaie à l'aveugle : fais lancer par quelqu'un un son à 963 Hz ou à 900 Hz, sans savoir lequel."],
          ['Jamais', 'Il existe des versions de dix heures. Tu es prévenu.'],
        ],
        facets: [
          "Les fréquences « solfeggio » viendraient de chants anciens. La kundalini, elle, est décrite en Inde comme une énergie lovée au bas du dos, que la pratique réveille.",
          "On a surtout étudié les battements binauraux : un son légèrement différent dans chaque oreille. Sur 14 études, 5 confirment que le cerveau se cale dessus, 8 le contredisent, 1 est mitigée.",
          "Le hertz dépend de la seconde, une unité choisie par les humains : un nombre « divin » en hertz est donc difficile à défendre. Quant aux ondes scalaires attribuées à Tesla, la physique n'en a pas trouvé trace.",
          "Un son, un rythme, un chant peuvent vraiment changer un état intérieur. Jusqu'où, et par quel chemin ?",
        ],
        sources: [['Synthèse sur les battements binauraux, 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10198548/']],
        shelves: [
          { title: 'À creuser', items: [
            ['La respiration qui te détache de ton corps', 'La respiration déréflexive, par Borvo voyageur de la conscience, YouTube.', 'https://www.youtube.com/watch?v=Zx_DhxRFS4k'],
            ['Cerveau et méditation, Matthieu Ricard et Wolf Singer', 'Un moine et un neuroscientifique en dialogue.'],
            ['Uttarabodhi', "Le mudra dit « de l'éveil » : doigts croisés, index et pouces joints. Un geste de concentration, sans preuve d'un pouvoir propre."],
          ] },
        ],
      },
    ],
  },
  {
    id: 'mort', name: 'La mort, et après ?', hint: 'EMI, réincarnation, dialogues',
    belief: 'Quelque chose de nous survit-il à la mort ?',
    levels: [
      {
        title: 'Le tunnel',
        lead: "Une lumière, une paix immense, parfois des proches disparus. Des personnes ranimées racontent cela depuis longtemps, et elles en reviennent souvent changées.",
        ask: "Quelqu'un t'en a déjà parlé ?",
        answers: [
          ['Oui, un proche', "Alors tu sais combien ces récits sont racontés avec précision, et souvent avec la peur de passer pour fou."],
          ["Seulement dans des films", "Les vrais récits sont plus variés : tout le monde ne voit pas de tunnel."],
          ["Je l'ai vécu", "Alors tu en sais plus que ce site. Ce qui suit n'est que ce qu'on a pu mesurer."],
        ],
        facets: [
          "Calme, sensation de quitter son corps, lumière, revue de sa vie. Et souvent, moins peur de la mort ensuite.",
          "Aux Pays-Bas, on a interrogé 344 patients ranimés après un arrêt cardiaque : environ 18 % rapportaient une telle expérience.",
          "Manque d'oxygène, cerveau en détresse, souvenirs reconstruits au réveil : plusieurs mécanismes peuvent se combiner.",
          "Dans cette étude, ni la durée de l'arrêt ni les médicaments n'expliquaient qui vivait l'expérience. Alors, qu'est-ce qui l'explique ?",
        ],
        sources: [["L'étude néerlandaise du Lancet, 2001", 'https://www.eurekalert.org/news-releases/846196']],
        tease: "Plus bas : des enfants qui parlent d'une autre vie.",
      },
      {
        title: "Quand j'étais grand",
        lead: "Un enfant de trois ans parle de son autre maison, de son autre famille, de la façon dont il est mort. Une université américaine recueille ces récits depuis 1961.",
        ask: 'Que ferais-tu si ton enfant te disait ça ?',
        answers: [
          ['Je noterais tout', "C'est ce que demandent les chercheurs : écrire avant de vérifier, sans poser de questions qui orientent."],
          ["Je me dirais qu'il invente", "Très probable aussi : les enfants de cet âge inventent beaucoup, et sans mentir."],
          ['Je flipperais', 'Réponse la plus honnête du terrier.'],
        ],
        facets: [
          "Les enfants commencent vers deux ou trois ans, spontanément, et cessent en général vers six ou sept ans.",
          "Ian Stevenson, puis Jim Tucker, à l'université de Virginie, ont comparé ces récits à la vie de personnes décédées. Les enfants testés ne présentaient pas de trouble particulier.",
          "Des familles qui y croient, des souvenirs reconstruits, des coïncidences qu'on retient mieux que les échecs : rien n'est contrôlé comme en laboratoire.",
          "Certains cas ont été notés par écrit avant toute vérification. Ce sont les plus rares, et les plus difficiles à écarter.",
        ],
        sources: [["Les recherches de l'université de Virginie", 'https://med.virginia.edu/clinical/psychiatry-neurobehavioral-sciences/perceptual-studies/our-research/children-who-report-memories-of-previous-lives']],
        tease: 'Plus bas : des livres qui affirment, et ce qui leur manque.',
      },
      {
        title: 'Ceux qui affirment',
        lead: "Au fond du trou, on ne demande plus « et si ? ». Des médecins, des journalistes et des mystiques affirment. À toi de faire le tri.",
        ask: "Qu'est-ce qui te convaincrait ?",
        answers: [
          ['Une preuve scientifique', "Il faudrait une information que personne ne pouvait connaître, vérifiée par des gens qui n'y croient pas."],
          ['Le vivre moi-même', "C'est la réponse la plus fréquente chez ceux qui ont changé d'avis. Et la moins transmissible."],
          ['Rien', "Demande-toi si c'est du scepticisme ou une certitude."],
        ],
        facets: [
          "Pour le physicien Régis Dutheil, la conscience appartiendrait à un monde plus rapide que la lumière. Le Dr Jean-Jacques Charbonier propose, avec la TCH, une transe hypnotique pour « contacter » l'au-delà.",
          "L'hypnose modifie bien l'attention et les sensations. Aucune étude solide ne montre qu'elle met en contact avec des défunts, et la théorie de Dutheil n'a pas été confirmée.",
          "Le deuil rend très réceptif. Une expérience peut consoler sans prouver ce qu'elle semble montrer.",
          "Ce qu'est la conscience, et comment un cerveau la produit, si c'est lui : personne ne l'a encore expliqué.",
        ],
        shelves: [
          { title: 'La pile de livres', items: [
            ["Dialogues avec l'ange, Gitta Mallasz", 'Des entretiens notés en Hongrie pendant la guerre, à partir de 1943.'],
            ["L'homme superlumineux, Régis et Brigitte Dutheil", 'Une hypothèse de physicien sur la conscience.'],
            ["La mort n'existe pas, Stéphane Allix", "Quinze ans d'enquête d'un journaliste."],
          ] },
        ],
        care: "Si tu es en deuil, parles-en d'abord à des proches ou à un professionnel, et méfie-toi de qui te vend un contact avec un disparu. En cas de détresse ou d'idées suicidaires, le 3114 répond jour et nuit en France, gratuitement.",
      },
    ],
  },
  {
    id: 'intuition', name: 'Voir sans les yeux', hint: 'Intuition, vision à distance',
    belief: 'Peut-on percevoir ce que nos sens ne captent pas ?',
    levels: [
      {
        title: 'Je le savais',
        lead: "Tu penses à quelqu'un, le téléphone sonne, c'est lui. Tu entres dans une pièce et tu sens la dispute qui vient d'y avoir lieu.",
        ask: 'Tu te fies à ton intuition ?',
        answers: [
          ['Toujours', "Note tes intuitions avant de connaître la suite, pendant un mois. Le résultat surprend, dans les deux sens."],
          ['Parfois', "C'est l'avis de la recherche : elle vaut surtout là où l'on a beaucoup d'expérience."],
          ['Jamais', "Tu t'en sers pourtant pour attraper une balle ou lire un visage."],
        ],
        facets: [
          "Un pressentiment, une certitude sans raison, un rêve qui se réalise.",
          "Le cerveau repère des indices sans nous prévenir. Chez les experts d'un domaine régulier, comme les échecs, ces jugements éclairs sont souvent bons.",
          "On oublie les cent fois où l'on a pensé à quelqu'un sans que le téléphone sonne.",
          "Toute intuition se résume-t-elle à des indices perçus sans le savoir ?",
        ],
        tease: 'Plus bas : des voyants payés par les services secrets.',
      },
      {
        title: 'Les espions immobiles',
        lead: "Pendant une vingtaine d'années, les États-Unis ont payé des gens pour décrire, depuis une chaise, des lieux qu'ils n'avaient jamais vus. L'un des programmes s'appelait Stargate.",
        ask: "Pourquoi l'avoir arrêté, à ton avis ?",
        answers: [
          ['Ça ne marchait pas', "C'est la conclusion officielle de 1995 pour le renseignement : pas assez fiable pour servir."],
          ['Ça marchait trop bien', "Belle théorie. Mais le rapport de 1995 est public, et il dit le contraire."],
          ['Question de budget', "La fin de la guerre froide a sûrement pesé aussi."],
        ],
        facets: [
          "Des croquis de sites secrets d'une ressemblance troublante. Le Français Alexis Champion a ensuite fondé l'école iRiS Intuition, qui forme à cette pratique.",
          "En 1995, deux experts évaluent les données. La statisticienne Jessica Utts juge l'effet bien établi. Le psychologue Ray Hyman juge que rien ne permet de conclure.",
          "Une description vague colle à beaucoup de lieux, surtout quand on connaît la réponse au moment de la juger.",
          "Deux spécialistes sérieux, les mêmes chiffres, deux conclusions opposées. C'est rare, et c'est instructif.",
        ],
        sources: [["Le rapport d'évaluation de 1995, CIA", 'https://www.cia.gov/readingroom/node/304501'], ["L'avis de Jessica Utts, UC Davis", 'https://www.ucdavis.edu/news/psychic-spying-research-produces-credible-evidence']],
        tease: 'Plus bas : fais le test chez toi.',
      },
      {
        title: "L'enveloppe",
        lead: "Celui-ci, tu peux le tester ce soir, avec un ami, cinq photos et un peu de rigueur.",
        ask: 'Combien de réussites par hasard, sur 20 essais avec 5 photos ?',
        answers: [
          ['Aucune', "Raté : le hasard seul en donne environ 4. C'est tout l'intérêt de compter."],
          ['Environ 4', "Exact : une chance sur cinq. Il faut donc nettement mieux, et de façon répétée."],
          ['Environ 10', "Ce serait déjà spectaculaire : le hasard en donne environ 4."],
        ],
        facets: [
          "Les pratiquants conseillent de noter les premières impressions brutes, formes, textures, températures, avant de nommer quoi que ce soit.",
          "Le protocole : un ami tire une photo au sort parmi cinq et la glisse dans une enveloppe, hors de ta vue. Tu décris. Une troisième personne, qui ignore la réponse, choisit la photo la plus proche.",
          "Sans tirage au sort ni juge à l'aveugle, on se convainc de n'importe quoi. Une formation payante ne remplace pas ce test.",
          "Et si tu obtiens 9 sur 20 ? Recommence. C'est là que ça devient intéressant.",
        ],
        shelves: [
          { title: 'À creuser', items: [
            ['Imbas forosnai', "Le « savoir qui illumine » des poètes d'Irlande ancienne : un rituel d'inspiration, dans l'obscurité, décrit par des textes médiévaux."],
            ['iRiS Intuition', "L'école française de vision à distance, à lire avec le protocole ci-dessus en tête."],
          ] },
        ],
      },
    ],
  },
  {
    id: 'visions', name: 'Plantes et visions', hint: 'DMT, ayahuasca, psilocybine',
    belief: 'Ces visions montrent-elles autre chose que notre cerveau ?',
    levels: [
      {
        title: 'La liane et la feuille',
        lead: "En Amazonie, on fait bouillir ensemble deux plantes. Prises seules par la bouche, les feuilles ne donnent presque rien. Avec la liane, elles donnent des visions.",
        ask: 'Comment ont-ils trouvé la combinaison ?',
        answers: [
          ['Par hasard, au fil des siècles', "L'explication la plus simple, même parmi des milliers de plantes : l'une d'elles servait peut-être déjà pour autre chose."],
          ['Les plantes le leur ont dit', "C'est ce que répondent beaucoup de guérisseurs."],
          ['Aucune idée', 'Personne ne peut le prouver non plus.'],
        ],
        facets: [
          "L'ayahuasca sert à soigner, à deviner, à parler avec les esprits. Des participants disent y avoir revu toute leur vie.",
          "Les feuilles contiennent de la DMT, que la digestion détruit. La liane bloque l'enzyme qui la détruit.",
          "Une molécule qui imite un messager du cerveau produit des images. C'est puissant, pas surnaturel.",
          "Depuis quand cette préparation existe-t-elle ? Les historiens ne sont pas d'accord.",
        ],
        tease: "Plus bas : la molécule est-elle déjà en toi ?",
      },
      {
        title: "La molécule de l'esprit",
        lead: "La DMT serait produite par la glande pinéale, et libérée quand on rêve ou quand on meurt. C'est l'une des histoires les plus répétées du terrier. Elle est à moitié vraie.",
        ask: 'Quelle moitié, à ton avis ?',
        answers: [
          ['On en produit', "Bien vu pour le rat, dont le cerveau en fabrique. Pour l'humain, il y a des indices, pas de preuve d'un rôle."],
          ['Elle vient de la pinéale', "C'est la moitié fragile : des rats privés de cette glande en ont toujours dans le cerveau."],
          ['On en libère en mourant', "Observé chez le rat pendant un arrêt cardiaque. Jamais démontré chez l'humain."],
        ],
        facets: [
          "Des volontaires décrivent des « entités » qui semblaient les attendre, et un monde plus réel que le réel. La ressemblance avec les récits de mort imminente est frappante.",
          "En 2019, une équipe a mesuré la DMT dans le cerveau de rats. Elle augmente pendant un arrêt cardiaque, même sans glande pinéale.",
          "Des cerveaux semblables, la même molécule, une culture commune : des visions qui se ressemblent n'ont rien d'étonnant.",
          "Pourquoi des êtres, et pas seulement des formes ? Personne n'a de réponse satisfaisante.",
        ],
        sources: [['Dean et ses collègues, Scientific Reports, 2019', 'https://www.nature.com/articles/s41598-019-45812-w']],
        shelves: [
          { title: 'À voir', items: [
            ['DMTx Breakthrough Panel', 'Table ronde avec Graham Hancock, Andrew Gallimore et Rick Strassman, YouTube, en anglais.', 'https://www.youtube.com/watch?v=Myq_Hc_39aI'],
          ] },
        ],
        tease: "Plus bas : les champignons entrent à l'hôpital.",
      },
      {
        title: "Le champignon à l'hôpital",
        lead: "Longtemps rangée avec les drogues et rien d'autre, la psilocybine est revenue dans les laboratoires. Cette fois avec des médecins, des doses connues et un suivi.",
        ask: 'Tu trouves ça…',
        answers: [
          ['Prometteur', "Les premiers résultats le sont. Ils restent de courte durée."],
          ['Inquiétant', "Les effets indésirables sont suivis de près, y compris des idées suicidaires."],
          ['Les deux', "C'est à peu près la position des chercheurs."],
        ],
        facets: [
          "Un sentiment d'unité, de sens, de réconciliation. Certains en parlent comme de l'un des moments les plus importants de leur vie.",
          "En 2022, un essai sur 233 patients dont la dépression résistait aux traitements : une dose de 25 mg fait mieux qu'une dose infime à trois semaines, mais l'effet ne tient pas clairement à douze.",
          "Difficile de comparer à un placebo : les patients devinent vite ce qu'ils ont reçu.",
          "Est-ce la molécule qui soigne, ou l'expérience mystique elle-même ?",
        ],
        sources: [["Résumé de l'essai de 2022, Psychiatric News", 'https://psychiatryonline.org/doi/10.1176/appi.pn.2023.01.1.50']],
        care: "En France, la DMT, l'ayahuasca et la psilocybine sont classées stupéfiants : en détenir ou en consommer est interdit. Ce site n'indique pas comment s'en procurer. Le risque est sérieux avec un antidépresseur, un problème cardiaque ou des antécédents de psychose. Pour en parler sans jugement : Drogues Info Service, 0 800 23 13 13.",
      },
    ],
  },
  {
    id: 'pierres', name: 'Les pierres oubliées', hint: 'Göbekli Tepe, Atlantide, déluge',
    belief: 'Une civilisation avancée a-t-elle été oubliée ?',
    levels: [
      {
        title: 'Trop vieux pour exister',
        lead: "En Turquie, des piliers de plusieurs tonnes, sculptés d'animaux, dressés il y a environ 11 500 ans. Avant l'écriture, avant la poterie, avant la roue.",
        ask: "Qui les a dressés, d'après toi ?",
        answers: [
          ['Des chasseurs-cueilleurs', "C'est ce que disent les fouilles. Et c'est déjà assez renversant comme ça."],
          ['Une civilisation perdue', "Alors où sont ses outils, ses champs, ses déchets ? C'est la question qui coince."],
          ["On ne saura jamais", "On en sait de plus en plus : seule une partie du site a été fouillée."],
        ],
        facets: [
          "Göbekli Tepe prouverait qu'un savoir ancien a été transmis par les survivants d'une catastrophe.",
          "L'Unesco date le site entre 9600 et 8200 avant notre ère et l'attribue à des chasseurs-cueilleurs. On y a aussi trouvé des restes de bâtiments, sans doute des habitations.",
          "Nous avions sous-estimé ces groupes humains. C'est notre idée du progrès qui était fausse, pas leur époque.",
          "À quoi servaient ces cercles ? Suivaient-ils les astres ? Les spécialistes en débattent.",
        ],
        sources: [['Göbekli Tepe, Unesco', 'https://whc.unesco.org/en/list/1572/']],
        tease: 'Plus bas : trois lieux, trois légendes.',
      },
      {
        title: 'Trois lieux impossibles',
        lead: "Un œil géant dans le désert, des grottes de granit polies comme des miroirs, une bibliothèque de métal sous la jungle.",
        ask: 'Lequel irais-tu voir en premier ?',
        answers: [
          ["L'œil du Sahara", "La structure de Richat, en Mauritanie : 40 km de large, bien plus belle vue de l'espace."],
          ['Les grottes de Barabar', "En Inde. Leur écho est aussi étonnant que leur poli."],
          ['La bibliothèque de métal', "Prends une corde : la Cueva de los Tayos, en Équateur, commence par un puits."],
        ],
        facets: [
          "Richat serait l'Atlantide de Platon. Barabar exigerait des machines. La Cueva de los Tayos cacherait des tablettes d'or.",
          "Richat est un dôme de roches érodé. Plusieurs grottes de Barabar portent une dédicace de l'empereur Ashoka, au IIIe siècle avant notre ère. Une expédition est descendue dans la Cueva en 1976, avec Neil Armstrong : pas de bibliothèque.",
          "Un lieu spectaculaire attire une histoire spectaculaire. Et un cercle vu du ciel ressemble toujours à un plan.",
          "Comment a-t-on poli le granit de Barabar avec autant de précision ? La méthode exacte reste discutée.",
        ],
        sources: [['Richat, NASA', 'https://science.nasa.gov/earth/earth-observatory/richat-structure-mauritania-4602/'], ['Grottes de Barabar', 'https://en.wikipedia.org/wiki/Barabar_Caves'], ['Cueva de los Tayos', 'https://en.wikipedia.org/wiki/Cueva_de_los_Tayos']],
        tease: 'Plus bas : le déluge, les pyramides et les visiteurs.',
      },
      {
        title: 'La même histoire partout',
        lead: "Un déluge raconté en Mésopotamie, en Inde, en Amérique. Des pyramides sur plusieurs continents. Le même petit sac dans la main de dieux qui ne se connaissaient pas.",
        ask: 'Coïncidence ?',
        answers: [
          ["Un souvenir commun", "La fin de l'ère glaciaire a bien noyé des côtes entières. De là à une seule catastrophe, il manque des preuves."],
          ['Des humains qui se ressemblent', "Vivre près de l'eau, c'est connaître l'inondation. Empiler haut, c'est finir en pyramide."],
          ['Des visiteurs', "La théorie des anciens astronautes. Très populaire, sans un seul objet à montrer."],
        ],
        facets: [
          "Une civilisation mère, engloutie, aurait semé son savoir. Ou bien ses dieux venaient d'ailleurs, comme l'écrivait Erich von Däniken en 1968.",
          "Le déluge de la Bible ressemble à des récits mésopotamiens plus anciens, comme Gilgamesh. Mais les pyramides d'Égypte et du Mexique ont des millénaires d'écart et des usages différents.",
          "On retient les ressemblances et on oublie les différences. Et prêter ces œuvres à des visiteurs, c'est les retirer à ceux qui les ont bâties.",
          "Des récits ont-ils gardé, pendant des milliers d'années, la mémoire de vraies montées des eaux ? Des chercheurs prennent la question au sérieux.",
        ],
        shelves: [
          { title: 'À voir et à écouter', items: [
            ["BAM, bâtisseurs de l'ancien monde", 'Documentaire de Jayan Films, YouTube. Il défend la thèse de la civilisation oubliée.', 'https://www.youtube.com/watch?v=EHs6Gj7Cxzg'],
            ['Mouvers, épisode 66', 'Podcast, Spotify.', 'https://open.spotify.com/episode/5cf66wuS8MzO3JL7xOBtIK'],
          ] },
        ],
      },
    ],
  },
];
