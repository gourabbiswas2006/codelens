// Deterministic, offline heuristic responses. Used whenever no AI provider
// is configured, or the AI call fails validation twice. Keeps the app fully
// functional (and CI testable) without requiring a real API key.

function explainFallback({ code, language }) {
  const lines = code.split("\n");
  const explanations = lines.map((lineContent, idx) => {
    const trimmed = lineContent.trim();
    let concept = "Code Execution";
    let explanation = "Executes instructions on this line.";

    if (trimmed.startsWith("let ") || trimmed.startsWith("const ") || trimmed.includes(" = ")) {
      concept = "Variable Storage";
      explanation = "Creates a variable and stores a value in it for later use.";
    } else if (trimmed.includes("console.log") || trimmed.includes("print(")) {
      concept = "Output Display";
      explanation = "Displays the specified text or value on the screen/console.";
    } else if (trimmed.startsWith("if ") || trimmed.startsWith("if(")) {
      concept = "Conditional Logic";
      explanation = "Checks if a condition is true before running the code inside.";
    } else if (trimmed.startsWith("for ") || trimmed.startsWith("while ")) {
      concept = "Repetition Loop";
      explanation = "Repeats a block of instructions multiple times.";
    } else if (trimmed.includes("function") || trimmed.includes("def ")) {
      concept = "Function Definition";
      explanation = "Defines a reusable block of commands.";
    } else if (!trimmed) {
      concept = "Whitespace";
      explanation = "Blank line — improves readability, has no effect on execution.";
    }

    return { line: idx + 1, code: lineContent, explanation, concept, difficulty: "beginner" };
  });

  return {
    success: true,
    language,
    summary: `This program executes ${lines.length} line(s) of code.`,
    difficulty: "beginner",
    keyConcepts: ["Variables", "Control Flow"],
    explanations,
  };
}

function debugFallback({ code }) {
  const firstLine = code.split("\n")[0] || code;
  return {
    success: true,
    hasError: true,
    errorType: "ReferenceError / Syntax Warning",
    line: 1,
    severity: "medium",
    whatHappened: "The code appears to reference an undeclared variable or has a missing syntax element.",
    whyItHappened: "Using a variable before it is declared causes a runtime exception in most languages.",
    howToFix: "Check variable names for typos and make sure each one is declared before use.",
    correctedCode: `// Review the line below for undeclared variables:\n${firstLine}\n\n${code}`,
    confidence: 0.4,
  };
}

function explainErrorFallback() {
  return {
    success: true,
    errorType: "Runtime Exception / Error Trace",
    location: "Unknown",
    whatHappened: "The program tried to perform an operation on something that doesn't exist or isn't allowed.",
    whyItHappened: "A variable or property was likely referenced before being defined, or a syntax error prevented compilation.",
    howToFix: "Read the error message's line number, check the spelling of any named variables, and confirm all packages are installed.",
    example: "// Before: console.log(x)\n// Fix:    const x = 10; console.log(x);",
  };
}

module.exports = { explainFallback, debugFallback, explainErrorFallback };
