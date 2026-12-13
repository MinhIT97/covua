"use client";

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { PieceType } from "@/types/chess";

const geometryCache = new Map<PieceType, THREE.BufferGeometry>();

function createLathe(points: [number, number][], segments = 32): THREE.BufferGeometry {
  const vecs = points.map(([r, y]) => new THREE.Vector2(r, y));
  const geo = new THREE.LatheGeometry(vecs, segments);
  geo.computeVertexNormals();
  return geo;
}

function mergeParts(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const normalized = parts.map((g) => {
    const nonIndexed = g.index ? g.toNonIndexed() : g;
    // Keep only position and normal so mergeGeometries never mismatches attributes
    const clean = new THREE.BufferGeometry();
    clean.setAttribute("position", nonIndexed.getAttribute("position"));
    if (nonIndexed.getAttribute("normal")) {
      clean.setAttribute("normal", nonIndexed.getAttribute("normal"));
    } else {
      clean.computeVertexNormals();
    }
    return clean;
  });
  const merged = mergeGeometries(normalized, false);
  merged.computeVertexNormals();
  return merged;
}

function buildPawnGeometry(): THREE.BufferGeometry {
  const body = createLathe([
    [0.0, 0.0],
    [0.31, 0.0],
    [0.31, 0.055],
    [0.275, 0.095],
    [0.285, 0.125],
    [0.21, 0.165],
    [0.145, 0.34],
    [0.105, 0.56],
    [0.175, 0.60],
    [0.175, 0.635],
    [0.10, 0.655],
    [0.155, 0.72],
    [0.17, 0.81],
    [0.13, 0.90],
    [0.06, 0.945],
    [0.0, 0.955],
  ]);
  return body;
}

function buildRookGeometry(): THREE.BufferGeometry {
  const tower = createLathe([
    [0.0, 0.0],
    [0.34, 0.0],
    [0.34, 0.06],
    [0.30, 0.105],
    [0.31, 0.14],
    [0.23, 0.18],
    [0.195, 0.48],
    [0.175, 0.78],
    [0.225, 0.83],
    [0.245, 0.88],
    [0.245, 1.03],
    [0.155, 1.03],
    [0.155, 0.95],
    [0.0, 0.95],
  ]);

  const parts: THREE.BufferGeometry[] = [tower];
  // 6 crenellated battlements around the top turret
  const count = 6;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const merlon = new THREE.BoxGeometry(0.105, 0.11, 0.08);
    merlon.translate(0, 1.085, 0.205);
    merlon.rotateY(angle);
    parts.push(merlon);
  }
  return mergeParts(parts);
}

function buildBishopGeometry(): THREE.BufferGeometry {
  const body = createLathe([
    [0.0, 0.0],
    [0.34, 0.0],
    [0.34, 0.06],
    [0.30, 0.105],
    [0.31, 0.14],
    [0.225, 0.19],
    [0.15, 0.48],
    [0.115, 0.78],
    [0.205, 0.825],
    [0.205, 0.865],
    [0.11, 0.89],
    [0.175, 0.99],
    [0.19, 1.12],
    [0.14, 1.27],
    [0.065, 1.35],
    [0.0, 1.36],
  ]);

  const finial = new THREE.SphereGeometry(0.055, 16, 16);
  finial.translate(0, 1.405, 0);

  return mergeParts([body, finial]);
}

