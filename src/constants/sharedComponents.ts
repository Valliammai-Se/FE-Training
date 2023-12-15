import { LegacyButtonType } from "antd/lib/button/button";
import { NotificationTypes } from "../enums/notificationTypes";
import type { MenuMode } from "../../node_modules/rc-menu/lib/interface.d.js";

export const DELETE_MODAL = {
  okText: "Yes",
  okType: "danger" as LegacyButtonType,
  cancelText: "No"
};

export const getDeleteModalTitle = (resource: string) =>
  `Are you sure delete this ${resource}?`;

export const SELECT_PLACEHOLDER = "Select";

export const NAVBAR = {
  MODE: "horizontal" as MenuMode
};

export const LOGOUT_TEXT = "Logout";

export const LOGOUT_NOTIFICATION = {
  message: "Logout",
  description: "user loggedout successfully",
  type: NotificationTypes.SUCCESS
};

export const OFFLINE_TEXT = "No Internet Connection";

export const RESTRICTED_ACCESS_TEXT =
  "You are not authorised to view this route !!";

export const SEARCH_PLACEHOLDER = "Search...";

export const DATE_FORMAT = "YYYY-MM-DD";
