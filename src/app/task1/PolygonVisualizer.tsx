"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Point, closestPointInPolygon } from "./utils";

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const PANEL_WIDTH = CANVAS_WIDTH / 2;
const PANEL_HEIGHT = CANVAS_HEIGHT / 2;
const PADDING = 40;

// Define polygons in their respective quadrants
// Top-left: Triangle
const TRIANGLE: Point[] = [
  { x: PADDING + 80, y: PADDING + 20 },
  { x: PADDING + 20, y: PANEL_HEIGHT - PADDING - 20 },
  { x: PANEL_WIDTH - PADDING - 20, y: PANEL_HEIGHT - PADDING - 20 },
];

// Top-right: Square
const SQUARE: Point[] = [
  { x: PANEL_WIDTH + PADDING + 30, y: PADDING + 30 },
  { x: CANVAS_WIDTH - PADDING - 30, y: PADDING + 30 },
  { x: CANVAS_WIDTH - PADDING - 30, y: PANEL_HEIGHT - PADDING - 30 },
  { x: PANEL_WIDTH + PADDING + 30, y: PANEL_HEIGHT - PADDING - 30 },
];

// Bottom-left: Concave flag shape
const FLAG: Point[] = [
  { x: PADDING + 25, y: PANEL_HEIGHT + PADDING + 25 },
  { x: PANEL_WIDTH - PADDING - 25, y: PANEL_HEIGHT + PADDING + 25 },
  { x: PANEL_WIDTH - PADDING - 25, y: CANVAS_HEIGHT - PADDING - 25 },
  { x: PANEL_WIDTH / 2, y: CANVAS_HEIGHT - PADDING - 60 },
  { x: PADDING + 25, y: CANVAS_HEIGHT - PADDING - 25 },
];

// Bottom-right: Pentagon
const PENTAGON: Point[] = [
  { x: PANEL_WIDTH + CANVAS_WIDTH / 4, y: PANEL_HEIGHT + PADDING + 10 },
  { x: CANVAS_WIDTH - PADDING - 20, y: PANEL_HEIGHT + PADDING + 50 },
  { x: CANVAS_WIDTH - PADDING - 40, y: CANVAS_HEIGHT - PADDING - 20 },
  { x: PANEL_WIDTH + PADDING + 40, y: CANVAS_HEIGHT - PADDING - 20 },
  { x: PANEL_WIDTH + PADDING + 20, y: PANEL_HEIGHT + PADDING + 50 },
];

const ALL_POLYGONS = [
  { name: "triangle", points: TRIANGLE },
  { name: "square", points: SQUARE },
  { name: "flag", points: FLAG },
  { name: "pentagon", points: PENTAGON },
];

export default function PolygonVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [testPoint, setTestPoint] = useState<Point>({
    x: CANVAS_WIDTH / 2,
    y: CANVAS_HEIGHT / 2,
  });
  const [closestPoints, setClosestPoints] = useState<Point[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  // Calculate closest points for all polygons when test point changes
  useEffect(() => {
    const closest = ALL_POLYGONS.map((poly) =>
      closestPointInPolygon(poly.points, testPoint)
    );
    setClosestPoints(closest);
  }, [testPoint]);

  // Draw everything on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Dark background
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Draw each polygon with its closest point
    ALL_POLYGONS.forEach((poly, index) => {
      const closest = closestPoints[index];
      if (!closest) return;

      // Draw polygon fill
      ctx.beginPath();
      ctx.moveTo(poly.points[0].x, poly.points[0].y);
      for (let i = 1; i < poly.points.length; i++) {
        ctx.lineTo(poly.points[i].x, poly.points[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
      ctx.fill();

      // Draw polygon stroke
      ctx.strokeStyle = "rgba(148, 163, 184, 0.9)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw polygon vertices
      ctx.fillStyle = "#e5e7eb";
      for (const vertex of poly.points) {
        ctx.beginPath();
        ctx.arc(vertex.x, vertex.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw closest point (white dot)
      ctx.beginPath();
      ctx.arc(closest.x, closest.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    });

    // Draw test point (white dot with dark outline)
    ctx.beginPath();
    ctx.arc(testPoint.x, testPoint.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#020617";
    ctx.lineWidth = 1.4;
    ctx.fill();
    ctx.stroke();
  }, [testPoint, closestPoints, isDragging]);

  const getMousePos = (e: MouseEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e: MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setTestPoint(getMousePos(e));
  };

  const handleMouseMove = (e: MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    setTestPoint(getMousePos(e));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative rounded-lg border border-zinc-200 bg-black dark:border-zinc-800">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="cursor-crosshair"
        />
      </div>
    </div>
  );
}
