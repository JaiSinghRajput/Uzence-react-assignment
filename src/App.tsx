import { InputField } from "./components/InputField/InputField";
import { DataTable } from "./components/DataTable/DataTable";

interface User {
  id: number;
  name: string;
  email: string;
}

const sampleUsers: User[] = [
  { id: 1, name: "Alice", email: "alice@mail.com" },
  { id: 2, name: "Bob", email: "bob@mail.com" },
];

export default function App() {
  return (
    <div className="p-6 flex flex-col gap-8">
      <InputField
        label="Email"
        placeholder="Enter your email"
        helperText="We’ll never share your email."
        variant="outlined"
        size="md"
      />

      <DataTable<User>
        data={sampleUsers}
        columns={[
          { key: "name", title: "Name", dataIndex: "name", sortable: true },
          { key: "email", title: "Email", dataIndex: "email" },
        ]}
        selectable="multiple"
        onRowSelect={(rows) => console.log("Selected:", rows)}
      />
    </div>
  );
}
