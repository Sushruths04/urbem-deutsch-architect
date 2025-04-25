
export function capitalizeFirstLetter(string: string): string {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function formatBreadcrumbTitle(pathname: string): string {
  // Remove the leading slash and split by slashes
  const segments = pathname.substring(1).split('/');
  // Filter out empty segments and format each segment
  return segments
    .filter(Boolean)
    .map(segment => capitalizeFirstLetter(segment.replace(/-/g, ' ')))
    .join(' | ');
}

export function getStepNumber(pathname: string): number {
  // Count the number of segments in the path
  const segments = pathname.split('/').filter(Boolean);
  return segments.length;
}

export function getTotalSteps(): number {
  return 6;
}
