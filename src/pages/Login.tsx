// src/pages/Login.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserOutlined, KeyOutlined, EyeOutlined, EyeInvisibleOutlined } from "@ant-design/icons";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "superadmin" && password === "Mid@s!23") {
      navigate("/dashboard");
    } else {
      alert("Invalid username or password!");
    }
  };

  return (
    <div className="flex h-screen w-screen font-antd">
   
      <div className="w-[40%] bg-[linear-gradient(135deg,#3b3a9f_0%,#2b2a6f_45%,#1f1d4f_75%,#18173f_100%)] text-white flex flex-col justify-between px-[36px] py-[28px]">
        <img src="/src/assets/whitelogo.svg" alt="MIDAS Health Services" className="w-[150px]" />
        <div>
          <h2 className="text-[22px] font-normal leading-[28px] mb-[4px]">Check The Status</h2>
          <p className="text-[12px] leading-[18px] opacity-80">MIDAS EMR ERP V25.0.0.1</p>
        </div>
      </div>


      <div className="w-[60%] flex items-center justify-center bg-white">
        <form className="w-[420px] text-center" onSubmit={handleLogin}>
          <img src="/src/assets/logo.webp" alt="MIDAS Health Services" className="w-[168px] mx-auto mb-[22px]" />
          <h3 className="text-[20px] font-normal leading-[28px] mb-[4px]">Welcome back</h3>
          <p className="text-[13px] leading-[20px] text-[#8c8c8c] mb-[28px]">Enter your username and password to sign in</p>

          
          <div className="flex h-[44px] mb-[16px] rounded-[6px] overflow-hidden border border-[#d9d9d9]">
            <div className="flex items-center justify-center w-[44px] bg-[#f5f5f5] border-r border-[#d9d9d9]">
              <UserOutlined className="text-[#8c8c8c] text-[16px]" />
            </div>
            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="flex-1 pl-[12px] outline-none text-[14px] leading-[22px] placeholder:text-[#bfbfbf] bg-white"
              required
            />
          </div>


          <div className="flex h-[44px] mb-[20px] rounded-[6px] overflow-hidden border border-[#d9d9d9] relative">
            <div className="flex items-center justify-center w-[44px] bg-[#f5f5f5] border-r border-[#d9d9d9]">
              <KeyOutlined className="text-[#8c8c8c] text-[16px]" />
            </div>
            <input
              type={passwordVisible ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex-1 pl-[12px] pr-[40px] outline-none text-[14px] leading-[22px] placeholder:text-[#bfbfbf] bg-white"
              required
            />
            <span
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-[#8c8c8c]"
              onClick={() => setPasswordVisible(!passwordVisible)}
            >
              {passwordVisible ? <EyeInvisibleOutlined /> : <EyeOutlined />}
            </span>
          </div>

          <button
            type="submit"
            className="w-full h-[44px] bg-[#57b7a5] text-white rounded-[6px] text-[15px] font-medium leading-[22px] hover:opacity-90 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}