import Image from 'next/image'

type ProjectCardProps = {
  title: string
  image: string
  description: string
}

export default function ProjectCard({
  title,
  image,
  description,
}: ProjectCardProps) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition">
      <Image
        src={image}
        alt={title}
        width={400}
        height={250}
        className="rounded-t-lg"
      />

      <div className="p-4">
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  )
}
