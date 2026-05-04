// import React, { useState, useEffect } from "react";
// import ReactFlow, { Controls, Background } from "reactflow";
// import "reactflow/dist/style.css";
// import dagre from "dagre";
// import { fetchDependencyGraph } from "../services/api";
// import { useFileContext } from '../context/FileContext';
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
// import Button from './ui/Button';
// import Alert from './ui/Alert';
// import * as Icons from './ui/Icons';

// const nodeWidth = 180;
// const nodeHeight = 60;

// // Layout function (Dagre)
// const getLayoutedElements = (nodes, edges) => {
//   const dagreGraph = new dagre.graphlib.Graph();
//   dagreGraph.setDefaultEdgeLabel(() => ({}));

//   dagreGraph.setGraph({
//     rankdir: "TB",
//     nodesep: 80,
//     ranksep: 100,
//   });

//   nodes.forEach((node) => {
//     dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
//   });

//   edges.forEach((edge) => {
//     dagreGraph.setEdge(edge.source, edge.target);
//   });

//   dagre.layout(dagreGraph);

//   return {
//     nodes: nodes.map((node) => {
//       const pos = dagreGraph.node(node.id);
//       return {
//         ...node,
//         position: {
//           x: pos.x - nodeWidth / 2,
//           y: pos.y - nodeHeight / 2,
//         },
//       };
//     }),
//     edges,
//   };
// };

// // Color based on type
// const getNodeStyle = (type) => {
//   switch (type) {
//     case "program":
//       return { background: "#10b981", color: "white" };
//     case "copybook":
//       return { background: "#3b82f6", color: "white" };
//     case "file":
//       return { background: "#f97316", color: "white" };
//     default:
//       return { background: "#64748b", color: "white" };
//   }
// };

// function DependencyGraph() {
//   const { uploadedFilename } = useFileContext();
//   const [nodes, setNodes] = useState([]);
//   const [edges, setEdges] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [fetched, setFetched] = useState(false);
//   const [rawResponse, setRawResponse] = useState(null);

//   useEffect(() => {
//     setNodes([]);
//     setEdges([]);
//     setError("");
//     setFetched(false);
//   }, [uploadedFilename]);

//   const fetchGraph = async () => {
//     if (!uploadedFilename) {
//       setError("No file uploaded.");
//       return;
//     }

//     setLoading(true);
//     setError("");
//     setRawResponse(null);

//     try {
//       const data = await fetchDependencyGraph(uploadedFilename);
//       setRawResponse(data);

//       if (!data.nodes || !data.edges || data.nodes.length === 0) {
//         setError("No dependency graph found.");
//         setFetched(true);
//         return;
//       }

//       const rawNodes = data.nodes.map((n) => ({
//         id: n.id,
//         data: { label: n.id },
//         position: { x: 0, y: 0 },
//         style: {
//           ...getNodeStyle(n.type),
//           borderRadius: "8px",
//           padding: "10px",
//           fontWeight: "bold",
//           fontSize: "12px",
//         },
//       }));

//       const rawEdges = data.edges.map((e, i) => ({
//         id: `e${i}`,
//         source: e.source,
//         target: e.target,
//         label: e.label,
//         type: "smoothstep",
//         animated: true,
//         style: { stroke: "#94a3b8" },
//         labelStyle: { fill: "#475569", fontWeight: 600 },
//       }));

//       const { nodes: layoutedNodes, edges: layoutedEdges } =
//         getLayoutedElements(rawNodes, rawEdges);

//       setNodes(layoutedNodes);
//       setEdges(layoutedEdges);
//       setFetched(true);
//     } catch (err) {
//       console.error("Error:", err);
//       setError(err.message);
//       setNodes([]);
//       setEdges([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Card variant="elevated" className="max-w-6xl mx-auto">
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2 text-lg">
//           <Icons.Network className="w-5 h-5 text-orange-600 dark:text-orange-400" />
//           <span>Dependency Graph</span>
//         </CardTitle>
//         <CardDescription>
//           Visualize component relationships
//         </CardDescription>
//       </CardHeader>

//       <CardContent className="space-y-6">
//         {!uploadedFilename && (
//           <Alert type="warning" title="Upload Required" message="Upload a file to view the dependency graph" />
//         )}

//         {uploadedFilename && (
//           <div className="flex justify-center">
//             <Button
//               onClick={fetchGraph}
//               loading={loading}
//               disabled={loading}
//               variant="primary"
//               size="md"
//             >
//               {loading ? 'Generating...' : 'Generate Graph'}
//             </Button>
//           </div>
//         )}

//         {error && (
//           <Alert type="error" title="Error" message={error} />
//         )}

//         {fetched && nodes.length > 0 && (
//           <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
//             <div style={{ height: "600px" }}>
//               <ReactFlow nodes={nodes} edges={edges} fitView>
//                 <Controls />
//                 <Background gap={12} size={1} />
//               </ReactFlow>
//             </div>
//           </div>
//         )}

//         {fetched && nodes.length === 0 && (
//           <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-12 border border-slate-200 dark:border-slate-700 text-center">
//             <div className="flex justify-center mb-4">
//               <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
//                 <Icons.Network className="w-4 h-4 text-orange-600 dark:text-orange-400" />
//               </div>
//             </div>
//             <p className="text-slate-600 dark:text-slate-400 text-sm">No dependencies found for this file</p>
//           </div>
//         )}

