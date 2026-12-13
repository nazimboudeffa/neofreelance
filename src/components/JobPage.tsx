"use client";

import { formatMoney, relativeDate } from "@/lib/helpers";
import {
  Banknote,
  Briefcase,
  CalendarDays,
  ExternalLink,
  Handshake,
  Loader2,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";
import Job from "@/lib/types/job";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

interface JobPageProps {
  readonly slug: string;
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

export default function JobPage({ slug }: JobPageProps) {
  const [job, setJob] = useState<Job | undefined>();
  const [username, setUsername] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/job", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    })
      .then((res) => res.json())
      .then((data) => {
        setJob(data.job);
        // Fetch username if userId is present
        if (data.job?.userId) {
          fetch(`/api/username`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: data.job.userId }),
          })
            .then((res) => res.json())
            .then((profile) => setUsername(profile?.username))
            .catch(() => setUsername(undefined));
        } else {
          setUsername(undefined);
        }
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="flex w-full items-center justify-center gap-2 py-20 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" />
        Loading the job...
      </div>
    );
  }

  if (!job) {
    return (
      <div className="w-full py-20 text-center text-red-600">
        Job not found.
      </div>
    );
  }

  return (
    <section className="w-full grow space-y-8">
      <div className="rounded-2xl border bg-white p-6 shadow-sm md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {job.type}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses(job.status)}`}
              >
                {statusLabels[job.status] ?? job.status}
              </span>
              {job.skills?.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
            <h1 className="break-words text-3xl font-bold tracking-tight">
              {job.title}
            </h1>
            <p className="text-muted-foreground">{job.company}</p>
            <p className="text-sm text-muted-foreground">
              Posted {relativeDate(job.createdAt)} by{" "}
              {username ? (
                <Link
                  href={`/u/${username}`}
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  @{username}
                </Link>
              ) : (
                "unknown"
              )}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-6">
          {job.urlToApply ? (
            <a
              href={job.urlToApply}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "default" })}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Apply Now
            </a>
          ) : (
            <span className="rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-600">
              No application link provided.
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-4 text-xl font-semibold">About the mission</h2>
          <div className="whitespace-pre-line text-slate-700">
            {job.description}
          </div>
        </div>

        <aside className="h-fit rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Job details</h2>

          <dl className="space-y-4 text-sm">
            <div className="flex items-start gap-2">
              <Briefcase size={16} className="mt-0.5 shrink-0 text-primary" />
              <div className="min-w-0">
                <dt className="text-muted-foreground">Type</dt>
                <dd className="font-medium">{job.type}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Banknote size={16} className="mt-0.5 shrink-0 text-primary" />
              <div className="min-w-0">
                <dt className="text-muted-foreground">Budget</dt>
                <dd className="font-medium">
                  {job.salaryMin != null && job.salaryMax != null
                    ? `${formatMoney(job.salaryMin, job.currency)} - ${formatMoney(job.salaryMax, job.currency)}`
                    : "Not disclosed"}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-primary" />
              <div className="min-w-0">
                <dt className="text-muted-foreground">Location</dt>
                <dd className="font-medium">{job.location || "Worldwide"}</dd>
              </div>
            </div>
            {job.percentage > 0 && (
              <div className="flex items-start gap-2">
                <Handshake size={16} className="mt-0.5 shrink-0 text-primary" />
                <div className="min-w-0">
                  <dt className="text-muted-foreground">Commission</dt>
                  <dd className="font-medium">{job.percentage}%</dd>
                </div>
              </div>
            )}
            <div className="flex items-start gap-2">
              <CalendarDays size={16} className="mt-0.5 shrink-0 text-primary" />
              <div className="min-w-0">
                <dt className="text-muted-foreground">Posted</dt>
                <dd className="font-medium">
                  {new Date(job.createdAt).toLocaleDateString()}
                </dd>
              </div>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
