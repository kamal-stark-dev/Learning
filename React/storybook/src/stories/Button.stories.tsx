import { Button } from "../components/Button";
import type { ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";

type StoryProps = ComponentProps<typeof Button> & {
  buttonText: string;
};

const meta: Meta<StoryProps> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],

  parameters: {
    docs: {
      description: {
        component: `
The **Button** component is an interactive UI element used
to trigger actions or events when clicked.

It supports multiple visual variants and sizes, making it
suitable for different use cases throughout the application.

Use the primary variant for important actions and the
secondary variant for less prominent actions.
        `,
      },
    },
  },

  argTypes: {
    buttonText: {
      description: "Text content displayed inside the button.",
      control: "text",
      table: {
        category: "Content",
        type: {
          summary: "string",
        },
        defaultValue: {
          summary: "Button",
        },
      },
    },

    variant: {
      description: "Defines the visual appearance and emphasis of the button.",
      control: {
        type: "select",
      },
      options: ["primary", "secondary"],
      table: {
        category: "Appearance",
        type: {
          summary: '"primary" | "secondary"',
        },
        defaultValue: {
          summary: "primary",
        },
      },
    },

    size: {
      description:
        "Controls the button dimensions, including padding and text size.",
      control: {
        type: "select",
      },
      options: ["sm", "md", "lg"],
      table: {
        category: "Appearance",
        type: {
          summary: '"sm" | "md" | "lg"',
        },
        defaultValue: {
          summary: "md",
        },
      },
    },

    onClick: {
      description: "Callback function executed when the button is clicked.",
      control: false,
      table: {
        category: "Events",
        type: {
          summary: "() => void",
        },
      },
    },
  },

  args: {
    onClick: fn(),
    buttonText: "Button",
    variant: "primary",
    size: "md",
  },
};

export default meta;

type Story = StoryObj<StoryProps>;

export const Primary: Story = {
  name: "Primary Button",
  args: {
    variant: "primary",
    buttonText: "Primary",
  },
  parameters: {
    docs: {
      description: {
        story:
          "The primary button is used for prominent actions that require user attention.",
      },
    },
  },
  render: ({ buttonText, ...args }) => <Button {...args}>{buttonText}</Button>,
};

export const Secondary: Story = {
  name: "Secondary Button",
  args: {
    variant: "secondary",
    buttonText: "Secondary",
  },
  parameters: {
    docs: {
      description: {
        story:
          "The secondary button is used for less prominent actions alongside primary actions.",
      },
    },
  },
  render: ({ buttonText, ...args }) => <Button {...args}>{buttonText}</Button>,
};

export const Small: Story = {
  name: "Small Button",
  args: {
    size: "sm",
    buttonText: "Small",
  },
  parameters: {
    docs: {
      description: {
        story: "A compact button suitable for space-constrained interfaces.",
      },
    },
  },
  render: ({ buttonText, ...args }) => <Button {...args}>{buttonText}</Button>,
};

export const Medium: Story = {
  name: "Medium Button",
  args: {
    size: "md",
    buttonText: "Medium",
  },
  parameters: {
    docs: {
      description: {
        story: "The default button size, suitable for most interface actions.",
      },
    },
  },
  render: ({ buttonText, ...args }) => <Button {...args}>{buttonText}</Button>,
};

export const Large: Story = {
  name: "Large Button",
  args: {
    size: "lg",
    buttonText: "Large",
  },
  parameters: {
    docs: {
      description: {
        story:
          "A larger button suitable for prominent actions and primary calls to action.",
      },
    },
  },
  render: ({ buttonText, ...args }) => <Button {...args}>{buttonText}</Button>,
};

export const LongLabel: Story = {
  name: "Long Label",
  args: {
    size: "md",
    buttonText: "Long Label - This is a looooooooooooooooooooong label",
  },
  parameters: {
    docs: {
      description: {
        story: "Demonstrates how the button handles longer text content.",
      },
    },
  },
  render: ({ buttonText, ...args }) => <Button {...args}>{buttonText}</Button>,
};
