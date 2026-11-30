import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "7 Art House — Create. Style. Inspire.",
    short_name: "7 Art House",
    description:
      "Handcrafted DIY plaster painting kits, custom 3D name boards, and birthday return gifts by 7 Art House (@7art.house).",
    start_url: "/",
    display: "standalone",
    background_color: "#FDF4EA",
    theme_color: "#FDF4EA",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
