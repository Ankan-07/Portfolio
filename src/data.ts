export const email = 'ankanbanerjee12345@gmail.com'
export const github = 'https://github.com/Ankan-07'
export const linkedin = 'https://www.linkedin.com/in/ankan-banerjee-56b102272'
export const resume = '/Ankan-Banerjee-Resume.pdf'

export type Project = {
  id: string
  name: string
  category: string
  summary: string
  stack: string[]
  url: string
  steps: [string, string][]
  decision: string
}

export const projects: Project[] = [
  {
    id: 'revive',
    name: 'REVIVE',
    category: 'Agentic revenue recovery',
    summary:
      'An 11-node agent that diagnoses failed payments and checks each recovery action against financial rules.',
    stack: ['FastAPI', 'LangGraph', 'Redis', 'ARQ', 'PostgreSQL', 'Docker', 'React'],
    url: 'https://revive-37x.pages.dev',
    steps: [
      [
        'Webhook intake',
        'FastAPI queues the event in Redis and returns HTTP 202 so the sender doesn’t wait for the agent.',
      ],
      [
        'Background worker',
        'ARQ workers handle queued jobs and hourly scans. A per-case lock limits each case to one active run.',
      ],
      [
        'Agent diagnosis',
        'An 11-node LangGraph workflow uses an LLM to diagnose the problem and propose a recovery action.',
      ],
      [
        'Policy checks',
        'Code evaluates the proposal against financial rules. Database constraints guard against duplicate actions and LangSmith records the trace.',
      ],
    ],
    decision:
      'A language model can explain why a payment failed. I kept authorization in deterministic code so each proposal has to pass the same checks.',
  },
  {
    id: 'onekey',
    name: 'Onekey',
    category: 'Self-hosted LLM gateway',
    summary:
      'One API key for 12 model providers, with effort-based routing and automatic failover across providers.',
    stack: ['FastAPI', 'httpx', 'SQLAlchemy', 'PostgreSQL', 'TypeScript', 'Next.js'],
    url: 'https://onekey-swart.vercel.app',
    steps: [
      [
        'Compatible API',
        'The gateway accepts OpenAI- and Anthropic-compatible requests. Applications use one access token.',
      ],
      [
        'Model routing',
        'The requested effort level determines which models are candidates for the request.',
      ],
      [
        'Provider failover',
        'When a provider returns a rate limit or error, the gateway can try the next candidate through httpx.',
      ],
      [
        'Usage tracking',
        'The dashboard shows per-request usage and gives users a place to manage provider keys.',
      ],
    ],
    decision:
      'Provider credentials need to be recoverable for outbound calls, so I encrypted them with AES-256-GCM. The gateway only needs to verify its own access tokens, so it stores SHA-256 hashes.',
  },
  {
    id: 'autolab',
    name: 'Auto Lab',
    category: 'Agentic AutoML',
    summary:
      'A pipeline that trains and compares 8–11 models on tabular data, serves predictions, and monitors input drift.',
    stack: ['Python', 'LangGraph', 'Celery', 'FastAPI', 'Redis', 'PostgreSQL', 'Docker', 'React'],
    url: 'https://auto-lab-6yr.pages.dev',
    steps: [
      [
        'Data preparation',
        'LangGraph coordinates cleaning, feature engineering and conditional retries for tabular uploads.',
      ],
      [
        'Model selection',
        'The pipeline evaluates 8–11 candidates from scikit-learn, XGBoost and LightGBM with three-fold hyperparameter search.',
      ],
      [
        'Prediction API',
        'FastAPI serves models from S3-compatible storage with field validation, hashed keys and Redis rate limits. SHAP contributions inform the explanations.',
      ],
      [
        'Drift monitoring',
        'Celery Beat schedules daily comparisons of incoming features against the training distribution using Population Stability Index.',
      ],
    ],
    decision:
      'I tested drift detection by sending 40 predictions with shifted inputs. Both the model and API dashboards flagged the affected feature.',
  },
  {
    id: 'rag',
    name: 'Multimodal RAG',
    category: 'PDF intelligence',
    summary:
      'A document search system that answers questions using text, tables, and images, with references to the original PDF.',
    stack: [
      'LangChain',
      'ChromaDB',
      'Gemma 3',
      'Unstructured',
      'Sentence Transformers',
      'Streamlit',
    ],
    url: github + '/Multimodal-RAG',
    steps: [
      [
        'PDF parsing',
        'Unstructured partitions each PDF at high resolution to extract text, tables and images.',
      ],
      [
        'Visual summaries',
        'Gemma-3-12b-it summarizes the chunks, including visual information. The pipeline keeps links to the original content.',
      ],
      [
        'Vector retrieval',
        'all-MiniLM-L6-v2 embeds the summaries. ChromaDB retrieves the closest matches to each question.',
      ],
      [
        'Grounded answers',
        'An OpenRouter-hosted model receives text and original images. The CLI and Streamlit app keep source references and JSON interaction logs.',
      ],
    ],
    decision:
      'A chart can be hard to find with text search alone. I indexed its description for retrieval and passed the original image to the answering model so it could inspect the details.',
  },
  {
    id: 'pressure',
    name: 'PressureNet',
    category: 'Football analytics',
    summary:
      'A Transformer that estimates how well a player carries the ball under pressure. It reached 0.847 ROC AUC against a 0.74 baseline.',
    stack: ['PyTorch', 'scikit-learn', 'FastAPI', 'Streamlit', 'Docker'],
    url: 'https://pressure-net.vercel.app',
    steps: [
      [
        'Spatial features',
        'I derived 15 features from StatsBomb 360 data, including closing velocity, Voronoi space and pass-lane density.',
      ],
      [
        'Sequence modeling',
        'A Transformer encoder processes three time steps to estimate the likelihood of success in context.',
      ],
      [
        'Calibration',
        'Platt scaling converts logits to calibrated probabilities. The difference between actual and expected outcomes forms the Pressure-Adjusted Performance metric.',
      ],
      [
        'Player comparison',
        'A containerized FastAPI service powers a Streamlit dashboard with La Liga player rankings, pitch plots and attention heatmaps.',
      ],
    ],
    decision:
      'A successful carry in open space and one under heavy pressure are different tasks. I compared outcomes with expected probabilities across a full La Liga season to account for that difference.',
  },
]

export const skills = [
  ['Languages', 'Python, SQL, TypeScript, JavaScript'],
  ['Backend', 'FastAPI, Flask, Node.js, Express, REST APIs, SQLAlchemy, httpx'],
  [
    'AI systems',
    'LangGraph, LangChain, LangSmith, RAG, ChromaDB, Sentence Transformers, Unstructured, LLM APIs',
  ],
  ['Machine learning', 'PyTorch, Transformers, scikit-learn, XGBoost, LightGBM, SHAP, MLflow'],
  [
    'Data & infrastructure',
    'PostgreSQL, Supabase, Redis, Celery, ARQ, Docker, Git, GitHub Actions, pytest',
  ],
  ['Interfaces', 'React, Next.js, Streamlit'],
]
