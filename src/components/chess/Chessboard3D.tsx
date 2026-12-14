"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  BoardMap,
  BoardThemeId,
  CameraPreset,
  PieceColor,
  PieceData,
  PieceSkinId,
  Square,
} from "@/types/chess";
import {
  getSafeBoardTheme,
  getSafePieceSkin,
  getSafeUiTheme,
} from "@/lib/chess/themes";
import { useAcademyStore } from "@/store/useAcademyStore";
import {
  FILES,
  RANKS,
  coordsToSquare,
  isLightSquare,
  squareToCoords,
} from "@/lib/chess/sandboxRules";
import {
  getCoordinateLabelTexture,
  getPieceMaterialTexture,
  getWoodTexture,
} from "@/lib/chess/textures";
import { getStauntonGeometry } from "@/lib/chess/stauntonGeometry";

export interface Chessboard3DProps {
  board: BoardMap;
  selectedSquare?: Square | null;
  legalMoves?: Square[];
  lastMove?: { from: Square; to: Square } | null;
  checkSquare?: Square | null;
  highlightSquares?: Square[];
  highlightTone?: "gold" | "sage" | "wood";
  targetSquares?: Square[];
  onSquareClick?: (square: Square) => void;
  onPieceDrop?: (from: Square, to: Square) => void;
  cameraPreset?: CameraPreset;
  orientation?: PieceColor;
  showCoordinates?: boolean;
  boardThemeId?: BoardThemeId;
  pieceSkinId?: PieceSkinId;
  interactive?: boolean;
}

interface TrackedPiece {
  key: string;
  square: Square;
  piece: PieceData;
  fromX: number;
  fromZ: number;
  toX: number;
  toZ: number;
  movedAt: number;
}

function squareToWorld(sq: Square): [number, number] {
  const { file, rank } = squareToCoords(sq);
  return [file - 3.5, 3.5 - rank];
}

function getCameraTargetPosition(
  preset: CameraPreset,
  orientation: PieceColor
): [number, number, number] {
  const sign = orientation === "w" ? 1 : -1;
  switch (preset) {
    case "white":
      return [0, 9.8, 10.6];
    case "black":
      return [0, 9.8, -10.6];
    case "top":
      return [0, 15.2, 0.65 * sign];
    case "classic":
    default:
      return [2.75 * sign, 9.9, 11.1 * sign];
  }
}

const CameraRig: React.FC<{
  preset: CameraPreset;
  orientation: PieceColor;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}> = ({ preset, orientation, controlsRef }) => {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(...getCameraTargetPosition(preset, orientation)));
  const animating = useRef(false);

  useEffect(() => {
    targetPos.current.set(...getCameraTargetPosition(preset, orientation));
    animating.current = true;
  }, [preset, orientation]);

  useFrame((_, delta) => {
    if (!animating.current) return;
    const step = Math.min(1, delta * 5.2);
    camera.position.lerp(targetPos.current, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(new THREE.Vector3(0, 0, 0), step);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(targetPos.current) < 0.04) {
      animating.current = false;
    }
  });

  return null;
};

