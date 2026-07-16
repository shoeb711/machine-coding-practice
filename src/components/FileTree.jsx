import {
  ChevronDown,
  ChevronRight,
  File,
  Folder,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";

// TODO: incomplete

export function FileTree() {
  const [node, setNode] = useState([
    {
      id: 1,
      type: "folder",
      name: "abc folder",
      children: [
        {
          id: 2,
          type: "folder",
          name: "child folder",
          children: [
            {
              id: 3,
              type: "folder",
              name: "nested child folder",
              children: [
                {
                  id: 5,
                  type: "file",
                  name: "child one",
                  children: [],
                },
                {
                  id: 6,
                  type: "file",
                  name: "child two",
                  children: [],
                },
                {
                  id: 7,
                  type: "file",
                  name: "child three",
                  children: [],
                },
              ],
            },
          ],
        },
        {
          id: 4,
          type: "file",
          name: "child file",
          children: [],
        },
      ],
    },
  ]);

  const handleDeleteItem = (id) => {
    function deleteNode(nodeArr, targetId) {
      return nodeArr
        .filter((node) => node.id !== targetId)
        .map((node) => ({
          ...node,
          children: deleteNode(node.children, targetId),
        }));
    }

    // setNode((prev) => deleteNode(prev, id));
    setNode(deleteNode(node, id));
  };

  return (
    <div>
      <h1>File Tree</h1>
      <section className="border p-1 rounded w-fit">
        {node.map((item) => {
          return (
            <Node
              key={item.id}
              id={item.id}
              type={item.type}
              name={item.name}
              children={item.children}
              handleDeleteItem={handleDeleteItem}
            />
          );
        })}
      </section>
    </div>
  );
}

function Node({ children, name, type, id, handleDeleteItem }) {
  const [toggle, setToggle] = useState(false);

  const handleDelete = () => {
    handleDeleteItem(id);
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-5 w-full">
        <div className="flex items-center gap-2">
          {type === "folder" ? (
            toggle ? (
              <ChevronDown
                onClick={() => setToggle(!toggle)}
                size={16}
                className="text-[#858585]  cursor-pointer"
              />
            ) : (
              <ChevronRight
                onClick={() => setToggle(!toggle)}
                size={16}
                className="text-[#858585]  cursor-pointer"
              />
            )
          ) : null}

          <div className="flex items-center gap-2">
            {type === "folder" ? (
              <Folder size={16} className="text-[#daa520] shrink-0" />
            ) : (
              <File size={16} className="text-[#daa520] shrink-0" />
            )}
            <p className="whitespace-nowrap">{name}</p>
          </div>
        </div>
        {type === "folder" ? (
          <div className="flex items-center gap-3">
            <button title="Add Folder">
              <Plus size={14} className="text-[#858585] cursor-pointer" />
            </button>
            <button title="Add File">
              <Plus size={14} className="text-[#858585] cursor-pointer" />
            </button>
            <button title="Delete item" onClick={handleDelete}>
              <Trash2 size={14} className="text-[#858585] cursor-pointer" />
            </button>
          </div>
        ) : (
          <button title="Delete item" onClick={handleDelete}>
            <Trash2 size={14} className="text-[#858585] cursor-pointer" />
          </button>
        )}
      </div>

      {!!children.length && toggle
        ? children.map((item) => (
            <div className="ps-6" key={item.id}>
              <Node
                id={item.id}
                type={item.type}
                name={item.name}
                children={item.children}
                handleDeleteItem={handleDeleteItem}
              />
            </div>
          ))
        : null}
    </div>
  );
}
