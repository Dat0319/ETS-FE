import Spinner from "@/components/design/Spinner";
import { CommonProps } from "@/types/common";
import { cn } from "@utils/cn";
import type { ElementType, ReactNode } from "react";

interface BaseLoadingProps extends CommonProps {
  asElement?: ElementType;
  customLoader?: ReactNode;
  loading: boolean;
  spinnerClass?: string;
}

interface LoadingProps extends BaseLoadingProps {
  type?: "default" | "cover";
}

const DefaultLoading = (props: BaseLoadingProps) => {
  const {
    loading = false,
    children,
    spinnerClass,
    className,
    asElement: Component = "div",
    customLoader,
  } = props;

  return loading ? (
    <Component
      className={cn(
        !customLoader && "flex items-center justify-center h-full",
        className,
      )}
    >
      {customLoader ? (
        <>{customLoader}</>
      ) : (
        <Spinner className={spinnerClass} size={40} />
      )}
    </Component>
  ) : (
    <>{children}</>
  );
};

const CoveredLoading = (props: BaseLoadingProps) => {
  const {
    loading = false,
    children,
    spinnerClass,
    className,
    asElement: Component = "div",
    customLoader,
  } = props;

  return (
    <Component className={cn(loading ? "relative" : "", className)}>
      {children}
      {loading && (
        <div className="w-full h-full bg-white bg-opacity-50 absolute inset-0" />
      )}
      {loading && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          {customLoader ? (
            <>{customLoader}</>
          ) : (
            <Spinner className={spinnerClass} size={40} />
          )}
        </div>
      )}
    </Component>
  );
};

const Loading = ({ type = "default", ...rest }: LoadingProps) => {
  switch (type) {
    case "default":
      return <DefaultLoading {...rest} />;
    case "cover":
      return <CoveredLoading {...rest} />;
    default:
      return <DefaultLoading {...rest} />;
  }
};

export default Loading;
