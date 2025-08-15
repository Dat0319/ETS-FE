import { BackIcon } from "@/assets/icon/components";
import Footer from "@/components/template/Footer";
import useResponsive from "@/hooks/useResponsive";
import { CommonProps } from "@/types/common";
import { Meta } from "@/types/routes";

import { cn } from "@utils/cn";
import { memo } from "react";
import { useNavigate } from "react-router-dom";

export interface PageContainerProps extends CommonProps, Meta {}

const PageContainer = memo((props: PageContainerProps) => {
  const { children, header, footer = true, hasBack } = props;
  const navigate = useNavigate();

  // const data = useResponsive();
  const { larger } = useResponsive();
  return (
    <div className="h-full flex flex-auto flex-col justify-between">
      <main className="h-full">
        <div
          className={cn(
            "page-container relative h-full p-4 md:px-[14px] md:pt-6",
          )}
        >
          {header && larger.md && (
            <div className={cn("flex items-center justify-between mb-4")}>
              <div>
                {header && typeof header === "string" && (
                  <h3 className="text-lg font-bold uppercase flex items-center gap-x-2">
                    {hasBack && (
                      <BackIcon
                        className="cursor-pointer"
                        onClick={() => navigate(-1)}
                        width={18}
                      />
                    )}{" "}
                    {header}
                  </h3>
                )}
              </div>
            </div>
          )}

          <>{children}</>
        </div>
      </main>
      {footer && <Footer />}
    </div>
  );
});
PageContainer.displayName = "PageContainer";
export default PageContainer;
