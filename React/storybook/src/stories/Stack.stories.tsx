import Stack from "../components/Stack";
import type { ComponentProps, ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import Box from "./Box";

type StoryProps = ComponentProps<typeof Stack> & {
  numberOfChildren: number;
};

const meta: Meta<StoryProps> = {
  title: "Layout/Stack",
  component: Stack,
  tags: ["autodocs"],

  parameters: {
    docs: {
      description: {
        component: `
The **Stack** component is a layout utility that arranges
its children in either a vertical or horizontal direction.

It supports wrapping, making it useful for creating flexible
layouts, groups of elements, and responsive arrangements.
        `,
      },
    },
  },

  argTypes: {
    orientation: {
      control: {
        type: "select",
      },
      options: ["vertical", "horizontal"],
      description: "Determines the direction in which children are arranged.",
      table: {
        category: "Layout",
        type: {
          summary: '"vertical" | "horizontal"',
        },
        defaultValue: {
          summary: "vertical",
        },
      },
    },

    wrap: {
      control: "boolean",
      description: "Determines whether children can wrap onto multiple lines.",
      table: {
        category: "Layout",
        type: {
          summary: "boolean",
        },
        defaultValue: {
          summary: "false",
        },
      },
    },

    numberOfChildren: {
      control: {
        type: "number",
        min: 1,
        max: 50,
        step: 1,
      },
      description:
        "Controls the number of Box components rendered inside the Stack.",
      table: {
        category: "Story Controls",
        type: {
          summary: "number",
        },
        defaultValue: {
          summary: "4",
        },
      },
    },
  },

  args: {
    orientation: "vertical",
    numberOfChildren: 4,
    wrap: false,
  },
};

export default meta;

function createChildren(numberOfChildren: number): ReactNode {
  return Array.from({ length: numberOfChildren }, (_, index) => (
    <Box key={index} index={index} />
  ));
}

type Story = StoryObj<StoryProps>;

export const Horizontal: Story = {
  name: "Horizontal Stack",
  args: {
    orientation: "horizontal",
  },
  parameters: {
    docs: {
      description: {
        story: "Arranges children horizontally in a single row.",
      },
    },
  },
  render: ({ numberOfChildren, ...args }) => (
    <Stack {...args}>{createChildren(numberOfChildren)}</Stack>
  ),
};

export const Vertical: Story = {
  name: "Vertical Stack",
  args: {
    orientation: "vertical",
  },
  parameters: {
    docs: {
      description: {
        story: "Arranges children vertically in a single column.",
      },
    },
  },
  render: ({ numberOfChildren, ...args }) => (
    <Stack {...args}>{createChildren(numberOfChildren)}</Stack>
  ),
};

export const Multiple: Story = {
  name: "Wrapping Stack",
  args: {
    orientation: "horizontal",
    wrap: true,
    numberOfChildren: 24,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates how children wrap onto additional rows when space is limited.",
      },
    },
  },
  render: ({ numberOfChildren, ...args }) => (
    <Stack {...args}>{createChildren(numberOfChildren)}</Stack>
  ),
};
