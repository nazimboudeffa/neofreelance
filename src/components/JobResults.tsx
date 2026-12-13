import { cn } from "@/lib/utils";
import { JobFilterValues } from "@/lib/validations";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import JobListItem from "./JobListItem";
import Job from "@/lib/types/job";

const jobsPerPage = 10;

type JobFilters = JobFilterValues & { company?: string; location?: string };

interface JobResultsProps {
  jobs: Job[];
  totalJobs: number;
  filterValues: JobFilters;
  page: number;
}

export default function JobResults({
  jobs,
  totalJobs,
  filterValues,
  page = 1,
}: Readonly<JobResultsProps>) {

  return (
    <div className="grow space-y-4">
      {jobs?.map((job) => (
        <Link key={job._id.toString()} href={`/jobs/${job.slug}`} className="block">
          <JobListItem job={job} />
        </Link>
      ))}
      {jobs?.length === 0 && (
        <p className="m-auto py-10 text-center text-muted-foreground">
          No jobs found. Try adjusting your search filters.
        </p>
      )}
      {jobs?.length > 0 && (
        <Pagination
          currentPage={page}
          totalPages={Math.ceil(totalJobs / jobsPerPage)}
          filterValues={filterValues}
        />
      )}
    </div>
  );
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  filterValues: JobFilters;
}

function Pagination({
  currentPage,
  totalPages,
  filterValues: { title, type, company, location },
}: Readonly<PaginationProps>) {
  function generatePageLink(page: number) {
    const searchParams = new URLSearchParams({
      ...(title && { title }),
      ...(type && { type }),
      ...(company && { company }),
      ...(location && { location }),
      page: page.toString(),
    });

    return `/jobs?${searchParams.toString()}`;
  }

  return (
    <div className="flex items-center justify-between pt-2">
      <Link
        href={generatePageLink(currentPage - 1)}
        className={cn(
          "flex items-center gap-2 text-sm font-semibold",
          currentPage <= 1 && "invisible",
        )}
      >
        <ArrowLeft size={16} />
        Previous page
      </Link>
      <span className="text-sm font-semibold">
        Page {currentPage} of {totalPages}
      </span>
      <Link
        href={generatePageLink(currentPage + 1)}
        className={cn(
          "flex items-center gap-2 text-sm font-semibold",
          currentPage >= totalPages && "invisible",
        )}
      >
        Next page
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
