import JobPage from "@/components/JobPage";

export default async function Page({
    params,
  }: Readonly<{
    params: Promise<{ slug: string }>
  }>) {

    const slug = (await params).slug;    

    return (
    <main className="m-auto my-10 w-full max-w-5xl px-3">
        <JobPage slug={slug} />
    </main>
    );
}