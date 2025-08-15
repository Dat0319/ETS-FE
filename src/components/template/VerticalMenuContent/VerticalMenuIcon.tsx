import navigationIcon from "@/routes/navigation-icon.config";
import type { ComponentPropsWithRef, ElementType } from "react";

type VerticalMenuIconProps = {
  icon: string;
};

export const Icon = <T extends ElementType>({
  component,
  ...props
}: {
  header: T;
} & ComponentPropsWithRef<T>) => {
  const Component = component;
  return <Component {...props} />;
};

const VerticalMenuIcon = ({ icon }: VerticalMenuIconProps) => {
  if (typeof icon !== "string" && !icon) {
    return <></>;
  }

  return <span className={`text-2xl mr-2`}>{navigationIcon[icon]}</span>;
};

export default VerticalMenuIcon;
