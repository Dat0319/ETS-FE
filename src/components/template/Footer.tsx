import { cn } from "@utils/cn";
import { memo } from "react";

function FooterApp() {
  return (
    <footer
      className={cn(
        `footer hidden md:flex flex-auto justify-start items-center h-16 ml-[14px] border-t border-[#DEE2E6]`,
      )}
    >
      <div className="w-full font-light">
        &copy; Copyright{`${new Date().getFullYear()}`}. Designed by
        <span className="text-[#8C2332]">&nbsp;JohnRemoveDev</span>. All rights
        reserved
      </div>
    </footer>
  );
}
const Footer = memo(FooterApp);

export default Footer;
