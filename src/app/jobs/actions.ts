"use server";

import { redirect } from "next/navigation";
import { jobFilterSchema } from "@/lib/validations";

// Extend the schema to support company and location
const extendedJobFilterSchema = jobFilterSchema.extend({
  company: jobFilterSchema.shape.title.optional(),
  location: jobFilterSchema.shape.title.optional(),
});

export async function filterJobs(formData: FormData) {
  const values = Object.fromEntries(formData.entries());
  const { title, type, company, location } = extendedJobFilterSchema.parse(values);
  const searchParams = new URLSearchParams({
    ...(title && { title: title.trim() }),
    ...(type && { type }),
    ...(company && { company: company.trim() }),
    ...(location && { location: location.trim() }),
  });
  redirect(`/jobs?${searchParams.toString()}`);
}
