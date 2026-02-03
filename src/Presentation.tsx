import { useEffect, useRef } from 'react';
import Reveal from 'reveal.js';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import 'reveal.js/dist/reveal.css';
import 'reveal.js/dist/theme/night.css';
import qrCode from '/qrcode.png';

const codeStyle = {
  ...vscDarkPlus,
  'pre[class*="language-"]': {
    ...vscDarkPlus['pre[class*="language-"]'],
    background: '#0d1117',
    margin: 0,
    padding: '20px 28px',
    borderRadius: '12px',
    fontSize: '22px',
    lineHeight: '1.5',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
  },
  'code[class*="language-"]': {
    ...vscDarkPlus['code[class*="language-"]'],
    background: 'transparent',
    fontFamily: "'Fira Code', 'Monaco', 'Consolas', monospace",
    fontSize: '22px',
  },
};

interface CodeBlockProps {
  language: string;
  children: string;
}

function CodeBlock({ language, children }: CodeBlockProps) {
  return (
    <SyntaxHighlighter
      language={language}
      style={codeStyle}
      showLineNumbers={false}
      wrapLines={true}
    >
      {children.trim()}
    </SyntaxHighlighter>
  );
}

export default function Presentation() {
  const deckRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<Reveal.Api | null>(null);

  useEffect(() => {
    if (deckRef.current && !revealRef.current) {
      revealRef.current = new Reveal(deckRef.current, {
        hash: true,
        transition: 'slide',
        backgroundTransition: 'fade',
        center: true,
        width: 1400,
        height: 900,
        minScale: 0.5,
        maxScale: 1.5,
      });
      revealRef.current.initialize();
    }

    return () => {
      if (revealRef.current) {
        revealRef.current.destroy();
        revealRef.current = null;
      }
    };
  }, []);

  return (
    <div className="reveal" ref={deckRef}>
      <div className="slides">
        {/* Title Slide */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h1 className="text-6xl font-bold mb-8">
            <span className="gradient-text">Building & Evaluating</span>
            <br />
            <span className="text-white">MCP Servers</span>
          </h1>
          <h2 className="text-3xl text-gray-300 mb-12">with Claude Code Skills</h2>
          <div className="mt-16">
            <p className="text-2xl text-gray-400">Maksymilian Majer</p>
            <p className="text-xl text-gray-500">AICamp 2026</p>
          </div>
        </section>

        {/* Public MCPs - The Why */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-4xl font-bold mb-12 text-white">Public MCPs are Different</h2>
          <div className="grid grid-cols-2 gap-x-16 gap-y-10 text-left max-w-5xl mx-auto">
            <p className="text-2xl text-gray-300">
              <span className="mr-4">🎯</span>
              <span className="text-red-400">No control</span> over consuming agent
            </p>
            <p className="text-2xl text-gray-300">
              <span className="mr-4">📖</span>
              Tools must be <span className="text-green-400">self-documenting</span>
            </p>
            <p className="text-2xl text-gray-300">
              <span className="mr-4">🔍</span>
              Cursor: <span className="text-blue-400">Dynamic context discovery</span>
            </p>
            <p className="text-2xl text-gray-300">
              <span className="mr-4">🤖</span>
              Can't rely on <span className="text-yellow-400">custom prompts</span>
            </p>
            <p className="text-2xl text-gray-300">
              <span className="mr-4">🔎</span>
              Claude Code: <span className="text-purple-400">Tool search</span>
            </p>
            <p className="text-2xl text-gray-300">
              <span className="mr-4">🔄</span>
              Multiple <span className="text-cyan-400">agents</span> will consume it
            </p>
          </div>
        </section>

        {/* MCP Best Practices */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-4xl font-bold mb-12 text-white">MCP Best Practices</h2>
          <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-left max-w-5xl mx-auto">
            <div>
              <h3 className="text-xl text-purple-400 mb-2">1. Sensible Defaults</h3>
              <p className="text-lg text-gray-400">Works out of the box</p>
            </div>
            <div>
              <h3 className="text-xl text-blue-400 mb-2">2. Clear Descriptions</h3>
              <p className="text-lg text-gray-400">LLM sees these descriptions</p>
            </div>
            <div>
              <h3 className="text-xl text-green-400 mb-2">3. Useful Error Messages</h3>
              <p className="text-lg text-gray-400">Regex patterns in Pydantic</p>
            </div>
            <div>
              <h3 className="text-xl text-yellow-400 mb-2">4. Thin Tools, Fat Services</h3>
              <p className="text-lg text-gray-400">Validation + delegation only</p>
            </div>
            <div className="col-span-2 text-center">
              <h3 className="text-xl text-pink-400 mb-2">5. Dynamic Versioning</h3>
              <p className="text-lg text-gray-400">Read from pyproject.toml, not hardcoded</p>
            </div>
          </div>
        </section>

        {/* Why FastMCP */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-4xl font-bold mb-8 text-white">Why FastMCP?</h2>
          <p className="text-xl text-gray-400 mb-8">Production-ready features for public MCP servers</p>
          <div className="grid grid-cols-3 gap-6 text-left max-w-5xl mx-auto">
            <div>
              <h3 className="text-lg text-purple-400 mb-2">🔐 Auth</h3>
              <p className="text-base text-gray-400">OAuth 2.1, JWT, token refresh</p>
            </div>
            <div>
              <h3 className="text-lg text-blue-400 mb-2">🛠️ Skills</h3>
              <p className="text-base text-gray-400">Output schemas, elicitation</p>
            </div>
            <div>
              <h3 className="text-lg text-green-400 mb-2">📚 Resources</h3>
              <p className="text-base text-gray-400">Prompts & resources as tools</p>
            </div>
            <div>
              <h3 className="text-lg text-yellow-400 mb-2">⏳ Background Tasks</h3>
              <p className="text-base text-gray-400">Long-running ops with task=True</p>
            </div>
            <div>
              <h3 className="text-lg text-pink-400 mb-2">📊 Progress</h3>
              <p className="text-base text-gray-400">Real-time status updates</p>
            </div>
            <div>
              <h3 className="text-lg text-cyan-400 mb-2">🔔 Notifications</h3>
              <p className="text-base text-gray-400">Client logging & alerts</p>
            </div>
          </div>
          <p className="text-lg text-gray-500 mt-8">
            <a href="https://gofastmcp.com" className="text-blue-400">gofastmcp.com</a> — Caching, state management, OpenAPI → MCP, and more
          </p>
        </section>

        {/* Bad MCP Example */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-4xl font-bold mb-8 text-white">When MCP Goes Wrong</h2>
          <p className="text-xl text-gray-400 mb-6">Bad tool definitions = workarounds in CLAUDE.md</p>
          <CodeBlock language="markdown">
{`## Jira MCP Rules

IMPORTANT: Always fetch available Jira statuses using
getTransitionsForJiraIssue BEFORE attempting to
transition an issue with transitionJiraIssue.

IMPORTANT: Always call getJiraProjectIssueTypesMetadata
to get valid issue types before creating issues.

IMPORTANT: Use lookupJiraAccountId to resolve user
emails to account IDs before assigning issues.`}
          </CodeBlock>
          <p className="text-xl text-red-400 mt-6">
            These "IMPORTANT" rules should be in tool descriptions, not agent configs.
          </p>
        </section>

        {/* Clear Tool Descriptions - The Solution */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-3xl font-bold mb-8 text-white">Clear Tool Descriptions</h2>
          <CodeBlock language="python">
{`@mcp.tool
def schedule_notification(
    message: Annotated[str, Field(description="The notification text")],
    delay: Annotated[str, Field(
        description="QStash delay format (e.g., '1d', '2h30m')"
    )],
) -> dict:
    """Schedule a one-off notification for a future time.

    Supports delay format like '1d' (1 day), '2h30m' (2 hours 30 min).
    """
    return qstash_service.schedule(message, delay)`}
          </CodeBlock>
          <p className="text-xl text-gray-400 mt-6">
            The better the descriptions, the better the tool usage.
          </p>
        </section>

        {/* Traditional vs MCP Evaluations */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-4xl font-bold mb-8 text-white">Traditional vs MCP Evaluations</h2>
          <div className="grid grid-cols-2 gap-8 text-left">
            <div>
              <h3 className="text-2xl text-purple-400 mb-4">Traditional Evaluations</h3>
              <div className="diagram-box">
{`┌──────────┐    ┌─────────┐    ┌────────────────┐
│  Prompt  │ -> │  Model  │ -> │ Text Response  │ -> Compare
└──────────┘    └─────────┘    └────────────────┘`}
              </div>
              <p className="text-xl text-gray-400 mt-4">Input → Expected Output → Diff</p>
            </div>
            <div>
              <h3 className="text-2xl text-blue-400 mb-4">MCP Evaluations</h3>
              <div className="diagram-box">
{`┌──────────┐    ┌─────────┐    ┌────────────┐
│  Prompt  │ -> │  Model  │ -> │ Tool Calls │
└──────────┘    └─────────┘    └────────────┘
                                    │
                         ┌──────────▼──────────┐
                         │ ✓ Tool executed?    │
                         │ ✓ Parameters OK?    │
                         │ ✓ Side effect?      │
                         └─────────────────────┘`}
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 2: MCP Evaluation Format (XML) */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-4xl font-bold mb-8 text-white">MCP Evaluation Format</h2>
          <CodeBlock language="xml">
{`<evaluation>
  <qa_pair>
    <question>
      Send a test push notification with the message "Server check"
      to the topic "cronty-eval-test".
      Was the notification sent successfully? Answer: Yes or No.
    </question>
    <answer>Yes</answer>
  </qa_pair>

  <qa_pair>
    <question>
      Try to delete a schedule with ID "nonexistent_id".
      Did the deletion fail with a "not found" error? Answer: Yes or No.
    </question>
    <answer>Yes</answer>
  </qa_pair>
</evaluation>`}
          </CodeBlock>
          <p className="text-xl text-gray-400 mt-6">
            Questions must be <span className="text-green-400">idempotent</span> and answers <span className="text-purple-400">verifiable</span>.
          </p>
        </section>

        {/* SLIDE 3: Evaluation Harness Code */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-4xl font-bold mb-8 text-white">Evaluation Harness</h2>
          <CodeBlock language="python">
{`# evaluation.py - MCP evaluation harness
async with Client(transport=mcp) as client:
    # Claude has access to MCP tools
    tools = await client.list_tools()

    # Claude responds to the question using tools
    response = await anthropic.messages.create(
        model="claude-sonnet-4-20250514",
        tools=mcp_tools_to_anthropic(tools),
        messages=[{"role": "user", "content": question}]
    )

    # Execute tool calls
    for tool_call in response.tool_calls:
        result = await client.call_tool(
            tool_call.name,
            tool_call.input
        )`}
          </CodeBlock>
        </section>

        {/* Key Discovery */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-4xl font-bold mb-12">
            <span className="gradient-text">Key Discovery</span>
          </h2>
          <div className="text-2xl text-gray-300 max-w-4xl mx-auto">
            <p className="mb-8">
              The LLM needed the <span className="text-yellow-400">current time</span> to set a reminder.
            </p>
            <p className="mb-8">
              Without evaluation, I wouldn't have noticed.
            </p>
            <p className="text-purple-400 font-semibold">
              I added <code className="bg-gray-800 px-2 py-1 rounded">get_current_time</code> tool to give the agent a sense of time.
            </p>
          </div>
        </section>

        {/* SLIDE 4: Claude Skill Installation */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-4xl font-bold mb-8 text-white">Claude Code Plugins</h2>
          <p className="text-2xl text-gray-300 mb-8">
            Install skills from plugin marketplaces
          </p>
          <CodeBlock language="bash">
{`# Add the marketplace
/plugin marketplace add cronty-com/cronty-mcp

# Install the plugin (choose user or project scope)
/plugin install fastmcp-builder@cronty-plugins

# Usage - guides through creation AND evaluations
/fastmcp-builder create an MCP server for weather data
/fastmcp-builder write evaulations and help me run them
`}
          </CodeBlock>
        </section>

        {/* Skill Structure */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-4xl font-bold mb-8 text-white">Plugin Structure</h2>
          <CodeBlock language="text">
{`plugins/fastmcp-builder/
├── skills/
│   └── fastmcp-builder/
│       ├── SKILL.md              # Main instruction
│       ├── reference/
│       │   ├── best-practices.md # Naming, responses, security
│       │   ├── python-guide.md   # Pydantic, async patterns
│       │   └── evaluation.md     # How to write evals
│       └── scripts/
│           └── evaluation.py     # Evaluation harness
└── marketplace.json              # Plugin metadata`}
          </CodeBlock>
          <p className="text-2xl text-gray-300 mt-8">
            Publish once, share everywhere.
          </p>
        </section>

        {/* SLIDE 5: Summary */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h2 className="text-5xl font-bold mb-12">
            <span className="gradient-text">Key Takeaways</span>
          </h2>
          <div className="text-left max-w-4xl mx-auto space-y-6">
            <div className="flex items-start gap-4">
              <span className="text-3xl">✨</span>
              <p className="text-2xl text-gray-300">
                <span className="text-green-400 font-semibold">Best practices are crucial</span>
                <br /><span className="text-xl text-gray-500">Sensible defaults, clear descriptions, validation</span>
              </p>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">🧪</span>
              <p className="text-2xl text-gray-300">
                <span className="text-blue-400 font-semibold">Traditional evaluations aren't enough</span>
                <br /><span className="text-xl text-gray-500">Test tools and verify side effects</span>
              </p>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">🛠️</span>
              <p className="text-2xl text-gray-300">
                <span className="text-yellow-400 font-semibold">Claude Code Skills codify knowledge</span>
                <br /><span className="text-xl text-gray-500">Plugins let you share that knowledge</span>
              </p>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">🔌</span>
              <p className="text-2xl text-gray-300">
                <span className="text-purple-400 font-semibold">MCP gives AI agents new capabilities</span>
                <br /><span className="text-xl text-gray-500">Build once, use everywhere</span>
              </p>
            </div>
          </div>
        </section>

        {/* Thank You Slide */}
        <section data-background="linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)">
          <h1 className="text-4xl font-bold mb-10">
            <span className="gradient-text">Thank You!</span>
          </h1>
          <div className="flex items-center justify-center gap-16">
            <div className="text-left space-y-4">
              <p className="text-3xl text-white font-semibold mb-6">Maksymilian Majer</p>
              <p className="text-2xl">
                <a href="https://linkedin.com/in/maksymilianmajer" className="text-purple-400 hover:text-purple-300">
                  linkedin.com/in/maksymilianmajer
                </a>
              </p>
              <p className="text-2xl">
                <a href="https://github.com/cronty-com/cronty-mcp" className="text-blue-400 hover:text-blue-300">
                  github.com/cronty-com/cronty-mcp
                </a>
              </p>
              <p className="text-2xl">
                <a href="https://dub.sh/claude-ntfy" className="text-green-400 hover:text-green-300">
                  dub.sh/claude-ntfy
                </a>
              </p>
              <p className="text-2xl">
                <a href="https://gofastmcp.com" className="text-yellow-400 hover:text-yellow-300">
                  gofastmcp.com
                </a>
              </p>
            </div>
            <img
              src={qrCode}
              alt="LinkedIn QR Code"
              className="w-56 h-56 bg-white p-2 rounded-lg"
            />
          </div>
          <p className="text-xl text-gray-500 mt-10">Questions? Let's chat!</p>
        </section>
      </div>
    </div>
  );
}
