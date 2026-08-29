// ================== DATA MANAGEMENT ==================

const DEFAULT_CATEGORIES = [
    { name: "Education & Teaching", emoji: "🧑‍🏫" },
    { name: "Business & Productivity", emoji: "💼" },
    { name: "Data Analysis & Research", emoji: "🧠" },
    { name: "Marketing & Copywriting", emoji: "🧑‍💻" },
    { name: "Design & Content Creation", emoji: "🎨" },
    { name: "Entrepreneurship & Startups", emoji: "🧑‍💼" },
    { name: "Customer Support & Sales", emoji: "🤝" },
    { name: "Automation & No-Code Tools", emoji: "🤖" },
    { name: "Creative & Content Creation", emoji: "🎬" },
    { name: "UI/UX Design", emoji: "🧑‍🎨" },
    { name: "DevOps & Infrastructure", emoji: "🏗️" },
    { name: "Software Testing & QA", emoji: "🧪" },
    { name: "Marketing & Ads", emoji: "📈" },
    { name: "Influencer & UGC Creation", emoji: "📷" },
    { name: "Legal & Compliance", emoji: "📚" },
    { name: "Finance & Accounting", emoji: "💰" },
    { name: "Human Resources & Hiring", emoji: "💼" },
    { name: "Healthcare & Wellness", emoji: "👩‍⚕️" }
];

