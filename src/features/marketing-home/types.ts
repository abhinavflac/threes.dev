import { releases, services } from "./content/marketing-content";

export type Service = (typeof services)[number];
export type Release = (typeof releases)[number];
