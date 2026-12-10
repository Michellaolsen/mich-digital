declare module "@/components/reactbits/LightRays.jsx" {
  import type { ComponentType, CSSProperties } from "react";
  export interface LightRaysProps {
    raysOrigin?: "top-center" | "top-left" | "top-right" | "left" | "right" | "bottom-center" | "bottom-left" | "bottom-right";
    raysColor?: string;
    raysSpeed?: number;
    lightSpread?: number;
    rayLength?: number;
    glow?: number;
    haze?: number;
    followMouse?: boolean;
    mouseInfluence?: number;
    cursorShadow?: boolean;
    clickPulse?: boolean;
    intro?: boolean;
    intensity?: number;
    opacity?: number;
    className?: string;
    style?: CSSProperties;
  }
  const LightRays: ComponentType<LightRaysProps>;
  export default LightRays;
}
