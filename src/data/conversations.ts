export type Block =
  | { type: "text"; value: string }
  | { type: "code"; lang: string; value: string };

export type Message = {
  role: "user" | "assistant";
  blocks: Block[];
};

export type Conversation = {
  id: string;
  title: string;
  category: string;
  prompt: string;
  messages: Message[];
};

export const REPO_URL = "https://github.com/AnisBenini/FineTuning-QA_Dataset";

export const conversations: Conversation[] = [
  {
    id: "python-csv",
    title: "Python CSV",
    category: "Python",
    prompt: "How do I read a CSV file with pandas?",
    messages: [
      { role: "user", blocks: [{ type: "text", value: "How do I read a CSV file with pandas?" }] },
      {
        role: "assistant",
        blocks: [
          {
            type: "text",
            value:
              "Use `pandas.read_csv()` to load a CSV file into a DataFrame. It infers the delimiter, header row and column types for you.",
          },
          {
            type: "code",
            lang: "python",
            value: `import pandas as pd

df = pd.read_csv("data.csv")

print(df.head())
print(df.shape)`,
          },
          {
            type: "text",
            value:
              "Useful arguments: `sep` for a custom delimiter, `usecols` to load only some columns, `nrows` to read a sample of a large file, and `dtype` to force column types.",
          },
          {
            type: "code",
            lang: "python",
            value: `df = pd.read_csv(
    "data.csv",
    sep=";",
    usecols=["id", "name", "score"],
    dtype={"id": "int64"},
    nrows=1000,
)`,
          },
        ],
      },
    ],
  },
  {
    id: "debugging-pandas",
    title: "Debugging pandas",
    category: "Debugging",
    prompt: "Why am I getting a KeyError in pandas?",
    messages: [
      { role: "user", blocks: [{ type: "text", value: "Why am I getting a KeyError in pandas?" }] },
      {
        role: "assistant",
        blocks: [
          {
            type: "text",
            value:
              "A `KeyError` means the label you asked for does not exist in the DataFrame. The three usual causes are a typo, trailing whitespace in the header, or a different case than you expect.",
          },
          { type: "text", value: "Start by inspecting the actual column labels:" },
          {
            type: "code",
            lang: "python",
            value: `print(df.columns.tolist())
print([repr(c) for c in df.columns])`,
          },
          { type: "text", value: "Then normalise them so lookups are predictable:" },
          {
            type: "code",
            lang: "python",
            value: `df.columns = df.columns.str.strip().str.lower()

if "score" in df.columns:
    values = df["score"]
else:
    raise KeyError("column 'score' is missing")`,
          },
          {
            type: "text",
            value:
              "If the error comes from `.loc[]`, the missing label is an index value rather than a column — check `df.index` the same way.",
          },
        ],
      },
    ],
  },
  {
    id: "python-functions",
    title: "Python functions",
    category: "Code",
    prompt: "Write a Python function to remove duplicates from a list.",
    messages: [
      {
        role: "user",
        blocks: [{ type: "text", value: "Write a Python function to remove duplicates from a list." }],
      },
      {
        role: "assistant",
        blocks: [
          {
            type: "text",
            value:
              "If order does not matter, a `set` is enough. If you need to keep the first occurrence of each item, iterate once and track what you have already seen:",
          },
          {
            type: "code",
            lang: "python",
            value: `def remove_duplicates(items):
    """Return items without duplicates, preserving first-seen order."""
    seen = set()
    result = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result


print(remove_duplicates([3, 1, 3, 2, 1]))  # [3, 1, 2]`,
          },
          {
            type: "text",
            value:
              "On Python 3.7+ dictionaries keep insertion order, so a one-liner works too — as long as the items are hashable:",
          },
          {
            type: "code",
            lang: "python",
            value: `def remove_duplicates(items):
    return list(dict.fromkeys(items))`,
          },
        ],
      },
    ],
  },
  {
    id: "data-structures",
    title: "Data structures",
    category: "Concepts",
    prompt: "Explain lists vs tuples in Python.",
    messages: [
      { role: "user", blocks: [{ type: "text", value: "Explain lists vs tuples in Python." }] },
      {
        role: "assistant",
        blocks: [
          {
            type: "text",
            value:
              "A `list` is mutable: you can append, remove and reassign elements after creation. A `tuple` is immutable — once built, its contents are fixed.",
          },
          {
            type: "code",
            lang: "python",
            value: `numbers = [1, 2, 3]
numbers.append(4)        # fine

point = (10, 20)
point[0] = 5             # TypeError: 'tuple' object does not support item assignment`,
          },
          {
            type: "text",
            value:
              "Because tuples are immutable they are hashable, so they can be dictionary keys or set members. They also carry a little less overhead, which matters in hot loops.",
          },
          {
            type: "code",
            lang: "python",
            value: `grid = {}
grid[(0, 1)] = "wall"    # tuple key works

grid[[0, 1]] = "wall"    # TypeError: unhashable type: 'list'`,
          },
          {
            type: "text",
            value:
              "Rule of thumb: use a list for a homogeneous, growing collection; use a tuple for a fixed record of related values.",
          },
        ],
      },
    ],
  },
  {
    id: "code-explanation",
    title: "Code explanation",
    category: "Explain",
    prompt: "Explain what this Python function does.",
    messages: [
      {
        role: "user",
        blocks: [
          { type: "text", value: "Explain what this Python function does." },
          {
            type: "code",
            lang: "python",
            value: `def group_by_key(rows, key):
    grouped = {}
    for row in rows:
        grouped.setdefault(row[key], []).append(row)
    return grouped`,
          },
        ],
      },
      {
        role: "assistant",
        blocks: [
          {
            type: "text",
            value:
              "It groups a sequence of dictionaries by the value of one field, and returns a dictionary mapping each distinct value to the list of rows that carry it.",
          },
          {
            type: "text",
            value:
              "`setdefault(k, [])` returns the existing list for `k`, or inserts an empty list first — so each row is appended to the right bucket in a single pass, O(n) overall.",
          },
          {
            type: "code",
            lang: "python",
            value: `rows = [
    {"lang": "py", "id": 1},
    {"lang": "js", "id": 2},
    {"lang": "py", "id": 3},
]

group_by_key(rows, "lang")
# {'py': [{'lang': 'py', 'id': 1}, {'lang': 'py', 'id': 3}],
#  'js': [{'lang': 'js', 'id': 2}]}`,
          },
          {
            type: "text",
            value:
              "A `collections.defaultdict(list)` would express the same logic slightly more directly. Note that a missing `key` in any row raises a `KeyError`.",
          },
        ],
      },
    ],
  },
];

export const suggestions = conversations.slice(0, 4).map((c) => ({
  id: c.id,
  category: c.category,
  prompt: c.prompt,
}));

export function matchConversation(input: string): Conversation | undefined {
  const norm = (s: string) =>
    s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  const q = norm(input);
  if (!q) return undefined;
  const exact = conversations.find((c) => norm(c.prompt) === q);
  if (exact) return exact;
  return conversations.find((c) => {
    const words = norm(c.prompt).split(" ").filter((w) => w.length > 3);
    const hits = words.filter((w) => q.includes(w)).length;
    return words.length > 0 && hits / words.length >= 0.6;
  });
}
