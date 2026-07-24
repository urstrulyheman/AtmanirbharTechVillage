export const moduleResources = [
  "citizens","families","schemes","scheme_applications","jobs","skill_profiles","products","carts","orders","sellers","students","assignments","crops","crop_advisories","soil_tests","equipment_bookings","health_cards","telemedicine_bookings","development_projects","feedback","budgets","budget_items","complaints","escalations","self_reliance_scores","gis_assets","reports","saved_forms","sync_events","panchayats","wards","villages","livestock","land_records","water_assets","energy_assets","waste_requests","meetings","votes","notifications","payments","documents","health_visits","emergencies","enterprises","self_help_groups",
] as const;
export type ModuleResource = (typeof moduleResources)[number];
export const moduleLabel = (value: string) => value.split("_").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
export function isModuleResource(value: string): value is ModuleResource {
  return (moduleResources as readonly string[]).includes(value);
}