const DEFAULT_TOOLS = [
    // Education & Teaching
    { name: "ChatGPT", category: "Education & Teaching", emoji: "💬", description: "Lesson planning, quiz generation, simplified explanations", link: "https://openai.com", tags: ["education", "AI", "learning"] },
    { name: "Gamma", category: "Education & Teaching", emoji: "📊", description: "AI-based presentation creation", link: "https://gamma.app", tags: ["presentations", "education"] },
    { name: "Curipod", category: "Education & Teaching", emoji: "📝", description: "Interactive lesson slides and polls", link: "https://curipod.com", tags: ["teaching", "interactive", "engagement"] },
    { name: "Diffit", category: "Education & Teaching", emoji: "📚", description: "Simplify or level-up any article or topic", link: "https://diffit.me", tags: ["content", "education", "simplification"] },
    { name: "Quizizz AI", category: "Education & Teaching", emoji: "❓", description: "Auto-generate quizzes for classroom", link: "https://quizizz.com", tags: ["quizzes", "assessment", "education"] },
    
    // Business & Productivity
    { name: "Notion AI", category: "Business & Productivity", emoji: "✨", description: "Smart documentation, meeting notes, task summaries", link: "https://notion.so", tags: ["productivity", "documentation", "notes"] },
    { name: "ClickUp AI", category: "Business & Productivity", emoji: "✅", description: "Task automation and project writing assistance", link: "https://clickup.com", tags: ["project-management", "automation", "productivity"] },
    { name: "Fireflies", category: "Business & Productivity", emoji: "🎙️", description: "Auto-transcribe meetings and capture action items", link: "https://fireflies.ai", tags: ["transcription", "meetings", "productivity"] },
    
    // Data Analysis & Research
    { name: "ChatGPT Code Interpreter", category: "Data Analysis & Research", emoji: "💻", description: "Analyze, clean, and visualize data", link: "https://openai.com", tags: ["data-analysis", "coding", "research"] },
    { name: "MonkeyLearn", category: "Data Analysis & Research", emoji: "🐵", description: "Text classification and sentiment analysis", link: "https://monkeylearn.com", tags: ["text-analysis", "sentiment", "data"] },
    { name: "SheetAI", category: "Data Analysis & Research", emoji: "📊", description: "Use AI directly in spreadsheets", link: "https://www.sheetai.app", tags: ["spreadsheets", "data", "automation"] },
    { name: "Perplexity", category: "Data Analysis & Research", emoji: "🔍", description: "Research with citation-based answers", link: "https://perplexity.ai", tags: ["research", "citations", "search"] },
    { name: "Wolfram Alpha", category: "Data Analysis & Research", emoji: "🧮", description: "Advanced calculations and data querying", link: "https://www.wolframalpha.com", tags: ["calculations", "data", "analysis"] },
    
    // Marketing & Copywriting
    { name: "Jasper", category: "Marketing & Copywriting", emoji: "✍️", description: "High-quality copy, ad writing, and blogs", link: "https://jasper.ai", tags: ["copywriting", "marketing", "content"] },
    { name: "Copy.ai", category: "Marketing & Copywriting", emoji: "📝", description: "Email marketing, sales copy, product descriptions", link: "https://copy.ai", tags: ["copywriting", "marketing", "sales"] },
    { name: "Ocoya", category: "Marketing & Copywriting", emoji: "📱", description: "Social media content generation and scheduling", link: "https://ocoya.com", tags: ["social-media", "marketing", "content"] },
    { name: "Writesonic", category: "Marketing & Copywriting", emoji: "✨", description: "SEO-friendly content at scale", link: "https://writesonic.com", tags: ["content", "SEO", "marketing"] },
    { name: "Predis", category: "Marketing & Copywriting", emoji: "📸", description: "Create reels and post captions with hashtags", link: "https://predis.ai", tags: ["social-media", "reels", "marketing"] },
    
    // Design & Content Creation
    { name: "Leonardo AI", category: "Design & Content Creation", emoji: "🎨", description: "Concept art, product mockups, stylized assets", link: "https://leonardo.ai", tags: ["design", "art", "generation"] },
    { name: "Ideogram", category: "Design & Content Creation", emoji: "🖼️", description: "High-quality AI-generated posters and visuals", link: "https://ideogram.ai", tags: ["design", "visuals", "generation"] },
    { name: "RunwayML", category: "Design & Content Creation", emoji: "🎬", description: "AI video generation and editing", link: "https://runway.ml", tags: ["video", "editing", "generation"] },
    { name: "Pika", category: "Design & Content Creation", emoji: "🎥", description: "Convert scripts to videos with prompts", link: "https://pika.art", tags: ["video", "generation", "content"] },
    { name: "Kaiber", category: "Design & Content Creation", emoji: "🎵", description: "Turn music or images into animated clips", link: "https://www.kaiber.ai", tags: ["animation", "video", "creative"] },
    
    // Entrepreneurship & Startups
    { name: "Durable", category: "Entrepreneurship & Startups", emoji: "🏢", description: "Instant website creation", link: "https://durable.co", tags: ["website", "startup", "automation"] },
    { name: "Mixo", category: "Entrepreneurship & Startups", emoji: "📑", description: "Validate startup ideas with one-pagers", link: "https://mixo.io", tags: ["startup", "validation", "ideas"] },
    { name: "Beautiful.ai", category: "Entrepreneurship & Startups", emoji: "🎯", description: "Business pitch deck automation", link: "https://beautiful.ai", tags: ["presentations", "pitch", "startup"] },
    { name: "Brandmark", category: "Entrepreneurship & Startups", emoji: "🏷️", description: "Create logos, color palettes, and branding kits", link: "https://brandmark.io", tags: ["branding", "logo", "design"] },
    { name: "Tactiq", category: "Entrepreneurship & Startups", emoji: "🎙️", description: "Capture insights from team meetings via Zoom/Google Meet", link: "https://tactiq.io", tags: ["meetings", "transcription", "insights"] },
    
    // Customer Support & Sales
    { name: "CustomGPT", category: "Customer Support & Sales", emoji: "🤖", description: "Build AI chatbots for customer queries", link: "https://customgpt.ai", tags: ["chatbot", "support", "customer-service"] },
    { name: "Intercom Fin AI", category: "Customer Support & Sales", emoji: "💬", description: "Support automation with context", link: "https://intercom.com", tags: ["support", "automation", "customer-service"] },
    { name: "Tidio", category: "Customer Support & Sales", emoji: "💬", description: "AI assistant for live website chat", link: "https://tidio.com", tags: ["chatbot", "support", "customer-service"] },
    { name: "Drift", category: "Customer Support & Sales", emoji: "🚀", description: "Conversational sales funnel builder", link: "https://drift.com", tags: ["sales", "conversion", "automation"] },
    { name: "CrystalKnows", category: "Customer Support & Sales", emoji: "💎", description: "AI-powered personality-based selling", link: "https://crystalknows.com", tags: ["sales", "CRM", "personalization"] },
    
    // Automation & No-Code Tools
    { name: "Zapier", category: "Automation & No-Code Tools", emoji: "⚡", description: "Connect apps and automate workflows", link: "https://zapier.com", tags: ["automation", "integration", "no-code"] },
    { name: "Make (Integromat)", category: "Automation & No-Code Tools", emoji: "🔗", description: "Visual automation builder", link: "https://make.com", tags: ["automation", "integration", "no-code"] },
    { name: "Bardeen", category: "Automation & No-Code Tools", emoji: "🦁", description: "Automate browser tasks", link: "https://www.bardeen.ai", tags: ["automation", "browser", "productivity"] },
    { name: "Magical", category: "Automation & No-Code Tools", emoji: "✨", description: "Autofill and quick replies using AI memory", link: "https://getmagical.com", tags: ["automation", "productivity", "efficiency"] },
    { name: "Replit Ghostwriter", category: "Automation & No-Code Tools", emoji: "👻", description: "AI for coding and debugging", link: "https://replit.com", tags: ["coding", "AI", "development"] },
    
    // Creative & Content Creation
    { name: "Descript", category: "Creative & Content Creation", emoji: "✂️", description: "Edit videos and podcasts by editing text", link: "https://descript.com", tags: ["video", "podcast", "editing"] },
    { name: "ElevenLabs", category: "Creative & Content Creation", emoji: "🎙️", description: "Ultra-realistic voice generation", link: "https://elevenlabs.io", tags: ["voice", "audio", "generation"] },
    
    // UI/UX Design
    { name: "Uizard", category: "UI/UX Design", emoji: "🎨", description: "Convert wireframes and text into UI prototypes", link: "https://uizard.io", tags: ["UI", "design", "prototyping"] },
    { name: "Galileo AI", category: "UI/UX Design", emoji: "⭐", description: "Prompt-based UI generation", link: "https://www.galileo.ai", tags: ["UI", "design", "generation"] },
    { name: "Locofy", category: "UI/UX Design", emoji: "💻", description: "Turn Figma designs into production-ready code", link: "https://www.locofy.ai", tags: ["design-to-code", "UI", "development"] },
    { name: "GeniusUI", category: "UI/UX Design", emoji: "🧠", description: "AI UI component generator", link: "https://geniusui.app", tags: ["UI", "components", "design"] },
    { name: "Magician for Figma", category: "UI/UX Design", emoji: "✨", description: "AI-powered Figma plugin to generate copy, icons, and ideas", link: "https://www.magician.design", tags: ["Figma", "design", "automation"] },
    
    // DevOps & Infrastructure
    { name: "Ansible", category: "DevOps & Infrastructure", emoji: "🎯", description: "Automates infrastructure management with AI-powered playbooks", link: "https://www.ansible.com", tags: ["DevOps", "automation", "infrastructure"] },
    { name: "Terraform", category: "DevOps & Infrastructure", emoji: "🏗️", description: "AI-driven infrastructure as code (IaC) for provisioning and managing resources", link: "https://www.terraform.io", tags: ["IaC", "DevOps", "infrastructure"] },
    { name: "Kubernetes", category: "DevOps & Infrastructure", emoji: "☸️", description: "Orchestrates containers with AI for scaling and resource management", link: "https://kubernetes.io", tags: ["containers", "orchestration", "DevOps"] },
    { name: "Jenkins X", category: "DevOps & Infrastructure", emoji: "⚙️", description: "CI/CD automation enhanced by AI for faster development cycles", link: "https://jenkins-x.io", tags: ["CI/CD", "DevOps", "automation"] },
    { name: "DataDog", category: "DevOps & Infrastructure", emoji: "📊", description: "AI-based monitoring and performance management for DevOps", link: "https://datadog.com", tags: ["monitoring", "DevOps", "performance"] },
    { name: "New Relic", category: "DevOps & Infrastructure", emoji: "📈", description: "AI-driven insights for application performance monitoring and optimization", link: "https://newrelic.com", tags: ["monitoring", "APM", "DevOps"] },
    { name: "Seldon", category: "DevOps & Infrastructure", emoji: "🤖", description: "AI-powered platform for deploying machine learning models in production", link: "https://seldon.io", tags: ["ML", "deployment", "DevOps"] },
    { name: "GitLab", category: "DevOps & Infrastructure", emoji: "🦊", description: "Integrated CI/CD with AI features for pipeline optimization", link: "https://gitlab.com", tags: ["CI/CD", "DevOps", "Git"] },

    // Software Testing & QA
    { name: "Agent QA", category: "Software Testing & QA", emoji: "🧪", description: "Run natural-language web and mobile regression tests with persistent execution memory and UI adaptation", link: "https://github.com/vostride/agent-qa", tags: ["testing", "web", "mobile", "regression"] },
    
    // Marketing & Ads
    { name: "AdCreative.ai", category: "Marketing & Ads", emoji: "🎯", description: "Generate ad creatives for Facebook, Google, and more", link: "https://adcreative.ai", tags: ["advertising", "marketing", "generation"] },
    { name: "Surfer SEO", category: "Marketing & Ads", emoji: "🌊", description: "Optimize content based on keyword strategy", link: "https://surferseo.com", tags: ["SEO", "content", "marketing"] },
    { name: "Postwise", category: "Marketing & Ads", emoji: "📱", description: "AI-powered LinkedIn and Twitter content writer", link: "https://postwise.ai", tags: ["social-media", "content", "marketing"] },
    
    // Influencer & UGC Creation
    { name: "HeyGen", category: "Influencer & UGC Creation", emoji: "🎬", description: "AI-generated spokesperson videos", link: "https://heygen.com", tags: ["video", "generation", "marketing"] },
    { name: "Colossyan", category: "Influencer & UGC Creation", emoji: "🎥", description: "AI presenters for product demos", link: "https://www.colossyan.com", tags: ["video", "presentation", "demo"] },
    { name: "DeepBrain", category: "Influencer & UGC Creation", emoji: "🧠", description: "Turn scripts into presenter-led videos", link: "https://www.deepbrain.io", tags: ["video", "generation", "presentation"] },
    { name: "Synthesia", category: "Influencer & UGC Creation", emoji: "🤖", description: "Create training and product videos with avatars", link: "https://www.synthesia.io", tags: ["video", "avatar", "training"] },
    { name: "Flair.ai", category: "Influencer & UGC Creation", emoji: "✨", description: "UGC-style visuals and product images", link: "https://flair.ai", tags: ["UGC", "design", "marketing"] },
    
    // Legal & Compliance
    { name: "Spellbook", category: "Legal & Compliance", emoji: "📋", description: "Draft, review, and negotiate contracts using AI", link: "https://www.spellbook.legal", tags: ["legal", "contracts", "compliance"] },
    { name: "Harvey", category: "Legal & Compliance", emoji: "⚖️", description: "Legal assistant AI for law firms", link: "https://www.harvey.ai", tags: ["legal", "AI", "law"] },
    { name: "Latch.ai", category: "Legal & Compliance", emoji: "🔐", description: "Summarize and understand legal documents", link: "https://latch.ai", tags: ["legal", "documents", "compliance"] },
    { name: "DoNotPay", category: "Legal & Compliance", emoji: "⚡", description: "AI legal bot for consumer rights and small claims", link: "https://www.donotpay.com", tags: ["legal", "consumer-rights", "AI"] },
    { name: "CaseText", category: "Legal & Compliance", emoji: "📚", description: "Legal research and case analysis via AI", link: "https://casetext.com", tags: ["legal", "research", "analysis"] },
    
    // Finance & Accounting
    { name: "Datarails", category: "Finance & Accounting", emoji: "📊", description: "Financial planning and analysis with AI insights", link: "https://www.datarails.com", tags: ["finance", "planning", "analytics"] },
    { name: "Truewind", category: "Finance & Accounting", emoji: "💰", description: "AI-powered bookkeeping for startups", link: "https://www.truewindfinance.com", tags: ["bookkeeping", "accounting", "startup"] },
    { name: "LiveFlow", category: "Finance & Accounting", emoji: "📈", description: "Sync accounting data into Google Sheets", link: "https://www.liveflowapp.com", tags: ["accounting", "automation", "spreadsheets"] },
    { name: "Khatabook AI", category: "Finance & Accounting", emoji: "📓", description: "Small business cashflow management", link: "https://khatabook.com", tags: ["accounting", "cashflow", "business"] },
    { name: "Tally", category: "Finance & Accounting", emoji: "📊", description: "Bookkeeping copilot for founders and accountants", link: "https://www.usetally.com", tags: ["bookkeeping", "accounting", "finance"] },
    { name: "Vic.ai", category: "Finance & Accounting", emoji: "🤖", description: "Invoice processing and approvals automation", link: "https://vic.ai", tags: ["invoicing", "automation", "finance"] },
    
    // Human Resources & Hiring
    { name: "Paradox", category: "Human Resources & Hiring", emoji: "🤖", description: "AI chatbot to screen and schedule candidates", link: "https://www.paradox.ai", tags: ["HR", "recruiting", "chatbot"] },
    { name: "HireVue", category: "Human Resources & Hiring", emoji: "📹", description: "Video interview analysis with AI", link: "https://www.hirevue.com", tags: ["HR", "recruiting", "interview"] },
    { name: "Metaview", category: "Human Resources & Hiring", emoji: "📝", description: "Auto-write candidate interview notes", link: "https://www.metaview.it", tags: ["HR", "recruiting", "automation"] },
    { name: "Pymetrics", category: "Human Resources & Hiring", emoji: "🧠", description: "Neuroscience-based hiring decisions with AI", link: "https://www.pymetrics.ai", tags: ["HR", "recruiting", "assessment"] },
    { name: "PeopleGPT", category: "Human Resources & Hiring", emoji: "👥", description: "Find and evaluate talent using prompt-based search", link: "https://peoplegpt.ai", tags: ["HR", "recruiting", "search"] },
    
    // Healthcare & Wellness
    { name: "Glass AI", category: "Healthcare & Wellness", emoji: "🏥", description: "Diagnose and explain medical symptoms", link: "https://glass.health", tags: ["healthcare", "diagnosis", "medical"] },
    { name: "Hippocratic AI", category: "Healthcare & Wellness", emoji: "⚕️", description: "LLMs designed for healthcare advice", link: "https://www.hippocraticai.com", tags: ["healthcare", "wellness", "medical"] },
    { name: "Nabla", category: "Healthcare & Wellness", emoji: "👨‍⚕️", description: "Copilot for doctors to summarize consultations", link: "https://www.nabla.com", tags: ["healthcare", "medical", "doctor"] },
    { name: "Woebot", category: "Healthcare & Wellness", emoji: "🤖", description: "Mental health AI companion", link: "https://www.woebot.io", tags: ["wellness", "mental-health", "chatbot"] },
    { name: "HealthGPT", category: "Healthcare & Wellness", emoji: "💊", description: "Track symptoms, medications, and health records", link: "https://healthgpt.com", tags: ["healthcare", "tracking", "wellness"] }
];

