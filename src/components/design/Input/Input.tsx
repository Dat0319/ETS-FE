/* eslint-disable @typescript-eslint/no-explicit-any */
import { CommonProps } from "@/types/common";
import { cn } from "@utils/cn";
import isNil from "lodash/isNil";
import type {
  ElementType,
  HTMLInputTypeAttribute,
  InputHTMLAttributes,
  ReactNode,
} from "react";
import { forwardRef, useEffect, useRef, useState } from "react";

export interface InputProps
  extends CommonProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  asElement?: ElementType;
  disabled?: boolean;
  isInvalid?: boolean;
  prefix?: string | ReactNode;
  suffix?: string | ReactNode;
  textArea?: boolean;
  type?: HTMLInputTypeAttribute;
  unstyle?: boolean;
  variant?: "outlined" | "standard";
}

const Input = forwardRef<ElementType | HTMLInputElement, InputProps>(
  (props, ref) => {
    const {
      asElement: Component = "input",
      variant = "outlined",
      className,
      disabled,
      prefix,
      suffix,
      textArea,
      isInvalid,
      type = "text",
      style,
      unstyle = false,
      ...rest
    } = props;

    const [prefixGutter, setPrefixGutter] = useState(0);
    const [suffixGutter, setSuffixGutter] = useState(0);

    const fixControlledValue = (
      val: string | number | readonly string[] | undefined,
    ) => {
      if (typeof val === "undefined" || val === null) {
        return "";
      }
      return val;
    };

    if ("value" in props) {
      rest.value = fixControlledValue(props.value);
      delete rest.defaultValue;
    }

    const inputDefaultClass = variant === "outlined" ? "input" : "input-line";
    const inputWrapperClass = `input-wrapper ${prefix || suffix ? className : ""}`;
    const inputClass = cn(
      inputDefaultClass,
      !prefix && !suffix ? className : "",
      disabled && "input-disabled",
      isInvalid && "input-invalid",
      textArea && "input-textarea",
    );

    const prefixNode = useRef<HTMLDivElement>(null);
    const suffixNode = useRef<HTMLDivElement>(null);

    const getAffixSize = () => {
      if (!prefixNode.current && !suffixNode.current) {
        return;
      }
      const prefixNodeWidth = prefixNode?.current?.offsetWidth;
      const suffixNodeWidth = suffixNode?.current?.offsetWidth;

      if (isNil(prefixNodeWidth) && isNil(suffixNodeWidth)) {
        return;
      }

      if (prefixNodeWidth) {
        setPrefixGutter(prefixNodeWidth);
      }

      if (suffixNodeWidth) {
        setSuffixGutter(suffixNodeWidth);
      }
    };

    useEffect(() => {
      getAffixSize();
    }, [prefix, suffix]);

    const remToPxConvertion = (pixel: number) => 0.0625 * pixel;

    const affixGutterStyle = () => {
      const leftGutter = `${remToPxConvertion(prefixGutter) + 1}rem`;
      const rightGutter = `${remToPxConvertion(suffixGutter) + 1}rem`;
      const gutterStyle: {
        paddingLeft?: string;
        paddingRight?: string;
      } = {};

      if (prefix) {
        gutterStyle.paddingLeft = leftGutter;
      }

      if (suffix) {
        gutterStyle.paddingRight = rightGutter;
      }

      return gutterStyle;
    };

    const inputProps = {
      className: !unstyle ? inputClass : "",
      disabled,
      type,
      ref,
      ...rest,
    } as any;

    const renderTextArea = <textarea style={style} {...inputProps}></textarea>;

    const renderInput = (
      <Component style={{ ...affixGutterStyle(), ...style }} {...inputProps} />
    );

    const renderAffixInput = (
      <span className={inputWrapperClass}>
        {prefix ? (
          <div ref={prefixNode} className="input-suffix-start">
            {" "}
            {prefix}{" "}
          </div>
        ) : null}
        {renderInput}
        {suffix ? (
          <div ref={suffixNode} className="input-suffix-end">
            {suffix}
          </div>
        ) : null}
      </span>
    );

    const renderChildren = () => {
      if (textArea) {
        return renderTextArea;
      }

      if (prefix || suffix) {
        return renderAffixInput;
      } else {
        return renderInput;
      }
    };

    return renderChildren();
  },
);

Input.displayName = "Input";
export default Input;
