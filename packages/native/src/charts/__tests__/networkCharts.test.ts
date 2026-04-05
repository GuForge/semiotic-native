import { describe, it, expect } from "vitest"
import { buildForceDirectedGraphFrameProps } from "../network/ForceDirectedGraph"
import { buildSankeyDiagramFrameProps } from "../network/SankeyDiagram"
import { buildChordDiagramFrameProps } from "../network/ChordDiagram"
import { buildTreeDiagramFrameProps } from "../network/TreeDiagram"
import { buildTreemapFrameProps } from "../network/Treemap"
import { buildCirclePackFrameProps } from "../network/CirclePack"
import { buildOrbitDiagramFrameProps } from "../network/OrbitDiagram"

const sampleNodes = [
  { id: "A", weight: 10 },
  { id: "B", weight: 20 },
  { id: "C", weight: 30 },
]

const sampleEdges = [
  { source: "A", target: "B", value: 5 },
  { source: "B", target: "C", value: 8 },
]

const sampleTree = {
  name: "root",
  children: [
    { name: "child1", value: 10 },
    { name: "child2", value: 20, children: [{ name: "grandchild", value: 5 }] },
  ],
}

describe("ForceDirectedGraph config transform", () => {
  it("sets chartType to force", () => {
    const result = buildForceDirectedGraphFrameProps({
      nodes: sampleNodes,
      edges: sampleEdges,
    })
    expect(result.chartType).toBe("force")
  })

  it("applies default dimensions", () => {
    const result = buildForceDirectedGraphFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("applies default accessors", () => {
    const result = buildForceDirectedGraphFrameProps({
      nodes: sampleNodes,
      edges: sampleEdges,
    })
    expect(result.nodeIDAccessor).toBe("id")
    expect(result.sourceAccessor).toBe("source")
    expect(result.targetAccessor).toBe("target")
  })

  it("passes through nodes and edges", () => {
    const result = buildForceDirectedGraphFrameProps({
      nodes: sampleNodes,
      edges: sampleEdges,
    })
    expect(result.nodes).toBe(sampleNodes)
    expect(result.edges).toBe(sampleEdges)
  })

  it("defaults showLabels to false", () => {
    const result = buildForceDirectedGraphFrameProps({})
    expect(result.showLabels).toBe(false)
  })

  it("passes through custom accessors", () => {
    const result = buildForceDirectedGraphFrameProps({
      nodeIDAccessor: "name",
      sourceAccessor: "from",
      targetAccessor: "to",
    })
    expect(result.nodeIDAccessor).toBe("name")
    expect(result.sourceAccessor).toBe("from")
    expect(result.targetAccessor).toBe("to")
  })

  it("passes through colorBy", () => {
    const result = buildForceDirectedGraphFrameProps({
      colorBy: "group",
    })
    expect(result.colorBy).toBe("group")
  })
})

describe("SankeyDiagram config transform", () => {
  it("sets chartType to sankey", () => {
    const result = buildSankeyDiagramFrameProps({
      edges: sampleEdges,
    })
    expect(result.chartType).toBe("sankey")
  })

  it("applies default dimensions", () => {
    const result = buildSankeyDiagramFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("applies default accessors", () => {
    const result = buildSankeyDiagramFrameProps({
      edges: sampleEdges,
    })
    expect(result.nodeIDAccessor).toBe("id")
    expect(result.sourceAccessor).toBe("source")
    expect(result.targetAccessor).toBe("target")
  })

  it("defaults showLabels to true", () => {
    const result = buildSankeyDiagramFrameProps({})
    expect(result.showLabels).toBe(true)
  })

  it("passes through edges and nodes", () => {
    const result = buildSankeyDiagramFrameProps({
      edges: sampleEdges,
      nodes: sampleNodes,
    })
    expect(result.edges).toBe(sampleEdges)
    expect(result.nodes).toBe(sampleNodes)
  })
})

describe("ChordDiagram config transform", () => {
  it("sets chartType to chord", () => {
    const result = buildChordDiagramFrameProps({
      edges: sampleEdges,
    })
    expect(result.chartType).toBe("chord")
  })

  it("applies default dimensions", () => {
    const result = buildChordDiagramFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("applies default nodeIDAccessor", () => {
    const result = buildChordDiagramFrameProps({})
    expect(result.nodeIDAccessor).toBe("id")
  })

  it("defaults showLabels to true", () => {
    const result = buildChordDiagramFrameProps({})
    expect(result.showLabels).toBe(true)
  })

  it("passes through nodes and edges", () => {
    const result = buildChordDiagramFrameProps({
      edges: sampleEdges,
      nodes: sampleNodes,
    })
    expect(result.edges).toBe(sampleEdges)
    expect(result.nodes).toBe(sampleNodes)
  })
})

describe("TreeDiagram config transform", () => {
  it("sets chartType to tree", () => {
    const result = buildTreeDiagramFrameProps({ data: sampleTree })
    expect(result.chartType).toBe("tree")
  })

  it("applies default dimensions", () => {
    const result = buildTreeDiagramFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("passes through data (tree root)", () => {
    const result = buildTreeDiagramFrameProps({ data: sampleTree })
    expect(result.data).toBe(sampleTree)
  })

  it("defaults showLabels to true", () => {
    const result = buildTreeDiagramFrameProps({})
    expect(result.showLabels).toBe(true)
  })

  it("passes through colorBy", () => {
    const result = buildTreeDiagramFrameProps({ colorBy: "type" })
    expect(result.colorBy).toBe("type")
  })

  it("does not set nodes or edges", () => {
    const result = buildTreeDiagramFrameProps({ data: sampleTree })
    expect(result.nodes).toBeUndefined()
    expect(result.edges).toBeUndefined()
  })
})

describe("Treemap config transform", () => {
  it("sets chartType to treemap", () => {
    const result = buildTreemapFrameProps({ data: sampleTree })
    expect(result.chartType).toBe("treemap")
  })

  it("applies default dimensions", () => {
    const result = buildTreemapFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("passes through data (hierarchy root)", () => {
    const result = buildTreemapFrameProps({ data: sampleTree })
    expect(result.data).toBe(sampleTree)
  })

  it("defaults showLabels to true", () => {
    const result = buildTreemapFrameProps({})
    expect(result.showLabels).toBe(true)
  })

  it("passes through colorBy", () => {
    const result = buildTreemapFrameProps({ colorBy: "category" })
    expect(result.colorBy).toBe("category")
  })
})

describe("CirclePack config transform", () => {
  it("sets chartType to circlepack", () => {
    const result = buildCirclePackFrameProps({ data: sampleTree })
    expect(result.chartType).toBe("circlepack")
  })

  it("applies default dimensions", () => {
    const result = buildCirclePackFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("passes through data (hierarchy root)", () => {
    const result = buildCirclePackFrameProps({ data: sampleTree })
    expect(result.data).toBe(sampleTree)
  })

  it("defaults showLabels to false", () => {
    const result = buildCirclePackFrameProps({})
    expect(result.showLabels).toBe(false)
  })

  it("passes through colorBy", () => {
    const result = buildCirclePackFrameProps({ colorBy: "depth" })
    expect(result.colorBy).toBe("depth")
  })
})

describe("OrbitDiagram config transform", () => {
  it("sets chartType to orbit", () => {
    const result = buildOrbitDiagramFrameProps({ data: sampleTree })
    expect(result.chartType).toBe("orbit")
  })

  it("applies default dimensions", () => {
    const result = buildOrbitDiagramFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("passes through data (hierarchy root)", () => {
    const result = buildOrbitDiagramFrameProps({ data: sampleTree })
    expect(result.data).toBe(sampleTree)
  })

  it("defaults nodeIDAccessor to id", () => {
    const result = buildOrbitDiagramFrameProps({})
    expect(result.nodeIDAccessor).toBe("id")
  })

  it("defaults showLabels to true", () => {
    const result = buildOrbitDiagramFrameProps({})
    expect(result.showLabels).toBe(true)
  })

  it("passes through custom nodeIdAccessor", () => {
    const result = buildOrbitDiagramFrameProps({ nodeIdAccessor: "name" })
    expect(result.nodeIDAccessor).toBe("name")
  })

  it("maps nodeRadius to nodeSize", () => {
    const result = buildOrbitDiagramFrameProps({ nodeRadius: 8 })
    expect(result.nodeSize).toBe(8)
  })

  it("passes through colorBy", () => {
    const result = buildOrbitDiagramFrameProps({ colorBy: "level" })
    expect(result.colorBy).toBe("level")
  })
})
