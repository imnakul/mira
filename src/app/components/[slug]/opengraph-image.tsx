import { ImageResponse } from "next/og";
import { BY_SLUG, ITEMS } from "@/library/catalog";
import { OG_SIZE, OgCard } from "@/library/og";

export const alt = "A Murli UI component";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams(): { slug: string }[] {
  return ITEMS.map((x) => ({ slug: x.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }): Promise<ImageResponse> {
  const { slug } = await params;
  const x = BY_SLUG.get(slug);
  return new ImageResponse(
    (
      <OgCard
        kicker={x ? x.groupTitle : "Component"}
        title={x?.name ?? "Murli UI"}
        line={x ? `“${x.aka}”` : ""}
        chips={x ? [...(x.researched ? ["Backed by research"] : []), ...x.tags] : []}
        path={`murli-ui.nakulsrivastava.com/components/${slug}`}
      />
    ),
    { ...size },
  );
}
