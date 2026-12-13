import { formatMoney, relativeDate, truncateText } from "@/lib/helpers";
import { Banknote, Clock, MapPin } from "lucide-react";
import Job from "@/lib/types/job";

interface JobListItemProps {
  job: Job;
}

const statusLabels: Record<string, string> = {
  open: "Open",
  closed: "Closed",
  draft: "Draft",
};

function statusClasses(status: string) {
  switch (status) {
    case "open":
      return "bg-green-100 text-green-700";
    case "closed":
      return "bg-gray-100 text-gray-600";
    default:
      return "bg-yellow-100 text-yellow-700";
  }
}

export default function JobListItem({
  job: {
    _id,
    title,
    skills,
    company,
    type,
    location,
    currency,
    salaryMin,
    salaryMax,
    createdAt,
    status,
  },
}: Readonly<JobListItemProps>) {
  return (
    <article
      id={_id.toString()}
      className="relative flex flex-col gap-4 rounded-xl border border-muted bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {type}
            </span>
            {skills?.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
          <h2 className="mt-2 break-words text-2xl font-semibold text-primary">
            {truncateText(title, 60)}
          </h2>
          <p className="break-words text-sm text-muted-foreground">{company}</p>
        </div>
        <span
          className={`shrink-0 self-start rounded-full px-3 py-1 text-xs font-semibold ${statusClasses(status)}`}
        >
          {statusLabels[status] ?? status}
        </span>
      </div>

      <div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
        <div className="flex items-center gap-2">
          <Banknote size={16} className="shrink-0 text-primary" />
          <span>
            {salaryMin != null && salaryMax != null
              ? `${formatMoney(salaryMin, currency)} - ${formatMoney(salaryMax, currency)}`
              : "Salary not disclosed"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} className="shrink-0 text-primary" />
          <span>{location || "Worldwide"}</span>
        </div>
      </div>

      <div className="flex justify-end">
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock size={14} />
          Posted {relativeDate(createdAt)}
        </span>
      </div>
    </article>
  );
}
