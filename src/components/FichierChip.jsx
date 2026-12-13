const CLASSES = {
  modifié: 'fichier--modifie',
  'non suivi': 'fichier--non-suivi',
  préparé: 'fichier--prepare',
  enregistré: 'fichier--enregistre',
}

export default function FichierChip({ nom, etat }) {
  return (
    <li className={`fichier ${CLASSES[etat]}`}>
      <span className="fichier__nom">{nom}</span>
      <span className="fichier__etat">{etat}</span>
    </li>
  )
}
