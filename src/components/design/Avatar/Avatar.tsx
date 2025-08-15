import { TypeAttributes } from "@/constants";
import { CommonProps } from "@/types/common";
import DefaultAvatar from "@/utils/DefaultAvatar";
import useMergedRef from "@hooks/useMergedRef";
import { cn } from "@utils/cn";
import type { ReactNode } from "react";
import { forwardRef, useEffect, useRef, useState } from "react";

export interface AvatarProps extends CommonProps {
  alt?: string;
  icon?: ReactNode;
  onClick?: () => void;
  size?: "lg" | "md" | "sm" | number;
  shape?: Exclude<TypeAttributes.Shape, "none"> | "square";
  src?: string;
  srcSet?: string;
}

const Avatar = forwardRef<HTMLSpanElement, AvatarProps>((props, ref) => {
  const {
    alt,
    className,
    icon,
    shape = "rounded",
    size = "md",
    src,
    srcSet,
    ...rest
  } = props;

  let { children } = props;
  const [scale, setScale] = useState(1);

  const avatarChildren = useRef<HTMLSpanElement>(null);
  const avatarNode = useRef<HTMLSpanElement>(null);

  const avatarMergeRef = useMergedRef(ref, avatarNode);

  const innerScale = () => {
    if (!avatarChildren.current || !avatarNode.current) {
      return;
    }
    const avatarChildrenWidth = avatarChildren.current.offsetWidth;
    const avatarNodeWidth = avatarNode.current.offsetWidth;
    if (avatarChildrenWidth === 0 || avatarNodeWidth === 0) {
      return;
    }
    setScale(
      avatarNodeWidth - 8 < avatarChildrenWidth
        ? (avatarNodeWidth - 8) / avatarChildrenWidth
        : 1,
    );
  };

  useEffect(() => {
    innerScale();
  }, [scale, children]);

  const sizeStyle =
    typeof size === "number"
      ? {
          width: size,
          height: size,
          minWidth: size,
          lineHeight: `${size}px`,
          fontSize: icon ? size / 2 : 12,
        }
      : {};

  const classes = cn(
    "avatar",
    `avatar-${shape}`,
    typeof size === "string" ? `avatar-${size}` : "",
    className,
  );

  if (src) {
    children = (
      <img
        className={`avatar-img avatar-${shape}`}
        src={src}
        srcSet={srcSet}
        alt={alt}
        loading="lazy"
        onError={DefaultAvatar}
      />
    );
  } else if (icon) {
    children = (
      <span className={cn("avatar-icon", `avatar-icon-${size}`)}>{icon}</span>
    );
  } else {
    children = (
      <span ref={avatarChildren}>
        <img
          className={`avatar-img avatar-${shape}`}
          src={DefaultAvatar}
          alt={"avatar default"}
          loading="lazy"
          onError={DefaultAvatar}
        />
        {children}
      </span>
    );
  }

  return (
    <span
      ref={avatarMergeRef}
      className={classes}
      style={{ ...sizeStyle, ...rest.style }}
      {...rest}
    >
      {children}
    </span>
  );
});

Avatar.displayName = "Avatar";

export default Avatar;