// ================== STATE MANAGEMENT ==================

let state = {
    categories: [],
    tools: [],
    selectedCategory: null,
    searchQuery: ""
};

// ================== LOCAL STORAGE ==================

const STORAGE_KEYS = {
    CATEGORIES: "ai-toolbox-categories",
    TOOLS: "ai-toolbox-tools"
};

function loadFromStorage() {
    const storedCategories = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    const storedTools = localStorage.getItem(STORAGE_KEYS.TOOLS);
    
    state.categories = storedCategories ? JSON.parse(storedCategories) : DEFAULT_CATEGORIES;
    state.tools = storedTools ? JSON.parse(storedTools) : DEFAULT_TOOLS;
}

function saveToStorage() {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(state.categories));
    localStorage.setItem(STORAGE_KEYS.TOOLS, JSON.stringify(state.tools));
}

// ================== RENDERING ==================

function renderCategories() {
    const categoriesList = document.getElementById("categoriesList");
    categoriesList.innerHTML = "";
    
    state.categories.forEach(category => {
        const toolCount = state.tools.filter(t => t.category === category.name).length;
        const btn = document.createElement("button");
        btn.className = `category-btn ${state.selectedCategory === category.name ? "active" : ""}`;
        btn.innerHTML = `
            <span>${category.emoji} ${category.name}</span>
            <span class="category-badge">${toolCount}</span>
        `;
        btn.addEventListener("click", () => selectCategory(category.name));
        categoriesList.appendChild(btn);
    });
}

