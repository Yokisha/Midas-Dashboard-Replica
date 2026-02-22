// src/pages/Dashboard.tsx
import React from "react";
import { Dropdown, MenuProps, Breadcrumb } from "antd";
import {
  ExperimentOutlined,
  UserOutlined,
  UserAddOutlined,
  HomeOutlined,
  MedicineBoxOutlined,
  CalculatorOutlined,
  IdcardOutlined,
  InboxOutlined,
  ShopOutlined,
  FileDoneOutlined,
  SmileOutlined,
  TeamOutlined,
  HeartOutlined,
  InteractionOutlined,
} from "@ant-design/icons";
import { useNavigate, Link } from "react-router-dom";
import Topbar from "../components/Topbar";

interface Module {
  name: string;
  sub: string;
  icon: React.ComponentType<any>;
  color: string;
  menuItems?: MenuProps["items"];
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const modules: Module[] = [
    {
      name: "Investigation",
      sub: "Dashboard Pathology Radiology Histology",
      icon: ExperimentOutlined,
      color: "#22c1dc",
      menuItems: [
        { key: "dashboard", label: "Dashboard", onClick: () => navigate("/dashboard") },
        { key: "pathology", label: "Pathology", onClick: () => navigate("/pathology") },
        { key: "radiology", label: "Radiology" },
        { key: "histology", label: "Histology" },
        { key: "cardiology", label: "Cardiology" },
        { key: "queue_management", label: "Queue Management" },
        { key: "endoscopy", label: "Endoscopy" },
        { key: "setup", label: "Setup" },
        { key: "display_screen", label: "Display Screen" },
        { key: "report", label: "Report" },
        { key: "audit_log", label: "Audit Log" },
      ],
    },
    {
      name: "User Management",
      sub: "User Setup Setup Audit Logs",
      icon: UserOutlined,
      color: "#f4b400",
      menuItems: [
        { key: "user_setup", label: "User Setup" },
        { key: "setup", label: "Setup" },
        { key: "audit_logs", label: "Audit Logs" },
      ],
    },
    {
      name: "Patient Administration",
      sub: "Dashboard Patient",
      icon: UserAddOutlined,
      color: "#0f9d58",
      menuItems: [
        { key: "dashboard", label: "Dashboard" },
        { key: "patient_admin", label: "Patient Administration" },
        { key: "patient_billing", label: "Patient Billing" },
        { key: "appointments", label: "Appointments" },
      ],
    },
    {
      name: "Admission And Discharge",
      sub: "Admission",
      icon: HomeOutlined,
      color: "#1a73e8",
    },
    {
      name: "Pharmacy",
      sub: "Dashboard Sales Stock Purchase",
      icon: MedicineBoxOutlined,
      color: "#4285f4",
    },
    {
      name: "Account",
      sub: "Dashboard Account",
      icon: CalculatorOutlined,
      color: "#26a69a",
    },
    {
      name: "Agent Portal",
      sub: "Dashboard Patient",
      icon: IdcardOutlined,
      color: "#3f51b5",
    },
    {
      name: "Inventory",
      sub: "Dashboard Issue Stock Item",
      icon: InboxOutlined,
      color: "#0f9d58",
    },
    {
      name: "Clinical Management",
      sub: "OPD List Ward List OT List",
      icon: HeartOutlined,
      color: "#00a884",
    },
    {
      name: "Canteen Management",
      sub: "Sales Setup",
      icon: ShopOutlined,
      color: "#f9ab00",
    },
    {
      name: "Claim Management",
      sub: "Claim Management Booking List",
      icon: FileDoneOutlined,
      color: "#34a853",
    },
    {
      name: "Dental",
      sub: "Dashboard",
      icon: SmileOutlined,
      color: "#00a884",
    },
    {
      name: "Reception",
      sub: "Dashboard",
      icon: TeamOutlined,
      color: "#00a884",
    },
    {
      name: "Blood Bank",
      sub: "Dashboard Donor Register Donor",
      icon: HeartOutlined,
      color: "#00a884",
    },
    {
      name: "Physiotherapy",
      sub: "Dashboard",
      icon: InteractionOutlined,
      color: "#00a884",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Topbar */}
      <Topbar pageTitle="Dashboard" />

      {/* Breadcrumb */}
      <div className="px-10 py-4">
        <Breadcrumb>
          <Breadcrumb.Item>
            <Link to="/">
              <HomeOutlined />
            </Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            Dashboard
          </Breadcrumb.Item>
        </Breadcrumb>
      </div>

  
      <div className="flex items-center justify-between px-10 py-5">
        <span className="text-blue-900 font-normal text-lg">Modules</span>
        <div className="flex items-center gap-1 border-2 border-gray-400 px-3 py-1 rounded text-sm font-light cursor-pointer">
          All Modules <span>{">"}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-x-24 gap-y-12 px-10">
        {modules.map((module, index) => {
          const Icon = module.icon;

          return (
            <Dropdown
              key={index}
              menu={{ items: module.menuItems || [], style: { width: 250, maxHeight: 1500, overflowY: "auto" } }}
              trigger={["hover"]}
              placement="bottomLeft"
            >
              <div className="flex items-center gap-3 p-2 rounded transition-all duration-200 hover:border hover:border-gray-300 hover:shadow-lg cursor-pointer">
                <div className="flex items-center justify-center w-12 h-14 rounded">
                  <Icon style={{ fontSize: 24, color: module.color }} />
                </div>
                <div>
                  <div className="font-bold text-blue-900 text-lg">{module.name}</div>
                  <div className="text-gray-400 text-base max-w-xs">{module.sub}</div>
                </div>
              </div>
            </Dropdown>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;

