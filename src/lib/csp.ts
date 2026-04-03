// Helper function to generate cryptographic nonce
export function generateNonce(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Buffer.from(array).toString("base64");
}

// Helper function to build CSP header with nonce
export function buildCSP(nonce: string): string {
  const assetDomain = process.env.ASSET_DOMAIN;
  const apiUrl = process.env.NEXT_PUBLIC_BACKEND_API || "";
  let apiDomain = "";
  try {
    apiDomain = new URL(apiUrl).origin;
  } catch {
    apiDomain = "";
  }

  const mqttUrl = process.env.NEXT_PUBLIC_MQTT_HOST || "";
  const cdnjs = "https://cdnjs.cloudflare.com";
  const fontsGoogleapis = "https://fonts.googleapis.com";
  const fontsGstatic = "https://fonts.gstatic.com";
  const fastlyJsdelivr = "https://fastly.jsdelivr.net";

  const mediaDomains = (process.env.NEXT_PUBLIC_MEDIA_DOMAINS || "")
    .split(",")
    .map((d) => d.trim())
    .filter(Boolean);

  const gameSources = (process.env.NEXT_PUBLIC_GAME_IFRAME_SOURCES || "")
    .split(",")
    .map((d) => d.trim())
    .filter(Boolean);

  const isDevelopment = process.env.NODE_ENV === "development";

  // Trackers often redirect to different subdomains or use specific ad services.
  // Using wildcards (*.) prevents us from having to guess every single endpoint.
  const metaDomains = "https://*.facebook.net https://*.facebook.com";

  const googleDomains =
    "https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://*.google.com https://*.googleadservices.com https://*.google.co.id https://*.google.com.sg";

  // Notice we include http:// here because Outbrain occasionally attempts an unencrypted ping first!
  const outbrainDomains = "https://*.outbrain.com http://*.outbrain.com";

  // Group them all together for easy insertion
  const allTrackingDomains = `${metaDomains} ${googleDomains} ${outbrainDomains}`;

  // Script-src: Strict in production, permissive in development
  const scriptSrcItems = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    cdnjs,
    allTrackingDomains, // Allow trackers to load additional script chunks
  ];

  if (isDevelopment) {
    scriptSrcItems.push("'unsafe-eval'"); // Required for React HMR in development only
  }

  const scriptSrc = scriptSrcItems.join(" ");

  // Style-src: Allow unsafe-inline for compatibility with Next.js, Tailwind, and ShadcnUI
  const styleSrc = [
    "'self'",
    "'unsafe-inline'",
    assetDomain,
    apiDomain,
    fontsGoogleapis,
    cdnjs,
  ]
    .filter(Boolean)
    .join(" ");

  // Img-src: Allow blob and data only for images + tracking pixel domains
  const imgSrc = [
    "'self'",
    assetDomain,
    apiDomain,
    cdnjs,
    ...mediaDomains,
    "blob:",
    "data:",
    allTrackingDomains, // Allow tracking images (noscript fallbacks)
  ]
    .filter(Boolean)
    .join(" ");

  // Font-src: Remove data: scheme, use only trusted sources
  const fontSrc = [
    "'self'",
    assetDomain,
    apiDomain,
    fontsGoogleapis,
    cdnjs,
    fontsGstatic,
  ]
    .filter(Boolean)
    .join(" ");

  // Connect-src: Allow tracking scripts to send data back to their servers
  const connectSrc = [
    "'self'",
    assetDomain,
    apiDomain,
    mqttUrl,
    cdnjs,
    fastlyJsdelivr,
    "data:",
    ...mediaDomains,
    allTrackingDomains, // Allow trackers to send network requests
  ]
    .filter(Boolean)
    .join(" ");

  // Media-src: Allow blob and data for media files
  const mediaSrc = ["'self'", ...mediaDomains, "blob:", "data:"].join(" ");

  // Frame-src: Only allow trusted sources
  const frameSrc = [
    "'self'",
    ...gameSources,
    "https://*.googletagmanager.com",
    "https://*.facebook.com",
  ]
    .filter(Boolean)
    .join(" ");

  return [
    `default-src 'self'`,
    `script-src ${scriptSrc}`,
    `style-src ${styleSrc}`,
    `worker-src 'self' blob:`,
    `child-src 'self' blob:`,
    `frame-src ${frameSrc}`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `img-src ${imgSrc}`,
    `font-src ${fontSrc}`,
    `connect-src ${connectSrc}`,
    `media-src ${mediaSrc}`,
  ].join("; ");
}
