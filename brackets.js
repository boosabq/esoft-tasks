function validBrackets(text) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const char of text) {
    if (char === '(' || char === '[' || char === '{') stack.push(char);
    else if (pairs[char] && stack.pop() !== pairs[char]) return false;
    else if (!pairs[char]) return false;
  }
  return stack.length === 0;
}

