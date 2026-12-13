export default function Zone({ titre, messageVide, children }) {
  return (
    <section className="zone">
      <h3>{titre}</h3>
      {children ? (
        <ul className="zone__liste">{children}</ul>
      ) : (
        <p className="zone__vide">{messageVide}</p>
      )}
    </section>
  )
}
