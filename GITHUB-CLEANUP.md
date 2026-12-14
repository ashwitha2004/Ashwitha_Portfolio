# GitHub cleanup plan — ashwitha2004

I could not change your GitHub account (no access). Everything below is ready to copy in by hand; each step is a few clicks.
Do the steps **in this order** — the first one matters most.

---

## Step 1 — Company repos (do first, ~5 min)

pinithub.com is a live company product. These public repos look like its code:

`forensic-doc`, `pinit_Image_detection`, `Pinit_Vault_portfolio`, `PINIT-client-verification`, `pinit-upload`, `Pinit_Vault_app`, `PinitVaultApp`

**Recommended:** ask PinitHUB if they may stay public. Until you hear back, make them private
(repo → Settings → scroll to *Danger Zone* → *Change visibility* → Private). Reversible any time.
Three of them have a dead Vercel demo link set as the homepage — clear it (see Step 3).

## Step 2 — Pin these 6 repos (profile → *Customize your pins*)

1. medical-rag-chatbot
2. Placement-Management-System
3. Learning-Management-System
4. Job_Search_Bot
5. Ash-y-sazon-website
6. ZOMATO-landing-page

## Step 3 — Description, homepage and topics for each pinned repo
(repo page → ⚙ next to *About*). Text is taken from your portfolio, so it matches.

| Repo | Description | Website | Topics |
|---|---|---|---|
| medical-rag-chatbot | RAG chatbot that answers medical questions from reference PDFs and cites the source file and page. LangChain, FAISS, Groq (Llama 3.3), Streamlit. | https://medical-rag-chatbot-khlrsjhnxdz5g2qfknn8af.streamlit.app | rag, langchain, faiss, llm, streamlit, groq, python, chatbot |
| Placement-Management-System | AI-powered placement platform with Student, Staff, HR and Admin dashboards, real-time interview signalling, ATS resume scoring and a Gemini chat assistant. MERN + Socket.IO. | https://placement-management-system-bice.vercel.app | mern, react, nodejs, mongodb, socket-io, google-gemini, jwt, oauth |
| Learning-Management-System | Full-stack e-learning platform: video courses, role-based access, Cloudinary media and Razorpay subscriptions with server-side signature verification. | https://learning-management-system-theta-lilac.vercel.app | mern, react, redux-toolkit, razorpay, cloudinary, jwt, tailwindcss |
| Job_Search_Bot | Automates job-application tailoring: scrapes listings, rewrites a résumé per posting with an LLM, builds a LaTeX PDF and re-scores it against an ATS loop. FastAPI, Playwright, GitHub Actions. | *(none yet)* | fastapi, python, playwright, llm, automation, github-actions, docker |
| Ash-y-sazon-website | Responsive restaurant landing site in React 19 with data-driven menu and awards. | https://ash-y-sazon-website.vercel.app | react, css, landing-page, vercel |
| ZOMATO-landing-page | Responsive, accessible food-discovery landing page in plain HTML, CSS and JavaScript with dark mode and scroll animations. Design practice, not affiliated with Zomato. | https://zomato-landing-page-eight-bice.vercel.app | html, css, javascript, responsive-design, accessibility |

Other repos you keep public (`AI-mock-interview`, `AI-Powered-Stock-Intelligence-Dashboard`, `smarttask-productivity-manager`, the data/ML ones): I haven't read their code, so I won't guess descriptions. Send me the repo you want described and I'll read it first. Clear the dead homepage links on the stock-dashboard and smarttask repos.

## Step 4 — Archive coursework (repo → Settings → Danger Zone → *Archive*)
Keeps them, hides the noise, nothing is deleted.

`week-1.0`, `week3`, `week4`, `week6devoops`, `JqueryW4`, `bootstraptemplate`, `HTMLFILE`, `JS-BUILDTASK`, `design-single-page-application`, `devoopsexp1`, `exp2devoopps`, `devopps-2experiment`, `devinternal`, `dev2`, `Record-Management-System`, `Book-Record-Management`, `DB-Book-Record-Management`, `DB-Book-Record-Management1`, `Neftlix_Analysis`, `Neftlix-Analysis`, `case-study-on-sentiment-analysis`, `Flutter-Project`, `gpt3-landing-page`, `https---github.com-ashwitha2004-Chatbot.AI`

(For the duplicate `Neftlix` pair and `DB-Book-Record-Management` ×3 you can instead delete the extras — your call; archiving is the safe choice.)

## Step 5 — Profile README
Repo `ashwitha2004/ashwitha2004` → edit `README.md` → replace everything with:

```markdown
# Kavvam Ashwitha — AI Full Stack Developer

I build **RAG chatbots over your documents**, **SaaS and web-app MVPs**, and **secure document workflows** with Python, FastAPI and React.
Currently an AI Full Stack Developer at PinitHUB, and open to freelance projects.

**[Portfolio & case studies](https://ashwitha-portfolio-blue.vercel.app)** · **[Start a project](https://ashwitha-portfolio-blue.vercel.app/#contact)** · [LinkedIn](https://www.linkedin.com/in/kavvam-ashwitha/)

## Selected work

| Project | What it is | Links |
|---|---|---|
| **MedAssist** | RAG chatbot that cites the source document and page for every answer | [Case study](https://ashwitha-portfolio-blue.vercel.app/case-studies/medassist/) · [Demo](https://medical-rag-chatbot-khlrsjhnxdz5g2qfknn8af.streamlit.app) · [Code](https://github.com/ashwitha2004/medical-rag-chatbot) |
| **Placement Management System** | Role-based hiring platform with real-time interviews and AI resume scoring | [Demo](https://placement-management-system-bice.vercel.app) · [Code](https://github.com/ashwitha2004/Placement-Management-System) |
| **Learning Management System** | Video-course platform with subscriptions and role-based access | [Demo](https://learning-management-system-theta-lilac.vercel.app) · [Code](https://github.com/ashwitha2004/Learning-Management-System) |
| **AI Job Application Automation** | Tailors a résumé per posting and checks it against an ATS loop | [Code](https://github.com/ashwitha2004/Job_Search_Bot) |

## Stack
Python · FastAPI · React · Next.js · Node.js · PostgreSQL · Supabase · MongoDB · LangChain · FAISS · Docker

## Contact
ashwithareddykavvam39@gmail.com
```

(Deliberately no animated widgets, no stats cards, no "student" wording.)

## Step 6 — Later (needs your screenshots/time)
- Add a screenshot and a "how to run" section to the READMEs of the 4 showcase repos that lack them.
- Keep committing real work; don't chase streaks.
