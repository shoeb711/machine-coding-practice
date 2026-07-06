import { Fragment, useState, useRef, useEffect } from "react";

// Initial tree data: each node can optionally have `children`.
// `checked` is boolean, `indeterminate` denotes a mixed-child state.
const treeData = [
  {
    id: 1,
    label: "Fruits",
    checked: false,
    indeterminate: false,
    children: [
      { id: 2, label: "Apple", checked: false, indeterminate: false },
      {
        id: 3,
        label: "Mango",
        checked: false,
        indeterminate: false,
        children: [
          { id: 7, label: "Apple", checked: false, indeterminate: false },
          { id: 8, label: "Mango", checked: false, indeterminate: false },
        ],
      },
    ],
  },
  { id: 5, label: "Apple tt", checked: false, indeterminate: false },
];

// Child component: we must use a ref + useEffect to set the DOM `indeterminate`
// property because it is not a standard boolean attribute React understands.
const NestedCheckBoxChild = ({ child, changeHandler }) => {
  const inputRef = useRef(null);

  // React does not map `indeterminate` as an attribute; we must set it
  // imperatively on the DOM node whenever the prop changes.
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = !!child.indeterminate;
    }
  }, [child.indeterminate]);

  return (
    <div className="ms-2">
      <label className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="checkbox"
          checked={!!child.checked}
          onChange={() => changeHandler(child.id)}
        />
        {child.label}
      </label>

      {child.children &&
        child.children.map((d) => (
          <Fragment key={d.id}>
            <NestedCheckBoxChild child={d} changeHandler={changeHandler} />
          </Fragment>
        ))}
    </div>
  );
};

const NestedCheckBox = () => {
  const [tree, setTree] = useState(treeData);

  // Helper: set all descendants' checked/indeterminate values recursively.
  function setAllChildrenChecked(nodes, checked) {
    return nodes.map((n) => ({
      ...n,
      checked,
      indeterminate: false,
      children: n.children
        ? setAllChildrenChecked(n.children, checked)
        : undefined,
    }));
  }

  // Toggle a node by id and recompute ancestors' checked/indeterminate states.
  function toggleNode(nodes, nodeId) {
    return nodes.map((node) => {
      // If this is the node being toggled
      if (node.id === nodeId) {
        // If node has children, toggling it should set all descendants
        if (node.children) {
          const newChecked = !node.checked;
          return {
            ...node,
            checked: newChecked,
            indeterminate: false,
            children: setAllChildrenChecked(node.children, newChecked),
          };
        }

        // Leaf node: just flip its checked value
        return { ...node, checked: !node.checked };
      }

      // If node has children, recurse and then recompute this node's aggregate state
      if (node.children) {
        const updatedChildren = toggleNode(node.children, nodeId);

        const allChildrenChecked = updatedChildren.every((c) => c.checked);
        // `someChecked` is true when at least one child is checked or indeterminate
        const someChildrenChecked = updatedChildren.some(
          (c) => c.checked || c.indeterminate,
        );

        return {
          ...node,
          children: updatedChildren,
          checked: allChildrenChecked,
          indeterminate: !allChildrenChecked && someChildrenChecked,
        };
      }

      // Leaf that wasn't toggled
      return node;
    });
  }

  function onChangeHandler(nodeId) {
    const updatedTree = toggleNode(tree, nodeId);
    setTree(updatedTree);
  }

  return (
    <div>
      {tree.map((d) => (
        <div key={d.id}>
          <NestedCheckBoxChild child={d} changeHandler={onChangeHandler} />
        </div>
      ))}
    </div>
  );
};

export default NestedCheckBox;
