export const dynamic = 'force-dynamic';
import SearchForm from "@/components/SearchForm";
import StartupCard from "@/components/startupCard";
//import { client } from "@/sanity/lib/client";
import { STARTUPS_QUERY } from "@/sanity/lib/queries";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import { auth } from "@/auth";
export default async function Home({
  searchParams,
}: {
  searchParams: { query?: string };
}) {
  const query = await searchParams?.query || '';
  const params = { search: query || null };
  //const posts = await client.fetch(STARTUPS_QUERY);
  const { data: posts } = await sanityFetch({ query: STARTUPS_QUERY, params });
  const session = await auth();
  console.log("sesson", session?.id)
  return (
    <>
      <section className="pink_container pattern-zigzag">
        <div className="heading">
          this is a new web <br /> created in next.js
        </div>
        <p className="sub-heading !max-w-3xl">upload new ideas here</p>
        <SearchForm query={query} />
      </section>
      <section className="section_container">
        <h2 className="text-30-semibold">
          {!query ? `ALL STARTUPS` : `search STARTUP query : ${query}`}
        </h2>
        <ul className="mt-7 card_grid">
          {posts.length > 0 ? posts.map((post: StartupTypeCard, index) => (
            <StartupCard key={post._id} post={post} />
          )) : <p>no data found</p>}
        </ul>
      </section>
      <SanityLive />
    </>
  );
}
