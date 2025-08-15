import { Loading } from "@/components/shared";
import { FullAccessAction } from "@/constants/actionName";
import env from "@/constants/env";
import {
  apiLoginFromCode,
  userCheckPermission,
  userUpdateToken,
} from "@/services/auth.service";
import { muleFetchUserFromToken } from "@/services/external.service";
import { useAuthStore } from "@/store";
import { formatStringByMuleValue } from "@/utils/common";
import { formatDateWithFormat } from "@/utils/dateTime";
import { add, format } from "date-fns";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
const ERROR_TYPE = {
  NETWORK: 1,
  USER_NOT_EXIST: 2,
};

const Authorize = () => {
  const { search } = useLocation();
  const navigate = useNavigate();
  const { setUser } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorType, setErrorType] = useState(0);
  const [codeLogin, setCodeLogin] = useState("");

  const queryParams = new URLSearchParams(search || "");
  const _codeLogin = queryParams.get("code");

  const fetchUserInfoLogged = async (code: string) => {
    try {
      setIsLoading(true);
      const res = await apiLoginFromCode({ code });
      if (!res) {
        return navigate(env.loginPage);
      }
      const { access_token, expires_in, refresh_token } = res as any;
      const expireIn = expires_in || 3600; // Nếu không trả về thì mặc định thời gian hết hạn là 1h
      const timeTokenExpire = format(
        add(new Date(), {
          seconds: expireIn,
        }),
        "yyyyMMddHHmmss",
      );
      await getUser(access_token, refresh_token, timeTokenExpire);
      // return res?.data;
    } catch (e) {
      navigate(env.loginPage);
    } finally {
      setIsLoading(false);
    }
  };

  const updateUser = async (
    userProfile: any,
    jwtToken: string,
    refreshToken: string,
  ) => {
    try {
      let benefitTitle = formatStringByMuleValue(userProfile?.employee_level);
      if (formatStringByMuleValue(userProfile?.benefit_level)) {
        benefitTitle = userProfile?.benefit_level?.replaceAll("PL", "");
      }

      const userData = {
        userName: formatStringByMuleValue(userProfile.username),
        fullName: formatStringByMuleValue(userProfile.fullname),
        employeeNo: `${userProfile.uid}`,
        identityCardId: "",
        mobile: userProfile?.cell_phone_no || "",
        jobTitle: formatStringByMuleValue(userProfile.job_name),
        benefitLevel: benefitTitle,
        companyName: formatStringByMuleValue(userProfile.pnl),
        companyCode: formatStringByMuleValue(userProfile.company_code),
        departmentName: formatStringByMuleValue(userProfile.department),
        email: `${userProfile.username}@johnremotedev.com`,
        culture: localStorage.getItem("locale")?.split("-")[0],
        orgLvId: formatStringByMuleValue(userProfile.organization_id),
        orgLv2Id: formatStringByMuleValue(userProfile.organization_lv2),
        orgLv3Id: formatStringByMuleValue(userProfile.organization_lv3),
        divisionName: formatStringByMuleValue(userProfile.division),
        orgLv4Id: formatStringByMuleValue(userProfile.organization_lv4),
        orgLv5Id: formatStringByMuleValue(userProfile.organization_lv5),
        unitName: formatStringByMuleValue(userProfile.unit),
        avatar: formatStringByMuleValue(userProfile.avatar),
        orgLvName: formatStringByMuleValue(userProfile?.organization_name),
        costCenter: formatStringByMuleValue(userProfile?.cost_center),
        birthday: userProfile.date_of_birth
          ? formatDateWithFormat(
              userProfile.date_of_birth,
              "dd-MM-yyyy",
              "yyyy-MM-dd",
            )
          : "",
        sex: formatStringByMuleValue(userProfile.gender_code) || "",
        jobCode: userProfile?.job_code,
        rankTitle: formatStringByMuleValue(userProfile?.rank_title),
        Is_role_t3up: formatStringByMuleValue(userProfile?.is_role_t3up),
        nationality_Id: formatStringByMuleValue(userProfile?.nationality_id),
        type_Emp: formatStringByMuleValue(userProfile?.type_emp),
        legal_company: formatStringByMuleValue(userProfile?.legal_company),
        // legal_company_name_vi: formatStringByMuleValue(
        //   userProfile?.legal_company_name_vi,
        // ),
        // legal_company_name_en: formatStringByMuleValue(
        //   userProfile?.legal_company_name_en,
        // ),
        company_Email: formatStringByMuleValue(
          userProfile?.company_email,
        )?.toLowerCase(),
        starting_date_inc: formatStringByMuleValue(
          userProfile?.starting_date_inc,
        )
          ? formatDateWithFormat(
              userProfile?.starting_date_inc,
              "dd-MM-yyyy",
              "yyyy-MM-dd",
            )
          : "",
        starting_date_co: formatStringByMuleValue(userProfile?.starting_date_co)
          ? formatDateWithFormat(
              userProfile?.starting_date_co,
              "dd-MM-yyyy",
              "yyyy-MM-dd",
            )
          : "",
        role_assigment: formatStringByMuleValue(userProfile?.role_assigment),
        CreatedBy: `${userProfile.username}@johnremotedev.com`,
        Platform: "",
        MasterCode: "",
        App_version: "",
      };

      // update user and check permission
      var resPermission = await userCheckPermission(jwtToken, userData);
      // update devices token
      await userUpdateToken(jwtToken, {
        DeviceToken: "",
        CompanyCode: "VIS",
        Platform: "Web", // "Mobile", "Web"
        Token: jwtToken,
        RefreshToken: refreshToken,
      });
    } catch (err) {
      console.error("ERR: ", err);
      // if not have permission, add toast to show error
      return navigate(env.loginPage);
    }
  };

  const getUser = async (
    jwtToken: string,
    refreshToken: string,
    timeTokenExpire: string,
  ) => {
    if (!jwtToken) {
      return;
    }

    try {
      const res = await muleFetchUserFromToken(jwtToken);
      const user = res?.data?.data?.[0] || null;
      if (user) {
        // SetIsShowLoadingModal(false)
        if (!user || !user?.uid) {
          setIsError(true);
          setErrorType(ERROR_TYPE.USER_NOT_EXIST);
          return;
        }

        const userProfileInfo = {
          tokenType: "Bearer",
          accessToken: jwtToken,
          refreshToken: refreshToken,
          tokenExpired: timeTokenExpire,
          plEmail: user?.company_email?.toString()?.toLowerCase(),
          fullName: user.fullname,

          jobId: user.job_id,
          sabaId: `saba-${user.uid}`,
          employeeNo: user.uid,
          jobType: user.rank_name,
          actualDepartment: user?.department,
          organizationLvId: user.organization_id,
          organizationLv1: user.organization_lv1,
          organizationLv2: user.organization_lv2,
          organizationLv3: user.organization_lv3,
          organizationLv4: user.organization_lv4,
          organizationLv5: user.organization_lv5,
          organizationLv6: user.organization_lv6,
          region: user.department,
          companyCode: user.company_code,
          companyLogoUrl: "",
          companyThemeColor: "",
          divisionId: user.organization_lv3,
          division: user.division,
          regionId: user.organization_lv4,
          unitId: user.organization_lv5,
          unit: user.unit,
          partId: user.organization_lv6,
          part: user.part,
          role_assigment: user.role_assigment,
          jobCode: user?.job_code,
          ad: user?.username?.toString()?.toLowerCase(),
          master_code: user.master_code || "",
          cost_center: user?.cost_center,
          insurance_number: user?.insurance_number,
          streetName:
            user?.street_name === null || user?.street_name === "#"
              ? ""
              : user?.street_name,
          cell_phone_no: user?.cell_phone_no,

          isRoleT3Up: user?.is_role_t3up,
          starting_date_inc: user?.starting_date_inc,
          starting_date_co: user?.starting_date_co,
          nationality_id: user?.nationality_id,
        };
        setUser(
          {
            id: user.uid,
            email: user?.company_email,
            authority: FullAccessAction,
            name: user.fullname,
            role: user.benefit_level,
            avatar: user.avatar,
            phone: user.cell_phone_no,
          },
          jwtToken,
        );
        await updateUser(user, jwtToken, refreshToken);
        // guard.setIsAuth(userProfileInfo);
      } else {
        setIsError(true);
        setErrorType(ERROR_TYPE.USER_NOT_EXIST);
        // SetIsShowLoadingModal(false)
      }
    } catch (error) {
      setIsError(true);
      setErrorType(ERROR_TYPE.USER_NOT_EXIST);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!queryParams.has("code") && !codeLogin) {
      navigate(env.loginPage);
    } else {
      if (!codeLogin) {
        setCodeLogin(_codeLogin || "");
      }
      navigate("/auth", { replace: true });
    }
  }, [search, navigate]);

  useEffect(() => {
    if (codeLogin) {
      fetchUserInfoLogged(codeLogin);
    }
  }, [codeLogin]);

  return (
    <div>
      <Loading loading={isLoading} type="cover" className="min-h-screen" />
    </div>
  );
};

export default Authorize;
