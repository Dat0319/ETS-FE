import { Loading } from "@/components/shared";
import AllRoutes from "@/routes";
import { Suspense } from "react";

const Pages = () => {
  return (
    <Suspense fallback={<Loading loading={true} />}>
      <AllRoutes />
    </Suspense>
  );
};
export default Pages;
