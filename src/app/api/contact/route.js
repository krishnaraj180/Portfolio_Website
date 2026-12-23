import { portfolio } from "@/data/portfolio";
import { calculateEstimate } from "@/lib/pricing";

/* ── Simple in-memory rate limiter ──────────────────── */
const rateLimit = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 3;             // max 3 requests per window
const MAX_BODY_BYTES = 64 * 1024;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || now - entry.start > RATE_LIMIT_WINDOW) {
    rateLimit.set(ip, { start: now, count: 1 });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count++;
  return true;
}

export async function POST(request) {
  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return Response.json({ message: "Request is too large." }, { status: 413 });
    }
    /* ── Rate limit ─────────────────────────────────── */
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (!checkRateLimit(ip)) {
      return Response.json(
        { message: "Too many requests. Please try again in a minute." },
        { status: 429 },
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (request.headers.get("content-type")?.includes("application/json")) {
      const body = await request.json();
      const clean = (value, max = 500) => String(value || "").trim().replace(/[<>]/g, "").slice(0, max);
      const client = {
        name: clean(body.client?.name, 100),
        email: clean(body.client?.email, 254),
        phone: clean(body.client?.phone, 30),
        company: clean(body.client?.company, 120),
      };
      if (!client.name || !emailPattern.test(client.email)) {
        return Response.json({ message: "Please provide a name and valid email address." }, { status: 400 });
      }
      const estimate = calculateEstimate(body.estimate || {});
      const reference = `KR-${Date.now().toString(36).toUpperCase()}`;
      const summary = `${reference}\nName: ${client.name}\nEmail: ${client.email}\nProject: ${clean(body.projectName, 120) || "Not specified"}\nEstimate: ₹${estimate.min.toLocaleString("en-IN")} – ₹${estimate.max.toLocaleString("en-IN")}\nObjective: ${clean(body.objective, 1200) || "Not specified"}`;
      try {
        const delivery = await fetch(`https://formsubmit.co/ajax/${portfolio.email}`, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ name: client.name, email: client.email, phone: client.phone, company: client.company, message: summary, _subject: `New project inquiry ${reference}`, _template: "table", _captcha: "false", replyto: client.email }),
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        });
        if (!delivery.ok) return Response.json({ message: "Unable to deliver the inquiry right now. Please email directly." }, { status: 502 });
      } catch {
        return Response.json({ message: "Unable to deliver the inquiry right now. Please email directly." }, { status: 502 });
      }
      return Response.json({ success: true, reference, estimate: { min: estimate.min, max: estimate.max, currency: estimate.currency } }, { status: 201 });
    }

    /* ── Parse & validate ───────────────────────────── */
    const formData = await request.formData();
    const name     = String(formData.get("name") || "").trim();
    const email    = String(formData.get("email") || "").trim();
    const message  = String(formData.get("message") || "").trim();
    const honeypot = String(formData.get("_honey") || "").trim();

    // Honeypot — silently accept bots
    if (honeypot) {
      return Response.json({ success: true });
    }

    if (!name || !email || !message) {
      return Response.json(
        { message: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (name.length > 100 || email.length > 254 || message.length > 2000) {
      return Response.json(
        { message: "Input exceeds maximum length." },
        { status: 400 },
      );
    }

    if (!emailPattern.test(email) || message.length < 10) {
      return Response.json(
        { message: "Please provide a valid email and a little more project detail." },
        { status: 400 },
      );
    }

    /* ── Forward to FormSubmit ──────────────────────── */
    const submission = {};
    for (const [key, value] of formData.entries()) {
      if (key === "_honey") continue;
      submission[key] = String(value);
    }
    submission._subject = "New portfolio inquiry";
    submission._template = "table";
    submission._captcha = "false";
    submission.replyto = email;

    const response = await fetch(
      `https://formsubmit.co/ajax/${portfolio.email}`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submission),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );

    const serviceResult = await response.json().catch(() => ({}));
    const serviceFailed =
      !response.ok ||
      serviceResult.success === false ||
      serviceResult.success === "false";

    if (serviceFailed) {
      const serviceMessage = String(serviceResult.message || "");
      const activationRequired = /activat|confirm/i.test(serviceMessage);
      console.error("FormSubmit rejected enquiry:", serviceResult);
      return Response.json(
        {
          message: activationRequired
            ? "The contact form needs one-time email activation. Please check the portfolio inbox for FormSubmit's activation email."
            : `Email delivery is not active for this form yet. Please activate FormSubmit for ${portfolio.email}, then try again.`,
        },
        { status: 502 },
      );
    }

    return Response.json({ success: true });
  } catch {
    return Response.json(
      { message: "Unable to submit the form right now." },
      { status: 500 },
    );
  }
}
