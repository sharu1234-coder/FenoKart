import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="fk-footer">
      <div className="page-container fk-footer-top">
        <div className="fk-footer-brand">
          <Link href="/" aria-label="FenoKart home">
            <Image
              src="/images/fenokart-logo-horizontal.png"
              alt="FenoKart"
              width={300}
              height={58}
              className="fk-footer-logo"
            />
          </Link>

          <p>
            Thoughtful essentials for the spaces and routines
            that make everyday life yours.
          </p>
        </div>

        <div className="fk-footer-links">
          <h3>Shop</h3>
          <Link href="/shop">All products</Link>
          <Link href="/#featured">Featured products</Link>
          <Link href="/#collections">Collections</Link>
        </div>

        <div className="fk-footer-links">
          <h3>Discover</h3>
          <Link href="/#our-standard">Our standards</Link>
          <Link href="/#our-story">Our approach</Link>
          <Link href="/">Home</Link>
        </div>
      </div>

      <div className="page-container fk-footer-bottom">
        <span>© FenoKart. All rights reserved.</span>
        <span>Everything Your Home Deserves.</span>
      </div>
    </footer>
  );
}
