export const LANGUAGES = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "c", label: "C" },
  { value: "cpp", label: "C++" },
];

export const EXAMPLES = {
  javascript: {
    code: "let x = 10;\nlet y = 20;\nconsole.log(x + y);",
    error: "ReferenceError: username is not defined",
  },
  python: {
    code: "x = 10\ny = 20\nprint(x + y)",
    error: 'Traceback (most recent call last):\n  File "main.py", line 1, in <module>\nNameError: name \'username\' is not defined',
  },
  java: {
    code: 'public class Main {\n  public static void main(String[] args) {\n    int x = 10;\n    System.out.println(x);\n  }\n}',
    error: "Exception in thread \"main\" java.lang.NullPointerException",
  },
  c: {
    code: '#include <stdio.h>\n\nint main() {\n  int x = 10;\n  printf("%d", x);\n  return 0;\n}',
    error: "error: 'x' undeclared (first use in this function)",
  },
  cpp: {
    code: '#include <iostream>\n\nint main() {\n  int x = 10;\n  std::cout << x;\n  return 0;\n}',
    error: "error: 'x' was not declared in this scope",
  },
};
