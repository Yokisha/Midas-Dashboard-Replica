// src/components/Topbar.tsx
import React from "react";
import { Input } from "antd";
import { SearchOutlined, SoundOutlined } from "@ant-design/icons";
import logo from "../assets/logo.webp";
import website from "../assets/website.png";
import hospitalLogo from "../assets/hospital.png";
import superadminLogo from "../assets/Superadmin.png";

interface TopbarProps {
  pageTitle?: string; 
}

const Topbar: React.FC<TopbarProps> = ({ pageTitle = "Dashboard" }) => {
  return (
    <div className="flex items-center justify-between border-b bg-white px-4" style={{ height: 56 }}>
     
      <div className="flex items-center gap-6">
        <img src={logo} alt="Logo" className="h-20" />
        <div className="border flex items-center justify-center w-7 h-7 rounded">
          <img src={website} alt="Website" className="h-3.5" />
        </div>
      </div>

      
      <div className="flex items-center gap-4">
        
        <Input
          placeholder="Search for modules, sub-modules, settings, etc. (Ctrl + E)"
          prefix={<SearchOutlined className="text-gray-400" />}
          className="w-96 h-8 rounded"
        />

        
        <div className="flex items-center gap-2 border px-2 rounded bg-gray-100">
          <img src={hospitalLogo} alt="Hospital" className="h-7" />
          <span className="text-gray-500 text-sm font-medium">
            Nobel Medical College Teaching Hospital Ltd.
          </span>
        </div>

       
        <div className="flex items-center gap-2 border px-2 rounded">
          <img src={superadminLogo} alt="Superadmin" className="h-10" />
          <span className="text-gray-500 text-sm font-medium">superadmin</span>
        </div>

        
        <div className="relative flex items-center justify-center border w-6 h-6 rounded-full">
          <SoundOutlined style={{ fontSize: 14 }} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-orange-500 text-white rounded-full text-[10px] flex items-center justify-center font-bold">
            2
          </span>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
