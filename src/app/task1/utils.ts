/**
 * Point interface for polygon vertices
 */
export interface Point {
  x: number;
  y: number;
}

const EPSILON = 1e-10;

/**
 * Checks if a point is inside or on the boundary of a polygon using ray casting algorithm
 *  poly - Array of polygon vertices
 *  pos - Point to test
 *  true if point is inside or on boundary
 */
function isPointInPolygon(poly: Point[], pos: Point): boolean {
  if (poly.length < 3) return false;

  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;

    // Check if point is on the edge
    const dx = xj - xi;
    const dy = yj - yi;
    const dx2 = pos.x - xi;
    const dy2 = pos.y - yi;

    // Cross product to check if point is on line segment
    const cross = dx * dy2 - dy * dx2;
    if (Math.abs(cross) < EPSILON) {
      // Point is on the line, check if it's within the segment bounds
      const dot = dx * dx2 + dy * dy2;
      const lenSq = dx * dx + dy * dy;
      if (dot >= 0 && dot <= lenSq) {
        return true; // Point is on the edge
      }
    }

    // Ray casting algorithm
    const intersect =
      yi > pos.y !== yj > pos.y &&
      pos.x < ((xj - xi) * (pos.y - yi)) / (yj - yi) + xi;
    if (intersect) {
      inside = !inside;
    }
  }

  return inside;
}

/**
 * Calculates the squared distance between two points
 */
function distanceSq(p1: Point, p2: Point): number {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  return dx * dx + dy * dy;
}

/**
 * Calculates the distance between two points
 */
function distance(p1: Point, p2: Point): number {
  return Math.sqrt(distanceSq(p1, p2));
}

/**
 *  Finds the closest point on a line segment to a given point
 *  segStart - Start point of the segment
 *  segEnd - End point of the segment
 *  pos - Point to find closest point for
 *  Closest point on the segment
 */
function closestPointOnSegment(
  segStart: Point,
  segEnd: Point,
  pos: Point
): Point {
  const dx = segEnd.x - segStart.x;
  const dy = segEnd.y - segStart.y;
  const lenSq = dx * dx + dy * dy;

  if (lenSq < EPSILON) {
    // Degenerate segment (start and end are the same)
    return { x: segStart.x, y: segStart.y };
  }

  // Project pos onto the line segment
  const t = Math.max(
    0,
    Math.min(1, ((pos.x - segStart.x) * dx + (pos.y - segStart.y) * dy) / lenSq)
  );

  return {
    x: segStart.x + t * dx,
    y: segStart.y + t * dy,
  };
}

/**
 * Returns the closest point to `pos` that lies inside or on the boundary
 * of the polygon `poly` (non-self-intersecting; may be concave).
 * Time complexity: O(n) in number of vertices.
 *
 *  poly - Array of polygon vertices (non-self-intersecting, may be concave)
 *  pos - Test point
 * @returns Closest point inside or on the boundary of the polygon
 */
export function closestPointInPolygon(poly: Point[], pos: Point): Point {
  if (poly.length < 3) {
    throw new Error("Polygon must have at least 3 vertices");
  }

  // If point is inside or on the boundary, return it
  if (isPointInPolygon(poly, pos)) {
    return { x: pos.x, y: pos.y };
  }

  // Point is outside, find closest point on polygon edges
  let closestPoint: Point | null = null;
  let minDistSq = Infinity;

  for (let i = 0; i < poly.length; i++) {
    const segStart = poly[i];
    const segEnd = poly[(i + 1) % poly.length];
    const candidate = closestPointOnSegment(segStart, segEnd, pos);
    const distSq = distanceSq(pos, candidate);

    if (distSq < minDistSq) {
      minDistSq = distSq;
      closestPoint = candidate;
    }
  }

  return closestPoint!;
}
