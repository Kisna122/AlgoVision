// Teaching programs use explicit stack indices and linked node references.
const infixC = `int precedence(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/') return 2;
    if (c == '+' || c == '-') return 1;
    return 0;
}

void infixToPostfix(const char *expression) {
    char stack[256];
    int top = -1;
    for (int i = 0; expression[i]; i++) {
        char c = expression[i];
        if (isspace(c)) continue;
        if (isalnum(c)) {
            printf("%c ", c);
        } else if (c == '(') {
            stack[++top] = c;
        } else if (c == ')') {
            while (top >= 0 && stack[top] != '(')
                printf("%c ", stack[top--]);
            if (top < 0) return;
            top--;
        } else {
            while (top >= 0 && stack[top] != '(' &&
                   (precedence(stack[top]) > precedence(c) ||
                   (precedence(stack[top]) == precedence(c) && c != '^')))
                printf("%c ", stack[top--]);
            stack[++top] = c;
        }
    }
    while (top >= 0) printf("%c ", stack[top--]);
    printf("\\n");
}`;
const postfixC = `double evaluatePostfix(char expression[]) {
    double stack[256];
    int top = -1;
    char *token = strtok(expression, " ");
    while (token != NULL) {
        char *end;
        double value = strtod(token, &end);
        if (*end == '\\0') {
            stack[++top] = value;
        } else {
            if (top < 1) return NAN;
            double b = stack[top--];
            double a = stack[top--];
            switch (token[0]) {
                case '+': value = a + b; break;
                case '-': value = a - b; break;
                case '*': value = a * b; break;
                case '/': if (b == 0) return NAN; value = a / b; break;
                case '^': value = pow(a, b); break;
                default: return NAN;
            }
            stack[++top] = value;
        }
        token = strtok(NULL, " ");
    }
    return top == 0 ? stack[0] : NAN;
}`;
const infixPy = `def precedence(c):
    if c == '^':
        return 3
    if c in ('*', '/'):
        return 2
    if c in ('+', '-'):
        return 1
    return 0


def infix_to_postfix(expression):
    stack = [None] * len(expression)
    top = -1
    output = []
    for c in expression:
        if c.isspace():
            continue
        if c.isalnum():
            output.append(c)
        elif c == '(':
            top += 1
            stack[top] = c
        elif c == ')':
            while top >= 0 and stack[top] != '(':
                output.append(stack[top])
                top -= 1
            if top < 0:
                raise ValueError('Unmatched parenthesis')
            top -= 1
        else:
            while top >= 0 and stack[top] != '(' and (
                precedence(stack[top]) > precedence(c) or
                (precedence(stack[top]) == precedence(c) and c != '^')
            ):
                output.append(stack[top])
                top -= 1
            top += 1
            stack[top] = c
    while top >= 0:
        output.append(stack[top])
        top -= 1
    return ' '.join(output)`;
const postfixPy = `def evaluate_postfix(expression):
    tokens = expression.split()
    stack = [0] * len(tokens)
    top = -1
    for token in tokens:
        try:
            value = float(token)
        except ValueError:
            if top < 1:
                raise ValueError('Missing operands')
            b = stack[top]
            a = stack[top - 1]
            top -= 2
            if token == '+':
                value = a + b
            elif token == '-':
                value = a - b
            elif token == '*':
                value = a * b
            elif token == '/':
                value = a / b
            elif token == '^':
                value = a ** b
            else:
                raise ValueError('Invalid operator')
        top += 1
        stack[top] = value
    if top != 0:
        raise ValueError('Invalid expression')
    return stack[0]`;
