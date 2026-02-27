import Image from 'next/image'

export default function About() {
  return (
    <section className="bg-white p-8 rounded shadow-md">
      <h1 className="text-3xl font-bold mb-6">À propos de moi</h1>

      <div className="flex flex-col md:flex-row gap-8 items-center">
        <Image
          src="/images/profil.jpg"
          alt="Photo de profil"
          width={250}
          height={250}
          className="rounded-full"
        />

        <p>
          Développeur web passionné par les technologies modernes,
          je crée des applications rapides, performantes et
          maintenables avec Next.js et TypeScript.
        </p>
      </div>
    </section>
  )
}
