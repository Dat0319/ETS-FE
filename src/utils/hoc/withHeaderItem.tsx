import type { ComponentType, FC } from "react";
import { cn } from "../cn";

export type WithHeaderItemProps = {
  className?: string;
  hoverable?: boolean;
};

const withHeaderItem = <T extends WithHeaderItemProps>(
  Component: ComponentType<Omit<T, keyof WithHeaderItemProps>>,
): FC<T> => {
  const WithHeaderItem: FC<T> = (props: T) => {
    const { className, hoverable = true } = props;
    return (
      <Component
        {...(props as Omit<T, keyof WithHeaderItemProps>)}
        className={cn(
          "header-action-item",
          hoverable && "header-action-item-hoverable",
          className,
        )}
      />
    );
  };
  WithHeaderItem.displayName = `withHeaderItem(${
    Component.displayName || Component.name || "Component"
  })`;
  return WithHeaderItem;
};

export default withHeaderItem;