const StauntonPieceMesh: React.FC<{
  tracked: TrackedPiece;
  skinId: PieceSkinId;
  isSelected: boolean;
  isCheck: boolean;
  interactive: boolean;
  onPointerDownPiece: (sq: Square, e: ThreeEvent<PointerEvent>) => void;
  onPointerUpPiece: (sq: Square, e: ThreeEvent<PointerEvent>) => void;
}> = ({
  tracked,
  skinId,
  isSelected,
  isCheck,
  interactive,
  onPointerDownPiece,
  onPointerUpPiece,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const skin = getSafePieceSkin(skinId);
  const geometry = useMemo(
    () => getStauntonGeometry(tracked.piece.type),
    [tracked.piece.type]
  );

  const isWhite = tracked.piece.color === "w";
  const pieceColor = isWhite ? skin.whiteColor : skin.blackColor;
  const roughness = isWhite ? skin.whiteRoughness : skin.blackRoughness;
  const materialTex = useMemo(
    () =>
      getPieceMaterialTexture(
        skin.materialKind,
        pieceColor,
        isWhite ? "w" : "b"
      ),
    [skin.materialKind, pieceColor, isWhite]
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const elapsed = (performance.now() - tracked.movedAt) / 260;
    const t = Math.min(1, Math.max(0, elapsed));
    const eased = 1 - Math.pow(1 - t, 3);

    const x = THREE.MathUtils.lerp(tracked.fromX, tracked.toX, eased);
    const z = THREE.MathUtils.lerp(tracked.fromZ, tracked.toZ, eased);
    const arc = t < 1 ? Math.sin(t * Math.PI) * 0.44 : 0;
    const selectLift = isSelected
      ? 0.14 + Math.sin(state.clock.elapsedTime * 3.5) * 0.025
      : 0;

    groupRef.current.position.set(x, 0.055 + arc + selectLift, z);
  });

  const isCrystal = skin.materialKind === "crystal";

  return (
    <group
      ref={groupRef}
      position={[tracked.toX, 0.055, tracked.toZ]}
      rotation={[0, isWhite ? 0 : Math.PI, 0]}
      onPointerDown={(e) => {
        if (!interactive) return;
        onPointerDownPiece(tracked.square, e);
      }}
      onPointerUp={(e) => {
        if (!interactive) return;
        onPointerUpPiece(tracked.square, e);
      }}
    >
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={materialTex ? "#FFFFFF" : pieceColor}
          map={materialTex ?? undefined}
          roughness={roughness}
          metalness={skin.metalness}
          clearcoat={skin.clearcoat}
          clearcoatRoughness={isCrystal ? 0.05 : 0.15}
          transmission={isCrystal ? (skin.transmission ?? 0.72) : 0}
          ior={isCrystal ? 1.52 : 1.45}
          thickness={isCrystal ? 0.9 : 0}
          transparent={isCrystal}
          opacity={isCrystal ? (isWhite ? 0.92 : 0.88) : 1}
          envMapIntensity={skin.envMapIntensity ?? 1.2}
          emissive={
            isCheck
              ? "#9E2A2B"
              : isSelected
                ? "#7A5E2A"
                : "#000000"
          }
          emissiveIntensity={isCheck ? 0.45 : isSelected ? 0.22 : 0}
        />
      </mesh>

      {/* Baize green felt pad under each weighted Staunton base */}
      <mesh position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.31, 24]} />
        <meshStandardMaterial color="#27402E" roughness={0.95} />
      </mesh>
    </group>
  );
};

