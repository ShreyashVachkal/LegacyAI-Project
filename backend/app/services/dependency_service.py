import networkx as nx

def build_dependency_graph(main_program, dependencies):
    G = nx.DiGraph()

    G.add_node(main_program, type="program")

    # Program calls
    for prog in dependencies["program_calls"]:
        G.add_node(prog, type="program")
        G.add_edge(main_program, prog, label="CALLS")

    # Copybooks
    for copy in dependencies["copybooks"]:
        G.add_node(copy, type="copybook")
        G.add_edge(main_program, copy, label="USES")

    # Files
    for file_name, file_path in dependencies["files"]:
        G.add_node(file_name, type="file")
        G.add_edge(main_program, file_name, label="FILE")

    return G


def graph_to_json(G):
    nodes = []
    edges = []

    for node, data in G.nodes(data=True):
        nodes.append({
            "id": node,
            "type": data.get("type", "unknown")
        })

    for u, v, data in G.edges(data=True):
        edges.append({
            "source": u,
            "target": v,
            "label": data.get("label", "")
        })

    return {
        "nodes": nodes,
        "edges": edges
    }