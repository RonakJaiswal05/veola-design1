import Link from "next/link";
import type { Metadata } from "next";
import Finder from "@/components/Finder";
import RunningHead from "@/components/RunningHead";
import YarnMacro from "@/components/YarnMacro";
import { ChapterHead, NoteList, NoteMark, Plate, type Note } from "@/components/Report";
import { Contents, ProcessTable, UnitsGrid, westToEast } from "@/components/Chapters";
import { EnquiryBand, Tbc } from "@/components/ui";
import { photos, site } from "@/content/data";

export const metadata: Metadata = {
  title: { absolute: site.homeTitle },
  description: site.homeDescription,
  alternates: { canonical: "/" },
};

const coverNotes: Note[] = [
  {
    n: 1,
    text: "Fibres are condensed before twist, so they are bound into the core.",
    href: "/why-veola",
    source: "Why compact yarn runs better",
  },
  {
    n: 2,
    text: "Optical and ultrasonic contamination detection in the blowroom, before carding.",
    href: "/quality-traceability#contamination",
    source: "Contamination control",
  },
  {
    n: 3,
    text: "Raw cotton origin is documented for the lot.",
    href: "/quality-traceability#origin",
    source: "Cotton origin",
  },
];

const contents = [
  { href: "#fig-2", label: "The same cotton, two yarns" },
  { href: "#process", label: "From bale to cone" },
  { href: "#finder", label: "Made for what you make" },
  { href: "#units", label: "Three units" },
  { href: "#certificates", label: "Certificates" },
];

export default function Home() {
  return (
    <>
      <RunningHead title="Veola, combed compact cotton yarn. An Indorama product." />

      {/* The cover: one claim, its notes, and the first plate */}
      <section className="cover ns" aria-labelledby="cover-title" data-chapter="Cotton yarn, without the fuzz">
        <div className="cover__grid">
          <div className="cover__copy">
            <h1 id="cover-title" className="t-cover">
              <span className="cover__line">Cotton yarn,</span>{" "}
              <span className="cover__line">
                without the fuzz.
                <NoteMark n={1} />
              </span>
            </h1>
            <p className="t-lead cover__lead">
              Veola is combed, compact-spun cotton from contamination-controlled
              <NoteMark n={2} />, traceable fibre
              <NoteMark n={3} />. Fewer loose fibres means fewer breaks on the machine and a
              cleaner fabric.
            </p>
            <div className="btn-row btn-row--stack cover__actions">
              <Link href="/enquire?type=Sample" className="btn btn--primary">
                Request a sample
              </Link>
              <a href="#finder" className="btn btn--secondary">
                Find the yarn for your fabric
              </a>
            </div>
            <p className="cover__small">
              An Indorama product. Spun in Indonesia, Uzbekistan and Turkey.
            </p>
          </div>

          <NoteList notes={coverNotes} className="cover__notes" label="Notes to the cover" />

          <Plate
            fig={1}
            img={photos.spindles}
            caption="Spinning frame, Indonesia unit, Purwakarta."
            className="cover__plate"
            sizes="(min-width: 1100px) 34vw, (min-width: 768px) 45vw, 100vw"
            priority
          />

          <Contents items={contents} className="cover__contents" />
        </div>
      </section>

      {/* Fig. 2: the yarn, up close */}
      <section
        id="fig-2"
        className="macro on-dark"
        aria-labelledby="macro-title"
        data-chapter="Fig. 2, the same cotton, two yarns"
      >
        <YarnMacro />
      </section>

      {/* Bale to cone */}
      <section id="process" className="chapter" aria-labelledby="process-title" data-chapter="From bale to cone">
        <div className="wrap">
          <ChapterHead
            id="process-title"
            title="From bale to cone, every stage removes something."
            link={{ href: "/quality-traceability", label: "How each stage is controlled" }}
          />
          <ProcessTable fig={3} />
        </div>
      </section>

      {/* Made for what you make: the finder */}
      <section
        id="finder"
        className="chapter chapter--alt"
        aria-labelledby="finder-title"
        data-chapter="Made for what you make"
      >
        <div className="wrap">
          <ChapterHead
            id="finder-title"
            title="Made for what you make"
            intro="Pick the fabric you make. You get the Veola that fits it, and a sample request already filled in."
            link={{ href: "/yarns", label: "View all yarns" }}
          />
          <Finder fig={4} />
        </div>
      </section>

      {/* Three units, west to east */}
      <section
        id="units"
        className="chapter"
        aria-labelledby="units-title"
        data-chapter="Three units, one standard"
      >
        <div className="wrap">
          <ChapterHead
            id="units-title"
            title="Three units, one standard"
            intro="West to east, from Thrace to Java."
            link={{ href: "/manufacturing", label: "All units" }}
          />
          <UnitsGrid fig={5} />
        </div>
      </section>

      {/* Certificates */}
      <section
        id="certificates"
        className="chapter chapter--alt"
        aria-labelledby="certs-title"
        data-chapter="Certificates"
      >
        <div className="wrap">
          <ChapterHead
            id="certs-title"
            title="Certificates"
            intro="Held by each unit, with validity dates."
            link={{ href: "/resources", label: "Spec sheets and certificates" }}
          />
          <div className="certs">
            <ul className="certs__list">
              {westToEast.map((u) => (
                <li key={u.slug}>
                  <span className="certs__unit">{u.country}</span>
                  <Tbc>Certificates and validity dates to be supplied by Indorama</Tbc>
                </li>
              ))}
            </ul>
            <Plate
              fig={6}
              img={photos.labTester}
              caption="Yarn testing in the quality laboratory, Purwakarta."
              sizes="(min-width: 900px) 460px, 100vw"
            />
          </div>
        </div>
      </section>

      <EnquiryBand />
    </>
  );
}
