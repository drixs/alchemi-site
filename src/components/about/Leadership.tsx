/* eslint-disable @next/next/no-img-element */
import Reveal from "@/components/ui/Reveal";

// Bios are pending from the client (wireframe calls for ~40 words each).
// Keep the placeholder clearly marked — do not ship invented copy.
const BIO_PENDING = "Bio copy pending — to be supplied (~40 words).";

const LEADERS = [
  {
    name: "Jamey Butcher",
    title: "Chief Executive Officer",
    photo: "team-jamey.png",
    bio: BIO_PENDING,
  },
  {
    name: "Emma Kelly",
    title: "Chief Operating Officer",
    photo: "team-emma.png",
    bio: BIO_PENDING,
  },
  {
    name: "Victoria Sivkoff",
    title: "Chief Investment Officer",
    photo: "team-victoria.png",
    bio: BIO_PENDING,
  },
  {
    name: "Saeed Uri",
    title: "Chief Product Officer",
    photo: "team-saeed.png",
    bio: BIO_PENDING,
  },
];

export default function Leadership() {
  return (
    <section className="bg-surface">
      <div className="mx-auto w-full max-w-[1350px] px-6 md:px-10">
        <div className="border-t border-rule pb-20 pt-14 md:pb-24 md:pt-16">
          <Reveal>
            <h2 className="font-alt text-3xl font-semibold tracking-tight text-ink md:text-[38px]">
              Leadership
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERS.map((person, i) => (
              <Reveal key={person.name} index={i}>
                <div className="aspect-square w-full overflow-hidden rounded-2xl border border-rule bg-white">
                  <img
                    src={`/assets/${person.photo}`}
                    alt={`Portrait of ${person.name}, ${person.title} at Alchemi`}
                    className="size-full object-cover"
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                </div>
                <p className="font-alt mt-4 text-lg font-semibold text-ink">
                  {person.name}
                </p>
                <p className="mt-0.5 text-sm font-medium tracking-[0.03em] text-aqua">
                  {person.title}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-2 italic">
                  {person.bio}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
