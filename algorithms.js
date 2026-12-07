export const algorithms = {
  bubble: {
    name: "Bubble Sort",
    desc: "Compare adjacent elements and swap them when out of order.",
    time: "O(n²)",
    space: "O(1)",
    code: [
      "void bubbleSort(vector<int>& a) {",
      "  for (int i=0; i<a.size()-1; i++)",
      "    for (int j=0; j<a.size()-i-1; j++)",
      "      if (a[j] > a[j+1])",
      "        swap(a[j], a[j+1]);",
      "}",
    ],
  },
  selection: {
    name: "Selection Sort",
    desc: "Find the minimum in the unsorted portion and place it next.",
    time: "O(n²)",
    space: "O(1)",
    code: [
      "void selectionSort(vector<int>& a) {",
      "  for (int i=0; i<a.size()-1; i++) {",
      "    int m=i;",
      "    for (int j=i+1; j<a.size(); j++)",
      "      if (a[j] < a[m]) m=j;",
      "    if (m!=i) swap(a[i], a[m]);",
      "  }",
      "}",
    ],
  },
  insertion: {
    name: "Insertion Sort",
    desc: "Insert each element into its correct position in the sorted prefix.",
    time: "O(n²)",
    space: "O(1)",
    code: [
      "void insertionSort(vector<int>& a) {",
      "  for (int i=1; i<a.size(); i++) {",
      "    int key=a[i], j=i-1;",
      "    while (j>=0 && a[j]>key) {",
      "      a[j+1]=a[j]; j--;",
      "    }",
      "    a[j+1]=key;",
      "  }",
      "}",
    ],
  },
  merge: {
    name: "Merge Sort",
    desc: "Divide the array into halves, then merge sorted portions.",
    time: "O(n log n)",
    space: "O(n)",
    code: [
      "void mergeSort(vector<int>& a,int l,int r) {",
      "  if (l>=r) return;",
      "  int m=(l+r)/2;",
      "  mergeSort(a,l,m); mergeSort(a,m+1,r);",
      "  vector<int> t; int i=l,j=m+1;",
      "  while(i<=m && j<=r) {",
      "    if(a[i]<=a[j]) t.push_back(a[i++]);",
      "    else t.push_back(a[j++]);",
      "  }",
      "  while(i<=m) t.push_back(a[i++]);",
      "  while(j<=r) t.push_back(a[j++]);",
      "  for(int k=0;k<t.size();k++) a[l+k]=t[k];",
      "}",
    ],
  },
  quick: {
    name: "Quick Sort",
    desc: "Partition around a pivot and recursively sort the partitions.",
    time: "O(n²)",
    space: "O(n)",
    code: [
      "void quickSort(vector<int>& a,int l,int r) {",
      "  if(l>=r) return;",
      "  int pivot=a[r], i=l;",
      "  for(int j=l;j<r;j++) {",
      "    if(a[j]<=pivot) {",
      "      swap(a[i],a[j]); i++;",
      "    }",
      "  }",
      "  swap(a[i],a[r]);",
      "  quickSort(a,l,i-1); quickSort(a,i+1,r);",
      "}",
    ],
  },
};
export function trace(key, input) {
  const a = [...input],
    frames = [],
    fixed = new Set();
  let comparisons = 0,
    swaps = 0,
    writes = 0,
    focus = [],
    held = null,
    iteration = 0,
    phase = "Ready",
    range = null;
  const emit = (message, line = -1, active = []) =>
    frames.push({
      a: [...a],
      message,
      line,
      active: [...active],
      fixed: [...fixed],
      comparisons,
      swaps,
      writes,
      focus: [...focus],
      held,
      iteration,
      phase,
      range: range && [...range],
    });
  const compare = (i, j, line, msg) => {
    comparisons++;
    emit(msg ?? `Compare ${a[i]} and ${a[j]}`, line, [i, j]);
  };
  const swap = (i, j, line) => {
    if (i !== j) {
      [a[i], a[j]] = [a[j], a[i]];
      swaps++;
      writes += 2;
    }
    emit(
      i === j ? "Element stays in place" : `Swap positions ${i} and ${j}`,
      line,
      [i, j],
    );
  };
  const write = (i, v, line) => {
    a[i] = v;
    writes++;
    emit(`Write ${v} at index ${i}`, line, [i]);
  };
  emit("Ready to sort.");
  const n = a.length;
  if (key === "bubble") {
    for (let i = 0; i < n - 1; i++) {
      iteration = i + 1;
      phase = "Pass";
      for (let j = 0; j < n - i - 1; j++) {
        compare(j, j + 1, 3);
        if (a[j] > a[j + 1]) swap(j, j + 1, 4);
      }
      fixed.add(n - i - 1);
      emit(`Pass ${i + 1} complete`, 1);
    }
  }
  if (key === "selection") {
    for (let i = 0; i < n - 1; i++) {
      iteration = i + 1;
      phase = "Pass";
      let m = i;
      for (let j = i + 1; j < n; j++) {
        compare(j, m, 4);
        if (a[j] < a[m]) m = j;
      }
      if (m !== i) swap(i, m, 5);
      fixed.add(i);
      emit(`Position ${i} finalized`, 1);
    }
  }
  if (key === "insertion") {
    for (let i = 1; i < n; i++) {
      iteration = i;
      phase = "Pass";
      let v = a[i],
        j = i - 1;
      held = v;
      focus = [i];
      emit(`Hold key ${v}`, 2, [i]);
      while (j >= 0) {
        comparisons++;
        emit(`Compare ${a[j]} with key ${v}`, 3, [j]);
        if (a[j] <= v) break;
        write(j + 1, a[j], 4);
        j--;
        focus = [j + 1];
      }
      write(j + 1, v, 6);
      focus = [];
      held = null;
      emit(`Prefix through index ${i} is sorted`, 1);
    }
  }
  if (key === "merge") {
    const sort = (l, r) => {
      if (l >= r) return;
      let m = Math.floor((l + r) / 2);
      phase = "Divide";
      range = [l, r];
      focus = Array.from({ length: r - l + 1 }, (_, k) => l + k);
      emit(`Divide range ${l}–${r}`, 3);
      sort(l, m);
      sort(m + 1, r);
      focus = Array.from({ length: r - l + 1 }, (_, k) => l + k);
      iteration++;
      phase = "Merge";
      range = [l, r];
      let i = l,
        j = m + 1,
        t = [];
      while (i <= m && j <= r) {
        compare(i, j, 5);
        if (a[i] <= a[j]) t.push(a[i++]);
        else t.push(a[j++]);
      }
      while (i <= m) t.push(a[i++]);
      while (j <= r) t.push(a[j++]);
      t.forEach((v, k) => write(l + k, v, 11));
    };
    sort(0, n - 1);
  }
  if (key === "quick") {
    const sort = (l, r) => {
      if (l > r) return;
      if (l === r) {
        fixed.add(l);
        return;
      }
      iteration++;
      phase = "Partition";
      range = [l, r];
      let p = a[r],
        i = l;
      focus = [r];
      held = p;
      emit(`Pivot: ${p}`, 2, [r]);
      for (let j = l; j < r; j++) {
        compare(j, r, 4);
        if (a[j] <= p) {
          swap(i, j, 5);
          i++;
        }
      }
      swap(i, r, 8);
      fixed.add(i);
      focus = [i];
      emit(`Pivot finalized at ${i}`, 8, [i]);
      sort(l, i - 1);
      sort(i + 1, r);
    };
    sort(0, n - 1);
  }
  for (let i = 0; i < n; i++) fixed.add(i);
  focus = [];
  held = null;
  phase = "Complete";
  range = null;
  emit("Sorting complete!");
  return frames;
}
