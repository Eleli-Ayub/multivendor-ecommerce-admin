import { RxDashboard } from "react-icons/rx";
import { FiPackage } from "react-icons/fi";
import { BsPeopleFill } from "react-icons/bs";
import { TbCategory } from "react-icons/tb";
import { MdPayment } from "react-icons/md";
import { MdNotifications } from "react-icons/md";
import { BsMessenger } from "react-icons/bs";
import { FaQuestionCircle } from "react-icons/fa";

export const AdminSideLinks = [
  {
    name: "Overview",
    url: "/",
    icon: RxDashboard,
  },
  {
    name: "Products",
    url: "/products",
    icon: FiPackage,
  },
  {
    name: "Users",
    url: "/users",
    icon: BsPeopleFill,
  },
  {
    name: "Categories",
    url: "/categories",
    icon: TbCategory,
  },
  {
    name: "Promoted Products",
    url: "/promoted-products",
    icon: TbCategory,
  },


  {
    name: "Packages",
    url: "/packages",
    icon: MdPayment,
  },
  {
    name: "Inquiries",
    url: "/inquiries",
    icon: FaQuestionCircle,
  },
  {
    name: "Notifications",
    url: "/notifications",
    icon: MdNotifications,
  },
  {
    name: "Messages",
    url: "/messages",
    icon: BsMessenger,
  },
];
