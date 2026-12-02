---
kind: vendored
repository: https://github.com/Shubhamsaboo/awesome-llm-apps
commit: 416f8569c805fcde6125a2531760637be690f678
sourcePath: .
licenses:
  - Apache-2.0
licenseFiles:
  - LICENSE
dependencies:
  - Python and the retained per-example requirements files
  - Selected examples require user-authorized provider accounts, local models,
    or MCP servers
changes: Preserved the existing local guide and added pinned technical resources.
validation: Reviewed Git modes and exact bytes, Windows-portable paths, license
  texts, links, and notebook JSON as applicable. Hosted services, full runtimes,
  and browser integrations were not exercised.
review: Archived workflows are stored outside control directories. Source was
  screened for common secret signatures. Read usage and network boundaries
  before running any retained example. The data analysis example uses
  PandasTools, and the MCP example launches or contacts external servers.
  Inspect their inputs, tool permissions and destinations before running.
catalog:
  kind: skill
  capabilities:
    - Hybrid and local RAG, RAG diagnostics, trust gates, and MCP examples
  compatibility:
    - Codex
  verification: static
  resources:
    examples/advanced_ai_agents/multi_agent_apps/multi_agent_trust_layer/README.md:
      description: multi agent trust layer
      requires:
        - examples/advanced_ai_agents/multi_agent_apps/multi_agent_trust_layer/multi_agent_trust_layer.py
        - examples/advanced_ai_agents/multi_agent_apps/multi_agent_trust_layer/requirements.txt
    examples/advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/README.md:
      description: trust gated agent team
      requires:
        - examples/advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/requirements.txt
        - examples/advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/trust_gated_agents.py
    examples/mcp_ai_agents/dependency_upgrade_advisor/README.md:
      description: dependency upgrade advisor
      requires:
        - examples/mcp_ai_agents/dependency_upgrade_advisor/dependency_upgrade_advisor.py
        - examples/mcp_ai_agents/dependency_upgrade_advisor/requirements.txt
    examples/rag_tutorials/hybrid_search_rag/README.md:
      description: hybrid search rag
      requires:
        - examples/rag_tutorials/hybrid_search_rag/main.py
        - examples/rag_tutorials/hybrid_search_rag/requirements.txt
    examples/rag_tutorials/local_hybrid_search_rag/README.md:
      description: local hybrid search rag
      requires:
        - examples/rag_tutorials/local_hybrid_search_rag/local_main.py
        - examples/rag_tutorials/local_hybrid_search_rag/requirements.txt
    examples/rag_tutorials/rag_failure_diagnostics_clinic/README.md:
      description: rag failure diagnostics clinic
      requires:
        - examples/rag_tutorials/rag_failure_diagnostics_clinic/rag_failure_diagnostics_clinic.py
        - examples/rag_tutorials/rag_failure_diagnostics_clinic/requirements.txt
    examples/starter_ai_agents/ai_data_analysis_agent/README.md:
      description: ai data analysis agent
      requires:
        - examples/starter_ai_agents/ai_data_analysis_agent/ai_data_analyst.py
        - examples/starter_ai_agents/ai_data_analysis_agent/requirements.txt
  omittedResources:
    - sourcePath: advanced_ai_agents/autonomous_game_playing_agent_apps/ai_3dpygame_r1
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/autonomous_game_playing_agent_apps/ai_chess_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/autonomous_game_playing_agent_apps/ai_tic_tac_toe_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ag2_adaptive_research_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_competitor_intelligence_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_finance_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_game_design_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_legal_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_real_estate_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_recruitment_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_sales_intelligence_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_services_agency
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_teaching_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_travel_planner_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/ai_vc_due_diligence_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/llm_panel_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_coding_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_design_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/agent_teams/multimodal_uiux_feedback_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/ai_financial_coach_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/ai_home_renovation_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/ai_mental_wellbeing_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/ai_news_and_podcast_agents
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/ai_self_evolving_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/devpulse_ai
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/multi_agent_apps/product_launch_intelligence_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/ai_consultant_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/ai_deep_research_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/ai_fraud_investigation_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/ai_health_fitness_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/ai_investment_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/ai_journalist_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/ai_meeting_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/ai_movie_production_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/ai_system_architect_r1
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/earnings_call_analyst_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_ai_agents/single_agent_apps/research_agent_gemini_interaction_api
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/chat_with_X_tutorials/chat_with_github
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/chat_with_X_tutorials/chat_with_gmail
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/chat_with_X_tutorials/chat_with_pdf
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/chat_with_X_tutorials/chat_with_research_papers
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/chat_with_X_tutorials/chat_with_substack
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/chat_with_X_tutorials/chat_with_youtube_videos
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/excaliflow
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/llm_apps_with_memory_tutorials/ai_arxiv_agent_memory
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/llm_apps_with_memory_tutorials/ai_travel_agent_memory
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/llm_apps_with_memory_tutorials/llama3_stateful_chat
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/llm_apps_with_memory_tutorials/llm_app_personalized_memory
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/llm_apps_with_memory_tutorials/local_chatgpt_with_memory
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/llm_apps_with_memory_tutorials/multi_llm_memory
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/llm_finetuning_tutorials/gemma3_finetuning
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/llm_finetuning_tutorials/llama3.2_finetuning
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/llm_optimization_tools/headroom_context_optimization
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/llm_optimization_tools/toonify_token_optimization
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/needle
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/ripple
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: advanced_llm_apps/take-back-your-tv
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: agent_skills
      reason: Native skills have separate catalog entries or remain available at the
        pin.
    - sourcePath: agent_skills/advisor-orchestrator-worker
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: agent_skills/commit-archaeologist
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: agent_skills/dependency-doctor
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: agent_skills/first-reader
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: agent_skills/project-graveyard
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: agent_skills/scope-creep-detector
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: agent_skills/self-improving-agent-skills
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: agent_skills/thinking-out-loud
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: ai_agent_framework_crash_course/google_adk_crash_course
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: ai_agent_framework_crash_course/openai_sdk_crash_course
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: always_on_agents/always_on_hn_briefing_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: always_on_agents/release_radar_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: generative_ui_agents
      reason: The pinned source retains the complete projects. Native MCP builders
        have standalone entries.
    - sourcePath: generative_ui_agents/ai-dashboard-canvas-agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: generative_ui_agents/ai-deep-research-agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: generative_ui_agents/ai-financial-coach-agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: generative_ui_agents/ai-mcp-app-builder
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: generative_ui_agents/ai-shadcn-component-generator
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: generative_ui_agents/generative-ui-starter-project
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: generative_ui_agents/mcp-apps-generative-ui-showcase
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: mcp_ai_agents/ai_travel_planner_mcp_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: mcp_ai_agents/browser_mcp_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: mcp_ai_agents/github_mcp_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: mcp_ai_agents/multi_mcp_agent_router
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: mcp_ai_agents/notion_mcp_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: mcp_ai_agents/openai_remote_mcp_bridge
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/agentic_rag_embedding_gemma
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/agentic_rag_with_reasoning
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/agentic_typed_rag_pydanticai
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/ai_blog_search
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/autonomous_rag
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/contextualai_rag_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/corrective_rag
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/deepseek_local_rag_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/gemini_agentic_rag
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/knowledge_graph_rag_citations
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/llama3.1_local_rag
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/local_rag_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/multimodal_agentic_rag
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/rag-as-a-service
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/rag_agent_cohere
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/rag_chain
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/rag_database_routing
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: rag_tutorials/vision_rag
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/ai_blog_to_podcast_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/ai_breakup_recovery_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/ai_medical_imaging_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/ai_meme_generator_agent_browseruse
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/ai_music_generator_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/ai_travel_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/ai_x402_paying_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/mixture_of_agents
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/multimodal_ai_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/openai_research_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/web_scraping_ai_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: starter_ai_agents/xai_finance_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: voice_ai_agents/ai_audio_tour_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: voice_ai_agents/customer_support_voice_agent
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: voice_ai_agents/insurance_claim_live_agent_team
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
    - sourcePath: voice_ai_agents/voice_rag_openaisdk
      reason: Linked reference is outside this retained workflow. Consult the source
        at the pinned commit.
