import Image from "next/image";
import Link from "next/link";
import type { ImageRef, Unit } from "@/content/data";
import { photos, processStages } from "@/content/data";

/** A lightbox: real photography, edge to edge, in a backlit frame. */
export function Light({
  img,
  className = "",
  sizes,
  priority = false,
}: {
  img: ImageRef;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={`lightbox-frame ${className}`}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} />
    </div>
  );
}

/** Photography for each bale-to-cone station, in process order. */
const stationPhotos: ImageRef[] = [
  photos.iktBales,
  photos.iktBlowroom,
  photos.carding,
  photos.combing,
  photos.spindles,
  photos.winders,
];

/** Bale to cone: six stations on one unbroken line (horizontal on desktop, vertical on mobile). */
export function Stations({ detail = false }: { detail?: boolean }) {
  return (
    <ol className="stations">
      {processStages.map((s, i) => (
        <li key={s.n} className="station">
          <Light
            img={stationPhotos[i]}
            className="station__photo"
            sizes="(min-width: 1200px) 184px, (min-width: 900px) 15vw, 104px"
          />
          <div>
            <p className="station__n">{String(s.n).padStart(2, "0")}</p>
            <h3 className="station__name">{s.name}</h3>
            <p className="station__text">{detail ? s.controls : s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** A unit with no photography yet: an honest, designed empty lightbox. */
export function EmptyLight({ className = "", country }: { className?: string; country: string }) {
  return (
    <div className={`empty-light ${className}`}>
      <p>Photography of the {country} unit to be supplied by Indorama.</p>
    </div>
  );
}

/** The three units as hanging signs over their lightboxes, west to east. */
export function UnitSigns({ units }: { units: Unit[] }) {
  return (
    <div className="sign__rail">
      <ol className="signs">
        {units.map((u) => (
          <li key={u.slug} className="sign">
            <div className="sign__plate">
              <h3 className="sign__country">{u.country}</h3>
              <p className="sign__city">{u.city}</p>
            </div>
            {u.photo ? (
              <Light
                img={u.photo}
                className="sign__photo"
                sizes="(min-width: 1200px) 384px, (min-width: 900px) 31vw, 100vw"
              />
            ) : (
              <EmptyLight className="sign__photo" country={u.country} />
            )}
            <div className="sign__body">
              <p>{u.entity}</p>
              <Link href={`/manufacturing/${u.slug}`}>Visit the {u.country} unit</Link>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
