import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./InputField";
import type { InputFieldProps } from "./InputField";
import { useState } from "react";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  argTypes: {
    variant: {
      control: "radio",
      options: ["outlined", "filled", "ghost"],
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof InputField>;

const ControlledTemplate = (args: InputFieldProps) => {
  const [value, setValue] = useState("");
  return (
    <InputField {...args} value={value} onChange={(e) => setValue(e.target.value)} />
  );
};

export const Default: Story = {
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: "Username",
    placeholder: "Enter your username",
    helperText: "This will be your public handle.",
    variant: "outlined",
    size: "md",
  },
};

export const ErrorState: Story = {
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: "Email",
    placeholder: "Enter your email",
    invalid: true,
    errorMessage: "Invalid email address",
  },
};

export const Disabled: Story = {
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: "Disabled",
    placeholder: "You cannot type here",
    disabled: true,
  },
};

export const PasswordToggle: Story = {
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: "Password",
    type: "password",
    placeholder: "Enter password",
  },
};

export const Clearable: Story = {
  render: (args) => <ControlledTemplate {...args} />,
  args: {
    label: "Search",
    placeholder: "Type and clear",
    clearable: true,
  },
};
