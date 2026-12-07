import { arrayExample } from "./manual-array.js";
import { cReference } from "./c-basic.js";
import { algorithms } from "./algorithms.js";
// Each entry maps a simulation event's C++ line to the matching reference line.
const entry = (source, map) => ({ code: source.trim().split("\n"), map });
export const languages = {
  python: {
    bubble: entry(
      `def bubble_sort(a):
    for i in range(len(a)-1):
        for j in range(len(a)-i-1):
            if a[j] > a[j+1]:
                a[j], a[j+1] = a[j+1], a[j]`,
      { 1: 1, 3: 3, 4: 4 },
    ),
    selection: entry(
      `def selection_sort(a):
    for i in range(len(a)-1):
        m = i
        for j in range(i+1,len(a)):
            if a[j] < a[m]: m = j
        if m != i: a[i], a[m] = a[m], a[i]`,
      { 1: 1, 4: 4, 5: 5 },
    ),
    insertion: entry(
      `def insertion_sort(a):
    for i in range(1,len(a)):
        key, j = a[i], i-1
        while j >= 0 and a[j] > key:
            a[j+1] = a[j]; j -= 1
        a[j+1] = key`,
      { 1: 1, 2: 2, 3: 3, 4: 4, 6: 5 },
    ),
    merge: entry(
      `def merge_sort(a,l,r):
    if l >= r: return
    m = (l+r)//2
    merge_sort(a,l,m); merge_sort(a,m+1,r)
    t, i, j = [], l, m+1
    while i <= m and j <= r:
        if a[i] <= a[j]: t.append(a[i]); i += 1
        else: t.append(a[j]); j += 1
    while i <= m: t.append(a[i]); i += 1
    while j <= r: t.append(a[j]); j += 1
    for k,v in enumerate(t): a[l+k] = v`,
      { 3: 3, 5: 5, 11: 10 },
    ),
    quick: entry(
      `def quick_sort(a,l,r):
    if l >= r: return
    pivot, i = a[r], l
    for j in range(l,r):
        if a[j] <= pivot:
            a[i], a[j] = a[j], a[i]; i += 1
    a[i], a[r] = a[r], a[i]
    quick_sort(a,l,i-1); quick_sort(a,i+1,r)`,
      { 2: 2, 4: 4, 5: 5, 8: 6 },
    ),
  },
  js: {
    bubble: entry(
      `function bubbleSort(a) {
  for (let i=0; i<a.length-1; i++)
    for (let j=0; j<a.length-i-1; j++)
      if (a[j]>a[j+1])
        [a[j],a[j+1]]=[a[j+1],a[j]];
}`,
      { 1: 1, 3: 3, 4: 4 },
    ),
    selection: entry(
      `function selectionSort(a) {
  for (let i=0;i<a.length-1;i++) {
    let m=i;
    for (let j=i+1;j<a.length;j++)
      if (a[j]<a[m]) m=j;
    if(m!==i) [a[i],a[m]]=[a[m],a[i]];
  }
}`,
      { 1: 1, 4: 4, 5: 5 },
    ),
    insertion: entry(
      `function insertionSort(a) {
  for(let i=1;i<a.length;i++) {
    let key=a[i],j=i-1;
    while(j>=0 && a[j]>key) {
      a[j+1]=a[j]; j--;
    }
    a[j+1]=key;
  }
}`,
      { 1: 1, 2: 2, 3: 3, 4: 4, 6: 6 },
    ),
    merge: entry(
      `function mergeSort(a,l,r) {
  if(l>=r) return;
  let m=Math.floor((l+r)/2);
  mergeSort(a,l,m); mergeSort(a,m+1,r);
  let t=[], i=l,j=m+1;
  while(i<=m && j<=r) {
    if(a[i]<=a[j]) t.push(a[i++]);
    else t.push(a[j++]);
  }
  while(i<=m) t.push(a[i++]);
  while(j<=r) t.push(a[j++]);
  for(let k=0;k<t.length;k++) a[l+k]=t[k];
}`,
      { 3: 3, 5: 5, 11: 11 },
    ),
    quick: entry(
      `function quickSort(a,l,r) {
  if(l>=r) return;
  let pivot=a[r],i=l;
  for(let j=l;j<r;j++) {
    if(a[j]<=pivot) {
      [a[i],a[j]]=[a[j],a[i]]; i++;
    }
  }
  [a[i],a[r]]=[a[r],a[i]];
  quickSort(a,l,i-1); quickSort(a,i+1,r);
}`,
      { 2: 2, 4: 4, 5: 5, 8: 8 },
    ),
  },
  java: {},
};
for (const [key, a] of Object.entries(algorithms)) {
  let code = a.code.map((x) =>
    x
      .replace("void ", "static void ")
      .replace("vector<int>& a", "int[] a")
      .replaceAll("a.size()", "a.length")
      .replace(
        "vector<int> t; int i=l,j=m+1;",
        "int[] t=new int[r-l+1]; int i=l,j=m+1,p=0;",
      )
      .replace(/t.push_back\((a\[[ij]\+\+\])\)/g, "t[p++]=$1")
      .replace("t.size()", "t.length")
      .replace(
        /swap\(a\[(\w+)\],\s*a\[(\w+(?:\+1)?)\]\);/g,
        (_, i, j) => `swap(a,${i},${j});`,
      ),
  );
  if (code.some((x) => x.includes("swap(")))
    code.push(
      "static void swap(int[] a,int i,int j) {",
      "  int t=a[i]; a[i]=a[j]; a[j]=t;",
      "}",
    );
  languages.java[key] = { code, map: null };
}
export function reference(key, lang) {
  const a = arrayExample(key, lang);
  if (a) return a.reference;
  if (lang === "c") return cReference(key);
  return lang === "cpp"
    ? { code: (algorithms[key] || extras[key]).code, map: null }
    : languages[lang][key];
}

