export default function SectionContainer({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto ${className}`}
    >
      {children}
    </section>
  )
}
