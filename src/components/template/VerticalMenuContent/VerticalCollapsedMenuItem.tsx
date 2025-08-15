import Dropdown from "@/components/design/Dropdown";
import Menu from "@/components/design/Menu";
import AuthorityCheck from "@/components/shared/AuthorityCheck";
import { CommonProps } from "@/types/common";
import { NavigationTree } from "@/types/navigation";
import { Link } from "react-router-dom";
import VerticalMenuIcon from "./VerticalMenuIcon";

interface DefaultItemProps extends CommonProps {
  nav: NavigationTree;
  onLinkClick?: (link: { key: string; title: string; path: string }) => void;
  userAuthority: string[];
}

interface VerticalCollapsedMenuItemProps extends DefaultItemProps {
  sideCollapsed?: boolean;
}

const { MenuItem, MenuCollapse } = Menu;

const DefaultItem = ({ nav, onLinkClick, userAuthority }: DefaultItemProps) => {
  return (
    <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
      <MenuCollapse
        key={nav.key}
        label={
          <>
            <VerticalMenuIcon icon={nav.icon} />
            <span className="nav-title">{nav.title}</span>
          </>
        }
        eventKey={nav.key}
        expanded={false}
        className="mb-2"
      >
        {nav.subMenu.map((subNav) => (
          <AuthorityCheck
            key={subNav.key}
            userAuthority={userAuthority}
            authority={subNav.authority}
          >
            <MenuItem eventKey={subNav.key}>
              {subNav.path ? (
                <Link
                  className="h-full w-full flex items-center"
                  to={subNav.path}
                  onClick={() =>
                    onLinkClick?.({
                      key: subNav.key,
                      title: subNav.title,
                      path: subNav.path,
                    })
                  }
                >
                  <span className="nav-title">{subNav.title}</span>
                </Link>
              ) : (
                <span className="nav-title">{subNav.title}</span>
              )}
            </MenuItem>
          </AuthorityCheck>
        ))}
      </MenuCollapse>
    </AuthorityCheck>
  );
};

const CollapsedItem = ({
  nav,
  onLinkClick,
  userAuthority,
}: DefaultItemProps) => {
  const menuItem = (
    <MenuItem key={nav.key} eventKey={nav.key} className="mb-2">
      <VerticalMenuIcon icon={nav.icon} />
    </MenuItem>
  );

  return (
    <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
      <Dropdown
        trigger="hover"
        renderTitle={menuItem}
        placement={"middle-start-top"}
      >
        {nav.subMenu.map((subNav) => (
          <AuthorityCheck
            key={subNav.key}
            userAuthority={userAuthority}
            authority={subNav.authority}
          >
            <Dropdown.Item eventKey={subNav.key}>
              {subNav.path ? (
                <Link
                  className="h-full w-full flex items-center"
                  to={subNav.path}
                  onClick={() =>
                    onLinkClick?.({
                      key: subNav.key,
                      title: subNav.title,
                      path: subNav.path,
                    })
                  }
                >
                  <span className="nav-title">{subNav.title}</span>
                </Link>
              ) : (
                <span className="nav-title">{subNav.title}</span>
              )}
            </Dropdown.Item>
          </AuthorityCheck>
        ))}
      </Dropdown>
    </AuthorityCheck>
  );
};

const VerticalCollapsedMenuItem = ({
  sideCollapsed,
  ...rest
}: VerticalCollapsedMenuItemProps) => {
  return sideCollapsed ? (
    <CollapsedItem {...rest} />
  ) : (
    <DefaultItem {...rest} />
  );
};

export default VerticalCollapsedMenuItem;
