import ProjectCard from '../../components/ProjectCard'

export default function Projects() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Mes projets</h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        <ProjectCard
          title="Portfolio"
          image="/images/projet1.jpg"
          description="Portfolio personnel avec Next.js"
        />
        <ProjectCard
          title="Application CRUD"
          image="/images/projet2.jpg"
          description="Application Node.js + PostgreSQL"
        />
      </div>
    </section>
  )
}