//         {rawResponse && fetched && nodes.length === 0 && (
//           <details className="mt-4">
//             <summary className="cursor-pointer text-xs text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">
//               Debug Data
//             </summary>
//             <pre className="mt-2 p-3 bg-slate-100 dark:bg-slate-800 rounded text-xs overflow-auto max-h-40 text-slate-700 dark:text-slate-300">
//               {JSON.stringify(rawResponse, null, 2)}
//             </pre>
//           </details>
//         )}
//       </CardContent>
//     </Card>
//   );
// }

// export default DependencyGraph;

import React, { useState, useEffect } from "react";
import ReactFlow, { Controls, Background } from "reactflow";
import "reactflow/dist/style.css";
import dagre from "dagre";
import { fetchDependencyGraph } from "../services/api";
import { useFileContext } from '../context/FileContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import Button from './ui/Button';
import Alert from './ui/Alert';
import * as Icons from './ui/Icons';

const nodeWidth = 180;
const nodeHeight = 60;

const getLayoutedElements = (nodes, edges) => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  dagreGraph.setGraph({
    rankdir: "TB",
    nodesep: 80,
    ranksep: 100,
  });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  return {
    nodes: nodes.map((node) => {
      const pos = dagreGraph.node(node.id);
      return {
        ...node,
        position: {
          x: pos.x - nodeWidth / 2,
          y: pos.y - nodeHeight / 2,
        },
      };
    }),
    edges,
  };
};

const getNodeStyle = (type) => {
  switch (type) {
    case "program":
      return { background: "#10b981", color: "white" };
    case "copybook":
      return { background: "#3b82f6", color: "white" };
    case "file":
      return { background: "#f97316", color: "white" };
    default:
      return { background: "#64748b", color: "white" };
  }
};

function DependencyGraph() {
  const { uploadedFilename } = useFileContext();
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fetched, setFetched] = useState(false);
  const [rawResponse, setRawResponse] = useState(null);

  useEffect(() => {
    setNodes([]);
    setEdges([]);
    setError("");
    setFetched(false);
  }, [uploadedFilename]);

  const fetchGraph = async () => {
    if (!uploadedFilename) {
      setError("No file uploaded.");
      return;
    }

    setLoading(true);
    setError("");
    setRawResponse(null);

    try {
      const data = await fetchDependencyGraph(uploadedFilename);
      setRawResponse(data);

      if (!data.nodes || !data.edges || data.nodes.length === 0) {
        setError("No dependency graph found.");
        setFetched(true);
        return;
      }

      const rawNodes = data.nodes.map((n) => ({
        id: n.id,
        data: { label: n.id },
        position: { x: 0, y: 0 },
        style: {
          ...getNodeStyle(n.type),
          borderRadius: "10px",
          padding: "10px",
          fontWeight: "600",
          fontSize: "12px",
        },
      }));

      const rawEdges = data.edges.map((e, i) => ({
        id: `e${i}`,
        source: e.source,
        target: e.target,
        label: e.label,
        type: "smoothstep",
        animated: true,
        style: { stroke: "#94a3b8" },
        labelStyle: { fill: "#475569", fontWeight: 600 },
      }));

      const { nodes: layoutedNodes, edges: layoutedEdges } =
        getLayoutedElements(rawNodes, rawEdges);

      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
      setFetched(true);
    } catch (err) {
      setError(err.message);
      setNodes([]);
      setEdges([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl rounded-2xl">

      {/* Header */}
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-xl font-semibold">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 to-red-500 flex items-center justify-center text-white shadow-md">
            <Icons.Network className="w-5 h-5" />
          </div>
          Dependency Graph
        </CardTitle>

        <CardDescription>
          Visualize relationships between programs, copybooks, and files
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">

        {!uploadedFilename && (
          <Alert
            type="warning"
            title="Upload Required"
            message="Upload a file to generate the dependency graph."
          />
        )}

        {/* Generate Button */}
        {uploadedFilename && (
          <div className="flex justify-center">
            <Button
              onClick={fetchGraph}
              loading={loading}
              disabled={loading}
              className="px-6"
            >
              {loading ? 'Generating Graph...' : 'Generate Dependency Graph'}
            </Button>
          </div>
        )}

        {error && (
          <Alert type="error" title="Error" message={error} />
        )}

        {/* Graph */}
        {fetched && nodes.length > 0 && (
          <div className="rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-700/50 shadow-inner">

            <div className="h-[600px] bg-slate-50 dark:bg-slate-800">
              <ReactFlow nodes={nodes} edges={edges} fitView>
                <Controls />
                <Background gap={16} size={1} />
              </ReactFlow>
            </div>

          </div>
        )}

        {/* Empty State */}
        {fetched && nodes.length === 0 && (
          <div className="text-center py-16 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
                <Icons.Network className="w-6 h-6 text-orange-500" />
              </div>
            </div>
            <p className="text-sm text-slate-500">
              No dependencies found for this file
            </p>
          </div>
        )}

        {/* Debug */}
        {rawResponse && fetched && nodes.length === 0 && (
          <details className="text-xs text-slate-500">
            <summary className="cursor-pointer hover:text-slate-700 dark:hover:text-slate-300">
              Debug Data
            </summary>
            <pre className="mt-2 p-3 bg-slate-100 dark:bg-slate-800 rounded overflow-auto max-h-40">
              {JSON.stringify(rawResponse, null, 2)}
            </pre>
          </details>
        )}

      </CardContent>
    </Card>
  );
}

export default DependencyGraph;