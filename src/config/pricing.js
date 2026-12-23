export const PRICING_VERSION = "2026-01";
export const CURRENCY = "INR";

export const PROJECT_TYPES = [
  { id: "landing-page", label: "Landing page", base: 18000, included: ["responsive-design"] },
  { id: "business-website", label: "Business website", base: 35000, included: ["responsive-design", "deployment"] },
  { id: "ecommerce", label: "E-commerce platform", base: 85000, included: ["responsive-design", "database", "deployment"] },
  { id: "web-application", label: "Custom web application", base: 65000, included: ["responsive-design", "database", "deployment"] },
  { id: "saas", label: "SaaS platform", base: 120000, included: ["responsive-design", "database", "deployment", "authentication"] },
  { id: "upgrade", label: "Existing application upgrade", base: 40000, included: ["responsive-design"] },
];

export const FEATURES = [
  { id: "authentication", label: "Authentication", price: 12000 },
  { id: "rbac", label: "Role-based access control", price: 18000, requires: ["authentication"] },
  { id: "admin-dashboard", label: "Admin dashboard", price: 18000 },
  { id: "database", label: "Database integration", price: 16000 },
  { id: "payments", label: "Payment gateway", price: 22000, requiresTypes: ["ecommerce", "saas", "web-application"] },
  { id: "ai", label: "AI integration", price: 28000 },
  { id: "realtime", label: "Real-time communication", price: 24000, requiresTypes: ["saas", "web-application"] },
  { id: "files", label: "File management", price: 16000 },
  { id: "email", label: "Email notifications", price: 9000 },
  { id: "animations", label: "Advanced animations", price: 14000 },
  { id: "integrations", label: "Third-party API integrations", price: 18000 },
  { id: "analytics", label: "Reporting and analytics", price: 20000 },
];

export const DESIGN_OPTIONS = [
  { id: "standard", label: "Standard responsive design", multiplier: 1 },
  { id: "premium", label: "Premium custom design", multiplier: 1.2 },
  { id: "interactive", label: "Advanced interactive design", multiplier: 1.4 },
];
export const DELIVERY_OPTIONS = [
  { id: "flexible", label: "Flexible timeline", multiplier: 1 },
  { id: "standard", label: "Standard timeline", multiplier: 1.1 },
  { id: "priority", label: "Priority delivery", multiplier: 1.3 },
];
export const OPTIONAL_SERVICES = [
  { id: "hosting", label: "Hosting assistance", price: 5000 },
  { id: "deployment", label: "Deployment", price: 8000 },
  { id: "maintenance", label: "Maintenance", price: 12000 },
  { id: "custom-integrations", label: "Custom integrations", price: 18000 },
];

export function getProjectType(id) { return PROJECT_TYPES.find((item) => item.id === id) || PROJECT_TYPES[0]; }
export function getFeature(id) { return FEATURES.find((item) => item.id === id); }
export function normalizeFeatures(typeId, featureIds = []) {
  const selected = new Set(featureIds);
  return [...selected].filter((id) => {
    const feature = getFeature(id);
    if (!feature || getProjectType(typeId).included.includes(id)) return false;
    if (feature.requiresTypes && !feature.requiresTypes.includes(typeId)) return false;
    return !feature.requires || feature.requires.every((dependency) => selected.has(dependency) || getProjectType(typeId).included.includes(dependency));
  });
}
export function calculateEstimate({ projectType = "landing-page", features = [], design = "standard", delivery = "flexible", optionalServices = [] } = {}) {
  const type = getProjectType(projectType); const validFeatures = normalizeFeatures(projectType, features); const designOption = DESIGN_OPTIONS.find((item) => item.id === design) || DESIGN_OPTIONS[0]; const deliveryOption = DELIVERY_OPTIONS.find((item) => item.id === delivery) || DELIVERY_OPTIONS[0]; const validOptional = OPTIONAL_SERVICES.filter((item) => optionalServices.includes(item.id));
  const included = type.included.reduce((sum, id) => sum + (getFeature(id)?.price || 0), 0); const featureTotal = validFeatures.reduce((sum, id) => sum + (getFeature(id)?.price || 0), 0); const optionalTotal = validOptional.reduce((sum, item) => sum + item.price, 0); const subtotal = type.base + featureTotal + optionalTotal; const min = Math.round((subtotal + included) * designOption.multiplier * deliveryOption.multiplier / 1000) * 1000; const max = Math.round(min * 1.25 / 1000) * 1000;
  return { currency: CURRENCY, version: PRICING_VERSION, min, max, breakdown: [{ label: type.label, amount: type.base }, ...validFeatures.map((id) => ({ label: getFeature(id).label, amount: getFeature(id).price })), ...validOptional.map((item) => ({ label: item.label, amount: item.price })), { label: designOption.label, amount: 0 }, { label: deliveryOption.label, amount: 0 }], included: type.included, normalizedFeatures: validFeatures, normalizedOptionalServices: validOptional.map((item) => item.id), multipliers: { design: designOption.multiplier, delivery: deliveryOption.multiplier } };
}
