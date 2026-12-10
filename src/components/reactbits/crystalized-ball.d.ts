declare module "@/components/reactbits/CrystalizedBall.jsx" {
  import type { ComponentType, CSSProperties } from "react";
  
  export interface CrystalizedBallProps {
    preset?: "plasma" | "aurora" | "nebula" | "ember" | "frost" | "solar" | "eclipse" | "abyss";
    color?: string;
    theme?: "dark" | "light";
    size?: number;
    crackle?: number;
    fill?: number;
    interactive?: boolean;
    hoverStrength?: number;
    intro?: boolean;
    paused?: boolean;
    className?: string;
    style?: CSSProperties;
  }
  
  const CrystalizedBall: ComponentType<CrystalizedBallProps>;
  export default CrystalizedBall;
}