import { extras } from "./arrays.js";
const additional = {
  linear: {
    python: `def search(a,target):\n    for i in range(len(a)):\n        if a[i]==target:\n            return i\n    return -1`,
    js: `function search(a,target) {\n  for(let i=0;i<a.length;i++)\n    if(a[i]===target)\n      return i;\n  return -1;\n}`,
  },
  binary: {
    python: `def search(a,target):\n    lo,hi=0,len(a)-1\n    while lo<=hi:\n        mid=lo+(hi-lo)//2\n        if a[mid]==target: return mid\n        if a[mid]<target: lo=mid+1\n        else: hi=mid-1\n\n    return -1`,
    js: `function search(a,target) {\n  let lo=0,hi=a.length-1;\n  while(lo<=hi) {\n    let mid=lo+Math.floor((hi-lo)/2);\n    if(a[mid]===target) return mid;\n    if(a[mid]<target) lo=mid+1;\n    else hi=mid-1;\n  }\n  return -1;\n}`,
  },
  insert: {
    python: `def insert(a,pos,value):\n    a.append(0)\n    for i in range(len(a)-1,pos,-1):\n        a[i]=a[i-1]\n    a[pos]=value`,
    js: `function insert(a,pos,value) {\n  a.push(0);\n  for(let i=a.length-1;i>pos;i--)\n    a[i]=a[i-1];\n  a[pos]=value;\n}`,
  },
  delete: {
    python: `def erase(a,pos):\n    for i in range(pos,len(a)-1):\n        a[i]=a[i+1]\n    a.pop()`,
    js: `function erase(a,pos) {\n  for(let i=pos;i+1<a.length;i++)\n    a[i]=a[i+1];\n  a.pop();\n}`,
  },
  traverse: {
    python: `def traverse(a):\n    for i in range(len(a)):\n        print(a[i],end=' ')`,
    js: `function traverse(a) {\n  for(let i=0;i<a.length;i++)\n    console.log(a[i]);\n}`,
  },
};
for (const [k, v] of Object.entries(additional)) {
  for (const l of ["python", "js"]) languages[l][k] = entry(v[l], null);
  let source = extras[k].code
    .join("\n")
    .replace("vector<int>& a", "int[] a")
    .replaceAll("a.size()", "a.length")
    .replace("(int)a.length", "a.length");
  if (k === "insert" || k === "delete") {
    source = extras[k].code
      .join("\n")
      .replace("vector<int>& a", "java.util.ArrayList<Integer> a")
      .replace("a.push_back(0)", "a.add(0)")
      .replace("a.pop_back()", "a.remove(a.size()-1)")
      .replace("a[i]=a[i-1]", "a.set(i,a.get(i-1))")
      .replace("a[i]=a[i+1]", "a.set(i,a.get(i+1))")
      .replace("a[pos]=value", "a.set(pos,value)");
  }
  source = source.replace('cout << a[i] << " "', 'System.out.print(a[i]+" ")');
  languages.java[k] = entry("static " + source, null);
}
