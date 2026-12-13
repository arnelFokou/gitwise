export default function Terminal({ commande, resultat }) {
  return (
    <div className="terminal">
      <code>$ {commande}</code>
      <p>{resultat}</p>
    </div>
  )
}
