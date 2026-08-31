import { buttonLinkClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center">
      <Container className="max-w-lg py-20">
        <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-4 text-muted">
          That route does not exist. Head back to the homepage or browse projects.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={buttonLinkClass("primary")}>
            Home
          </Link>
          <Link href="/#projects" className={buttonLinkClass("secondary")}>
            Projects
          </Link>
        </div>
      </Container>
    </div>
  );
}
