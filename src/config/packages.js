// Editable commercial packages. Keep ranges aligned with pricing.js and review before publishing.
export const servicePackages = [
  { id: "launch", name: "Launch site", summary: "A focused marketing site for a clear offer and a confident first impression.", includes: ["Responsive page design", "Clear calls to action", "SEO-ready metadata", "Deployment guidance"], priceRange: { currency: "INR", min: 18000, max: 45000 }, timeline: "Typically 2–4 weeks", bestFor: "A launch, campaign or small business presence" },
  { id: "business", name: "Business presence", summary: "A structured, responsive website that helps prospects understand the business and take the next step.", includes: ["Multi-page responsive UI", "Content structure", "Contact workflow", "Deployment guidance"], priceRange: { currency: "INR", min: 35000, max: 75000 }, timeline: "Typically 3–6 weeks", bestFor: "Growing businesses that need a trustworthy web presence" },
  { id: "product", name: "Product foundation", summary: "A focused application foundation for a useful workflow, internal tool or first product release.", includes: ["Responsive product interface", "Core workflow implementation", "API/data integration as scoped", "Release handoff"], priceRange: { currency: "INR", min: 65000, max: 150000 }, timeline: "Typically 6–12 weeks", bestFor: "Teams validating a product or replacing manual work" },
];

export const packageDisclaimer = "Ranges are planning guidance, not binding quotations. Final scope, dependencies and delivery dates are agreed in writing after discovery.";
