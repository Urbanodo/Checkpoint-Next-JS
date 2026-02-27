import Image from 'next/image'

export default function Home() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="text-4xl font-bold mb-4">
          Bonjour, je répond au nom de Yaovi Urbain DOHOUNGBO, <span className="text-blue-600">je suis Développeur Web</span>
        </h1>

        <p className="mb-6">
          Je conçois des applications web modernes avec Next.js,
          React et Node.js.
        </p>

        <a
          href="/projects"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
        >
          Voir mes projets
        </a>
      </div>

      <Image
        src="/images/profil.jpg"
        alt="Photo de profil"
        width={400}
        height={400}
        className="rounded-full mx-auto"
      />
    </section>
  )
}
