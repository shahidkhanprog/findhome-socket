const parseOrigins = (value) =>
  value.split(",").map((origin) => origin.trim()).filter(Boolean);

export const env = Object.freeze({
  port: Number.parseInt(process.env.PORT ?? "4000", 10),
  clientOrigins: parseOrigins(
    process.env.CLIENT_ORIGINS ?? "https://findhome-jet.vercel.app/"
  ),
});
