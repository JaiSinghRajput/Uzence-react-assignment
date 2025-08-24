import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";
import type { DataTableProps } from "./DataTable";
interface User {
  id: number;
  name: string;
  email: string;
}

const sampleUsers: User[] = [
  { id: 1, name: "Alice", email: "alice@mail.com" },
  { id: 2, name: "Bob", email: "bob@mail.com" },
  { id: 3, name: "Charlie", email: "charlie@mail.com" },
];

const meta: Meta<typeof DataTable<User>> = {
  title: "Components/DataTable",
  component: DataTable,
  render: (args: DataTableProps<User>) => <DataTable<User> {...args} />,
};

export default meta;
type Story = StoryObj<typeof DataTable<User>>;

export const Default: Story = {
  args: {
    data: sampleUsers,
    columns: [
      { key: "name", title: "Name", dataIndex: "name", sortable: true },
      { key: "email", title: "Email", dataIndex: "email" },
    ],
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns: [
      { key: "name", title: "Name", dataIndex: "name" },
      { key: "email", title: "Email", dataIndex: "email" },
    ],
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns: [
      { key: "name", title: "Name", dataIndex: "name" },
      { key: "email", title: "Email", dataIndex: "email" },
    ],
  },
};

export const SelectableRows: Story = {
  args: {
    data: sampleUsers,
    columns: [
      { key: "name", title: "Name", dataIndex: "name" },
      { key: "email", title: "Email", dataIndex: "email" },
    ],
    selectable: "multiple",
  },
};

export const Sortable: Story = {
  args: {
    data: sampleUsers,
    columns: [
      { key: "name", title: "Name", dataIndex: "name", sortable: true },
      { key: "email", title: "Email", dataIndex: "email", sortable: true },
    ],
  },
};