const infixJava = `static int precedence(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/') return 2;
    if (c == '+' || c == '-') return 1;
    return 0;
}

static String infixToPostfix(String expression) {
    char[] stack = new char[expression.length()];
    int top = -1;
    StringBuilder output = new StringBuilder();
    for (char c : expression.toCharArray()) {
        if (Character.isWhitespace(c)) continue;
        if (Character.isLetterOrDigit(c)) {
            output.append(c).append(' ');
        } else if (c == '(') {
            stack[++top] = c;
        } else if (c == ')') {
            while (top >= 0 && stack[top] != '(')
                output.append(stack[top--]).append(' ');
            if (top < 0) throw new IllegalArgumentException();
            top--;
        } else {
            while (top >= 0 && stack[top] != '(' &&
                   (precedence(stack[top]) > precedence(c) ||
                   (precedence(stack[top]) == precedence(c) && c != '^')))
                output.append(stack[top--]).append(' ');
            stack[++top] = c;
        }
    }
    while (top >= 0) output.append(stack[top--]).append(' ');
    return output.toString().trim();
}`;
const postfixJava = `static double evaluatePostfix(String expression) {
    String[] tokens = expression.trim().split("\\\\s+");
    double[] stack = new double[tokens.length];
    int top = -1;
    for (String token : tokens) {
        double value;
        try {
            value = Double.parseDouble(token);
        } catch (NumberFormatException e) {
            if (top < 1) throw new IllegalArgumentException();
            double b = stack[top--];
            double a = stack[top--];
            switch (token) {
                case "+": value = a + b; break;
                case "-": value = a - b; break;
                case "*": value = a * b; break;
                case "/": if (b == 0) throw new ArithmeticException(); value = a / b; break;
                case "^": value = Math.pow(a,b); break;
                default: throw new IllegalArgumentException();
            }
        }
        stack[++top] = value;
    }
    if (top != 0) throw new IllegalArgumentException();
    return stack[0];
}`;
const dcC = {
  setup: `typedef struct Node {
    int value;
    struct Node *prev, *next;
} Node;
Node *head = NULL, *tail = NULL;
int count = 0;`,
  insert: `void insert(int value, int index) {
    if (index < 0 || index > count) return;
    Node *node = (Node*)malloc(sizeof(Node));
    if (!node) return;
    node->value = value;
    if (count == 0) {
        node->next = node->prev = node;
        head = tail = node;
    } else {
        Node *after = head;
        for (int i = 0; i < index; i++) after = after->next;
        Node *before = after->prev;
        node->prev = before;
        node->next = after;
        before->next = node;
        after->prev = node;
        if (index == 0) head = node;
        if (index == count) tail = node;
    }
    count++;
}`,
  delete: `void removeAt(int index) {
    if (index < 0 || index >= count) return;
    Node *node = head;
    for (int i = 0; i < index; i++) node = node->next;
    if (count == 1) {
        head = tail = NULL;
    } else {
        node->prev->next = node->next;
        node->next->prev = node->prev;
        if (node == head) head = node->next;
        if (node == tail) tail = node->prev;
    }
    free(node);
    count--;
}`,
  traverse: `void traverse(int backward) {
    Node *node = backward ? tail : head;
    for (int i = 0; i < count; i++) {
        printf("%d ", node->value);
        node = backward ? node->prev : node->next;
    }
    printf("\\n");
}`,
};
const dcPy = {
  setup: `class Node:
    def __init__(self, value):
        self.value = value
        self.prev = self.next = None

head = tail = None
count = 0`,
  insert: `def insert(value, index):
    global head, tail, count
    if index < 0 or index > count:
        return
    node = Node(value)
    if count == 0:
        node.next = node.prev = node
        head = tail = node
    else:
        after = head
        for _ in range(index):
            after = after.next
        before = after.prev
        node.prev = before
        node.next = after
        before.next = node
        after.prev = node
        if index == 0:
            head = node
        if index == count:
            tail = node
    count += 1`,
  delete: `def remove_at(index):
    global head, tail, count
    if index < 0 or index >= count:
        return
    node = head
    for _ in range(index):
        node = node.next
    if count == 1:
        head = tail = None
    else:
        node.prev.next = node.next
        node.next.prev = node.prev
        if node is head:
            head = node.next
        if node is tail:
            tail = node.prev
    count -= 1`,
  traverse: `def traverse(backward=False):
    node = tail if backward else head
    for _ in range(count):
        print(node.value, end=' ')
        node = node.prev if backward else node.next
    print()`,
};
const dcJava = {
  setup: `static class Node {
    int value;
    Node prev, next;
    Node(int value) { this.value = value; }
}
static Node head, tail;
static int count;`,
  insert: `static void insert(int value, int index) {
    if (index < 0 || index > count) return;
    Node node = new Node(value);
    if (count == 0) {
        node.next = node.prev = node;
        head = tail = node;
    } else {
        Node after = head;
        for (int i = 0; i < index; i++) after = after.next;
        Node before = after.prev;
        node.prev = before;
        node.next = after;
        before.next = node;
        after.prev = node;
        if (index == 0) head = node;
        if (index == count) tail = node;
    }
    count++;
}`,
  delete: `static void removeAt(int index) {
    if (index < 0 || index >= count) return;
    Node node = head;
    for (int i = 0; i < index; i++) node = node.next;
    if (count == 1) {
        head = tail = null;
    } else {
        node.prev.next = node.next;
        node.next.prev = node.prev;
        if (node == head) head = node.next;
        if (node == tail) tail = node.prev;
    }
    count--;
}`,
  traverse: `static void traverse(boolean backward) {
    Node node = backward ? tail : head;
    for (int i = 0; i < count; i++) {
        System.out.print(node.value + " ");
        node = backward ? node.prev : node.next;
    }
    System.out.println();
}`,
};
const indent = (s, n = 4) =>
  s
    .split("\n")
    .map((l) => (l ? " ".repeat(n) + l : l))
    .join("\n");
