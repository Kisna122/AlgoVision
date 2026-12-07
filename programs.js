import { arrayExample } from "./manual-array.js";
import { cFull } from "./c-basic.js";
import { reference } from "./languages.js";
import { algorithms } from "./algorithms.js";
import { extras } from "./arrays.js";
const base = { ...algorithms, ...extras };
export function fullReference(k, l) {
  const manual = arrayExample(k, l);
  if (manual)
    return { code: manual.program.split("\n"), map: manual.reference.map };
  if (l === "c") return { code: cFull(k).split("\n"), map: {} };
  let r = reference(k, l),
    body = r.code.join("\n"),
    sort = k in algorithms,
    search = ["linear", "binary"].includes(k),
    fn = sort
      ? {
          bubble: "bubbleSort",
          selection: "selectionSort",
          insertion: "insertionSort",
          merge: "mergeSort",
          quick: "quickSort",
        }[k]
      : k === "delete"
        ? "erase"
        : search
          ? "search"
          : k;
  let args = search
    ? "a, 4"
    : k === "insert"
      ? "a, 1, 7"
      : k === "delete"
        ? "a, 1"
        : ["merge", "quick"].includes(k)
          ? "a, 0, 3"
          : "a";
  let prefix = "",
    suffix = "";
  if (l === "cpp") {
    prefix =
      "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\n";
    suffix = `\n\nint main() {\n  vector<int> a = {8, 3, 4, 1};\n${k === "binary" ? "  sort(a.begin(), a.end());\n" : ""}  ${search ? 'cout << "Found index: " << ' : ""}${fn}(${args});\n${search || k === "traverse" ? "" : '  for (int x : a) cout << x << " ";\n'}  return 0;\n}`;
  } else if (l === "python") {
    fn = sort
      ? {
          bubble: "bubble_sort",
          selection: "selection_sort",
          insertion: "insertion_sort",
          merge: "merge_sort",
          quick: "quick_sort",
        }[k]
      : fn;
    suffix = `\n\nif __name__ == "__main__":\n    a = [8, 3, 4, 1]\n${k === "binary" ? "    a.sort()\n" : ""}    ${search ? "print(" + fn + "(" + args + "))" : fn + "(" + args + ")"}\n${search || k === "traverse" ? "" : "    print(a)\n"}`;
  } else if (l === "js") {
    suffix = `\n\nconst a = [8, 3, 4, 1];\n${k === "binary" ? "a.sort((x,y) => x-y);\n" : ""}${search ? "console.log(" + fn + "(" + args + "));" : fn + "(" + args + ");"}\n${search || k === "traverse" ? "" : "console.log(a);"}`;
  } else {
    prefix = "import java.util.*;\npublic class Main {\n";
    let dynamic = ["insert", "delete"].includes(k);
    suffix = `\npublic static void main(String[] args) {\n  ${dynamic ? "ArrayList<Integer> a = new ArrayList<>(Arrays.asList(8,3,4,1));" : "int[] a = {8,3,4,1};"}\n${k === "binary" ? "  Arrays.sort(a);\n" : ""}  ${search ? "System.out.println(" + fn + "(" + args + "));" : fn + "(" + args + ");"}\n${search || k === "traverse" ? "" : dynamic ? "  System.out.println(a);\n" : "  System.out.println(Arrays.toString(a));\n"} }\n}`;
    body = body
      .replace(/\bvoid search\(/, "int search(")
      .replace(/a\.size\(\)-1/g, "a.size()-1");
  }
  const offset = prefix.split("\n").length - 1;
  return {
    code: (prefix + body + suffix).split("\n"),
    map: Object.fromEntries(
      r.code.map((_, i) => [i, offset + (r.map?.[i] ?? i)]),
    ),
  };
}
const header =
  "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <queue>\n#include <stack>\n#include <deque>\n#include <limits>\nusing namespace std;\n\n";
function listProgram(k) {
  let doubly = k === "doubly",
    circular = k === "circular";
  return (
    header +
    `struct Node {\n    int data;\n    Node* next;\n${doubly ? "    Node* prev;\n" : ""}    Node(int v) : data(v), next(nullptr)${doubly ? ", prev(nullptr)" : ""} {}\n};\nclass List {\n    Node* head = nullptr;\n    Node* tail = nullptr;\n    int n = 0;\npublic:\n    int size() const { return n; }\n    bool empty() const { return n == 0; }\n    Node* at(int pos) const {\n        if (pos < 0 || pos >= n) return nullptr;\n        Node* p = head;\n        while (pos--) p = p->next;\n        return p;\n    }\n    void insert(int pos, int value) {\n        if (pos < 0 || pos > n) return;\n        Node* p = new Node(value);\n        Node* before = pos == 0 ? nullptr : at(pos-1);\n        Node* after = at(pos);\n        p->next = after;\n        if (before) before->next = p; else head = p;\n${doubly ? "        p->prev = before;\n        if (after) after->prev = p;\n" : ""}        if (pos == n) tail = p;\n        ++n;\n${circular ? "        tail->next = head;\n" : ""}    }\n    void erase(int pos) {\n        Node* p = at(pos);\n        if (!p) return;\n        Node* before = pos == 0 ? nullptr : at(pos-1);\n        Node* after = pos == n-1 ? nullptr : p->next;\n        if (before) before->next = after; else head = after;\n${doubly ? "        if (after) after->prev = before;\n" : ""}        if (pos == n-1) tail = before;\n        delete p; --n;\n${circular ? "        if (tail) tail->next = head;\n" : ""}    }\n    void traverse() const {\n        Node* p = head;\n        for (int i=0; i<n; ++i, p=p->next) cout << p->data << " ";\n        cout << "\\n";\n    }\n${doubly ? '    void backward() const {\n        for (Node* p=tail; p; p=p->prev) cout << p->data << " ";\n        cout << "\\n";\n    }\n' : ""}    int search(int value) const {\n        Node* p=head;\n        for(int i=0;i<n;++i,p=p->next) if(p->data==value) return i;\n        return -1;\n    }\n    void reverseLinks() {\n        if (!head) return;\n        tail->next = nullptr;\n        Node* p = head; Node* before = nullptr;\n        while (p) {\n            Node* after = p->next;\n            p->next = before;\n${doubly ? "            p->prev = after;\n" : ""}            before = p; p = after;\n        }\n        swap(head, tail);\n${circular ? "        tail->next = head;\n" : ""}    }\n    void bubbleSort() {\n        for(int i=0;i<n-1;++i) {\n            Node* p=head;\n            for(int j=0;j<n-i-1;++j,p=p->next)\n                if(p->data>p->next->data) swap(p->data,p->next->data);\n        }\n    }\n    void clear() { while(n) erase(0); }\n    ~List() { clear(); }\n};\nint main() {\n    List list;\n    list.insert(0, 30);\n    list.insert(1, 10);\n    list.insert(1, 20);\n    list.traverse();\n    list.erase(1);\n    cout << "Index: " << list.search(10) << "\\n";\n    list.reverseLinks();\n    list.bubbleSort();\n    list.traverse();\n${doubly ? "    list.backward();\n" : ""}    return 0;\n}`
  );
}
function linearProgram(k) {
  let circular = k === "cqueue",
    stack = k === "stack",
    deque = k === "deque";
  if (circular)
    return (
      header +
      `class CircularQueue {\n    int a[8]{}, front=0, count=0;\npublic:\n    bool empty() const { return count==0; }\n    bool full() const { return count==8; }\n    int size() const { return count; }\n    void enqueue(int x) { if(!full()) { a[(front+count)%8]=x; ++count; } }\n    void dequeue() { if(!empty()) { front=(front+1)%8; --count; } }\n    void peek() const { if(!empty()) cout<<a[front]<<"\\n"; }\n    void traverse() const { for(int i=0;i<count;++i) cout<<a[(front+i)%8]<<" "; cout<<"\\n"; }\n    void clear() { front=0; count=0; }\n};\nint main() { CircularQueue q; q.enqueue(10); q.enqueue(20); q.dequeue(); q.peek(); q.traverse(); }`
    );
  return (
    header +
    `class Structure {\n    deque<int> a;\npublic:\n    bool empty() const { return a.empty(); }\n    int size() const { return a.size(); }\n    void ${stack ? "push" : deque ? "insertRear" : "enqueue"}(int x) { a.push_back(x); }\n    void ${stack ? "pop" : deque ? "removeFront" : "dequeue"}() { if(!empty()) a.${stack ? "pop_back" : "pop_front"}(); }\n${deque ? "    void insertFront(int x) { a.push_front(x); }\n    void removeRear() { if(!empty()) a.pop_back(); }\n" : ""}    void peek() const { if(!empty()) cout<<a.${stack ? "back" : "front"}()<<"\\n"; }\n    void traverse() const { ${stack ? 'for(auto i=a.rbegin();i!=a.rend();++i) cout<<*i<<" ";' : 'for(int x:a) cout<<x<<" ";'} cout<<"\\n"; }\n    void clear() { a.clear(); }\n};\nint main() {\n    Structure s;\n    s.${stack ? "push" : deque ? "insertRear" : "enqueue"}(10);\n    s.${stack ? "push" : deque ? "insertFront" : "enqueue"}(20);\n    s.traverse();\n    s.${stack ? "pop" : deque ? "removeFront" : "dequeue"}();\n    s.peek();\n    return 0;\n}`
  );
}
function graphProgram(k) {
  return (
    header +
    `int main() {\n    const int n=6;\n    vector<vector<pair<int,int>>> g(n);\n    auto edge=[&](int u,int v,int w){g[u].push_back({v,w});g[v].push_back({u,w});};\n    edge(0,1,2); edge(0,2,5); edge(1,3,1); edge(2,4,2); edge(3,5,3); edge(4,5,1);\n${k === "dijkstra" ? `    vector<int> d(n, numeric_limits<int>::max());\n    priority_queue<pair<int,int>,vector<pair<int,int>>,greater<pair<int,int>>> q;\n    d[0]=0; q.push({0,0});\n    while(!q.empty()) {\n        auto [cost,u]=q.top(); q.pop();\n        if(cost!=d[u]) continue;\n        for(auto [v,w]:g[u]) if(cost+w<d[v]) {d[v]=cost+w;q.push({d[v],v});}\n    }\n    for(int x:d) cout<<x<<" ";` : `    vector<bool> seen(n,false);\n    deque<int> q; q.push_back(0);\n    while(!q.empty()) {\n        int u=q.${k === "dfs" ? "back" : "front"}(); q.${k === "dfs" ? "pop_back" : "pop_front"}();\n        if(seen[u]) continue; seen[u]=true; cout<<u<<" ";\n        for(auto [v,w]:g[u]) if(!seen[v]) q.push_back(v);\n    }`}\n    return 0;\n}`
  );
}
const bst =
  header +
  `struct Node { int data; Node *left=nullptr,*right=nullptr; Node(int x):data(x){} };\nNode* insert(Node* p,int x){if(!p)return new Node(x);if(x<p->data)p->left=insert(p->left,x);else p->right=insert(p->right,x);return p;}\nNode* erase(Node* p,int x){if(!p)return p;if(x<p->data)p->left=erase(p->left,x);else if(x>p->data)p->right=erase(p->right,x);else{if(!p->left||!p->right){Node* q=p->left?p->left:p->right;delete p;return q;}Node* q=p->right;while(q->left)q=q->left;p->data=q->data;p->right=erase(p->right,q->data);}return p;}\nvoid inorder(Node* p){if(p){inorder(p->left);cout<<p->data<<" ";inorder(p->right);}}\nvoid preorder(Node* p){if(p){cout<<p->data<<" ";preorder(p->left);preorder(p->right);}}\nvoid postorder(Node* p){if(p){postorder(p->left);postorder(p->right);cout<<p->data<<" ";}}\nvoid clear(Node* p){if(p){clear(p->left);clear(p->right);delete p;}}\nint main(){Node* root=nullptr;for(int x:{8,3,10,1,6})root=insert(root,x);inorder(root);cout<<"\\n";root=erase(root,8);preorder(root);cout<<"\\n";postorder(root);clear(root);}`;
export function advancedProgram(k) {
  return ["singly", "doubly", "circular"].includes(k)
    ? listProgram(k)
    : ["stack", "queue", "deque", "cqueue"].includes(k)
      ? linearProgram(k)
      : k === "bst"
        ? bst
        : ["bfs", "dfs", "dijkstra"].includes(k)
          ? graphProgram(k)
          : null;
}
