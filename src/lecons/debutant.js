// Données fixes de la leçon affichée par la maquette.
// Les 4 leçons et l'état simulé arriveront avec le moteur de simulation.
export const NOMBRE_LECONS = 4

export const leconPreparer = {
  numero: 2,
  titre: 'Préparer un fichier',
  texte:
    "Avant d'enregistrer, Git demande de choisir les fichiers à inclure. Ce passage s'appelle la préparation. Rien n'est encore enregistré.",
  mission: [
    { texte: 'Prépare le fichier ' },
    { texte: 'README.md', important: true },
    { texte: ' avec la commande ' },
    { texte: 'git add', important: true },
    { texte: '.' },
  ],
  commande: 'git add README.md',
  resultat: 'Fichier préparé. Il sera inclus au prochain commit.',
  progression: 37,
  fichiers: [
    { nom: 'README.md', etat: 'modifié' },
    { nom: 'notes.md', etat: 'non suivi' },
  ],
  commits: [{ id: 'a1f3c2', message: 'Ajouter le plan' }],
}
