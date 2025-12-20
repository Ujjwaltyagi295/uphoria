import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Heart } from "lucide-react";
import { CATEGORIES, getCategoryBySlug, getEventsByCategory } from "@/utils/eventsData";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function EventCategoryPage({ params }: PageProps) {
  const {slug} = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return notFound();

  const events = getEventsByCategory(slug);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-obsidian to-black/60" />
        <div className="absolute -top-24 -right-16 w-[420px] h-[420px] rounded-full bg-rose-600/15 blur-3xl" />
        <div className="max-w-6xl mx-auto px-6 md:px-12 pt-24 pb-12 relative">
          <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-white/60 mb-6">
            <Heart className="text-rose-500" size={18} />
            <span>Events</span>
            <span className="text-white/30">/</span>
            <span className="text-rose-200">{category.name}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{category.name} Experiences</h1>
              <p className="text-lg text-white/70 leading-relaxed">
                Curated moments tailored to the {category.name.toLowerCase()} crowd. Pick an experience, reserve your
                spot, and we&apos;ll handle the ambience.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/60">
                <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Limited slots</span>
                <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">In-person</span>
                <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Register early</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-12 md:pt-16 pb-16 md:pb-20 space-y-8">
        {events.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-white/70">
            More events for this category are coming soon.
          </div>
        )}

        <div className="grid gap-8 md:grid-cols-2">
          {events.map((event) => (
            <div
            key={event.id}
            className="group relative overflow-hidden rounded-2xl
            border border-white/10
            bg-gradient-to-b from-zinc-900 to-black
            shadow-lg
            min-h-[200px] md:min-h-[220px]
            transition-all duration-500"
          >
          <div className="absolute inset-0">
            <Image
              src={event.image}
              alt={event.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/20" />
          </div>

          <div className="relative p-5 md:p-6 flex flex-col gap-4 h-full">
            <span className="text-[11px] uppercase tracking-[0.25em] text-white/80 bg-white/5 px-3 py-1 rounded-full border border-white/10 self-start">
              {event.date}
            </span>

            <div className="flex-1 space-y-3">
              <h3 className="text-[22px] font-semibold tracking-tight text-white leading-snug">
                {event.title}
              </h3>
            </div>

            <div className="flex items-center justify-between pt-4 mt-auto">
              <div className="text-xs text-white/60 uppercase tracking-[0.2em]">
                Limited slots · RSVP required
              </div>
              <Link
                href={event.registerUrl}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                bg-rose-600 text-white text-sm font-semibold uppercase tracking-wide
                transition-all duration-300 hover:bg-rose-500"
              >
                Register now
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
          ))}
        </div>
      </div>
    </div>
  );
}
