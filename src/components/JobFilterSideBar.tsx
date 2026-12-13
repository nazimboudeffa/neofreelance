"use client";

import { useState } from "react";
import Link from "next/link";
import { filterJobs } from "@/app/jobs/actions";
import { jobTypes } from "@/lib/job-types";
import { JobFilterValues } from "@/lib/validations";
import FormSubmitButton from "./FormSubmitButton";
import LocationInput from "./LocationInput";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface JobFilterSidebarProps {
  defaultValues: JobFilterValues & { company?: string; location?: string };
}

export default function JobFilterSidebar({
  defaultValues,
}: Readonly<JobFilterSidebarProps>) {
  // Re-keying the form resets uncontrolled inputs and the LocationInput state
  // whenever the active filters change (e.g. after "Clear filters").
  return (
    <JobFilterForm
      key={JSON.stringify(defaultValues)}
      defaultValues={defaultValues}
    />
  );
}

function JobFilterForm({ defaultValues }: Readonly<JobFilterSidebarProps>) {
  const [location, setLocation] = useState(defaultValues.location ?? "");

  return (
    <aside className="md:sticky md:top-0 h-fit rounded-lg border bg-background p-4 md:w-[260px] w-full mb-4 md:mb-0">
      <form action={filterJobs}>
        <div className="space-y-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              placeholder="Search by job title"
              defaultValue={defaultValues.title ?? "" }
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              name="company"
              placeholder="Search by company"
              defaultValue={defaultValues.company ?? ""}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="type">Type</Label>
            <Select
              name="type"
              defaultValue={defaultValues.type ?? ""}
            >
              <SelectTrigger>
                <SelectValue placeholder="All types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem key="Any" value="Any">Any</SelectItem>
                {jobTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="location">Location</Label>
            <LocationInput
              id="location"
              name="location"
              placeholder="Search for a city..."
              value={location}
              onChange={setLocation}
            />
          </div>
          <FormSubmitButton className="w-full">Filter jobs</FormSubmitButton>
          <Link
            href="/jobs"
            className="block text-center text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Clear filters
          </Link>
        </div>
      </form>
    </aside>
  );
}