function renderTools() {
    const toolsGrid = document.getElementById("toolsGrid");
    const noResults = document.getElementById("noResults");
    
    let filteredTools = state.tools;
    
    // Filter by category
    if (state.selectedCategory) {
        filteredTools = filteredTools.filter(t => t.category === state.selectedCategory);
    }
    
    // Filter by search query
    if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filteredTools = filteredTools.filter(tool => 
            tool.name.toLowerCase().includes(query) ||
            tool.description.toLowerCase().includes(query) ||
            tool.tags.some(tag => tag.toLowerCase().includes(query))
        );
    }
    
    toolsGrid.innerHTML = "";
    
    if (filteredTools.length === 0) {
        noResults.style.display = "block";
        return;
    } else {
        noResults.style.display = "none";
    }
    
    filteredTools.forEach(tool => {
        const card = document.createElement("div");
        card.className = "tool-card";
        card.innerHTML = `
            <div class="tool-header">
                <span class="tool-emoji">${tool.emoji}</span>
                <span class="tool-name">${tool.name}</span>
            </div>
            <div class="tool-category">${state.categories.find(c => c.name === tool.category)?.emoji || "📌"} ${tool.category}</div>
            <p class="tool-description">${tool.description}</p>
            <div class="tool-tags">
                ${tool.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
            </div>
            ${tool.link ? `<a href="${tool.link}" target="_blank" class="tool-link">Visit Website →</a>` : ""}
        `;
        card.addEventListener("click", () => showToolDetail(tool));
        toolsGrid.appendChild(card);
    });
}

