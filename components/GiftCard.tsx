import Image from "next/image";

type Gift = {
  name: string;
  description: string;
  price: string;
  category: string;
  status: string;
  image: string;
};

export default function GiftCard({ gift }: { gift: Gift }) {
  const statusColor =
    gift.status === "Disponível"
      ? "bg-green-600"
      : gift.status === "Reservado"
      ? "bg-yellow-500"
      : "bg-gray-500";

  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 w-full">
        <Image
          src={gift.image}
          alt={gift.name}
          fill
          className="object-cover"
        />

        <span
          className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white ${statusColor}`}
        >
          {gift.status}
        </span>
      </div>

      <div className="p-5">
        <span className="rounded-full bg-[#f3dfcf] px-3 py-1 text-xs font-medium text-[#b45f38]">
          {gift.category}
        </span>

        <h3 className="mt-3 text-xl font-bold">{gift.name}</h3>

        <p className="mt-2 min-h-12 text-sm leading-relaxed text-[#6b4a3a]">
          {gift.description}
        </p>

        <p className="mt-4 font-bold">{gift.price}</p>

        <button className="mt-4 w-full rounded-xl bg-[#c7643b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#a84f2d]">
          Ver na Shopee
        </button>

        <button className="mt-2 w-full rounded-xl border border-[#d8b8a4] px-4 py-3 text-sm font-semibold text-[#6b4a3a] transition hover:bg-[#fff7ef]">
          Quero reservar
        </button>
      </div>
    </article>
  );
}