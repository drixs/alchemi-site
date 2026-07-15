import Image, { type StaticImageData } from "next/image";
import Reveal from "./ui/Reveal";
import jamey from "../../public/assets/team-jamey.png";
import emma from "../../public/assets/team-emma.png";
import saeed from "../../public/assets/team-saeed.png";
import victoria from "../../public/assets/team-victoria.png";

type Member = { name: string; role: string; photo: StaticImageData };

const members: Member[] = [
  { name: "Jamey Butcher", role: "Chief Executive Officer", photo: jamey },
  { name: "Emma Kelley", role: "Chief Operating Officer", photo: emma },
  { name: "Saeed Uri", role: "Chief Technology Officer", photo: saeed },
  { name: "Victoria Slivkoff", role: "Investor Relations", photo: victoria },
];

export default function Team() {
  return (
    <section id="team" className="bg-mist">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-12 px-5 py-20 sm:px-8 lg:gap-[50px] lg:px-[140px] lg:pb-[145px] lg:pt-[100px]">
        <Reveal className="flex flex-col gap-2.5 text-ink">
          <h2 className="text-balance text-3xl font-semibold leading-[1.3] lg:text-[36px]">
            Operators, Technologists, Investors
          </h2>
          <p className="text-pretty text-lg leading-[1.5] text-slate lg:text-[20px]">
            A team with real presence in the markets Alchemi Ventures is
            building for.
          </p>
        </Reveal>

        <ul className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4 lg:gap-10">
          {members.map((m, i) => (
            <Reveal as="li" key={m.name} index={i} className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-lg border border-rule bg-white">
                <Image
                  src={m.photo}
                  alt={`${m.name}, ${m.role}`}
                  loading="lazy"
                  className="aspect-square h-auto w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col text-ink">
                <p className="text-lg font-semibold leading-[1.4] lg:text-2xl">
                  {m.name}
                </p>
                <p className="text-base leading-[1.4] text-slate lg:text-xl">
                  {m.role}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