const SculptedBoardModel: React.FC<{
  url: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}> = ({ url, position, rotation, scale }) => {
  const { scene } = useGLTF(url, "/draco/");
  const cloned = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return copy;
  }, [scene]);

  return (
    <primitive
      object={cloned}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

const BoardScene: React.FC<Chessboard3DProps> = ({
  board,
  selectedSquare = null,
  legalMoves = [],
  lastMove = null,
  checkSquare = null,
  highlightSquares = [],
  highlightTone = "gold",
  targetSquares = [],
  onSquareClick,
  onPieceDrop,
  cameraPreset = "classic",
  orientation = "w",
  showCoordinates = true,
  boardThemeId = "walnut-maple",
  pieceSkinId = "tournament-staunton",
  interactive = true,
}) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [hoveredSquare, setHoveredSquare] = useState<Square | null>(null);
  const dragStartSquareRef = useRef<Square | null>(null);

  const theme = getSafeBoardTheme(boardThemeId);
  const legalSet = useMemo(() => new Set(legalMoves), [legalMoves]);
  const highlightSet = useMemo(() => new Set(highlightSquares), [highlightSquares]);
  const targetSet = useMemo(() => new Set(targetSquares), [targetSquares]);

  // Track piece animations when board state updates
  const prevBoardRef = useRef<BoardMap>({});
  const trackedRef = useRef<TrackedPiece[]>([]);
  const pieceCounterRef = useRef(0);

  const trackedPieces = useMemo(() => {
    const prev = prevBoardRef.current;
    const now = performance.now();
    const prevEntries = new Map<string, TrackedPiece>();
    for (const tp of trackedRef.current) {
      prevEntries.set(tp.square, tp);
    }

    const removed: TrackedPiece[] = [];
    const added: { square: Square; piece: PieceData }[] = [];
    const nextTracked: TrackedPiece[] = [];

    for (const [sq, tp] of prevEntries.entries()) {
      const currPiece = board[sq as Square];
      if (
        !currPiece ||
        currPiece.type !== tp.piece.type ||
        currPiece.color !== tp.piece.color
      ) {
        removed.push(tp);
      }
    }

    for (const [sqKey, piece] of Object.entries(board) as [
      Square,
      PieceData | undefined,
    ][]) {
      if (!piece) continue;
      const existing = prevEntries.get(sqKey);
      const [toX, toZ] = squareToWorld(sqKey);

      if (
        existing &&
        existing.piece.type === piece.type &&
        existing.piece.color === piece.color
      ) {
        nextTracked.push({
          ...existing,
          square: sqKey,
          toX,
          toZ,
        });
      } else {
        added.push({ square: sqKey, piece });
      }
    }

    // Match added pieces with removed pieces of same type & color for smooth glide
    for (const add of added) {
      const [toX, toZ] = squareToWorld(add.square);
      const matchIdx = removed.findIndex(
        (r) => r.piece.type === add.piece.type && r.piece.color === add.piece.color
      );
      if (matchIdx >= 0) {
        const matched = removed.splice(matchIdx, 1)[0];
        nextTracked.push({
          key: matched.key,
          square: add.square,
          piece: add.piece,
          fromX: matched.toX,
          fromZ: matched.toZ,
          toX,
          toZ,
          movedAt: now,
        });
      } else {
        pieceCounterRef.current += 1;
        nextTracked.push({
          key: `p-${pieceCounterRef.current}-${add.square}`,
          square: add.square,
          piece: add.piece,
          fromX: toX,
          fromZ: toZ,
          toX,
          toZ,
          movedAt: now - 400,
        });
      }
    }

    // Also store snapshot
    void prev;
    return nextTracked;
  }, [board]);

  useEffect(() => {
    prevBoardRef.current = board;
    trackedRef.current = trackedPieces;
  }, [board, trackedPieces]);

  useEffect(() => {
    const releaseDrag = () => {
      dragStartSquareRef.current = null;
      if (controlsRef.current) {
        controlsRef.current.enabled = true;
      }
    };
    window.addEventListener("pointerup", releaseDrag);
    return () => window.removeEventListener("pointerup", releaseDrag);
  }, []);

  const frameTexture = useMemo(
    () => getWoodTexture(theme.frameWood, "frame", 14),
    [theme.frameWood]
  );

  const squares = useMemo(() => {
    const list: { sq: Square; x: number; z: number; light: boolean }[] = [];
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const sq = coordsToSquare(f, r)!;
        const [x, z] = squareToWorld(sq);
        list.push({ sq, x, z, light: isLightSquare(sq) });
      }
    }
    return list;
  }, []);

  const handleSquarePointerDown = (sq: Square, e: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    const hasPiece = Boolean(board[sq]);
    const isLegalTarget = legalSet.has(sq);
    if (hasPiece && !isLegalTarget) {
      e.stopPropagation();
      dragStartSquareRef.current = sq;
      if (controlsRef.current) {
        controlsRef.current.enabled = false;
      }
      onSquareClick?.(sq);
    }
  };

  const handleSquarePointerUp = (sq: Square, e: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    if (controlsRef.current) {
      controlsRef.current.enabled = true;
    }
    const dragFrom = dragStartSquareRef.current;
    dragStartSquareRef.current = null;

    if (dragFrom && dragFrom !== sq) {
      e.stopPropagation();
      if (onPieceDrop) {
        onPieceDrop(dragFrom, sq);
      } else {
        onSquareClick?.(sq);
      }
      return;
    }

    // Standard click on empty square or legal destination
    if (!dragFrom) {
      e.stopPropagation();
      onSquareClick?.(sq);
    }
  };

  const highlightHex =
    highlightTone === "sage"
      ? "#8EAA83"
      : highlightTone === "wood"
        ? "#B58B62"
        : "#C6A56B";

  const uiThemeId = useAcademyStore((s) => s.uiTheme);
  const activeUiTheme = getSafeUiTheme(uiThemeId);
  const sceneBg = activeUiTheme.bgPrimary;

  const isSculpted = Boolean(theme.isSculptedModel && theme.modelUrl);
  const plinthY = isSculpted ? -0.68 : -0.44;
  const ringY = isSculpted ? -0.568 : -0.328;

  return (
    <>
      <color attach="background" args={[sceneBg]} />
      <fog attach="fog" args={[sceneBg, 19, 34]} />

      {/* Studio Three-Point Lighting */}
      <hemisphereLight args={["#F5EDE0", "#1E2226", 0.55]} />
      <directionalLight
        position={[6.5, 11.5, 7.5]}
        intensity={1.65}
        color="#FFF5E6"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={2}
        shadow-camera-far={28}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0004}
      />
      <spotLight
        position={[0, 12, 2]}
        angle={0.55}
        penumbra={0.75}
        intensity={1.25}
        color="#FFF3DA"
      />
      <directionalLight
        position={[-7.5, 6.0, -6.5]}
        intensity={0.68}
        color="#C2D4E6"
      />
      <pointLight position={[0, 3.8, 0]} intensity={0.45} color="#FFDFA8" />

      {/* Procedural Studio Softbox Reflections */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.6}
          position={[4, 8, 4]}
          scale={[8, 8, 1]}
          rotation={[Math.PI / 2.6, 0, 0]}
          color="#FFF5E4"
        />
        <Lightformer
          form="ring"
          intensity={1.4}
          position={[0, 9, 0]}
          scale={[6, 6, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          color="#FFE8BE"
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          position={[-6, 5, -5]}
          scale={[6, 4, 1]}
          rotation={[Math.PI / 3, Math.PI / 4, 0]}
          color="#C2D3E0"
        />
      </Environment>

      <CameraRig
        preset={cameraPreset}
        orientation={orientation}
        controlsRef={controlsRef}
      />

      <OrbitControls
        ref={controlsRef}
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        enableDamping={true}
        dampingFactor={0.07}
        minDistance={6.2}
        maxDistance={15.5}
        minPolarAngle={0.14}
        maxPolarAngle={1.26}
      />

      <group position={[0, -0.2, 0]}>
        {/* Sculpted Grandmaster Studio Table Plinth beneath the Board */}
        <mesh position={[0, plinthY, 0]} receiveShadow>
          <cylinderGeometry args={[isSculpted ? 7.45 : 6.95, isSculpted ? 7.65 : 7.15, 0.22, 64]} />
          <meshStandardMaterial
            color={activeUiTheme.isLight ? "#D7CEBC" : "#131518"}
            roughness={0.72}
            metalness={0.08}
          />
        </mesh>
        <mesh position={[0, ringY, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[isSculpted ? 7.34 : 6.84, isSculpted ? 7.42 : 6.92, 64]} />
          <meshStandardMaterial
            color={theme.frameAccent}
            roughness={0.28}
            metalness={0.78}
          />
        </mesh>

        {isSculpted ? (
          <Suspense
            fallback={
              <mesh position={[0, -0.15, 0]} receiveShadow>
                <boxGeometry args={[9.15, 0.36, 9.15]} />
                <meshStandardMaterial color={theme.frameWood} roughness={0.6} />
              </mesh>
            }
          >
            <SculptedBoardModel
              url={theme.modelUrl!}
              position={theme.modelPosition ?? [0, 0, 0]}
              rotation={theme.modelRotation ?? [0, 0, 0]}
              scale={theme.modelScale ?? [5.35, 5.35, 5.35]}
            />
          </Suspense>
        ) : (
          <>
            {/* Outer Solid Hardwood Cabinet Frame */}
            <mesh position={[0, -0.15, 0]} receiveShadow castShadow>
              <boxGeometry args={[9.15, 0.36, 9.15]} />
              <meshStandardMaterial
                map={frameTexture}
                roughness={0.36}
                metalness={0.06}
              />
            </mesh>

            {/* Gilded Brass Corner Clasps on Cabinet */}
            {[
              [-4.46, -4.46],
              [4.46, -4.46],
              [-4.46, 4.46],
              [4.46, 4.46],
            ].map(([cx, cz], idx) => (
              <mesh
                key={`clasp-${idx}`}
                position={[cx, 0.032, cz]}
                receiveShadow
                castShadow
              >
                <boxGeometry args={[0.32, 0.024, 0.32]} />
                <meshStandardMaterial
                  color={theme.frameAccent}
                  roughness={0.24}
                  metalness={0.82}
                />
              </mesh>
            ))}

            {/* Subtle Brass Inlay Trim around the 8x8 playing field */}
            <mesh position={[0, 0.031, 0]} receiveShadow>
              <boxGeometry args={[8.14, 0.014, 8.14]} />
              <meshStandardMaterial
                color={theme.frameAccent}
                roughness={0.26}
                metalness={0.78}
              />
            </mesh>

            {/* Coordinate Labels on Frame */}
            {showCoordinates &&
              FILES.map((file, idx) => {
                const x = idx - 3.5;
                const tex = getCoordinateLabelTexture(file);
                return (
                  <React.Fragment key={`coord-file-${file}`}>
                    <mesh
                      position={[x, 0.036, 4.31]}
                      rotation={[-Math.PI / 2, 0, 0]}
                    >
                      <planeGeometry args={[0.36, 0.36]} />
                      <meshBasicMaterial map={tex} transparent opacity={0.85} />
                    </mesh>
                    <mesh
                      position={[x, 0.036, -4.31]}
                      rotation={[-Math.PI / 2, 0, Math.PI]}
                    >
                      <planeGeometry args={[0.36, 0.36]} />
                      <meshBasicMaterial map={tex} transparent opacity={0.55} />
                    </mesh>
                  </React.Fragment>
                );
              })}

            {showCoordinates &&
              RANKS.map((rankLabel, idx) => {
                const rankNum = 8 - idx;
                const z = 3.5 - (rankNum - 1);
                const tex = getCoordinateLabelTexture(rankLabel);
                return (
                  <React.Fragment key={`coord-rank-${rankLabel}`}>
                    <mesh
                      position={[-4.31, 0.036, z]}
                      rotation={[-Math.PI / 2, 0, 0]}
                    >
                      <planeGeometry args={[0.36, 0.36]} />
                      <meshBasicMaterial map={tex} transparent opacity={0.85} />
                    </mesh>
                    <mesh
                      position={[4.31, 0.036, z]}
                      rotation={[-Math.PI / 2, 0, Math.PI]}
                    >
                      <planeGeometry args={[0.36, 0.36]} />
                      <meshBasicMaterial map={tex} transparent opacity={0.55} />
                    </mesh>
                  </React.Fragment>
                );
              })}
          </>
        )}

        {/* Optional Inlaid Brass Trim for Sculpted Boards with Overlaid Grid */}
        {isSculpted && theme.useInlaidGridOverlay && (
          <mesh position={[0, 0.036, 0]} receiveShadow>
            <boxGeometry args={[8.16, 0.018, 8.16]} />
            <meshStandardMaterial
              color={theme.frameAccent}
              roughness={0.34}
              metalness={0.55}
            />
          </mesh>
        )}

        {/* 64 Squares (Wooden Boxes, Overlaid Inlaid Tiles, or Transparent Planes for Sculpted GLBs) */}
        {squares.map(({ sq, x, z, light }) => {
          const useTransparentSculptedSquares =
            isSculpted && !theme.useInlaidGridOverlay;
          const tex = useTransparentSculptedSquares
            ? null
            : getWoodTexture(
                light ? theme.lightSquare : theme.darkSquare,
                sq,
                light ? 12 : 16
              );
          const isSelected = selectedSquare === sq;
          const isLegal = legalSet.has(sq);
          const isLast = lastMove?.from === sq || lastMove?.to === sq;
          const isCheck = checkSquare === sq;
          const isHighlighted = highlightSet.has(sq);
          const isTarget = targetSet.has(sq);
          const isHovered = interactive && hoveredSquare === sq;
          const hasPiece = Boolean(board[sq]);

          return (
            <group key={sq} position={[x, 0, z]}>
              {useTransparentSculptedSquares ? (
                <mesh
                  position={[0, 0.053, 0]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  onPointerOver={(e) => {
                    if (!interactive) return;
                    e.stopPropagation();
                    setHoveredSquare(sq);
                  }}
                  onPointerOut={() => {
                    if (hoveredSquare === sq) setHoveredSquare(null);
                  }}
                  onPointerDown={(e) => handleSquarePointerDown(sq, e)}
                  onPointerUp={(e) => handleSquarePointerUp(sq, e)}
                >
                  <planeGeometry args={[0.98, 0.98]} />
                  <meshBasicMaterial
                    color={
                      isCheck
                        ? "#C26B63"
                        : isSelected || isHovered
                          ? "#D6B26B"
                          : "#000000"
                    }
                    transparent
                    opacity={
                      isCheck ? 0.45 : isSelected ? 0.32 : isHovered ? 0.16 : 0
                    }
                  />
                </mesh>
              ) : isSculpted && theme.useInlaidGridOverlay ? (
                <mesh
                  position={[0, 0.041, 0]}
                  receiveShadow
                  onPointerOver={(e) => {
                    if (!interactive) return;
                    e.stopPropagation();
                    setHoveredSquare(sq);
                  }}
                  onPointerOut={() => {
                    if (hoveredSquare === sq) setHoveredSquare(null);
                  }}
                  onPointerDown={(e) => handleSquarePointerDown(sq, e)}
                  onPointerUp={(e) => handleSquarePointerUp(sq, e)}
                >
                  <boxGeometry args={[0.996, 0.022, 0.996]} />
                  <meshStandardMaterial
                    map={tex ?? undefined}
                    color={
                      isCheck
                        ? "#D97B73"
                        : isSelected
                          ? "#E6CB8E"
                          : isHovered
                            ? "#F0DEC0"
                            : "#FFFFFF"
                    }
                    roughness={0.42}
                    metalness={0.05}
                  />
                </mesh>
              ) : (
                <mesh
                  position={[0, 0.025, 0]}
                  receiveShadow
                  onPointerOver={(e) => {
                    if (!interactive) return;
                    e.stopPropagation();
                    setHoveredSquare(sq);
                  }}
                  onPointerOut={() => {
                    if (hoveredSquare === sq) setHoveredSquare(null);
                  }}
                  onPointerDown={(e) => handleSquarePointerDown(sq, e)}
                  onPointerUp={(e) => handleSquarePointerUp(sq, e)}
                >
                  <boxGeometry args={[0.996, 0.055, 0.996]} />
                  <meshStandardMaterial
                    map={tex ?? undefined}
                    roughness={light ? 0.38 : 0.32}
                    metalness={0.03}
                    emissive={
                      isCheck
                        ? "#B33939"
                        : isSelected
                          ? "#C6A56B"
                          : isHovered
                            ? "#C6A56B"
                            : "#000000"
                    }
                    emissiveIntensity={
                      isCheck ? 0.42 : isSelected ? 0.25 : isHovered ? 0.12 : 0
                    }
                  />
                </mesh>
              )}

              {/* Last Move Subtle Overlay */}
              {isLast && !isSelected && (
                <mesh position={[0, 0.056, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[0.96, 0.96]} />
                  <meshBasicMaterial
                    color="#C6A56B"
                    transparent
                    opacity={0.26}
                  />
                </mesh>
              )}

              {/* Lesson Highlight Overlay */}
              {isHighlighted && (
                <mesh position={[0, 0.0565, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[0.94, 0.94]} />
                  <meshBasicMaterial
                    color={highlightHex}
                    transparent
                    opacity={0.34}
                  />
                </mesh>
              )}

              {/* Lesson Target Ring */}
              {isTarget && (
                <mesh position={[0, 0.058, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.31, 0.43, 32]} />
                  <meshBasicMaterial
                    color="#C6A56B"
                    transparent
                    opacity={0.85}
                  />
                </mesh>
              )}

              {/* Legal Move Indicator (Dot for quiet, Ring for capture) */}
              {isLegal && !hasPiece && (
                <mesh position={[0, 0.059, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <circleGeometry args={[0.145, 24]} />
                  <meshBasicMaterial
                    color="#8EAA83"
                    transparent
                    opacity={0.88}
                  />
                </mesh>
              )}
              {isLegal && hasPiece && (
                <mesh position={[0, 0.059, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.34, 0.44, 32]} />
                  <meshBasicMaterial
                    color="#C26B63"
                    transparent
                    opacity={0.88}
                  />
                </mesh>
              )}
            </group>
          );
        })}

        {/* 3D Staunton Chess Pieces */}
        {trackedPieces.map((tp) => (
          <StauntonPieceMesh
            key={tp.key}
            tracked={tp}
            skinId={pieceSkinId}
            isSelected={selectedSquare === tp.square}
            isCheck={checkSquare === tp.square}
            interactive={interactive}
            onPointerDownPiece={handleSquarePointerDown}
            onPointerUpPiece={handleSquarePointerUp}
          />
        ))}

        {/* Soft Contact Shadow underneath cabinet */}
        <ContactShadows
          position={[0, -0.34, 0]}
          opacity={0.55}
          scale={15}
          blur={1.8}
          far={4}
        />
      </group>
    </>
  );
};

export const Chessboard3D: React.FC<Chessboard3DProps> = (props) => {
  return (
    <div className="relative h-full w-full select-none overflow-hidden rounded-[6px] bg-background">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [2.75, 9.9, 11.1], fov: 40, near: 0.1, far: 60 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      >
        <BoardScene {...props} />
      </Canvas>
    </div>
  );
};
