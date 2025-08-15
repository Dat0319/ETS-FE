import Menu from "@/components/design/Menu";
import AuthorityCheck from "@/components/shared/AuthorityCheck";
import { CommonProps } from "@/types/common";
import { NavigationTree } from "@/types/navigation";
import { Link } from "react-router-dom";
import VerticalMenuIcon from "./VerticalMenuIcon";

const { MenuItem } = Menu;

interface CollapsedItemProps extends CommonProps {
  title: string;
}

interface DefaultItemProps {
  nav: NavigationTree;
  onLinkClick?: (link: { key: string; title: string; path: string }) => void;
  sideCollapsed?: boolean;
  userAuthority: string[];
}

interface VerticalMenuItemProps extends CollapsedItemProps, DefaultItemProps {}

const CollapsedItem = ({ title, children }: CollapsedItemProps) => {
  return (
    <div
      title={title}
      //   placement={direction === "rtl" ? "left" : "right"}
    >
      {children}
    </div>
  );
};

const DefaultItem = (props: DefaultItemProps) => {
  const { nav, onLinkClick, sideCollapsed, userAuthority } = props;

  return (
    <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
      <MenuItem key={nav.key} eventKey={nav.key} className="mb-2">
        <Link
          to={nav.path}
          className="flex items-center h-full w-full"
          onClick={() =>
            onLinkClick?.({
              key: nav.key,
              title: nav.title,
              path: nav.path,
            })
          }
        >
          <VerticalMenuIcon icon={nav.icon} />
          {!sideCollapsed && <span className="nav-title">{nav.title}</span>}
        </Link>
      </MenuItem>
    </AuthorityCheck>
  );
};

const VerticalSingleMenuItem = ({
  nav,
  onLinkClick,
  sideCollapsed,
  userAuthority,
}: Omit<VerticalMenuItemProps, "title" | "translateKey">) => {
  return (
    <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
      {sideCollapsed ? (
        <CollapsedItem title={nav.title}>
          <DefaultItem
            nav={nav}
            sideCollapsed={sideCollapsed}
            userAuthority={userAuthority}
            onLinkClick={onLinkClick}
          />
        </CollapsedItem>
      ) : (
        <DefaultItem
          nav={nav}
          sideCollapsed={sideCollapsed}
          userAuthority={userAuthority}
          onLinkClick={onLinkClick}
        />
      )}
    </AuthorityCheck>
  );
};

export default VerticalSingleMenuItem;
