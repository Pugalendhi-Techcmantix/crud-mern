import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Table,
  Spin,
  Space,
  Typography,
  Divider,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import crudService from "../services/crudService";

const { Title, Text } = Typography;

function NewCrud() {
  const [form] = Form.useForm(); // one form for create + update
  const [loading, setLoading] = useState(false);
  const [all, setAll] = useState([]);
  const [editId, setEditId] = useState(null);

  // Load all records
  const fetchData = () => {
    crudService.getAll(setLoading).then((data) => setAll(data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Submit (create or update)
  const handleSubmit = (values) => {
    if (editId) {
      // update mode
      crudService.update(editId, values, setLoading).then(() => {
        fetchData();
        form.resetFields();
        setEditId(null);
      });
    } else {
      // create mode
      crudService.create(values, setLoading).then(() => {
        fetchData();
        form.resetFields();
      });
    }
  };

  // Edit action
  const handleEdit = (record) => {
    setEditId(record._id);
    form.setFieldsValue(record);
  };

  // Delete action
  const handleDelete = (id) => {
    crudService.remove(id, setLoading).then(() => fetchData());
  };

  const columns = [
    { title: "ID", dataIndex: "_id", key: "_id", width: 200 },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Roll No", dataIndex: "rollno", key: "rollno" },
    { title: "Age", dataIndex: "age", key: "age" },
    {
      title: "Action",
      key: "action",
      align: "center",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            type="link"
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Button
            icon={<DeleteOutlined />}
            danger
            type="link"
            onClick={() => handleDelete(record._id)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Spin spinning={loading}>
      <div style={{ padding: 24, maxWidth: 1000, margin: "0 auto" }}>
        {/* Page Header */}
        <div style={{ marginBottom: 24, textAlign: "center" }}>
          <Title level={2}>MERN CRUD Operations</Title>
          <Text type="secondary">
            Manage students by creating, updating, and deleting records
          </Text>
        </div>

        {/* Form Card */}
        <Card
          title={editId ? "Update Student" : "Create Student"}
          bordered={false}
          style={{ marginBottom: 32, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            initialValues={{ name: "", rollno: "", age: "" }}
          >
            <Form.Item
              label="Name"
              name="name"
              rules={[{ required: true, message: "Please enter name" }]}
            >
              <Input placeholder="Enter name" />
            </Form.Item>

            <Form.Item
              label="Roll No"
              name="rollno"
              rules={[{ required: true, message: "Please enter roll no" }]}
            >
              <Input type="number" placeholder="Enter roll no" />
            </Form.Item>

            <Form.Item
              label="Age"
              name="age"
              rules={[{ required: true, message: "Please enter age" }]}
            >
              <Input type="number" placeholder="Enter age" />
            </Form.Item>

            <Form.Item>
              <Space>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={editId ? <EditOutlined /> : <PlusOutlined />}
                >
                  {editId ? "Update" : "Create"}
                </Button>
                {editId && (
                  <Button
                    onClick={() => {
                      form.resetFields();
                      setEditId(null);
                    }}
                  >
                    Cancel
                  </Button>
                )}
              </Space>
            </Form.Item>
          </Form>
        </Card>

        <Divider />

        {/* Table */}
        <Card
          title="Student List"
          bordered={false}
          style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
        >
          <Table
            rowKey="_id"
            dataSource={all}
            columns={columns}
            bordered
            pagination={{ pageSize: 5 }}
          />
        </Card>
      </div>
    </Spin>
  );
}

export default NewCrud;