function renderActiveFilters() {
    const activeFilters = document.getElementById("activeFilters");
    activeFilters.innerHTML = "";
    
    if (state.selectedCategory) {
        const categoryEmoji = state.categories.find(c => c.name === state.selectedCategory)?.emoji;
        const filterTag = document.createElement("div");
        filterTag.className = "filter-tag";
        filterTag.innerHTML = `
            ${categoryEmoji} ${state.selectedCategory}
            <button type="button">✕</button>
        `;
        filterTag.querySelector("button").addEventListener("click", () => selectCategory(null));
        activeFilters.appendChild(filterTag);
    }
    
    if (state.searchQuery) {
        const searchTag = document.createElement("div");
        searchTag.className = "filter-tag";
        searchTag.innerHTML = `
            🔍 "${state.searchQuery}"
            <button type="button">✕</button>
        `;
        searchTag.querySelector("button").addEventListener("click", () => {
            document.getElementById("searchInput").value = "";
            state.searchQuery = "";
            renderTools();
            renderActiveFilters();
        });
        activeFilters.appendChild(searchTag);
    }
}

function updateCategorySelect() {
    const select = document.getElementById("toolCategory");
    select.innerHTML = '<option value="">Select a category</option>';
    state.categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category.name;
        option.textContent = `${category.emoji} ${category.name}`;
        select.appendChild(option);
    });
}

