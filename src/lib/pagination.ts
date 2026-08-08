/**
 * Slices `items` down to the page requested via a `?<pageKey>=<n>` query
 * param, along with the total page count for rendering pagination controls.
 */
export function paginate<T>(items: T[], currentPage: number, itemsPerPage: number) {
  const totalPage = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;

  return {
    totalPage,
    pageItems: items.slice(startIndex, startIndex + itemsPerPage),
  };
}
