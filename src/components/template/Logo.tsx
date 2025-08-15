import LogoApp from "@/assets/icon/LogoApp";
import { CommonProps } from "@/types/common";
import { cn } from "@utils/cn";

interface LogoProps extends CommonProps {
  type?: "full" | "streamline";
  imgClass?: string;
  logoWidth?: number | string;
}

const Logo = (props: LogoProps) => {
  const { className, style, logoWidth = "auto" } = props;

  return (
    <div
      className={cn("logo py-4", className)}
      style={{
        ...style,
        ...{ width: logoWidth },
      }}
    >
      <LogoApp />
    </div>
  );
};

export default Logo;
