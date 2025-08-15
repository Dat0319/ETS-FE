import { VINGROUP_ORG_ID } from "@/constants";
import { axiosInstanceHrdx, axiosInstanceMule } from "@/lib/axios";
import { IBody } from "./auth.service";

// APIS FROM MULES
export function muleFetchUserFromToken(token: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return axiosInstanceMule.get(`/api/sap/hcm/v2/ws/user/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
export const muleGetOrgLevel2 = async (params: IBody) => {
  return axiosInstanceMule.get(
    `masterdata/organization/structure/levels?page_no=1&page_size=10000&parent_id=45000000&level=2parent_id=${VINGROUP_ORG_ID}`,
    { params },
  );
};

export const muleGetOrgLevel3ByPnLCode = async (pnlCode: string) => {
  return axiosInstanceMule.get(
    `masterdata/organization/structure/levels?page_no=1&page_size=10000&level=3${!!pnlCode ? `&pnl=${pnlCode}` : ""}`,
  );
};

export const muleGetOrgLevel4ByPnLCode = async (pnlCode: string) => {
  return axiosInstanceMule.get(
    `masterdata/organization/structure/levels?page_no=1&page_size=10000&level=4${!!pnlCode ? `&pnl=${pnlCode}` : ""}`,
  );
};

export const muleGetOrgLevel5ByPnLCode = async (pnlCode: string) => {
  return axiosInstanceMule.get(
    `masterdata/organization/structure/levels?page_no=1&page_size=10000&level=5${!!pnlCode ? `&pnl=${pnlCode}` : ""}`,
  );
};

export const muleGetOrgLevel6ByPnLCode = async (pnlCode: string) => {
  return axiosInstanceMule.get(
    `masterdata/organization/structure/levels?page_no=1&page_size=10000&level=6${!!pnlCode ? `&pnl=${pnlCode}` : ""}`,
  );
};

export const muleGetCurrentUserOrgsManagement = async () => {
  return axiosInstanceMule.get(`user/organization_right`);
};

export const muleGetRanksData = async (isMergeLevel = false) => {
  const res = await axiosInstanceMule.get(`/masterdata/position`);
  if (isMergeLevel && res.data) {
    const ranks = res.data.data.ranks
      ?.filter((ele: any) => !["T5", "T6", "T7", "T8"].includes(ele.rank))
      ?.concat([
        { rank: "T5-P1", text: "T5-P1" },
        { rank: "T6-P2", text: "T6-P2" },
        { rank: "T7-C1-M0", text: "T7-C1-M0" },
        { rank: "T8-N0", text: "T8-N0" },
      ]);
    res.data.data.ranks = ranks;
  }
  return res;
};
// END: APIS FROM MULES

// APIS FROM HRDX
export const hrdxListUser = () => {
  return axiosInstanceHrdx.get(`api/users`);
};

export const hrdxDetailsUser = (id: number) => {
  return axiosInstanceHrdx.get(`/api/users/${id}`);
};

export const hrdxCreateUser = (body: IBody) => {
  return axiosInstanceHrdx.post(`/api/users`, body);
};

export const hrdxUpdateUser = (id: number, body: IBody) => {
  return axiosInstanceHrdx.put(`/api/users/${id}`, body);
};

export const hrdxGetUsersByCurrentUser = () => {
  return axiosInstanceHrdx.get(`user/UsersRegionByCurrentUser`);
};

export const hrdxGetPermissions = () => {
  return axiosInstanceHrdx.get(`user/permission`);
};

export const hrdxSearchPoolUser = (body: IBody) => {
  return axiosInstanceHrdx.post(`api/pool/search`, body);
};

export const hrdxSearchUsers = (body: IBody) => {
  return axiosInstanceHrdx.post(`user/employee/search`, body);
};

export const hrdxSwitchSearchUsers = (body: IBody) => {
  return axiosInstanceHrdx.post(`api/switch/search`, body);
};

export const hrdxSwitchSearchMultiUsers = (body: IBody) => {
  return axiosInstanceHrdx.post(`api/switch/searchMulti`, body);
};
// END: APIS FROM HRDX
