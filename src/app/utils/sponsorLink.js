// Tag each sponsor link with where the card was shown ('home' or the post id)
// for the sponsor analytics report. Keep rel="noopener" on these links, never
// "noreferrer": GitHub Insights lists us as a traffic source from the Referer.
export const sponsorLinkFrom = (link, from) => {
  if (!link || !from) return link;
  return `${link}${link.includes('?') ? '&' : '?'}from=${encodeURIComponent(from)}`;
};
