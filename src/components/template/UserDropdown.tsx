import { ChevronDownFull } from "@/assets/icon/components";
import { useAuthStore } from "@/store";
import { CommonProps } from "@/types/common";
import withHeaderItem from "@/utils/hoc/withHeaderItem";
import { cn } from "@utils/cn";
import { LogOut as LogOutIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Avatar from "../design/Avatar";
import Dropdown from "../design/Dropdown";

type DropdownList = {
  label: string;
  path: string;
  icon: JSX.Element;
};

const dropdownItemList: DropdownList[] = [];

const _UserDropdown = ({ className }: CommonProps) => {
  const { logout, user } = useAuthStore();
  const UserAvatar = (
    <div className={cn(className, "flex items-center")}>
      <div className="hidden md:block mr-3">
        <div>{user?.name}</div>
      </div>
      <Avatar size={32} shape="circle" src={user?.avatar || ""} />
      <ChevronDownFull width={8} className="ml-1" />
    </div>
  );
  return (
    <div>
      <Dropdown
        menuStyle={{ minWidth: 240 }}
        renderTitle={UserAvatar}
        placement="bottom-end"
      >
        <Dropdown.Item variant="header">
          <div className="py-2 px-3 flex items-center gap-2">
            <Avatar size={36} shape="circle" src={user?.avatar || ""} />
            <div>
              <div className="font-bold">{user?.name}</div>
              <div className="text-xs">{user?.phone}</div>
            </div>
          </div>
        </Dropdown.Item>
        <Dropdown.Item variant="divider" />
        {dropdownItemList.map((item) => (
          <Dropdown.Item
            key={item.label}
            eventKey={item.label}
            className="mb-1 px-0"
          >
            <Link className="flex h-full w-full px-2" to={item.path}>
              <span className="flex gap-2 items-center w-full">
                <span className="text-xl opacity-50">{item.icon}</span>
                <span>{item.label}</span>
              </span>
            </Link>
          </Dropdown.Item>
        ))}
        {/* <Dropdown.Item variant="divider" /> */}
        <Dropdown.Item eventKey="Sign Out" className="gap-2" onClick={logout}>
          <span className="text-xl opacity-50">
            <LogOutIcon />
          </span>
          <span>Đăng xuất</span>
        </Dropdown.Item>
      </Dropdown>
    </div>
  );
};

const UserDropdown = withHeaderItem(_UserDropdown);

export default UserDropdown;
