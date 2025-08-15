import navigationConfig from "@/routes/navigation.config";

export default (userAuthority: string[] | undefined) => {
  const findFirst = navigationConfig.find((item) =>
    item.authority.some((role) => userAuthority?.includes(role)),
  );
  return findFirst?.path || "/404";
};
