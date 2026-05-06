import { describe, it, expect } from "vitest";
import { fireEvent, render } from "@testing-library/svelte";

import TreeView from "$lib/components/ui/tree-view/TreeView.svelte";
import type { TreeViewNode } from "$lib/components/ui/tree-view";

const NODES: TreeViewNode[] = [
  {
    id: "root",
    label: "Root",
    kind: "system",
    children: [
      { id: "leaf-a", label: "Leaf A", kind: "sensor" },
      {
        id: "branch",
        label: "Branch",
        kind: "platform",
        children: [{ id: "leaf-b", label: "Leaf B", kind: "sensor" }],
      },
    ],
  },
];

describe("TreeView", () => {
  it("renders a tree role with the supplied label", () => {
    const { getByRole } = render(TreeView, {
      props: { nodes: NODES, "aria-label": "System tree" },
    });
    expect(getByRole("tree", { name: /system tree/i })).toBeInTheDocument();
  });

  it("renders all visible labels when expanded", () => {
    const { getByText } = render(TreeView, {
      props: { nodes: NODES, "aria-label": "System tree" },
    });
    expect(getByText("Root")).toBeInTheDocument();
    expect(getByText("Leaf A")).toBeInTheDocument();
    expect(getByText("Branch")).toBeInTheDocument();
    expect(getByText("Leaf B")).toBeInTheDocument();
  });

  it("collapses children when the chevron is clicked", async () => {
    const { getByRole, queryByText } = render(TreeView, {
      props: { nodes: NODES, "aria-label": "System tree" },
    });
    await fireEvent.click(getByRole("button", { name: /collapse root/i }));
    expect(queryByText("Leaf A")).toBeNull();
    expect(queryByText("Branch")).toBeNull();
  });

  it("invokes onSelect with the clicked node", async () => {
    let selected: TreeViewNode | undefined;
    const { getByRole } = render(TreeView, {
      props: {
        nodes: NODES,
        "aria-label": "System tree",
        onSelect: (n: TreeViewNode) => {
          selected = n;
        },
      },
    });
    await fireEvent.click(getByRole("button", { name: "Leaf A" }));
    expect(selected?.id).toBe("leaf-a");
  });

  it("marks the selected node with aria-selected", () => {
    const { getByRole } = render(TreeView, {
      props: { nodes: NODES, selectedId: "branch", "aria-label": "Tree" },
    });
    const branchItem = getByRole("treeitem", { selected: true });
    expect(branchItem).toBeInTheDocument();
  });
});
