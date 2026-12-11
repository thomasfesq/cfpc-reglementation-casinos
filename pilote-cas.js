window.CFPC_PILOT_DATA = {
  "intro": "Vous avez repris la table à 21 h 50. Préparez une transmission qui distingue les faits des hypothèses. Le bureau de contrôle examinera votre dossier.",
  "documents": [
    {
      "title": "Fiche de paiement – table 4",
      "text": "Gain réglé à la place 2. Montant inscrit : 350 €. Heure inscrite : 21 h 42. Une signature, celle du croupier alors en poste. En bas de page, mention imprimée : « Original conservé à la table, double remis à la caisse. »"
    },
    {
      "title": "Relevé de clôture – table 4",
      "text": "Changement de croupier à 21 h 50. Fermeture et décompte à 21 h 55, en présence du chef de table. Résultat : 180 € de moins que le montant attendu. Une seule fiche de paiement établie depuis l'ouverture : celle de 21 h 42."
    },
    {
      "title": "Fiche de transmission – mode d'emploi",
      "text": "« Faits constatés » : ce que vous avez vu, lu, compté ou entendu, avec l'heure et la source ; une déclaration se cite telle quelle. « Hypothèses » : les explications possibles, présentées comme telles, avec leur origine. « À clarifier » : ce qui diverge ou reste ouvert. Ne modifiez aucune pièce déjà remplie. L'examen et la décision reviennent au bureau de contrôle."
    }
  ],
  "scenes": {
    "start": {
      "title": "Un écart à la clôture",
      "context": "21 h 55, table 4. Le décompte fait apparaître 180 € de moins que prévu. La fiche de paiement indique un gain de 350 € réglé à 21 h 42, avant votre arrivée. Le chef de table réagit aussitôt : « Payé 530, écrit 350 : c'est une inversion, forcément. »",
      "question": "Que faites-vous en premier ?",
      "choices": [
        {
          "label": "Inscrire 530 € sur la fiche",
          "consequence": "À 21 h 58, vous ajoutez « 530 € – inversion » à côté du montant d'origine. La fiche porte désormais deux montants, dont un écrit après coup, de votre main.",
          "why": "Écrire une piste sur une pièce existante la fait passer pour un fait et modifie le document que le bureau de contrôle doit examiner. Une hypothèse se note à part, présentée comme telle.",
          "correct": false,
          "next": "fiche-contradictoire"
        },
        {
          "label": "Noter les faits, ne rien toucher",
          "consequence": "Vous notez l'heure, l'écart et le contenu de la fiche, sans déplacer les jetons ni corriger le document. Vous demandez au chef de table de prévenir le poste de surveillance pour que la séquence de la table soit conservée.",
          "why": "Le décompte, la fiche et l'état de la table sont des faits vérifiables : laissés intacts, ils restent examinables. L'inversion n'est qu'une piste ; elle trouvera sa place parmi les hypothèses.",
          "correct": true,
          "next": "elements-conserves"
        }
      ]
    },
    "elements-conserves": {
      "title": "Des éléments conservés",
      "context": "22 h 05. Le poste de surveillance confirme que la séquence de la table 4, de 21 h 38 à 21 h 46, est conservée ; personne ne l'a encore visionnée. La fiche et les jetons sont restés en l'état. De retour de pause, votre collègue qui a réglé le gain vous dit : « La place 2, oui. 350, je crois… je ne peux pas l'affirmer. »",
      "question": "Comment notez-vous cette réponse ?",
      "choices": [
        {
          "label": "La citer, doute compris",
          "consequence": "Vous inscrivez l'heure, la source et les mots exacts : « La place 2, oui. 350, je crois… je ne peux pas l'affirmer. »",
          "why": "Ce que vous avez entendu est un fait ; le montant réellement payé, lui, n'est pas établi. Citer la déclaration avec son doute garde les deux niveaux séparés.",
          "correct": true,
          "next": "remise-hypotheses"
        },
        {
          "label": "Noter « 350 € confirmé »",
          "consequence": "Votre fiche présente le montant inscrit comme vérifié. Le doute exprimé disparaît, et l'écart de 180 € semble devoir s'expliquer ailleurs.",
          "why": "« Je crois » n'est pas une confirmation : la déclaration va dans le sens de la fiche sans la vérifier. Le bureau de contrôle doit connaître ce doute pour orienter son examen.",
          "correct": false,
          "next": "remise-hypotheses"
        }
      ]
    },
    "fiche-contradictoire": {
      "title": "Deux versions de la fiche",
      "context": "22 h 05. Le bureau de contrôle compare l'original de la fiche de paiement au double récupéré à la caisse. Le double indique 350 €, sans autre mention ; l'original porte en plus « 530 € – inversion », de votre main. Le bureau vous demande d'où vient cette différence.",
      "question": "Que répondez-vous ?",
      "choices": [
        {
          "label": "Signaler mon ajout",
          "consequence": "Vous expliquez que « 530 € » est votre ajout, écrit à 21 h 58 à partir d'une supposition, et que le montant d'origine est 350 €.",
          "why": "Le bureau doit pouvoir distinguer la pièce d'origine de ce qui a été ajouté après coup. Présenter votre mention comme une hypothèse rétablit la frontière entre fait et supposition.",
          "correct": true,
          "next": "remise-a-clarifier"
        },
        {
          "label": "Maintenir l'inversion",
          "consequence": "Vous affirmez que le gain réel était de 530 € et que le double est faux. Le bureau se retrouve avec deux pièces contradictoires et une affirmation sans appui.",
          "why": "L'écart de 180 € correspond à une inversion, mais cette coïncidence ne prouve rien : d'autres causes restent possibles. Défendre une piste comme un fait renforce la contradiction au lieu de l'éclairer.",
          "correct": false,
          "next": "remise-a-clarifier"
        }
      ]
    },
    "remise-hypotheses": {
      "title": "Remise au bureau de contrôle",
      "context": "22 h 15. Avant l’envoi, le collègue relit sa déclaration avec vous et confirme qu’il a exprimé un doute sur le montant. Le décompte, la fiche intacte et la référence de la séquence conservée figurent dans votre transmission. Il reste à renseigner la piste de l’inversion avancée par le chef de table.",
      "question": "Que faites-vous de la piste de l'inversion ?",
      "choices": [
        {
          "label": "La laisser de côté",
          "consequence": "Le bureau de contrôle reçoit des faits solides, mais ignore une piste repérée dès la clôture.",
          "why": "Séparer faits et hypothèses ne veut pas dire taire les hypothèses. Une piste non vérifiée, clairement présentée comme telle, peut orienter utilement l'examen.",
          "correct": false,
          "next": "end"
        },
        {
          "label": "La noter comme hypothèse",
          "consequence": "Vous écrivez : « Piste avancée par le chef de table : inversion 350/530, qui correspondrait à l'écart de 180 €. Non vérifiée. »",
          "why": "La piste est transmise avec son origine et son statut. Au bureau de contrôle de décider s'il faut la vérifier, par exemple à partir de la séquence conservée.",
          "correct": true,
          "next": "end"
        }
      ]
    },
    "remise-a-clarifier": {
      "title": "Un point à clarifier",
      "context": "22 h 15. Vous remettez votre fiche de transmission au bureau de contrôle. L'original de la fiche de paiement porte deux montants, le double un seul. L'écart de 180 € reste inexpliqué.",
      "question": "Qu'inscrivez-vous dans la rubrique « À clarifier » ?",
      "choices": [
        {
          "label": "Les divergences, sans trancher",
          "consequence": "Vous notez : montant d'origine, 350 € ; « 530 € » ajouté par vous à 21 h 58 ; double, 350 € ; écart de 180 € non expliqué.",
          "why": "Chaque élément peut être vérifié à sa source, et votre ajout est identifié comme tel. La décision reste au bureau de contrôle.",
          "correct": true,
          "next": "end"
        },
        {
          "label": "Une erreur de saisie probable",
          "consequence": "Vous écrivez « erreur de saisie probable du croupier ». Le bureau reçoit un jugement qui met en cause un collègue, sans élément vérifié.",
          "why": "Une erreur de saisie reste possible, mais rien ne l'établit : l'écart peut avoir une autre origine. Écrite ainsi, la piste désigne un responsable et oriente l'examen au lieu de l'informer.",
          "correct": false,
          "next": "end"
        }
      ]
    }
  },
  "observation": {
    "intro": "Cette scène représente la salle au moment du décompte, à 21 h 55. Examinez les quatre repères puis cochez ceux qui établissent un fait lié au paiement ou indiquent une source à vérifier pour ce paiement.",
    "elements": [
      {
        "label": "Entrée",
        "description": "Le contrôle d'accès fonctionne normalement ; quelques clients quittent la salle.",
        "expected": false,
        "feedback": "Ce que vous voyez est exact, mais sans lien établi avec le paiement de 21 h 42. Relier ces départs au gain de la place 2 serait une hypothèse, pas un constat."
      },
      {
        "label": "Table de jeu",
        "description": "La fiche de paiement est posée près des jetons : 350 €, 21 h 42, une signature. Les jetons sont rangés tels que décomptés.",
        "expected": true,
        "feedback": "Faits directement liés au paiement, lisibles et vérifiables. Relevez-les tels quels, sans rien déplacer ni corriger."
      },
      {
        "label": "Poste de surveillance",
        "description": "Un écran du poste affiche la table 4 et l’heure. Un indicateur confirme que l’enregistrement est en cours.",
        "expected": true,
        "feedback": "Le poste confirme que la table est filmée et que l’enregistrement est en cours. La séquence de 21 h 42 reste à demander et à vérifier."
      },
      {
        "label": "Porte d'accès",
        "description": "La porte de service est entrouverte ; personne n'est visible à proximité.",
        "expected": false,
        "feedback": "La porte entrouverte est un constat, mais rien ne la relie à l'écart. Signalez-la à part si besoin : la joindre à l'écart suggérerait une explication que rien ne soutient."
      }
    ],
    "question": "Pour relever les faits d'un écart de paiement, quel ordre de vérification retenir ?",
    "choices": [
      {
        "label": "Suivre le parcours de la salle",
        "why": "Partir de l'entrée paraît méthodique, mais fait passer en premier des éléments sans lien établi avec le paiement. Le risque : bâtir une explication avant d'avoir relevé les faits.",
        "correct": false
      },
      {
        "label": "Table et poste d'abord",
        "why": "La table et le poste de surveillance portent les faits liés au paiement : fiche, décompte, enregistrement. On les relève d'abord ; l'entrée et la porte viennent ensuite, sans être reliées d'office à l'écart.",
        "correct": true
      }
    ]
  },
  "reviews": [
    {
      "question": "À la caisse, un client affirme avoir remis 500 € contre des jetons ; le ticket indique 400 €. Que transmettez-vous ?",
      "choices": [
        {
          "label": "« Client : 500 € ; ticket : 400 € »",
          "why": "Vous transmettez deux faits vérifiables : ce que le client affirme et ce que le ticket indique. Départager les deux versions revient au service responsable.",
          "correct": true
        },
        {
          "label": "« Erreur du client »",
          "why": "C'est une conclusion : le ticket peut lui-même être erroné. En tranchant, vous retirez au service responsable une version qu'il doit examiner.",
          "correct": false
        }
      ]
    },
    {
      "question": "À la relève, un collègue vous dit : « L'écart de la table 2 est réglé. » Vous n'avez rien vérifié. Comment le transmettez-vous ?",
      "choices": [
        {
          "label": "« Écart de la table 2 réglé »",
          "why": "Sans source, l'information devient votre constat. Si elle est inexacte, personne ne saura d'où elle vient ni qui interroger.",
          "correct": false
        },
        {
          "label": "Citer le collègue et dater ses propos",
          "why": "Vous rapportez une information reçue en précisant qui l'a donnée et quand, sans la présenter comme vérifiée. Le lecteur sait ce qu'il a entre les mains.",
          "correct": true
        }
      ]
    },
    {
      "question": "Aux machines à sous, un client conteste le montant d'un paiement manuel. Une caméra couvre la zone, mais personne n'a consulté les images. Que notez-vous à leur sujet ?",
      "choices": [
        {
          "label": "« Zone filmée ; images à consulter »",
          "why": "Vous signalez une source vérifiable sans préjuger de son contenu. Le service responsable décidera s'il consulte les images.",
          "correct": true
        },
        {
          "label": "« Conforme, vidéo à l'appui »",
          "why": "Personne n'a vu les images : invoquer la vidéo, c'est lui prêter un contenu. La conformité du paiement est justement ce qui reste à examiner.",
          "correct": false
        }
      ]
    }
  ]
};