export const finalKeys = ["infix", "postfix", "dcircular"];
export function finalExample(key, lang, op = "traverse") {
  if (!finalKeys.includes(key)) return null;
  let operation, body, main;
  if (key === "dcircular") {
    const d = lang === "python" ? dcPy : lang === "java" ? dcJava : dcC;
    operation = d[op === "backward" ? "traverse" : op] || d.traverse;
    body = Object.values(d).join("\n\n");
    if (lang === "python")
      main = `for value in [10, 20, 30]:\n    insert(value, count)\n${op === "insert" ? "insert(25, 1)\n" : op === "delete" ? "remove_at(1)\n" : ""}traverse(${op === "backward" ? "True" : "False"})`;
    else
      main = `insert(10, 0);\ninsert(20, 1);\ninsert(30, 2);\n${op === "insert" ? "insert(25, 1);\n" : op === "delete" ? "removeAt(1);\n" : ""}traverse(${lang === "java" ? (op === "backward" ? "true" : "false") : op === "backward" ? 1 : 0});${lang === "c" || lang === "cpp" ? "\nwhile (count) removeAt(0);" : ""}`;
  } else {
    const isInfix = key === "infix";
    operation = body =
      lang === "python"
        ? isInfix
          ? infixPy
          : postfixPy
        : lang === "java"
          ? isInfix
            ? infixJava
            : postfixJava
          : isInfix
            ? infixC
            : postfixC;
    main =
      lang === "python"
        ? isInfix
          ? `print(infix_to_postfix('(A/(B-C)*D+E)'))`
          : `print(evaluate_postfix('8 3 - 2 *'))`
        : lang === "java"
          ? isInfix
            ? `System.out.println(infixToPostfix("(A/(B-C)*D+E)"));`
            : `System.out.println(evaluatePostfix("8 3 - 2 *"));`
          : isInfix
            ? `infixToPostfix("(A/(B-C)*D+E)");`
            : `char expression[] = "8 3 - 2 *";\nprintf("%g\\n", evaluatePostfix(expression));`;
  }
  const program =
    lang === "python"
      ? body + "\n\n" + main
      : lang === "java"
        ? "public class Main {\n" +
          indent(body) +
          "\n\n    public static void main(String[] args) {\n" +
          indent(main, 8) +
          "\n    }\n}"
        : "#include <stdio.h>\n#include <stdlib.h>\n#include <ctype.h>\n#include <string.h>\n#include <math.h>\n\n" +
          body +
          "\n\nint main(void) {\n" +
          indent(main) +
          "\n    return 0;\n}";
  return { operation, program };
}
