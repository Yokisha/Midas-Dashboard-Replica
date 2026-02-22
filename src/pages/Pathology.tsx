import { useEffect, useState } from "react";
import { Input, Modal, Table, Breadcrumb, message } from "antd";
import {
  SearchOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import Topbar from "../components/Topbar";

interface User {
  key: string;
  name: string;
  address: string;
  age: string;
  disease: string;
}

export default function Pathology() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingKey, setEditingKey] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [age, setAge] = useState("");
  const [disease, setDisease] = useState("");

  const [dataSource, setDataSource] = useState<User[]>([]);
  const [originalData, setOriginalData] = useState<User[]>([]);

  const boxHeight = "h-8";

  /* -------- Fetch Dummy Data -------- */
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const formattedData: User[] = data.map((user: any) => ({
          key: user.id.toString(),
          name: user.name,
          address: `${user.address.street}, ${user.address.city}`,
          age: (20 + Math.floor(Math.random() * 50)).toString(),
          disease: ["DME", "CNV", "Drusen"][Math.floor(Math.random() * 3)],
        }));

        setDataSource(formattedData);
        setOriginalData(formattedData);
      });
  }, []);

  /* -------- Modal Handlers -------- */
  const showModal = () => setIsModalOpen(true);

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingKey(null);
    setName("");
    setAddress("");
    setAge("");
    setDisease("");
  };

  /* -------- Create / Update -------- */
  const handleOk = () => {
    if (!name || !address || !age || !disease) {
      message.warning("Please fill all fields!");
      return;
    }

    if (editingKey) {
      // Update existing user
      const updatedUser = { key: editingKey, name, address, age, disease };

      fetch(`https://jsonplaceholder.typicode.com/users/${editingKey}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      })
        .then((res) => res.json())
        .then((data) => {
          setDataSource(
            dataSource.map((user) => (user.key === editingKey ? data : user))
          );
          setOriginalData(
            originalData.map((user) => (user.key === editingKey ? data : user))
          );
          message.success("User updated successfully!");
          handleCancel();
        })
        .catch(() => message.error("Update failed!"));
    } else {
      // Create new user
      const newUser: User = {
        key: Date.now().toString(),
        name,
        address,
        age,
        disease,
      };

      fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      })
        .then((res) => res.json())
        .then((data) => {
          setDataSource((prev) => [data, ...prev]);
          setOriginalData((prev) => [data, ...prev]);
          message.success("User added successfully!");
          handleCancel();
        })
        .catch(() => message.error("Add failed!"));
    }
  };

  /* -------- Delete -------- */
  const handleDelete = (key: string) => {
    fetch(`https://jsonplaceholder.typicode.com/users/${key}`, {
      method: "DELETE",
    })
      .then(() => {
        setDataSource((prev) => prev.filter((item) => item.key !== key));
        setOriginalData((prev) => prev.filter((item) => item.key !== key));
        message.success("User deleted successfully!");
      })
      .catch(() => message.error("Delete failed!"));
  };

  /* -------- Edit -------- */
  const handleEdit = (record: User) => {
    setName(record.name);
    setAddress(record.address);
    setAge(record.age);
    setDisease(record.disease);
    setEditingKey(record.key);
    setIsModalOpen(true);
  };

  /* -------- Search -------- */
  const handleSearch = (value: string) => {
    const search = value.toLowerCase();
    setDataSource(
      originalData.filter(
        (item) =>
          item.name.toLowerCase().includes(search) ||
          item.address.toLowerCase().includes(search) ||
          item.disease.toLowerCase().includes(search)
      )
    );
  };

  /* -------- Table Columns -------- */
  const columns = [
    { title: "Name", dataIndex: "name", key: "name", width: 180 },
    { title: "Address", dataIndex: "address", key: "address", width: 220 },
    { title: "Age", dataIndex: "age", key: "age", width: 100 },
    { title: "Disease Type", dataIndex: "disease", key: "disease", width: 160 },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: (_: any, record: User) => (
        <div className="flex gap-4">
          <EditOutlined
            className="cursor-pointer text-blue-500"
            onClick={() => handleEdit(record)}
          />
          <DeleteOutlined
            className="cursor-pointer text-red-500"
            onClick={() => handleDelete(record.key)}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Topbar pageTitle="Pathology" />

      <div className="p-6">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-4">
          <Breadcrumb.Item>
            <Link to="/">
              <HomeOutlined />
            </Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Link to="/dashboard">Dashboard</Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>Pathology</Breadcrumb.Item>
        </Breadcrumb>

        <h1 className="text-2xl font-bold mb-4">Pathology Page</h1>

        {/* Search + Add */}
        <div className="flex justify-between mb-4">
          <Input
            placeholder="Search pathology..."
            size="small"
            className={`w-96 ${boxHeight}`}
            prefix={<SearchOutlined />}
            onChange={(e) => handleSearch(e.target.value)}
          />

          <button
            className={`flex items-center w-24 bg-gray-300 rounded-lg ${boxHeight}`}
            onClick={showModal}
          >
            <PlusOutlined className="ml-3" />
            <span className="ml-2">Add</span>
          </button>
        </div>

        {/* Table */}
        <Table
          dataSource={dataSource}
          columns={columns}
          bordered
          pagination={{ pageSize: 8 }}
        />

        {/* Modal */}
        <Modal
          title={editingKey ? "Edit Pathology Entry" : "Add Pathology Entry"}
          open={isModalOpen}
          onOk={handleOk}
          onCancel={handleCancel}
          okText={editingKey ? "Update" : "Add"}
        >
          <div className="flex flex-col gap-4">
            <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
            <Input placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
            <Input placeholder="Disease Type" value={disease} onChange={(e) => setDisease(e.target.value)} />
          </div>
        </Modal>
      </div>
    </div>
  );
}
