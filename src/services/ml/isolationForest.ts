import { IsolationTree } from '../../types/ml';

/**
 * Deterministic Mulberry32 Pseudo-Random Number Generator
 */
export class SeededRandom {
  private state: number;

  constructor(seed: number = 42) {
    this.state = seed >>> 0;
  }

  public next(): number {
    let t = (this.state += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  public nextRange(min: number, max: number): number {
    return min + this.next() * (max - min);
  }

  public nextInt(min: number, max: number): number {
    return Math.floor(this.nextRange(min, max));
  }
}

/**
 * Calculates average path length c(n) of unsuccessful search in Binary Search Tree
 */
export function calculateAveragePathLength(n: number): number {
  if (n <= 1) return 1;
  if (n === 2) return 1;
  const eulerMascheroni = 0.5772156649;
  return 2 * (Math.log(n - 1) + eulerMascheroni) - (2 * (n - 1)) / n;
}

/**
 * Pure TypeScript Isolation Forest Model
 */
export class IsolationForest {
  private numTrees: number;
  private subSampleSize: number;
  private maxDepth: number;
  private trees: IsolationTree[] = [];
  private rng: SeededRandom;
  private actualSubsampleSize: number = 32;

  constructor(options?: { numTrees?: number; subSampleSize?: number; seed?: number }) {
    this.numTrees = options?.numTrees ?? 100;
    this.subSampleSize = options?.subSampleSize ?? 32;
    this.maxDepth = Math.ceil(Math.log2(this.subSampleSize));
    this.rng = new SeededRandom(options?.seed ?? 2024);
  }

  /**
   * Fits isolation forest on training matrix X [nSamples, nFeatures]
   */
  public fit(X: number[][]): this {
    if (X.length === 0) return this;
    const n = X.length;
    this.actualSubsampleSize = Math.min(this.subSampleSize, n);
    this.maxDepth = Math.max(3, Math.ceil(Math.log2(this.actualSubsampleSize)));
    this.trees = [];

    for (let i = 0; i < this.numTrees; i++) {
      const sampleSize = this.actualSubsampleSize;
      const subSample: number[][] = [];
      const indices = new Set<number>();

      while (indices.size < sampleSize) {
        const idx = this.rng.nextInt(0, n);
        if (!indices.has(idx)) {
          indices.add(idx);
          subSample.push(X[idx]);
        }
      }

      const tree = this.buildITree(subSample, 0, this.maxDepth);
      this.trees.push(tree);
    }

    return this;
  }

  /**
   * Recursively builds an Isolation Tree
   */
  private buildITree(X: number[][], currentDepth: number, maxDepth: number): IsolationTree {
    if (currentDepth >= maxDepth || X.length <= 1) {
      return { isLeaf: true, size: X.length };
    }

    const numFeatures = X[0].length;
    const validFeatures: number[] = [];
    for (let f = 0; f < numFeatures; f++) {
      let min = X[0][f];
      let max = X[0][f];
      for (let i = 1; i < X.length; i++) {
        if (X[i][f] < min) min = X[i][f];
        if (X[i][f] > max) max = X[i][f];
      }
      if (max > min) {
        validFeatures.push(f);
      }
    }

    if (validFeatures.length === 0) {
      return { isLeaf: true, size: X.length };
    }

    const splitFeature = validFeatures[this.rng.nextInt(0, validFeatures.length)];
    
    let min = X[0][splitFeature];
    let max = X[0][splitFeature];
    for (let i = 1; i < X.length; i++) {
      if (X[i][splitFeature] < min) min = X[i][splitFeature];
      if (X[i][splitFeature] > max) max = X[i][splitFeature];
    }

    const splitValue = this.rng.nextRange(min, max);

    const leftX: number[][] = [];
    const rightX: number[][] = [];
    for (const row of X) {
      if (row[splitFeature] < splitValue) {
        leftX.push(row);
      } else {
        rightX.push(row);
      }
    }

    return {
      isLeaf: false,
      size: X.length,
      splitFeature,
      splitValue,
      left: this.buildITree(leftX, currentDepth + 1, maxDepth),
      right: this.buildITree(rightX, currentDepth + 1, maxDepth),
    };
  }

  /**
   * Computes path length for sample x in a given tree
   */
  private pathLength(x: number[], tree: IsolationTree, currentPath: number): number {
    if (tree.isLeaf || tree.splitFeature === undefined || tree.splitValue === undefined) {
      return currentPath + calculateAveragePathLength(tree.size);
    }

    if (x[tree.splitFeature] < tree.splitValue) {
      return tree.left ? this.pathLength(x, tree.left, currentPath + 1) : currentPath + 1;
    } else {
      return tree.right ? this.pathLength(x, tree.right, currentPath + 1) : currentPath + 1;
    }
  }

  /**
   * Predicts raw anomaly score for a single sample x
   */
  public predictAnomalyScore(x: number[]): number {
    if (this.trees.length === 0) return 0.5;

    let totalPathLength = 0;
    for (const tree of this.trees) {
      totalPathLength += this.pathLength(x, tree, 0);
    }
    const avgPathLength = totalPathLength / this.trees.length;
    const cN = calculateAveragePathLength(this.actualSubsampleSize);

    if (cN <= 0) return 0.5;

    // Standard formula: score = 2^(- avgPathLength / cN)
    const score = Math.pow(2, -(avgPathLength / cN));
    return parseFloat(Math.max(0.0, Math.min(1.0, score)).toFixed(4));
  }

  /**
   * Computes feature attribution weights by tracking path shortening per feature
   */
  public explainAttribution(x: number[]): number[] {
    const numFeatures = x.length;
    const featureSplits: number[] = new Array(numFeatures).fill(0);

    const traverse = (node: IsolationTree, depth: number) => {
      if (node.isLeaf || node.splitFeature === undefined || node.splitValue === undefined) return;
      
      const weight = 1 / Math.max(1, depth + 1);
      featureSplits[node.splitFeature] += weight;

      if (x[node.splitFeature] < node.splitValue) {
        if (node.left) traverse(node.left, depth + 1);
      } else {
        if (node.right) traverse(node.right, depth + 1);
      }
    };

    for (const tree of this.trees) {
      traverse(tree, 0);
    }

    const totalWeight = featureSplits.reduce((s, w) => s + w, 0);
    if (totalWeight === 0) return new Array(numFeatures).fill(1 / numFeatures);

    return featureSplits.map((w) => parseFloat((w / totalWeight).toFixed(4)));
  }
}
