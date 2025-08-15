import { forwardRef } from "react";
import type { ScrollbarProps as ReactCustomScrollbarProps } from "react-custom-scrollbars-2";
import { Scrollbars } from "react-custom-scrollbars-2";

export interface ScrollbarProps extends ReactCustomScrollbarProps {
  // direction?: TypeAttributes.Direction
}

export type ScrollbarRef = Scrollbars;

const ScrollBar = forwardRef<ScrollbarRef, ScrollbarProps>((props, ref) => {
  return (
    <Scrollbars
      ref={ref}
      renderView={(props) => (
        <div
          {...props}
          style={{
            ...props.style,
          }}
        />
      )}
      {...props}
    />
  );
});

ScrollBar.displayName = "ScrollBar";

export default ScrollBar;
