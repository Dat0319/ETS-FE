import { useMasterDataSettings } from "@/hooks/data/useMasterData";
import { useAuthStore } from "@/store";
import { useMasterDataStore } from "@/store/useMasterDataStore";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { _tablistThu } from "./components/TabList";

const QuanLyThu = () => {
  const { user } = useAuthStore();
  const authority = user?.authority || [];
  const firstTabHasAccess = _tablistThu.find((item) =>
    item.ActionName.some((role) => authority.includes(role)),
  );
  const { setMasterData } = useMasterDataStore();
  const { data, isError } = useMasterDataSettings();

  useEffect(() => {
    if (data && !isError) {
      setMasterData(data);
    }
  }, [data, setMasterData]);

  return (
    <>
      {firstTabHasAccess ? (
        <Navigate to={firstTabHasAccess.path} />
      ) : (
        <Navigate to="/access-denied" />
      )}
    </>
  );
};

export default QuanLyThu;
