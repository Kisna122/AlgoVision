export const extras = {
  linear: {
    name: "Linear Search",
    desc: "Scan elements from left to right until the target is found.",
    time: "O(n)",
    best: "O(1)",
    average: "O(n)",
    space: "O(1)",
    code: [
      "int search(vector<int>& a, int target) {",
      "  for (int i=0; i<a.size(); i++)",
      "    if (a[i]==target)",
      "      return i;",
      "  return -1;",
      "}",
    ],
  },
  binary: {
    name: "Binary Search",
    desc: "Repeatedly halve a sorted search range. Input is sorted automatically.",
    time: "O(log n)",
    best: "O(1)",
    average: "O(log n)",
    space: "O(1)",
    code: [
      "int search(vector<int>& a, int target) {",
      "  int lo=0, hi=(int)a.size()-1;",
      "  while (lo<=hi) {",
      "    int mid=lo+(hi-lo)/2;",
      "    if (a[mid]==target) return mid;",
      "    if (a[mid]<target) lo=mid+1;",
      "    else hi=mid-1;",
      "  }",
      "  return -1;",
      "}",
    ],
  },
  insert: {
    name: "Array Insertion",
    desc: "Shift elements right and insert at a zero-based index.",
    time: "O(n)",
    best: "O(1)",
    average: "O(n)",
    space: "O(1)",
    code: [
      "void insert(vector<int>& a,int pos,int value) {",
      "  a.push_back(0);",
      "  for(int i=(int)a.size()-1;i>pos;i--)",
      "    a[i]=a[i-1];",
      "  a[pos]=value;",
      "}",
    ],
  },
  delete: {
    name: "Array Deletion",
    desc: "Remove an element by index and shift remaining elements left.",
    time: "O(n)",
    best: "O(1)",
    average: "O(n)",
    space: "O(1)",
    code: [
      "void erase(vector<int>& a,int pos) {",
      "  for(int i=pos;i+1<a.size();i++)",
      "    a[i]=a[i+1];",
      "  a.pop_back();",
      "}",
    ],
  },
  traverse: {
    name: "Array Traversal",
    desc: "Visit every element in index order.",
    time: "O(n)",
    best: "O(n)",
    average: "O(n)",
    space: "O(1)",
    code: [
      "void traverse(vector<int>& a) {",
      "  for(int i=0;i<a.size();i++)",
      '    cout << a[i] << " ";',
      "}",
    ],
  },
};
export function arrayTrace(
  key,
  input,
  { target = 45, pos = 0, value = 42 } = {},
) {
  const a = [...input],
    frames = [],
    fixed = [];
  let comparisons = 0,
    writes = 0,
    focus = [],
    iteration = 0,
    range = null,
    midpoint = null;
  const emit = (message, line = -1, active = []) =>
    frames.push({
      a: [...a],
      message,
      line,
      active,
      fixed: [...fixed],
      comparisons,
      writes,
      swaps: 0,
      focus: [...focus],
      held: null,
      iteration,
      range: range && [...range],
      midpoint,
    });
  if (key === "binary") a.sort((x, y) => x - y);
  emit(
    key === "binary"
      ? "Sorted input ready. Search complexity excludes preprocessing."
      : "Ready.",
  );
  if (key === "linear") {
    for (let i = 0; i < a.length; i++) {
      iteration++;
      comparisons++;
      emit(`Compare a[${i}] = ${a[i]} with ${target}`, 2, [i]);
      if (a[i] === target) {
        fixed.push(i);
        emit(`Found at index ${i}`, 3);
        return frames;
      }
    }
    emit("Target not found.", 4);
  } else if (key === "binary") {
    let lo = 0,
      hi = a.length - 1;
    while (lo <= hi) {
      iteration++;
      range = [lo, hi];
      focus = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
      let mid = lo + Math.floor((hi - lo) / 2);
      midpoint = mid;
      comparisons++;
      emit(
        `Low=${lo}, High=${hi}, Mid=${mid}: compare ${a[mid]} with ${target}`,
        4,
        [mid],
      );
      if (a[mid] === target) {
        fixed.push(mid);
        focus = [];
        emit(`Found at sorted index ${mid}`, 4);
        return frames;
      }
      comparisons++;
      if (a[mid] < target) {
        lo = mid + 1;
        range = [lo, hi];
        emit(`Search right: low=${lo}`, 5, [mid]);
      } else {
        hi = mid - 1;
        range = [lo, hi];
        emit(`Search left: high=${hi}`, 6, [mid]);
      }
    }
    focus = [];
    emit("Target not found.", 8);
  } else if (key === "insert") {
    if (!Number.isInteger(pos) || pos < 0 || pos > a.length)
      throw Error("Invalid insertion index");
    a.push(0);
    emit("Reserve one extra slot.", 1, [a.length - 1]);
    for (let i = a.length - 1; i > pos; i--) {
      iteration++;
      a[i] = a[i - 1];
      writes++;
      emit(`Shift index ${i - 1} to ${i}`, 3, [i - 1, i]);
    }
    a[pos] = value;
    writes++;
    fixed.push(pos);
    emit(`Inserted ${value} at index ${pos}`, 4);
  } else if (key === "delete") {
    if (!Number.isInteger(pos) || pos < 0 || pos >= a.length)
      throw Error("Invalid deletion index");
    const removed = a[pos];
    emit(`Remove ${removed} at index ${pos}`, 1, [pos]);
    for (let i = pos; i < a.length - 1; i++) {
      iteration++;
      a[i] = a[i + 1];
      writes++;
      emit(`Shift index ${i + 1} to ${i}`, 2, [i, i + 1]);
    }
    a.pop();
    emit(`Deleted ${removed}; length is now ${a.length}`, 3);
  } else if (key === "traverse") {
    for (let i = 0; i < a.length; i++) {
      iteration++;
      emit(`Visit index ${i}: ${a[i]}`, 2, [i]);
      fixed.push(i);
    }
    emit("Traversal complete.");
  }
  return frames;
}
