"use client";

import { useState } from "react";
import { FiPlusSquare, FiTrash2 } from "react-icons/fi";

export interface PortNode {
  id: string;
  label: string;
  children: PortNode[];
}

type IndexPath = number[];

// Re-index the whole tree so ids follow the 1, 2, 2.1, 2.2 ... pattern
function reindexTree(nodes: PortNode[], prefix: string | null = null): PortNode[] {
  return nodes.map((node, index) => {
    const id = prefix === null ? `${index}` : `${prefix}.${index + 1}`;
    return {
      ...node,
      id,
      children: reindexTree(node.children, id),
    };
  });
}

function updateNodeAtPath(
  nodes: PortNode[],
  path: IndexPath,
  updater: (node: PortNode) => PortNode
): PortNode[] {
  if (path.length === 0) return nodes;
  const [head, ...rest] = path;
  return nodes.map((node, idx) => {
    if (idx !== head) return node;
    if (rest.length === 0) {
      return updater(node);
    }
    return {
      ...node,
      children: updateNodeAtPath(node.children, rest, updater),
    };
  });
}

function deleteNodeAtPath(nodes: PortNode[], path: IndexPath): PortNode[] {
  if (path.length === 0) return nodes;
  const [head, ...rest] = path;
  if (rest.length === 0) {
    return nodes.filter((_, idx) => idx !== head);
  }
  return nodes.map((node, idx) => {
    if (idx !== head) return node;
    return {
      ...node,
      children: deleteNodeAtPath(node.children, rest),
    };
  });
}

const createEmptyNode = (): PortNode => ({
  id: "",
  label: "",
  children: [],
});

interface PortRowProps {
  node: PortNode;
  path: IndexPath;
  depth: number;
  readOnly: boolean;
  onChangeLabel: (path: IndexPath, label: string) => void;
  onAddChild: (path: IndexPath) => void;
  onDelete: (path: IndexPath) => void;
}

function PortRow({
  node,
  path,
  depth,
  readOnly,
  onChangeLabel,
  onAddChild,
  onDelete,
}: PortRowProps) {
  return (
    <div className="mb-2">
      <div className="flex items-center gap-2" style={{ marginLeft: depth * 32 }}>
        <div className="flex items-center text-xs text-zinc-500 w-8 justify-end">
          {node.id}
        </div>
        <input
          type="text"
          value={node.label}
          onChange={(e) => onChangeLabel(path, e.target.value)}
          disabled={readOnly}
          className="h-8 min-w-[160px] rounded border border-zinc-200 bg-white px-2 text-sm text-zinc-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        {!readOnly && (
          <>
            <button
              type="button"
              onClick={() => onAddChild(path)}
              className="flex h-7 w-7 items-center justify-center rounded bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              aria-label="Add child"
              title="Add child"
            >
              <FiPlusSquare size={16} />
            </button>
            <button
              type="button"
              onClick={() => onDelete(path)}
              className="flex h-7 w-7 items-center justify-center rounded bg-transparent text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30"
              aria-label="Delete"
              title="Delete"
            >
              <FiTrash2 size={16} />
            </button>
          </>
        )}
      </div>
      {node.children.map((child, index) => (
        <PortRow
          key={child.id || `${node.id}-${index}`}
          node={child}
          path={[...path, index]}
          depth={depth + 1}
          readOnly={readOnly}
          onChangeLabel={onChangeLabel}
          onAddChild={onAddChild}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default function PortTemplate() {
  const [nodes, setNodes] = useState<PortNode[]>(() =>
    reindexTree([createEmptyNode(), createEmptyNode(), createEmptyNode()])
  );
  const [readOnly, setReadOnly] = useState(false);

  const handleAddRoot = () => {
    setNodes((prev) => reindexTree([...prev, createEmptyNode()]));
  };

  const handleChangeLabel = (path: IndexPath, label: string) => {
    setNodes((prev) =>
      reindexTree(
        updateNodeAtPath(prev, path, (node) => ({
          ...node,
          label,
        }))
      )
    );
  };

  const handleAddChild = (path: IndexPath) => {
    setNodes((prev) =>
      reindexTree(
        updateNodeAtPath(prev, path, (node) => ({
          ...node,
          children: [...node.children, createEmptyNode()],
        }))
      )
    );
  };

  const handleDelete = (path: IndexPath) => {
    setNodes((prev) => reindexTree(deleteNodeAtPath(prev, path)));
  };

  return (
    <div className="flex flex-col gap-4 rounded-lg bg-white p-4 shadow-sm dark:bg-zinc-900">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Port Template
        </h2>
        <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
          <span>Read only</span>
          <button
            type="button"
            onClick={() => setReadOnly((v) => !v)}
            className={`relative h-5 w-9 rounded-full border transition-colors ${
              readOnly
                ? "border-blue-500 bg-blue-500"
                : "border-zinc-300 bg-zinc-200"
            }`}
            aria-label="Toggle read-only"
            title="Toggle read-only"
          >
            <span
              className={`absolute top-px h-4 w-4 rounded-full bg-white shadow transition-transform ${
                readOnly ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="mb-3 flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddRoot}
            disabled={readOnly}
            className="flex h-7 w-7 items-center justify-center rounded bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900 disabled:opacity-50 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            aria-label="Add top-level item"
            title="Add top-level item"
          >
            <FiPlusSquare size={16} />
          </button>
          <span className="text-xs text-zinc-500">
            Add top-level ports, then add children at any depth. IDs are
            regenerated automatically as 0, 1, 2 … then 2.1, 2.2 … etc.
          </span>
        </div>

        <div className="relative pl-4">
          {nodes.map((node, index) => (
            <PortRow
              key={node.id || `root-${index}`}
              node={node}
              path={[index]}
              depth={0}
              readOnly={readOnly}
              onChangeLabel={handleChangeLabel}
              onAddChild={handleAddChild}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

