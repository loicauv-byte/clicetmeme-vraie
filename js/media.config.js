/* =====================================================================
   NUMÉRIQUE & VOUS — CONFIGURATION DES MÉDIAS (vidéos Google Flow)
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour ajouter ou remplacer une vidéo.
   Tant qu'un champ `mp4` est vide, la composition graphique animée
   reste affichée : le site est complet sans aucune vidéo.

   Pour chaque emplacement :
     mp4        → vidéo principale (H.264, sans piste audio de préférence)
     webm       → (facultatif) version VP9/AV1, plus légère
     mp4Mobile  → (facultatif) version verticale/allégée pour écrans < 760 px
     poster     → image fixe affichée avant lecture, et à la place de la vidéo
                  si l'utilisateur préfère réduire les animations ou économise ses données
     label      → description courte pour les lecteurs d'écran
   Déposer les fichiers dans /media/ puis renseigner les chemins, ex. '/media/hero.mp4'.
   ===================================================================== */
window.NV_MEDIA = {
  hero: {         // Accueil — visuel principal à droite du titre (ratio 4:5, 1:1 sur mobile)
    mp4: '', webm: '', mp4Mobile: '', poster: '',
    label: "Séquence d'ouverture Numérique & Vous : une esperluette lumineuse relie une interface numérique à une main humaine."
  },
  vision: {       // Accueil — section « L'IA dans l'atelier » (ratio 1:1)
    mp4: '', webm: '', mp4Mobile: '', poster: '',
    label: 'Une ligne géométrique et un trait dessiné à la main se rejoignent.'
  },
  atelier: {      // Page Création de site — bandeau large (ratio 16:9)
    mp4: '', webm: '', mp4Mobile: '', poster: '',
    label: "Une interface de site se construit progressivement, de la structure au design final."
  },
  final: {        // Accueil — fond de l'appel à l'action final (plein cadre, assombri)
    mp4: '', webm: '', mp4Mobile: '', poster: '',
    label: ''
  }
};
