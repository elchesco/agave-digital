import * as React from 'react';
type Tono = 'rosa' | 'jacaranda' | 'naranja' | 'agave' | 'cantera';
/** Botón CTA en píldora con bloque jacaranda desfasado y flecha de pixeles. `primary` = naranja (uno por pieza); `ghost` = borde jacaranda. */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'ghost'; arrow?: boolean; children: React.ReactNode; }
export declare function Button(props: ButtonProps): JSX.Element;
/** Brochazo de marcatextos con bordes rotos para la palabra clave de un subtítulo. */
export interface HighlightProps { children: React.ReactNode; tono?: 'naranja' | 'rosa' | 'cantera'; rotate?: number; className?: string; }
export declare function Highlight(props: HighlightProps): JSX.Element;
/** Etiqueta en mayúsculas espaciadas que sale de una traza de circuito; `outline` la encierra en una píldora. */
export interface KickerProps { children: React.ReactNode; outline?: boolean; trace?: boolean; className?: string; }
export declare function Kicker(props: KickerProps): JSX.Element;
/** Sello de hule circular con tinta corrida; el anillo lleva el nombre del UG y el centro un mensaje a mano. */
export interface SelloProps { centro: string; sub?: string; anillo?: string; tono?: Tono; size?: number; rotate?: number; seed?: number; tamCentro?: number; className?: string; style?: React.CSSProperties; }
export declare function Sello(props: SelloProps): JSX.Element;
/** Foto en polaroid cantera con cinta naranja, pie escrito a mano y fecha de cámara opcional. */
export interface PolaroidProps { src: string; caption?: string; fecha?: string; alt?: string; rotate?: number; width?: number; tape?: boolean; className?: string; style?: React.CSSProperties; }
export declare function Polaroid(props: PolaroidProps): JSX.Element;
/** Visor de cámara (esquinas, REC, código de tiempo, tercios) sobre una foto. */
export interface VisorProps { src?: string; alt?: string; tc?: string; fecha?: string; rec?: boolean; ratio?: string; width?: number; children?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function Visor(props: VisorProps): JSX.Element;
/** Foto en el hexágono del UG con aro naranja y sombra jacaranda, nombre, rol y tipo de participación. */
export interface SpeakerCardProps { photo: string; name: string; role: string; talk?: string; size?: number; className?: string; }
export declare function SpeakerCard(props: SpeakerCardProps): JSX.Element;
/** Carta de lotería: número, imagen enmarcada y nombre en mayúsculas sobre papel cantera. */
export interface CartaLoteriaProps { titulo: string; numero?: number | string; arte?: 'agave' | 'calavera' | 'minerva' | 'cempasuchil'; src?: string; alt?: string; fit?: 'cover' | 'contain'; tono?: 'jacaranda' | 'naranja' | 'rosa' | 'agave' | 'noche'; width?: number; rotate?: number; children?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function CartaLoteria(props: CartaLoteriaProps): JSX.Element;
/** Boleto troquelado con talón naranja perforado y tira de talavera. */
export interface BoletoProps { titulo: string; evento?: string; fecha?: string; hora?: string; lugar?: string; dia: string; mes: string; nota?: string; className?: string; style?: React.CSSProperties; }
export declare function Boleto(props: BoletoProps): JSX.Element;
/** Una estación de la agenda. */
export interface Parada { hora: string; titulo: string; detalle?: string; tipo?: 'parada' | 'break' | 'fin'; }
/** La agenda como línea de Mi Macro / Tren Ligero; `actual` marca la estación en curso. */
export interface AgendaLineaProps { paradas: Parada[]; actual?: number; titulo?: string; kicker?: string; linea?: string; className?: string; style?: React.CSSProperties; }
export declare function AgendaLinea(props: AgendaLineaProps): JSX.Element;
/** Cuenta regresiva con cada dígito en un azulejo de talavera. */
export interface ContadorProps { valor: string | number; etiqueta?: string; unidad?: string; className?: string; }
export declare function Contador(props: ContadorProps): JSX.Element;
/** Tira de papel picado con una calavera, el hexágono del UG o una letra recortada por bandera. */
export interface PapelPicadoProps { texto?: string; motivo?: 'calavera' | 'hexagono'; banderas?: number; caida?: number; viento?: boolean; tonos?: Tono[]; className?: string; style?: React.CSSProperties; }
export declare function PapelPicado(props: PapelPicadoProps): JSX.Element;
/** Divisor de circuito con el agave al centro, o senda de cempasúchil. */
export interface TrazaProps { variante?: 'circuito' | 'senda'; children?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function Traza(props: TrazaProps): JSX.Element;
/** Título con aberración cromática rosa/agave y una franja desfasada. Va sobre noche. */
export interface TituloGlitchProps { children: string; size?: number; as?: string; className?: string; style?: React.CSSProperties; }
export declare function TituloGlitch(props: TituloGlitchProps): JSX.Element;
/** Calavera de azúcar cibernética: ojos hexagonales con cempasúchil, agave circuito en la frente, boca de chip. */
export interface CalaveraProps { variante?: 'hueso' | 'neon' | 'rosa'; glow?: boolean; size?: number; className?: string; style?: React.CSSProperties; }
export declare function Calavera(props: CalaveraProps): JSX.Element;
/** La Minerva en alambre de circuito con la fuente de la glorieta; `hud` agrega mira y coordenadas. */
export interface MinervaProps { hud?: boolean; coords?: string; glow?: boolean; size?: number; className?: string; style?: React.CSSProperties; }
export declare function Minerva(props: MinervaProps): JSX.Element;
/** Flor de cempasúchil en tres anillos de pétalos con centro rosa. */
export interface CempasuchilProps { size?: number; rotate?: number; glow?: boolean; className?: string; style?: React.CSSProperties; }
export declare function Cempasuchil(props: CempasuchilProps): JSX.Element;
/** Panel holográfico con esquinas cortadas, scanlines, glow y encabezado en mono. */
export interface PanelHUDProps { titulo?: string; meta?: string; tono?: 'agave' | 'rosa' | 'jacaranda' | 'naranja'; children?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function PanelHUD(props: PanelHUDProps): JSX.Element;
/** Datos de un meetup; todas las ediciones reciben este mismo objeto. */
export interface Speaker { nombre: string; alias?: string; tema: string; /** Solo CartelLucha: cómo se ve su luchador. */ luchador?: { tono?: MascaraProps['tono']; motivo?: MascaraProps['motivo']; cuerpo?: 'fuerte' | 'agil' | 'robusto'; piel?: MascaraProps['piel']; trenza?: boolean }; }
export interface Evento { nombre: string; gancho: string; dia: string; mes: string; fecha: string; hora: string; lugar: string; ciudad?: string; titulo: string; speakers: Speaker[]; extras: string[]; cta: string; agenda: { hora: string; titulo: string }[]; }
export declare const EVENTO: Evento;
/** Props comunes de los carteles de edición (540×675 escalables, con la barra de cuatro tintas). */
export interface CartelProps { evento?: Partial<Evento>; escala?: number; logo?: string; barra?: boolean; className?: string; style?: React.CSSProperties; }
/** Hexágonos concéntricos del logo en cuatro tintas: la firma cinética de la base. */
export interface HexacineticoProps { width?: number; height?: number; cx?: number; cy?: number; paso?: number; grosor?: number; hueco?: number; tonos?: ('naranja' | 'rosa' | 'jacaranda' | 'agave')[]; children?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function Hexacinetico(props: HexacineticoProps): JSX.Element;
/** El gancho o la fecha en Monoton; ¡ y ¿ salen en Montserrat. */
export interface TituloCineticoProps { children: React.ReactNode; size?: number; as?: string; className?: string; style?: React.CSSProperties; }
export declare function TituloCinetico(props: TituloCineticoProps): JSX.Element;
/** Barra de cuatro tintas + logo + nombre del UG. */
export interface FirmaUGProps { logo?: string; extra?: string; className?: string; style?: React.CSSProperties; }
export declare function FirmaUG(props: FirmaUGProps): JSX.Element;
/** El cartel de la base: hexágonos con la fecha, gancho en Monoton y firma. */
export declare function CartelCinetico(props: CartelProps): JSX.Element;
/** Edición lucha libre en caricatura retrofuturista: uno o dos speakers enmascarados contra el robot bicho. */
export interface CartelLuchaProps extends CartelProps { rival?: string; lema?: string; funcion?: string; }
export declare function CartelLucha(props: CartelLuchaProps): JSX.Element;
/** Máscara de luchador inventada para un speaker, en caricatura. */
export interface MascaraProps { tono?: 'rosa' | 'jacaranda' | 'agave' | 'naranja'; motivo?: 'circuito' | 'hexagono' | 'calavera'; piel?: 'clara' | 'media' | 'morena' | 'oscura'; nombre?: string; size?: number; className?: string; }
export declare function Mascara(props: MascaraProps): JSX.Element;
/** Edición sonidero en caricatura retrofuturista: robot DJ en la plaza. */
export interface CartelSonideroProps extends CartelProps { titular?: string; }
export declare function CartelSonidero(props: CartelSonideroProps): JSX.Element;
/** Edición Messenger: la conversación con el UG en un chat de los 2000s. */
export interface VentanaMessengerProps extends CartelProps { pregunta?: string; mensajes?: ({ de: string; txt?: string; grande?: string } | { zumbido: true })[]; }
export declare function VentanaMessenger(props: VentanaMessengerProps): JSX.Element;
/** Edición reproductor MP3: la agenda como playlist. */
export interface ReproductorProps extends CartelProps { actual?: number; }
export declare function Reproductor(props: ReproductorProps): JSX.Element;
/** Edición vaporwave con la Minerva. */
export declare function CartelVapor(props: CartelProps): JSX.Element;
/** Edición historieta en tres viñetas. */
export interface HistorietaProps extends CartelProps { serie?: string; dialogo?: string; }
export declare function Historieta(props: HistorietaProps): JSX.Element;
/** Edición rótulo de taquería: el meetup como menú. */
export interface RotuloProps extends CartelProps { menu?: string[]; }
export declare function Rotulo(props: RotuloProps): JSX.Element;
