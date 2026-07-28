import { useState } from 'react';
import heroImg from '../assets/hero.png';

const tools = [
  {
    emoji: '📝',
    title: 'AI Article Writer',
    description: 'Generate comprehensive articles on any topic with multiple length options.',
    prompt: 'Write a 500-word article about the future of artificial intelligence in software development.',
  },
  {
    emoji: '✍️',
    title: 'Blog Title Generator',
    description: 'Create engaging, SEO-friendly blog titles based on keywords and categories.',
    prompt: 'Generate 5 blog titles for an article about "React server components".',
  },
  {
    emoji: '🎨',
    title: 'AI Image Generator',
    description: 'Turn your text prompts into stunning, high-quality images with various style options.',
    prompt: 'A photorealistic image of a cat wearing a tiny astronaut helmet, sitting on the moon.',
  },
  {
    emoji: '📄',
    title: 'Resume Reviewer',
    description: 'Get instant, AI-powered feedback on your resume to improve your job prospects.',
    prompt: 'Review a resume for a full-stack developer and provide suggestions for improvement.',
  },
];

const steps = [
  'Choose an AI tool for your task',
  'Provide your prompt or upload a file',
  'Generate, refine, and publish instantly',
];

function ToolCard({ emoji, title, description, prompt, onSelect, active }) {
  return (
    <button className={`tool-card ${active ? 'active' : ''}`} onClick={() => onSelect({ title, prompt })}>
      <span className="tool-emoji">{emoji}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </button>
  );
}

export default function Home() {
  const [prompt, setPrompt] = useState(tools[0].prompt);
  const [activeTool, setActiveTool] = useState(tools[0].title);

  const handleSelect = ({ title, prompt: selectedPrompt }) => {
    setActiveTool(title);
    setPrompt(selectedPrompt);
  };

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="brand">
          <img src={heroImg} alt="EasyPrompt Logo" />
          <div>
            <h1>EasyPrompt</h1>
            <p className="tag">Content Generation • Image Processing • Professional Tools</p>
          </div>
        </div>
        <nav>
          <a href="#tools">Tools</a>
          <a href="#workflow">Workflow</a>
          <a href="#builder">Try it</a>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-left">
            <span className="eyebrow">All-in-one AI platform</span>
            <h2>A comprehensive AI-powered SaaS application for all your creative needs.</h2>
            <p>
              EasyPrompt provides multiple AI services including content generation, image processing,
              and professional tools, all from one smart workspace.
            </p>

            <div className="actions">
              <a href="/dashboard" className="primary button-like">
                Start creating
              </a>
              <a href="#tools" className="ghost button-like">
                Explore tools
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>6+</strong>
                <span>Core AI Services</span>
              </div>
              <div>
                <strong>10k+</strong>
                <span>Creations Generated</span>
              </div>
              <div>
                <strong>Community</strong>
                <span>creative support</span>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="glass-panel">
              <div className="panel-head">
                <span>Live prompt</span>
                <span className="pill">{activeTool}</span>
              </div>
              <p className="prompt-preview">{prompt}</p>
              <div className="panel-footer">
                <span>Fast draft</span>
                <span>Clean output</span>
                <span>Ready to use</span>
              </div>
            </div>
          </div>
        </section>

        <section id="tools" className="tools-section">
          <div className="section-heading">
            <span className="eyebrow">What you can build</span>
            <h2>Everything you need to turn ideas into polished results.</h2>
          </div>
          <div className="tools-grid">
            {tools.map((tool) => (
              <ToolCard
                key={tool.title}
                emoji={tool.emoji}
                title={tool.title}
                description={tool.description}
                prompt={tool.prompt}
                onSelect={handleSelect}
                active={activeTool === tool.title}
              />
            ))}
          </div>
        </section>

        <section id="workflow" className="workflow-section">
          <div className="section-heading">
            <span className="eyebrow">How it works</span>
            <h2>Simple steps, powerful output.</h2>
          </div>
          <div className="steps-list">
            {steps.map((step, index) => (
              <div key={step} className="step-card">
                <span className="step-number">0{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="builder" className="builder-section">
          <div className="builder-card">
            <div className="builder-copy">
              <span className="eyebrow">Try It Now</span>
              <h2>See the magic in action.</h2>
              <p>
                Enter a prompt below to see how EasyPrompt can transform your ideas into
                high-quality content in seconds.
              </p>
            </div>
            <div className="builder-form">
              <textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="Describe your role, skills, and goals..."
              />
              <div className="builder-actions">
                <button className="primary" onClick={() => alert('This is a demo. Sign up to generate content!')}>
                  Generate draft
                </button>
                <button className="ghost" onClick={() => setPrompt(tools[0].prompt)}>
                  Reset
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="foot-inner">
          <div>© {new Date().getFullYear()} EasyPrompt</div>
          <div className="socials">Built for modern creators • <a href="#">Launch faster</a></div>
        </div>
      </footer>
    </div>
  );
}