// ================== EVENT HANDLERS ==================

function selectCategory(categoryName) {
    state.selectedCategory = state.selectedCategory === categoryName ? null : categoryName;
    renderCategories();
    renderTools();
    renderActiveFilters();
}

function showToolDetail(tool) {
    const modal = document.getElementById("toolDetailModal");
    const content = document.getElementById("toolDetail");
    
    const category = state.categories.find(c => c.name === tool.category);
    
    content.innerHTML = `
        <div class="tool-detail-header">
            <span class="tool-detail-emoji">${tool.emoji}</span>
            <div>
                <h2 class="tool-detail-title">${tool.name}</h2>
                <div class="tool-detail-category">${category?.emoji || "📌"} ${tool.category}</div>
            </div>
        </div>
        
        <div class="tool-detail-section">
            <h3>Description</h3>
            <p>${tool.description}</p>
        </div>
        
        <div class="tool-detail-section">
            <h3>Tags</h3>
            <div class="tool-detail-tags">
                ${tool.tags.map(tag => `<span class="tool-detail-tag">${tag}</span>`).join("")}
            </div>
        </div>
        
        ${tool.link ? `
            <a href="${tool.link}" target="_blank" class="tool-detail-link">Visit Official Website →</a>
        ` : ""}
    `;
    
    modal.classList.add("active");
}

