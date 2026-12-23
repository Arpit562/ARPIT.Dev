function SectionTitle({ index, eyebrow, children, id }) {
  return (
    <div className="section-heading" data-reveal>
      <p className="eyebrow">
        <span>{index}</span>
        {eyebrow}
      </p>
      <h2 id={id} className="section-heading__title">{children}</h2>
    </div>
  )
}

export default SectionTitle
