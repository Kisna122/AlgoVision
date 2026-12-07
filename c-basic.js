// C references use fixed storage, explicit shifts, and temporary variables.
const src = {
  bubble: `void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (a[j] > a[j + 1]) {
                int temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
            }
}`,
  selection: `void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int m = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[m]) m = j;
        if (m != i) {
            int temp = a[i];
            a[i] = a[m];
            a[m] = temp;
        }
    }
}`,
  insertion: `void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j]; j--;
        }
        a[j + 1] = key;
    }
}`,
  merge: `void mergeSort(int a[], int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m); mergeSort(a, m + 1, r);
    int t[r - l + 1], i = l, j = m + 1, k = 0;
    while (i <= m && j <= r) {
        if (a[i] <= a[j]) t[k++] = a[i++];
        else t[k++] = a[j++];
    }
    while (i <= m) t[k++] = a[i++];
    while (j <= r) t[k++] = a[j++];
    for (int p = 0; p < k; p++) a[l + p] = t[p];
}`,
  quick: `void quickSort(int a[], int l, int r) {
    if (l >= r) return;
    int pivot = a[r], i = l;
    for (int j = l; j < r; j++) {
        if (a[j] <= pivot) {
            int temp = a[i]; a[i] = a[j]; a[j] = temp; i++;
        }
    }
    int temp = a[i]; a[i] = a[r]; a[r] = temp;
    quickSort(a, l, i - 1); quickSort(a, i + 1, r);
}`,
  linear: `int search(int a[], int n, int target) {
    for (int i = 0; i < n; i++)
        if (a[i] == target)
            return i;
    return -1;
}`,
  binary: `int search(int a[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
  insert: `void insert(int a[], int *n, int capacity, int pos, int value) {
    if (*n == capacity || pos < 0 || pos > *n) return;
    for (int i = *n; i > pos; i--)
        a[i] = a[i - 1];
    a[pos] = value;
    (*n)++;
}`,
  delete: `void erase(int a[], int *n, int pos) {
    if (pos < 0 || pos >= *n) return;
    for (int i = pos; i < *n - 1; i++)
        a[i] = a[i + 1];
    (*n)--;
}`,
  traverse: `void traverse(int a[], int n) {
    for (int i = 0; i < n; i++)
        printf("%d ", a[i]);
}`,
};
export function cReference(k) {
  return {
    code: src[k].split("\n"),
    map: {
      delete: { 1: 1, 2: 3, 3: 4 },
      insert: { 1: 1, 3: 3, 4: 4 },
      bubble: { 1: 1, 3: 3, 4: 5 },
      selection: { 1: 1, 4: 4, 5: 7 },
      insertion: { 1: 1, 2: 2, 3: 3, 4: 4, 6: 6 },
      merge: { 3: 3, 5: 5, 11: 11 },
      quick: { 2: 2, 4: 4, 5: 5, 8: 8 },
      linear: { 2: 2, 3: 3, 4: 4 },
      binary: { 4: 4, 5: 5, 6: 6, 8: 8 },
      traverse: { 2: 2 },
    }[k],
  };
}
export function cFull(k) {
  let initial =
    k === "binary"
      ? "int a[20] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};\n    int n = 10;"
      : "int a[20] = {8, 3, 4, 1};\n    int n = 4;";
  let action = {
    bubble: "bubbleSort(a, n);",
    selection: "selectionSort(a, n);",
    insertion: "insertionSort(a, n);",
    merge: "mergeSort(a, 0, n - 1);",
    quick: "quickSort(a, 0, n - 1);",
    linear: 'printf("%d\\n", search(a, n, 4));',
    binary: 'printf("%d\\n", search(a, n, 23));',
    insert: "insert(a, &n, 20, 1, 7);",
    delete: "erase(a, &n, 1);",
    traverse: "traverse(a, n);",
  }[k];
  return (
    "#include <stdio.h>\n\n" +
    src[k] +
    "\n\nint main(void) {\n    " +
    initial +
    "\n    " +
    action +
    (!["linear", "binary", "traverse"].includes(k)
      ? '\n    for (int i = 0; i < n; i++) printf("%d ", a[i]);'
      : "") +
    "\n    return 0;\n}"
  );
}
export const cRecursive = `#include <stdio.h>
int search(int a[], int key, int low, int high) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (key < a[mid]) return search(a, key, low, mid - 1);
    return search(a, key, mid + 1, high);
}
int main(void) {
    int a[] = {2,5,8,12,16,23,38,56,72,91};
    printf("%d\\n", search(a, 23, 0, 9));
    return 0;
}`;
