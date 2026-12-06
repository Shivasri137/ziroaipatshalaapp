
interface AdminStatCardProps {
  title: string;
  value: number | string;
  description: string;
}

export default function AdminStatCard({
  title,
  value,
  description,
}: AdminStatCardProps) {
  return (
    <article
      className="rounded-2xl border
                 border-[#DCE4DF]
                 bg-white p-5 shadow-sm"
    >
      <p className="text-sm font-medium text-[#50665A]">
        {title}
      </p>

      <p className="mt-3 text-3xl font-bold text-[#153D32]">
        {value}
      </p>

      <p className="mt-2 text-xs text-[#50665A]">
        {description}
      </p>
    </article>
  );
}
