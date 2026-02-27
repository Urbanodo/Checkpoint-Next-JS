export default function Contact() {
  return (
    <section className="bg-white p-8 rounded shadow-md max-w-lg">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>

      <form className="flex flex-col gap-4">
        <input className="border p-3 rounded" placeholder="Nom" />
        <input className="border p-3 rounded" placeholder="Email" />
        <textarea
          className="border p-3 rounded"
          placeholder="Message"
          rows={4}
        />

        <button className="bg-blue-600 text-white p-3 rounded hover:bg-blue-700">
          Envoyer
        </button>
      </form>
    </section>
  )
}
