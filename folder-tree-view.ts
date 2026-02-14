Here is a complete, reusable TypeScript/React component for a **Local Folder Tree Viewer**.

It uses a recursive component pattern to handle infinite nesting, includes basic SVG icons, and handles expanding/collapsing folders.

```tsx
import React, { useState } from 'react';

// --- Types ---
export type NodeType = 'file' | 'folder';

export interface FileSystemNode {
  id: string;
  name: string;
  type: NodeType;
  children?: FileSystemNode[];
}

interface TreeItemProps {
  node: FileSystemNode;
  level?: number;
  onSelect?: (node: FileSystemNode) => void;
}

// --- Icons (Inline SVGs for portability) ---
const Icons = {
  ChevronRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  ),
  ChevronDown: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
  ),
  Folder: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
  ),
  File: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg>
  ),
};

// --- Recursive Tree Item Component ---
const TreeItem: React.FC<TreeItemProps> = ({ node, level = 0, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
    if (onSelect) onSelect(node);
  };

  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onSelect) onSelect(node);
  };

  // Indent based on depth level
  const paddingLeft = `${level * 1.5}rem`;

  return (
    <div className="select-none text-sm text-gray-700">
      {/* Node Row */}
      <div
        className={`flex items-center py-1.5 px-2 cursor-pointer transition-colors hover:bg-gray-100 rounded-md`}
        style={{ paddingLeft }}
        onClick={node.type === 'folder' ? handleToggle : handleSelect}
      >
        {/* Toggle Icon (Only for folders) */}
        <span className="mr-1 w-4 h-4 flex items-center justify-center text-gray-400">
          {node.type === 'folder' && (
            isOpen ? <Icons.ChevronDown /> : <Icons.ChevronRight />
          )}
        </span>

        {/* Type Icon */}
        <span className="mr-2">
          {node.type === 'folder' ? <Icons.Folder /> : <Icons.File />}
        </span>

        {/* Node Name */}
        <span className="truncate">{node.name}</span>
      </div>

      {/* Recursive Children Rendering */}
      {isOpen && hasChildren && (
        <div className="flex flex-col">
          {node.children!.map((child) => (
            <TreeItem 
              key={child.id} 
              node={child} 
              level={level + 1} 
              onSelect={onSelect} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

// --- Main Container Component ---
const FileExplorer = () => {
  const [selectedFile, setSelectedFile] = useState<FileSystemNode | null>(null);

  const handleSelect = (node: FileSystemNode) => {
    setSelectedFile(node);
  };

  return (
    <div className="w-full max-w-sm border border-gray-200 rounded-lg shadow-sm bg-white overflow-hidden">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-semibold text-gray-700">Project Explorer</h3>
        <span className="text-xs text-gray-500">Local</span>
      </div>
      
      <div className="p-2 h-80 overflow-y-auto">
        {mockFileSystem.map((node) => (
          <TreeItem key={node.id} node={node} onSelect={handleSelect} />
        ))}
      </div>

      <div className="px-4 py-2 bg-gray-50 border-t border-gray-200 text-xs text-gray-500">
        Selected: <span className="font-medium text-gray-800">{selectedFile ? selectedFile.name : 'None'}</span>
      </div>
    </div>
  );
};

// --- Mock Data ---
const mockFileSystem: FileSystemNode[] = [
  {
    id: '1',
    name: 'src',
    type: 'folder',
    children: [
      {
        id: '2',
        name: 'components',
        type: 'folder',
        children: [
          { id: '3', name: 'Button.tsx', type: 'file' },
          { id: '4', name: 'Header.tsx', type: 'file' },
        ],
      },
      {
        id: '5',
        name: 'utils',
        type: 'folder',
        children: [
          { id: '6', name: 'helpers.ts', type: 'file' },
        ],
      },
      { id: '7', name: 'App.tsx', type: 'file' },
      { id: '8', name: 'index.css', type: 'file' },
    ],
  },
  {
    id: '9',
    name: 'public',
    type: 'folder',
    children: [
      { id: '10', name: 'favicon.ico', type: 'file' },
      { id: '11', name: 'index.html', type: 'file' },
    ],
  },
  { id: '12', name: 'package.json', type: 'file' },
  { id: '13', name: 'tsconfig.json', type: 'file' },
  { id: '14', name: 'README.md', type: 'file' },
];

export default FileExplorer;
```
