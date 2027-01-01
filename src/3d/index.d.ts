// Tipos de Agave Digital 3D.
import type { CSSProperties, FC } from 'react';
import type * as THREE from 'three';

export type Aspecto = '16/9' | '1/1' | '4/5' | '9/16' | '3/1';
export type Colores = 'tintas' | string | string[];

export interface EscenaProps {
  /** Proporción del lienzo y de la descarga. */
  aspecto?: Aspecto;
  /** 'noche', 'estrellas' o un color. */
  fondo?: 'noche' | 'estrellas' | string;
  /** Resplandor (0 a 2). Sin valor usa el que sugiere la pieza. */
  bloom?: number;
  /** Fija un instante en segundos y no anima. */
  tiempo?: number;
  pausado?: boolean;
  /** Multiplica el tiempo. */
  velocidad?: number;
  /** Arrastrar para girar la cámara. */
  camaraLibre?: boolean;
  /** Muestra los botones PNG y Video. */
  descargable?: boolean;
  /** Nombre del archivo descargado, sin extensión. */
  nombre?: string;
  /** Texto alternativo para lectores de pantalla. */
  etiqueta?: string;
  className?: string;
  style?: CSSProperties;
}

export interface Contexto3D {
  THREE: typeof THREE;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  mat(color: THREE.ColorRepresentation, opciones?: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial;
  textura(ancho: number, alto: number, dibujar: (ctx: CanvasRenderingContext2D, ancho: number, alto: number) => void): THREE.CanvasTexture;
  cargarTextura(url: string): THREE.Texture;
  invalidar(): void;
  reencuadrar(): void;
}

export interface InstanciaPieza {
  objeto: THREE.Object3D;
  encuadre: { ancho: number; alto: number };
  bloom?: number;
  poster?: number;
  duracion?: number;
  acciones?: { id: string; etiqueta: string }[];
  accion?(id: string, t: number): void;
  actualizar?(t: number, dt: number): void;
  liberar?(): void;
}

export type Pieza = (ctx: Contexto3D) => InstanciaPieza;

export interface OpcionesInsignia { logo?: string; canto?: string; giro?: 'vaiven' | 'moneda' | 'quieta'; grosor?: number }
export interface OpcionesHexCinetico { anillos?: number; movimiento?: 'ola' | 'escalera' | 'respira' | 'abanico'; profundidad?: number; colores?: Colores; logo?: string; brillo?: number }
export interface OpcionesTunel { velocidad?: number; anillos?: number; grosor?: number; giro?: number; brillo?: number; colores?: Colores }
export interface OpcionesTexto { texto?: string; fuente?: 'monoton' | 'montserrat' | 'lobster' | string; tamano?: number; profundidad?: number; colores?: Colores; canto?: string; brillo?: number; animacion?: 'pop' | 'ola' | 'giro' | 'ninguna'; ciclo?: number; interlineado?: number }
export interface OpcionesPinata { colores?: Colores; logo?: string; picos?: number; balanceo?: number; romperEn?: number }
export interface OpcionesGuirnalda { focos?: number; ancho?: number; caida?: number; patron?: 'alternado' | 'persecucion' | 'aleatorio' | 'respira' | 'fijo'; velocidad?: number; colores?: Colores }
export interface OpcionesPapelPicado { banderas?: number; texto?: string; figura?: 'alternar' | 'estrella' | 'hexagono'; viento?: number; colores?: Colores }
export interface OpcionesNochebuena { cantidad?: number; bracteas?: string; centro?: string; hojas?: string; giro?: number }

export const Escena3D: FC<EscenaProps & { pieza: Pieza }>;
export const Insignia3D: FC<EscenaProps & OpcionesInsignia>;
export const HexCinetico3D: FC<EscenaProps & OpcionesHexCinetico>;
export const TunelHex3D: FC<EscenaProps & OpcionesTunel>;
export const FechaTunel3D: FC<EscenaProps & { fecha?: string; fuente?: OpcionesTexto['fuente']; velocidadTunel?: number }>;
export const Texto3D: FC<EscenaProps & OpcionesTexto>;
export const Pinata3D: FC<EscenaProps & OpcionesPinata>;
export const Guirnalda3D: FC<EscenaProps & OpcionesGuirnalda>;
export const PapelPicado3D: FC<EscenaProps & OpcionesPapelPicado>;
export const Nochebuena3D: FC<EscenaProps & OpcionesNochebuena>;
export const Posada3D: FC<EscenaProps & { saludo?: string; logo?: string; texto?: string }>;

export function insignia(o?: OpcionesInsignia): Pieza;
export function hexCinetico(o?: OpcionesHexCinetico): Pieza;
export function tunelHex(o?: OpcionesTunel): Pieza;
export function texto(o?: OpcionesTexto): Pieza;
export function pinata(o?: OpcionesPinata): Pieza;
export function guirnalda(o?: OpcionesGuirnalda): Pieza;
export function papelPicado(o?: OpcionesPapelPicado): Pieza;
export function nochebuena(o?: OpcionesNochebuena): Pieza;
export function componer(elementos: (Pieza | [Pieza, { x?: number; y?: number; z?: number; escala?: number; giro?: number }] | false | null | undefined)[], opciones?: { encuadre?: { ancho: number; alto: number }; bloom?: number }): Pieza;

export interface Motor3D {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  ctx: Contexto3D;
  readonly canvas: HTMLCanvasElement;
  readonly pieza: InstanciaPieza | null;
  tamano(ancho: number, alto: number, pixelRatio?: number): void;
  ponerFondo(fondo: 'noche' | 'estrellas' | string): void;
  ponerBloom(fuerza: number): void;
  ponerPieza(pieza: Pieza): InstanciaPieza;
  render(t: number, dt?: number, opciones?: { vaiven?: boolean }): void;
  conTamano<T>(ancho: number, alto: number, fn: () => T): T;
  liberar(): void;
}
export function crearMotor(canvas: HTMLCanvasElement, opciones?: { fondo?: string; bloom?: number }): Motor3D;
export function formaHex(radio: number, hueco?: number): THREE.Shape;
export function azar(semilla?: number): () => number;
export function cl(x: number): number;
export function lerp(a: number, b: number, k: number): number;
export function easeOut(x: number): number;
export function easeInOut(x: number): number;
export function rebote(x: number): number;
export function cargarFuente(nombre?: 'monoton' | 'montserrat' | 'lobster' | string): Promise<unknown>;
export const FUENTES: Record<'monoton' | 'montserrat' | 'lobster', string>;
export const TINTAS: Record<string, string>;
export const CUATRO: string[];