function buildKnightGeometry(): THREE.BufferGeometry {
  // Staunton pedestal base
  const base = createLathe([
    [0.0, 0.0],
    [0.345, 0.0],
    [0.345, 0.06],
    [0.305, 0.105],
    [0.315, 0.14],
    [0.24, 0.185],
    [0.215, 0.27],
    [0.23, 0.31],
    [0.0, 0.31],
  ]);

  // Sculpted equestrian horse head & arched neck profile (extruded along X, then centered)
  const shape = new THREE.Shape();
  shape.moveTo(-0.18, 0.29);
  shape.lineTo(0.18, 0.29);
  // Chest curve
  shape.bezierCurveTo(0.22, 0.45, 0.17, 0.63, 0.12, 0.76);
  // Under-jaw & muzzle
  shape.lineTo(0.28, 0.80);
  shape.bezierCurveTo(0.32, 0.83, 0.31, 0.90, 0.26, 0.94);
  // Nose bridge up to forehead
  shape.lineTo(0.08, 1.07);
  // Pointed ears
  shape.lineTo(0.05, 1.24);
  shape.lineTo(-0.02, 1.15);
  shape.lineTo(-0.08, 1.24);
  shape.lineTo(-0.10, 1.12);
  // Arched mane sweep down to pedestal
  shape.bezierCurveTo(-0.24, 1.02, -0.27, 0.74, -0.22, 0.48);
  shape.lineTo(-0.18, 0.29);

  const depth = 0.22;
  const head = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.055,
    bevelSize: 0.045,
    bevelSegments: 4,
    curveSegments: 18,
  });
  head.translate(0, 0, -depth / 2);
  // Rotate so the horse's muzzle faces -Z (toward Rank 8 for White)
  head.rotateY(Math.PI / 2);

  return mergeParts([base, head]);
}

function buildQueenGeometry(): THREE.BufferGeometry {
  const body = createLathe([
    [0.0, 0.0],
    [0.37, 0.0],
    [0.37, 0.065],
    [0.325, 0.115],
    [0.335, 0.15],
    [0.245, 0.205],
    [0.165, 0.56],
    [0.13, 0.98],
    [0.23, 1.03],
    [0.23, 1.08],
    [0.13, 1.11],
    [0.21, 1.29],
    [0.255, 1.47],
    [0.22, 1.50],
    [0.16, 1.46],
    [0.0, 1.46],
  ]);

  const parts: THREE.BufferGeometry[] = [body];
  // 8 coronet pearls around crown rim
  const crownPts = 8;
  for (let i = 0; i < crownPts; i++) {
    const angle = (i / crownPts) * Math.PI * 2;
    const pearl = new THREE.SphereGeometry(0.042, 12, 12);
    pearl.translate(Math.cos(angle) * 0.225, 1.525, Math.sin(angle) * 0.225);
    parts.push(pearl);
  }
  const dome = new THREE.SphereGeometry(0.14, 20, 16);
  dome.scale(1, 0.78, 1);
  dome.translate(0, 1.50, 0);
  parts.push(dome);

  const finial = new THREE.SphereGeometry(0.055, 14, 14);
  finial.translate(0, 1.655, 0);
  parts.push(finial);

  return mergeParts(parts);
}

function buildKingGeometry(): THREE.BufferGeometry {
  const body = createLathe([
    [0.0, 0.0],
    [0.39, 0.0],
    [0.39, 0.07],
    [0.345, 0.12],
    [0.355, 0.16],
    [0.26, 0.22],
    [0.175, 0.62],
    [0.14, 1.08],
    [0.245, 1.135],
    [0.245, 1.19],
    [0.14, 1.22],
    [0.225, 1.43],
    [0.255, 1.60],
    [0.19, 1.64],
    [0.0, 1.64],
  ]);

  const dome = new THREE.SphereGeometry(0.155, 20, 16);
  dome.scale(1, 0.65, 1);
  dome.translate(0, 1.62, 0);

  // Classic Staunton cross finial
  const crossV = new THREE.BoxGeometry(0.062, 0.22, 0.062);
  crossV.translate(0, 1.79, 0);

  const crossH = new THREE.BoxGeometry(0.175, 0.058, 0.058);
  crossH.translate(0, 1.81, 0);

  return mergeParts([body, dome, crossV, crossH]);
}

export function getStauntonGeometry(type: PieceType): THREE.BufferGeometry {
  const cached = geometryCache.get(type);
  if (cached) return cached;

  let geo: THREE.BufferGeometry;
  switch (type) {
    case "p":
      geo = buildPawnGeometry();
      break;
    case "r":
      geo = buildRookGeometry();
      break;
    case "n":
      geo = buildKnightGeometry();
      break;
    case "b":
      geo = buildBishopGeometry();
      break;
    case "q":
      geo = buildQueenGeometry();
      break;
    case "k":
      geo = buildKingGeometry();
      break;
  }

  geometryCache.set(type, geo);
  return geo;
}
