var validPath = function (n, edges, source, destination) {
  if (source === destination) return true;

  const graph = new Map();

  // Create the Graph.
  for (const [u, v] of edges) {
    if (!graph.has(u)) graph.set(u, []);
    if (!graph.has(v)) graph.set(v, []);

    graph.get(u).push(v);
    graph.get(v).push(u); // Since it's bidirectional, next vertex will also receive the actual one.
  }

  // Initialize the stack for DFS, or queue for BFS.
  const stack = [source];
  const visited = new Set();
  visited.add(source);

  // Do the Search.
  while (stack.length > 0) {
    const actual = stack.pop();

    // If the actual vertex is the destination, then we've found a path.
    if (actual === destination) return true;

    // Else, create a neighbors list.
    const neighbors = graph.get(actual) || []; // If there's no node in the graph, it'll receive an empty list.

    // If a neighbor hasn't been visited, add it to the visited list and update the stack.
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        stack.push(neighbor);
      }
    }
  }

  return false;
};

const result = validPath(
  (n = 6),
  (edges = [
    [4, 3],
    [1, 4],
    [4, 8],
    [1, 7],
    [6, 4],
    [4, 2],
    [7, 4],
    [4, 0],
    [0, 9],
    [5, 4],
  ]),
  (source = 5),
  (destination = 9),
);

console.log(result);
