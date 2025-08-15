import { CommonProps } from "@/types/common";
import { cn } from "@utils/cn";
import { ElementType, forwardRef } from "react";

interface ContainerProps extends CommonProps {
  asElement?: ElementType;
}

const Container = forwardRef((props: ContainerProps, ref) => {
  const { className, children, asElement: Component = "div", ...rest } = props;

  return (
    <Component
      ref={ref}
      className={cn("container mx-auto", className)}
      {...rest}
    >
      {children}
    </Component>
  );
});

Container.displayName = "Container";

export default Container;
