import Link from "next/link";
import { site } from "@/content/data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__grid">
          <div className="site-footer__logo">
            <Link href="/" aria-label="Veola, an Indorama product: home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/veola_endorsed_fullcolour.svg"
                alt="Veola, an Indorama product"
                width={240}
                height={118}
              />
            </Link>
          </div>
          <div className="site-footer__cols">
            <div>
              <h2>Yarns</h2>
              <ul>
                <li><Link href="/yarns?use=knitting">Knitting yarns</Link></li>
                <li><Link href="/yarns?use=weaving">Weaving yarns</Link></li>
                <li><Link href="/why-veola">Why Veola</Link></li>
                <li><Link href="/resources">Resources</Link></li>
              </ul>
            </div>
            <div>
              <h2>Company</h2>
              <ul>
                <li><Link href="/manufacturing">Manufacturing</Link></li>
                <li><Link href="/quality-traceability">Quality &amp; Traceability</Link></li>
                <li><Link href="/sustainability">Sustainability</Link></li>
                <li><Link href="/about">About</Link></li>
              </ul>
            </div>
            <div>
              <h2>Contact</h2>
              <ul>
                <li><Link href="/enquire">Send an enquiry</Link></li>
                <li><Link href="/enquire#regional-contacts">Sales contacts by region</Link></li>
                <li><Link href="/enquire#unit-addresses">Unit addresses</Link></li>
                <li>
                  <a className="link-indorama" href={site.indoramaUrl} rel="noopener">
                    indorama.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="site-footer__legal">
          <div>
            <p>{site.legalLine}</p>
            <p className="concept-label">{site.conceptLabel}</p>
          </div>
          <ul aria-label="Legal">
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
            <li><Link href="/cookies">Cookies</Link></li>
            <li><a href="/sitemap.xml">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