sourceKind: tree
fileMap:
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4
  upstream/README.md:
    sourcePath: README.md
    mode: "100644"
    sha256: cf659d2605c0d695b0b05f20afa6373565fa65831ee0215f231670cf4f141e5e
  examples/advanced_ai_agents/multi_agent_apps/multi_agent_trust_layer/README.md:
    sourcePath: advanced_ai_agents/multi_agent_apps/multi_agent_trust_layer/README.md
    mode: "100644"
    sha256: 57b82e2e686a5e50de50343695c2becaf3f9f29925eac155cdebb8aa754d9d52
  examples/advanced_ai_agents/multi_agent_apps/multi_agent_trust_layer/multi_agent_trust_layer.py:
    sourcePath: advanced_ai_agents/multi_agent_apps/multi_agent_trust_layer/multi_agent_trust_layer.py
    mode: "100644"
    sha256: 208b7b44958c03383e280fe129a29af356c2f2a2307820097e9a6e9335b0f01d
  examples/advanced_ai_agents/multi_agent_apps/multi_agent_trust_layer/requirements.txt:
    sourcePath: advanced_ai_agents/multi_agent_apps/multi_agent_trust_layer/requirements.txt
    mode: "100644"
    sha256: a18fff893a90061eed874102bdd758035df1856333de5749b3988700821b6b4b
  examples/advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/README.md:
    sourcePath: advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/README.md
    mode: "100644"
    sha256: d45f9b20eb6e1798a221a60384c5ee5bbf9e193a8757a9a4ca8cc991c9e88068
  examples/advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/requirements.txt:
    sourcePath: advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/requirements.txt
    mode: "100644"
    sha256: 79822966f7f4622cfec202a5d8b4bac9346f30b45bf9a03900f19becb6b3f8c6
  examples/advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/trust_gated_agents.py:
    sourcePath: advanced_ai_agents/multi_agent_apps/trust_gated_agent_team/trust_gated_agents.py
    mode: "100644"
    sha256: fdb778fa6f55edda2e0aa24e64cde22c8409579b75b3da09930df36072b7c19b
  examples/mcp_ai_agents/dependency_upgrade_advisor/README.md:
    sourcePath: mcp_ai_agents/dependency_upgrade_advisor/README.md
    mode: "100644"
    sha256: 5fd972eb8ce428b9158e09489b543488cca3caae06f60a3ce3fa2c48bf4a809b
  examples/mcp_ai_agents/dependency_upgrade_advisor/dependency_upgrade_advisor.py:
    sourcePath: mcp_ai_agents/dependency_upgrade_advisor/dependency_upgrade_advisor.py
    mode: "100644"
    sha256: 98a794b3a0eea25f2fdf3c578f640e50a0d5da99c23624d8aa4b11ba50ef95ce
  examples/mcp_ai_agents/dependency_upgrade_advisor/requirements.txt:
    sourcePath: mcp_ai_agents/dependency_upgrade_advisor/requirements.txt
    mode: "100644"
    sha256: 7957932a8b1d0d617c04290cb7b1a7f220be26aa4fd23bc5346f7b9304a1b56d
  examples/rag_tutorials/hybrid_search_rag/README.md:
    sourcePath: rag_tutorials/hybrid_search_rag/README.md
    mode: "100644"
    sha256: 1908972511f66226b4cc11fd0097591bae8986e4364e6a0072a607616b32d75b
  examples/rag_tutorials/hybrid_search_rag/main.py:
    sourcePath: rag_tutorials/hybrid_search_rag/main.py
    mode: "100644"
    sha256: 5fd170d11663666788f91cbc9f7c0e0d1124b7290e74954a463cd51534969bb9
  examples/rag_tutorials/hybrid_search_rag/requirements.txt:
    sourcePath: rag_tutorials/hybrid_search_rag/requirements.txt
    mode: "100644"
    sha256: 974958236e9eb98305d60463f74af5f9113c68990f0259dba8db6fe90bd4119f
  examples/rag_tutorials/local_hybrid_search_rag/README.md:
    sourcePath: rag_tutorials/local_hybrid_search_rag/README.md
    mode: "100644"
    sha256: 51425344aa3422bfad72231649269c2f444a73f0717a18a938b0bbe00c645f73
  examples/rag_tutorials/local_hybrid_search_rag/local_main.py:
    sourcePath: rag_tutorials/local_hybrid_search_rag/local_main.py
    mode: "100644"
    sha256: 0522d71e4b9c2597b2c877f029e255ae7307edd4bac068d513c4966e9efa86ae
  examples/rag_tutorials/local_hybrid_search_rag/requirements.txt:
    sourcePath: rag_tutorials/local_hybrid_search_rag/requirements.txt
    mode: "100644"
    sha256: cba0f9541f14c9de132e4c38eaaf7e61b8b9753a710e66bfa9ad5f65833225ff
  examples/rag_tutorials/rag_failure_diagnostics_clinic/README.md:
    sourcePath: rag_tutorials/rag_failure_diagnostics_clinic/README.md
    mode: "100644"
    sha256: a88b462c81004a627fed4b72c6cfdf42448caf1f679391383d6a3d3a6be75399
  examples/rag_tutorials/rag_failure_diagnostics_clinic/rag_failure_diagnostics_clinic.py:
    sourcePath: rag_tutorials/rag_failure_diagnostics_clinic/rag_failure_diagnostics_clinic.py
    mode: "100644"
    sha256: 037f59f47c3ad5e4d7aaf9c3520358cfaa88fc048ef92f55cf5a318cea856848
  examples/rag_tutorials/rag_failure_diagnostics_clinic/requirements.txt:
    sourcePath: rag_tutorials/rag_failure_diagnostics_clinic/requirements.txt
    mode: "100644"
    sha256: c677c436d9ce739774c037dea8dc542533f1d54dcee17ea0a2e21e4b3a765415
  examples/starter_ai_agents/ai_data_analysis_agent/README.md:
    sourcePath: starter_ai_agents/ai_data_analysis_agent/README.md
    mode: "100644"
    sha256: bc0ac5d19c763aeeeefef503a5505f5041e1a580d35d9764d63b29cf6fe22cea
  examples/starter_ai_agents/ai_data_analysis_agent/ai_data_analyst.py:
    sourcePath: starter_ai_agents/ai_data_analysis_agent/ai_data_analyst.py
    mode: "100644"
    sha256: 46a53e78dadca478ea5d306d4e6399783df01c0c4fdac28dedd1ee53f054c798
  examples/starter_ai_agents/ai_data_analysis_agent/requirements.txt:
    sourcePath: starter_ai_agents/ai_data_analysis_agent/requirements.txt
    mode: "100644"
    sha256: e4f74926b09cd00959c79584cf3c46098c47bc4faa031f05f1f45a8435d911f1
---

# Upstream
