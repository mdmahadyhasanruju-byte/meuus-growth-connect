import { createFileRoute, redirect } from "@tanstack/react-router";

// The canonical welcome experience is the existing Ayat Al-Khalq page.
// The former public foundation homepage is preserved at /home.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({
      href: "https://meuus.org/ayat-al-khalq/",
      statusCode: 308,
    });
  },
});
