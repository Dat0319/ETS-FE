import useResponsive from "@/hooks/useResponsive";
import { CommonProps } from "@/types/common";
import SubLoginSmall from "@assets/img/bg-sub-login-sx.png";
import { cn } from "@utils/cn";
import { cloneElement, useEffect, useRef, useState } from "react";

interface SideProps extends CommonProps {}

const Side = ({ children, ...rest }: SideProps) => {
  const contentRef = useRef<HTMLDivElement>(null);

  const [spacing, setSpacing] = useState(0);
  const { larger, smaller } = useResponsive();
  const resizeHandler = () => {
    if (contentRef.current) {
      if (window.innerHeight > contentRef.current.clientHeight) {
        setSpacing((window.innerHeight - contentRef.current.clientHeight) / 2);
      } else {
        setSpacing(0);
      }
    }
  };

  useEffect(() => {
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => window.removeEventListener("resize", resizeHandler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className={cn("min-h-screen", { "bg-login": larger.md })}>
      <div
        ref={contentRef}
        className={cn(
          "w-full h-full md:max-w-3xl lg:max-w-4xl xl:max-w-[1090px] bg-white rounded-none md:rounded-lg xl:rounded-[10px] mx-auto shadow-2xl",
          { "min-h-screen": smaller.md },
          {
            "md:my-10": spacing === 0,
          },
        )}
        style={{ marginTop: larger.md ? spacing : 0 }}
      >
        <div className="h-full w-full md:aspect-w-5 md:aspect-h-3">
          <div
            className={cn(
              "flex flex-col md:flex-row items-center h-full w-full",
              { "h-screen": smaller.md },
            )}
          >
            {smaller.md && (
              <div className="relative w-full md:h-full">
                <img
                  src={SubLoginSmall}
                  alt=""
                  className="relative aspect-3/2  object-cover"
                />
                <div className="absolute inset-0 w-full h-full z-50 bg-[#4486D030]"></div>
              </div>
            )}
            {larger.md && (
              <div className="relative w-[65%] h-full md:rounded-l-lg xl:rounded-l-[10px] img-bg-sub-login">
                <div className="absolute inset-0 w-full h-full z-50 bg-[#4486D030]"></div>
              </div>
            )}
            <div className="md:flex-1 w-full h-full">
              {children
                ? cloneElement(children as React.ReactElement, {
                    ...rest,
                  })
                : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Side;
