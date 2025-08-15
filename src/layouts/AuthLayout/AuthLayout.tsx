import { LAYOUT_TYPE_BLANK } from "@/constants";
import Pages from "@/pages";
import { useAuthStore } from "@/store";
import Side from "./Side";

const AuthLayout = () => {
  const { pageConfig } = useAuthStore();
  const layoutType = pageConfig?.layout;
  return (
    <div className="flex flex-auto flex-col min-h-[100vh]">
      {layoutType === LAYOUT_TYPE_BLANK ? (
        <Pages />
      ) : (
        <Side>
          <Pages />
        </Side>
      )}
    </div>
  );
};

export default AuthLayout;
