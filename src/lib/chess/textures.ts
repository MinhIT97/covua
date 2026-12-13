"use client";

import * as THREE from "three";
import { PieceMaterialKind } from "@/types/chess";

const textureCache = new Map<string, THREE.CanvasTexture>();

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

/**
 * Creates a deterministic procedural wood-grain texture on an offscreen HTML5 Canvas.
 */
export function getWoodTexture(
  baseHex: string,
  variantKey: string,
  grainContrast = 18
): THREE.CanvasTexture {
  const cacheKey = `${baseHex}-${variantKey}-${grainContrast}`;
  const cached = textureCache.get(cacheKey);
  if (cached) return cached;

  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const [r0, g0, b0] = hexToRgb(baseHex);
    const img = ctx.createImageData(size, size);
    const data = img.data;

    let seed = 0;
    for (let i = 0; i < variantKey.length; i++) {
      seed = (seed * 31 + variantKey.charCodeAt(i)) % 997;
    }

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const nx = (x + seed * 3) * 0.045;
        const ny = (y + seed * 7) * 0.012;
        const wave =
          Math.sin(nx + Math.sin(ny * 2.1) * 1.6) * 0.55 +
          Math.sin(nx * 2.4 + ny * 0.8) * 0.25 +
          Math.cos((x + y * 0.2 + seed) * 0.35) * 0.2;

        const delta = wave * grainContrast;
        const idx = (y * size + x) * 4;
        data[idx] = clampByte(r0 + delta);
        data[idx + 1] = clampByte(g0 + delta * 0.88);
        data[idx + 2] = clampByte(b0 + delta * 0.72);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Creates a procedural texture tailored to each chess piece material finish:
 * - wood: vertical fine turned wood grain
 * - marble: organic diagonal marble veining
 * - metal: fine horizontal lathe-turned brushed sheen
 * - jade: translucent mineral clouding
 */
export function getPieceMaterialTexture(
  kind: PieceMaterialKind,
  baseHex: string,
  side: "w" | "b"
): THREE.CanvasTexture | null {
  if (kind === "crystal") return null;

  const cacheKey = `piece-${kind}-${baseHex}-${side}`;
  const cached = textureCache.get(cacheKey);
  if (cached) return cached;

  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const [r0, g0, b0] = hexToRgb(baseHex);
    const img = ctx.createImageData(size, size);
    const data = img.data;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        let delta = 0;

        if (kind === "wood") {
          const v =
            Math.sin(x * 0.11 + Math.sin(y * 0.03) * 2.2) * 0.6 +
            Math.sin(x * 0.26 + y * 0.015) * 0.4;
          delta = v * (side === "w" ? 11 : 9);
        } else if (kind === "marble") {
          const veinRaw = Math.abs(
            Math.sin((x * 0.035 + y * 0.045) + Math.sin(x * 0.06 - y * 0.04) * 2.1)
          );
          const sharpVein = Math.pow(1 - veinRaw, 6);
          const cloud = Math.sin(x * 0.03 + y * 0.025) * 6;
          delta = side === "w" ? -sharpVein * 44 + cloud : sharpVein * 46 + cloud;
        } else if (kind === "metal") {
          const brush =
            Math.sin(y * 0.95) * 4 + Math.cos(y * 2.1 + x * 0.03) * 3;
          delta = brush;
        } else if (kind === "jade") {
          const swirl =
            Math.sin(x * 0.04 + Math.cos(y * 0.04) * 1.8) * 10 +
            Math.cos((x + y) * 0.03) * 7;
          delta = swirl;
        }

        const idx = (y * size + x) * 4;
        data[idx] = clampByte(r0 + delta);
        data[idx + 1] = clampByte(g0 + delta * 0.94);
        data[idx + 2] = clampByte(b0 + delta * 0.88);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates crisp metallic-gold coordinate label texture for the wooden board frame.
 */
export function getCoordinateLabelTexture(label: string): THREE.CanvasTexture {
  const cacheKey = `coord-${label}`;
  const cached = textureCache.get(cacheKey);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, 64, 64);
    ctx.fillStyle = "#D4B67D";
    ctx.font = "600 34px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label.toUpperCase(), 32, 34);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}
