export const GA_ID = "G-EJT4ZKRJHG";
export const GTM_ID = "GTM-T5RFL63F";

export function isPublicAnalyticsLocation(hostname: string, pathname: string) {
  return ["waglogy.com", "www.waglogy.com"].includes(hostname)
    && pathname !== "/mission-control"
    && !pathname.startsWith("/mission-control/");
}
