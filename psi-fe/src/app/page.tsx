'use client';

import styles from "./page.module.css";
import { Button, Input, Table } from 'antd';
import type { TableProps } from 'antd';
import type { GetProps } from 'antd';
import { useEffect, useState } from "react";
import { PlusOutlined } from '@ant-design/icons';

interface DataType {
  name: string;
  location: string;
  email: string;
  age: number;
  phone: string;
  cell: string;
  picture: string[];
}

const columns: TableProps<DataType>['columns'] = [
  {
    title: 'Nama',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Umur',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: 'Alamat',
    dataIndex: 'location',
    key: 'address',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: 'No. Telepon 1',
    dataIndex: 'phone',
    key: 'phone',
  },
  {
    title: 'No. Telepon 2',
    dataIndex: 'cell',
    key: 'cell',
  },
  {
    title: 'Gambar',
    dataIndex: 'picture',
    key: 'picture',
    render: (picture: string) => (
      <img
        src={picture[1]}
        alt="picture"
        key='id'
      />
    ),
  }
];

export default function Home() {
  const [data, setData] = useState<DataType[]>([]);

  type SearchProps = GetProps<typeof Input.Search>;

  const { Search } = Input;

  const fetchDataUsers = async (search: string = '') => {
    try {
      const url = `${process.env.NEXT_PUBLIC_API_URL}/api/users?results=5&page=1&search=${encodeURIComponent(search)}`

      const response = await fetch(url);
      const result = await response.json();
      setData(result.data);

      const color = ["merah", "kuning", "hijau", "pink", "ungu"]
      const products = ["baju", "celana", "topi", "jaket", "sepatu"]
      const tags = ["Diskon", "Sale", "Diskon", "Sale", "Sale"]

      let results = []

      for (let i = 0; i < products.length; i++) {
        results.push(`${products[i]} ${color[i]} ${tags[i]}`)
      }

      return console.log(results);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  }

  const onSearch: SearchProps['onSearch'] = (value) => {
    fetchDataUsers(value);
  };

  useEffect(() => {
    fetchDataUsers();
  }, []);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.fullWidth}>
          <h2>List</h2>
          <div className={styles.components}>
            <Search
              placeholder="input search text"
              onSearch={onSearch}
              style={{ width: 200 }}
            />
            <Button icon={<PlusOutlined />}>New Data</Button>
          </div>
        </div>
        <Table<DataType> columns={columns} dataSource={data} />
      </main>
    </div>
  );
}