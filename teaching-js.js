// Standalone examples for learners, independent of animation frames.
export const teaching = {
  infix: [
    `function infixToPostfix(expression) {
    const precedence = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
    const stack = [];
    const output = [];
    const tokens = expression.match(/\\d+|[A-Za-z]+|[+*/^()-]/g) || [];
    if (tokens.join('') !== expression.replace(/\\s/g, '') || !tokens.length)
        throw Error('Invalid expression');
    let needOperand = true;
    for (const token of tokens) {
        if (/^[A-Za-z0-9]/.test(token)) {
            if (!needOperand) throw Error('Missing operator');
            output.push(token);
            needOperand = false;
        } else if (token === '(') {
            if (!needOperand) throw Error('Missing operator');
            stack.push(token);
        } else if (token === ')') {
            if (needOperand) throw Error('Missing operand');
            while (stack.length && stack.at(-1) !== '(') {
                output.push(stack.pop());
            }
            if (!stack.length) throw Error('Unmatched parenthesis');
            stack.pop();
        } else {
            if (needOperand) throw Error('Missing operand');
            while (stack.length && precedence[stack.at(-1)] &&
                   (precedence[stack.at(-1)] > precedence[token] ||
                   (precedence[stack.at(-1)] === precedence[token] && token !== '^'))) {
                output.push(stack.pop());
            }
            stack.push(token);
            needOperand = true;
        }
    }
    if (needOperand) throw Error('Missing operand');
    while (stack.length) {
        const operator = stack.pop();
        if (operator === '(') throw Error('Unmatched parenthesis');
        output.push(operator);
    }
    return output.join(' ');
}`,
    `console.log(infixToPostfix('(A/(B-C)*D+E)'));`,
  ],
  postfix: [
    `function evaluatePostfix(expression) {
    const stack = [];
    for (const token of expression.trim().split(/\\s+/)) {
        if (/^[-+]?\\d+(\\.\\d+)?$/.test(token)) {
            stack.push(Number(token));
            continue;
        }
        if (stack.length < 2) throw Error('Missing operands');
        const b = stack.pop();
        const a = stack.pop();
        let result;
        switch (token) {
            case '+': result = a + b; break;
            case '-': result = a - b; break;
            case '*': result = a * b; break;
            case '/':
                if (b === 0) throw Error('Division by zero');
                result = a / b;
                break;
            case '^': result = a ** b; break;
            default: throw Error('Invalid operator');
        }
        if (!Number.isFinite(result)) throw Error('Invalid result');
        stack.push(result);
    }
    if (stack.length !== 1) throw Error('Invalid expression');
    return stack[0];
}`,
    `console.log(evaluatePostfix('8 3 - 2 *'));`,
  ],
  priority: [
    `function removeMin(queue) {
    if (queue.length === 0) throw Error('Queue is empty');
    let best = 0;
    for (let i = 1; i < queue.length; i++) {
        if (queue[i].priority < queue[best].priority) {
            best = i;
        }
    }
    const value = queue[best].value;
    for (let i = best; i < queue.length - 1; i++) {
        queue[i] = queue[i + 1];
    }
    queue.length--;
    return value;
}`,
    `const queue = [
    { value: 10, priority: 3 },
    { value: 20, priority: 1 },
    { value: 30, priority: 2 },
    { value: 40, priority: 1 }
];
while (queue.length) console.log(removeMin(queue));`,
  ],
  recursion: [
    `function factorial(n) {
    if (!Number.isInteger(n) || n < 0 || n > 12)
        throw Error('Enter an integer from 0 to 12');
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`,
    `console.log(factorial(5));`,
  ],
  hashing: [
    `function insert(table, key) {
    const size = table.length;
    let index = ((key % size) + size) % size;
    for (let probes = 0; probes < size; probes++) {
        if (table[index] === null) {
            table[index] = key;
            return index;
        }
        index = (index + 1) % size;
    }
    return -1;
}`,
    `const table = Array(11).fill(null);
for (const key of [12, 23, 34, 5]) {
    console.log(insert(table, key));
}
console.log(table);`,
  ],
  knapsack: [
    `function knapsack(weights, values, capacity) {
    const dp = Array(capacity + 1).fill(0);
    for (let i = 0; i < weights.length; i++) {
        for (let c = capacity; c >= weights[i]; c--) {
            const take = dp[c - weights[i]] + values[i];
            if (take > dp[c]) dp[c] = take;
        }
    }
    return dp[capacity];
}`,
    `console.log(knapsack([2, 3, 4], [4, 5, 7], 7));`,
  ],
  queens: [
    `function solve(row, n, board) {
    if (row === n) return true;
    for (let col = 0; col < n; col++) {
        let safe = true;
        for (let r = 0; r < row; r++) {
            if (board[r] === col || Math.abs(board[r] - col) === row - r) {
                safe = false;
                break;
            }
        }
        if (safe) {
            board[row] = col;
            if (solve(row + 1, n, board)) return true;
            board[row] = -1;
        }
    }
    return false;
}`,
    `const board = Array(4).fill(-1);
console.log(solve(0, 4, board) ? board : 'No solution');`,
  ],
};
const insert = `function insert(list, value, index) {
    if (index < 0 || index > list.size || !Number.isInteger(index))
        throw Error('Invalid index');
    const node = { value, next: null, prev: null };
    if (list.size === 0) {
        node.next = node.prev = node;
        list.head = list.tail = node;
    } else {
        let after = list.head;
        for (let i = 0; i < index; i++) after = after.next;
        const before = after.prev;
        node.prev = before;
        node.next = after;
        before.next = node;
        after.prev = node;
        if (index === 0) list.head = node;
        if (index === list.size) list.tail = node;
    }
    list.size++;
}`;
const remove = `function remove(list, index) {
    if (index < 0 || index >= list.size || !Number.isInteger(index))
        throw Error('Invalid index');
    let node = list.head;
    for (let i = 0; i < index; i++) node = node.next;
    if (list.size === 1) {
        list.head = list.tail = null;
    } else {
        node.prev.next = node.next;
        node.next.prev = node.prev;
        if (node === list.head) list.head = node.next;
        if (node === list.tail) list.tail = node.prev;
    }
    list.size--;
}`;
const traverse = `function traverse(list, backward = false) {
    let node = backward ? list.tail : list.head;
    for (let i = 0; i < list.size; i++) {
        console.log(node.value);
        node = backward ? node.prev : node.next;
    }
}`;
export function jsExample(key, op = "traverse") {
  if (key === "dcircular") {
    const operation =
      op === "insert" ? insert : op === "delete" ? remove : traverse;
    return {
      operation,
      program: [
        insert,
        remove,
        traverse,
        `const list = { head: null, tail: null, size: 0 };
for (const value of [10, 20, 30]) insert(list, value, list.size);
${op === "insert" ? "insert(list, 25, 1);" : op === "delete" ? "remove(list, 1);" : ""}
traverse(list, ${op === "backward"});`,
      ].join("\n\n"),
    };
  }
  const [operation, demo] = teaching[key];
  return { operation, program: operation + "\n\n" + demo };
}
