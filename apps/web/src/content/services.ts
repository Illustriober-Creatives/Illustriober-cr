// The services the studio offers, in client terms. The home page lists them,
// and the enquiry form uses `label` as the project type, so the confirmation
// email reads "your enquiry about Mobile app".

export type Service = {
  id: string;
  label: string;
  title: string;
  summary: string;
};

export const services: Service[] = [
  {
    id: "website",
    label: "Website",
    title: "Websites",
    summary: "Company sites and online shops that load fast on a phone and are easy to find on search.",
  },
  {
    id: "web-app",
    label: "Web app or custom software",
    title: "Web apps & custom software",
    summary: "Client portals, dashboards, booking and payment systems, and internal tools built around how your team works.",
  },
  {
    id: "mobile-app",
    label: "Mobile app",
    title: "Mobile apps",
    summary: "iOS and Android apps from one codebase, connected to the same secure backend as your web product.",
  },
  {
    id: "security-performance",
    label: "Security & performance fix",
    title: "Security & performance fixes",
    summary: "We review the site or app you already have, close the security gaps, make it faster and get it ready for more users.",
  },
];

export const OTHER_SERVICE_LABEL = "Something else";

export function findServiceLabel(id: string | null | undefined): string {
  return services.find((service) => service.id === id)?.label ?? "";
}
