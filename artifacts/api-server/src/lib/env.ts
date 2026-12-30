/** Origine publique du site, seule origine acceptée pour l'authentification. */
export const PUBLIC_URL = (process.env.PUBLIC_URL || "https://beaverdatagroup.fr").replace(/\/+$/, "");
export const IS_PRODUCTION = process.env.NODE_ENV === "production";