function openAddToolModal() {
    document.getElementById("addToolModal").classList.add("active");
    updateCategorySelect();
}

function closeAddToolModal() {
    document.getElementById("addToolModal").classList.remove("active");
    document.getElementById("addToolForm").reset();
}

function openAddCategoryModal() {
    document.getElementById("addCategoryModal").classList.add("active");
}

function closeAddCategoryModal() {
    document.getElementById("addCategoryModal").classList.remove("active");
    document.getElementById("addCategoryForm").reset();
}

function handleAddTool(e) {
    e.preventDefault();
    
    const toolName = document.getElementById("toolName").value.trim();
    const toolCategory = document.getElementById("toolCategory").value;
    const toolEmoji = document.getElementById("toolEmoji").value.trim() || "🔧";
    const toolDescription = document.getElementById("toolDescription").value.trim();
    const toolLink = document.getElementById("toolLink").value.trim();
    const toolTags = document.getElementById("toolTags").value
        .split(",")
        .map(tag => tag.trim())
        .filter(tag => tag);
    
    if (!toolName || !toolCategory || !toolDescription) {
        alert("Please fill in all required fields");
        return;
    }
    
    const newTool = {
        name: toolName,
        category: toolCategory,
        emoji: toolEmoji,
        description: toolDescription,
        link: toolLink || "",
        tags: toolTags
    };
    
    state.tools.push(newTool);
    saveToStorage();
    closeAddToolModal();
    renderCategories();
    renderTools();
    
    // Show success message
    alert(`✅ Tool "${toolName}" added successfully!`);
}

function handleAddCategory(e) {
    e.preventDefault();
    
    const categoryName = document.getElementById("categoryName").value.trim();
    const categoryEmoji = document.getElementById("categoryEmoji").value.trim();
    
    if (!categoryName || !categoryEmoji) {
        alert("Please fill in all required fields");
        return;
    }
    
    // Check for duplicates
    if (state.categories.some(c => c.name.toLowerCase() === categoryName.toLowerCase())) {
        alert("This category already exists!");
        return;
    }
    
    const newCategory = {
        name: categoryName,
        emoji: categoryEmoji
    };
    
    state.categories.push(newCategory);
    saveToStorage();
    closeAddCategoryModal();
    renderCategories();
    updateCategorySelect();
    
    // Show success message
    alert(`✅ Category "${categoryName}" added successfully!`);
}

function handleSearch(e) {
    state.searchQuery = e.target.value;
    renderTools();
    renderActiveFilters();
}

// ================== MODAL MANAGEMENT ==================

function closeAllModals() {
    document.querySelectorAll(".modal").forEach(modal => {
        modal.classList.remove("active");
    });
}

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
        e.target.classList.remove("active");
    }
});

// ================== EVENT LISTENERS ==================

function initializeEventListeners() {
    // Add Tool Modal
    document.getElementById("addToolBtn").addEventListener("click", openAddToolModal);
    document.getElementById("closeToolModal").addEventListener("click", closeAddToolModal);
    document.getElementById("cancelToolBtn").addEventListener("click", closeAddToolModal);
    document.getElementById("addToolForm").addEventListener("submit", handleAddTool);
    
    // Add Category Modal
    document.getElementById("addCategoryBtn").addEventListener("click", openAddCategoryModal);
    document.getElementById("closeCategoryModal").addEventListener("click", closeAddCategoryModal);
    document.getElementById("cancelCategoryBtn").addEventListener("click", closeAddCategoryModal);
    document.getElementById("addCategoryForm").addEventListener("submit", handleAddCategory);
    
    // Detail Modal
    document.getElementById("closeDetailModal").addEventListener("click", () => {
        document.getElementById("toolDetailModal").classList.remove("active");
    });
    
    // Search
    document.getElementById("searchInput").addEventListener("input", handleSearch);
}

// ================== INITIALIZATION ==================

function init() {
    loadFromStorage();
    initializeEventListeners();
    renderCategories();
    renderTools();
    renderActiveFilters();
}

// Start the app
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
