---
kind: vendored
repository: https://github.com/ai-job-search-dev/ai-job-search
commit: 3de60409b24e11a2153086a5a626030ca96ceb2e
sourcePath: README.md
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - AI Job Search at the pinned revision
  - Python 3 for supported local tools
  - A reviewed LaTeX installation for PDF rendering
changes: Mapped original Git blobs into inert, portable text resources with the
  original path and mode recorded. Defined an inspectable catalog entry point.
validation: Pinned job-key and rank-state suites passed in a Windows scratch
  checkout. Posting-guard suite passed 100 cases with 24 platform or fixture
  skips after restoring its expected empty document folders and using a sibling
  temp directory. No connectors or personal files were used. Verified exact
  imported blob hashes and resource mappings.
review: MIT repository notices. Fonts, media and personal document workspaces
  omitted. Native job guides require approval of the exact target, outgoing
  data, and action before an external connector call, application submission, or
  transmission of personal details. Keep captured vacancies and drafts local and
  use synthetic documents in tests. Original agent tools and commands are
  retained as inert source.
catalog:
  kind: knowledge
  description: AI Job Search’s local-first application architecture, draft
    templates, agent roles, connector workflows and parsing tests.
  capabilities:
    - job search architecture
    - LaTeX templates
    - salary research
    - draft reports
    - posting verification
    - privacy
    - connector review
  compatibility:
    - portable reference
    - offline review
  entryPoints:
    - sources/README.md.txt
    - sources/SETUP.md.txt
    - sources/templates/README.md.txt
  verification: tested
  resources:
    sources/upstream-claude/agents/application-reviewer.md.txt:
      type: instructions
      description: Hiring-manager proxy that researches the company and critiques a
        drafted CV and cover letter against the posting and the candidate
        profile. Dispatched by /apply Step 3 with the drafts and posting inline.
        Reads and researches only; retu
      capabilities:
        - agents
    sources/upstream-claude/agents/posting-fetcher.md.txt:
      type: instructions
      description: Retrieves one job posting from a URL the user supplied, runs the
        posting integrity gate on it, and returns the cleaned text with the
        gate's verdict and basic metadata. Dispatched by /apply Step 0. Reads
        and fetches only; cannot edit or
      capabilities:
        - agents
    sources/upstream-claude/agents/posting-scorer.md.txt:
      type: instructions
      description: Fetches a batch of scraped postings, runs the integrity gate on
        each, and scores them against the candidate rubric the orchestrator
        passes inline. Dispatched by /rank Step 2. Reads and fetches only;
        cannot edit or write files.
      capabilities:
        - agents
    sources/upstream-claude/commands/add-portal.md.txt:
      type: instructions
      description: .claude/commands/add-portal.md at the pinned upstream revision.
    sources/upstream-claude/commands/add-template.md.txt:
      type: instructions
      description: .claude/commands/add-template.md at the pinned upstream revision.
    sources/upstream-claude/commands/apply.md.txt:
      type: instructions
      description: .claude/commands/apply.md at the pinned upstream revision.
    sources/upstream-claude/commands/expand.md.txt:
      type: instructions
      description: .claude/commands/expand.md at the pinned upstream revision.
    sources/upstream-claude/commands/gmail-sync.md.txt:
      type: instructions
      description: .claude/commands/gmail-sync.md at the pinned upstream revision.
    sources/upstream-claude/commands/html-report.md.txt:
      type: instructions
      description: .claude/commands/html-report.md at the pinned upstream revision.
    sources/upstream-claude/commands/interview.md.txt:
      type: instructions
      description: .claude/commands/interview.md at the pinned upstream revision.
    sources/upstream-claude/commands/notion-sync.md.txt:
      type: instructions
      description: .claude/commands/notion-sync.md at the pinned upstream revision.
    sources/upstream-claude/commands/outcome.md.txt:
      type: instructions
      description: .claude/commands/outcome.md at the pinned upstream revision.
    sources/upstream-claude/commands/rank.md.txt:
      type: instructions
      description: .claude/commands/rank.md at the pinned upstream revision.
    sources/upstream-claude/commands/reset.md.txt:
      type: instructions
      description: .claude/commands/reset.md at the pinned upstream revision.
    sources/upstream-claude/commands/setup.md.txt:
      type: instructions
      description: .claude/commands/setup.md at the pinned upstream revision.
    sources/upstream-claude/settings.json.txt:
      type: configuration
      description: .claude/settings.json at the pinned upstream revision.
    sources/upstream-cz.toml.txt:
      type: configuration
      description: .cz.toml at the pinned upstream revision.
    sources/upstream-github/FUNDING.yml.txt:
      type: configuration
      description: .github/FUNDING.yml at the pinned upstream revision.
    sources/upstream-github/ISSUE_TEMPLATE/bug-report.md.txt:
      type: documentation
      description: .github/ISSUE_TEMPLATE/bug-report.md at the pinned upstream revision.
    sources/upstream-github/ISSUE_TEMPLATE/config.yml.txt:
      type: configuration
      description: .github/ISSUE_TEMPLATE/config.yml at the pinned upstream revision.
    sources/upstream-github/PULL_REQUEST_TEMPLATE.md.txt:
      type: documentation
      description: .github/PULL_REQUEST_TEMPLATE.md at the pinned upstream revision.
    sources/upstream-github/upstream-wontport.txt.txt:
      type: asset
      description: .github/upstream-wontport.txt at the pinned upstream revision.
    sources/upstream-github/workflows/ci.yml.txt:
      type: workflow
      description: .github/workflows/ci.yml at the pinned upstream revision.
    sources/upstream-github/workflows/pr-title.yml.txt:
      type: workflow
      description: .github/workflows/pr-title.yml at the pinned upstream revision.
    sources/upstream-github/workflows/release.yml.txt:
      type: workflow
      description: .github/workflows/release.yml at the pinned upstream revision.
    sources/upstream-github/workflows/upstream-watch.yml.txt:
      type: workflow
      description: .github/workflows/upstream-watch.yml at the pinned upstream revision.
    sources/upstream-gitignore.txt:
      type: asset
      description: .gitignore at the pinned upstream revision.
    sources/AGENTS.md.txt:
      type: instructions
      description: AGENTS.md at the pinned upstream revision.
    sources/CHANGELOG.md.txt:
      type: documentation
      description: CHANGELOG.md at the pinned upstream revision.
    sources/CLAUDE.md.txt:
      type: instructions
      description: CLAUDE.md at the pinned upstream revision.
    sources/CONTRIBUTING.md.txt:
      type: documentation
      description: CONTRIBUTING.md at the pinned upstream revision.
    sources/README.md.txt:
      type: documentation
      description: README.md at the pinned upstream revision.
      requires:
        - sources/templates/README.md.txt
    sources/SECURITY.md.txt:
      type: documentation
      description: SECURITY.md at the pinned upstream revision.
    sources/SETUP.md.txt:
      type: documentation
      description: SETUP.md at the pinned upstream revision.
    sources/cover_letters/cover.cls.txt:
      type: template
      description: cover_letters/cover.cls at the pinned upstream revision.
    sources/cover_letters/cover_example.tex.txt:
      type: template
      description: cover_letters/cover_example.tex at the pinned upstream revision.
    sources/cv/main_example.tex.txt:
      type: template
      description: cv/main_example.tex at the pinned upstream revision.
    sources/documents/README.md.txt:
      type: documentation
      description: documents/README.md at the pinned upstream revision.
    sources/salary_lookup.py.txt:
      type: script
      description: salary_lookup.py at the pinned upstream revision.
    sources/templates/README.md.txt:
      type: template
      description: templates/README.md at the pinned upstream revision.
    sources/tests/__init__.py.txt:
      type: example
      description: tests/__init__.py at the pinned upstream revision.
    sources/tests/_bash.py.txt:
      type: example
      description: tests/_bash.py at the pinned upstream revision.
    sources/tests/_upstream.py.txt:
      type: example
      description: tests/_upstream.py at the pinned upstream revision.
    sources/tests/test_add_portal_command.py.txt:
      type: example
      description: tests/test_add_portal_command.py at the pinned upstream revision.
    sources/tests/test_add_template_build_dir.py.txt:
      type: example
      description: tests/test_add_template_build_dir.py at the pinned upstream revision.
    sources/tests/test_apply_host_check.py.txt:
      type: example
      description: tests/test_apply_host_check.py at the pinned upstream revision.
    sources/tests/test_apply_page_count.py.txt:
      type: example
      description: tests/test_apply_page_count.py at the pinned upstream revision.
    sources/tests/test_apply_records_application.py.txt:
      type: example
      description: tests/test_apply_records_application.py at the pinned upstream revision.
    sources/tests/test_bash.py.txt:
      type: example
      description: tests/test_bash.py at the pinned upstream revision.
    sources/tests/test_changelog_structure.py.txt:
      type: example
      description: tests/test_changelog_structure.py at the pinned upstream revision.
    sources/tests/test_check_framework_version.py.txt:
      type: example
      description: tests/test_check_framework_version.py at the pinned upstream revision.
    sources/tests/test_check_upstream_updates.py.txt:
      type: example
      description: tests/test_check_upstream_updates.py at the pinned upstream revision.
    sources/tests/test_company_research_cache.py.txt:
      type: example
      description: tests/test_company_research_cache.py at the pinned upstream revision.
    sources/tests/test_convert_salary_excel.py.txt:
      type: example
      description: tests/test_convert_salary_excel.py at the pinned upstream revision.
    sources/tests/test_convert_salary_excel_integration.py.txt:
      type: example
      description: tests/test_convert_salary_excel_integration.py at the pinned
        upstream revision.
    sources/tests/test_expand_command.py.txt:
      type: example
      description: tests/test_expand_command.py at the pinned upstream revision.
    sources/tests/test_fetch_page.py.txt:
      type: example
      description: tests/test_fetch_page.py at the pinned upstream revision.
    sources/tests/test_gmail_sync_command.py.txt:
      type: example
      description: tests/test_gmail_sync_command.py at the pinned upstream revision.
    sources/tests/test_html_report_command.py.txt:
      type: example
      description: tests/test_html_report_command.py at the pinned upstream revision.
    sources/tests/test_install_portal_clis.py.txt:
      type: example
      description: tests/test_install_portal_clis.py at the pinned upstream revision.
    sources/tests/test_install_portal_hooks.py.txt:
      type: example
      description: tests/test_install_portal_hooks.py at the pinned upstream revision.
    sources/tests/test_job_key.py.txt:
      type: example
      description: tests/test_job_key.py at the pinned upstream revision.
      requires:
        - sources/tools/job_key.py.txt
    sources/tests/test_latex_guidance.py.txt:
      type: example
      description: tests/test_latex_guidance.py at the pinned upstream revision.
    sources/tests/test_lint_skills.py.txt:
      type: example
      description: tests/test_lint_skills.py at the pinned upstream revision.
    sources/tests/test_notion_sync_command.py.txt:
      type: example
      description: tests/test_notion_sync_command.py at the pinned upstream revision.
    sources/tests/test_onboarding_privacy.py.txt:
      type: example
      description: tests/test_onboarding_privacy.py at the pinned upstream revision.
    sources/tests/test_outcome_followup.py.txt:
      type: example
      description: tests/test_outcome_followup.py at the pinned upstream revision.
    sources/tests/test_outcome_stale.py.txt:
      type: example
      description: tests/test_outcome_stale.py at the pinned upstream revision.
    sources/tests/test_page_decode.py.txt:
      type: example
      description: tests/test_page_decode.py at the pinned upstream revision.
    sources/tests/test_placeholder_integrity.py.txt:
      type: example
      description: tests/test_placeholder_integrity.py at the pinned upstream revision.
    sources/tests/test_posting_gate_wiring.py.txt:
      type: example
      description: tests/test_posting_gate_wiring.py at the pinned upstream revision.
    sources/tests/test_posting_guard.py.txt:
      type: example
      description: tests/test_posting_guard.py at the pinned upstream revision.
      requires:
        - sources/tools/posting_guard.py.txt
        - sources/tools/page_decode.py.txt
    sources/tests/test_python_command_specs.py.txt:
      type: example
      description: tests/test_python_command_specs.py at the pinned upstream revision.
    sources/tests/test_rank_command.py.txt:
      type: example
      description: tests/test_rank_command.py at the pinned upstream revision.
    sources/tests/test_rank_rounding_cli.py.txt:
      type: example
      description: tests/test_rank_rounding_cli.py at the pinned upstream revision.
    sources/tests/test_rank_state.py.txt:
      type: example
      description: tests/test_rank_state.py at the pinned upstream revision.
      requires:
        - sources/tools/rank_state.py.txt
    sources/tests/test_readme_assets.py.txt:
      type: example
      description: tests/test_readme_assets.py at the pinned upstream revision.
    sources/tests/test_release_workflow.py.txt:
      type: example
      description: tests/test_release_workflow.py at the pinned upstream revision.
    sources/tests/test_reset_command.py.txt:
      type: example
      description: tests/test_reset_command.py at the pinned upstream revision.
    sources/tests/test_reset_documents.py.txt:
      type: example
      description: tests/test_reset_documents.py at the pinned upstream revision.
    sources/tests/test_robots_check.py.txt:
      type: example
      description: tests/test_robots_check.py at the pinned upstream revision.
    sources/tests/test_salary_baseline_cli.py.txt:
      type: example
      description: tests/test_salary_baseline_cli.py at the pinned upstream revision.
    sources/tests/test_salary_chartsheet_cli.py.txt:
      type: example
      description: tests/test_salary_chartsheet_cli.py at the pinned upstream revision.
    sources/tests/test_salary_combined_city_cli.py.txt:
      type: example
      description: tests/test_salary_combined_city_cli.py at the pinned upstream revision.
    sources/tests/test_salary_company_header_cli.py.txt:
      type: example
      description: tests/test_salary_company_header_cli.py at the pinned upstream revision.
    sources/tests/test_salary_count_only_cli.py.txt:
      type: example
      description: tests/test_salary_count_only_cli.py at the pinned upstream revision.
    sources/tests/test_salary_empty_company_cli.py.txt:
      type: example
      description: tests/test_salary_empty_company_cli.py at the pinned upstream revision.
    sources/tests/test_salary_grouping_cli.py.txt:
      type: example
      description: tests/test_salary_grouping_cli.py at the pinned upstream revision.
    sources/tests/test_salary_lookup.py.txt:
      type: example
      description: tests/test_salary_lookup.py at the pinned upstream revision.
    sources/tests/test_salary_metadata_cli.py.txt:
      type: example
      description: tests/test_salary_metadata_cli.py at the pinned upstream revision.
    sources/tests/test_salary_nonfinite_cli.py.txt:
      type: example
      description: tests/test_salary_nonfinite_cli.py at the pinned upstream revision.
    sources/tests/test_salary_notes_sheet_cli.py.txt:
      type: example
      description: tests/test_salary_notes_sheet_cli.py at the pinned upstream revision.
    sources/tests/test_salary_unicode_cli.py.txt:
      type: example
      description: tests/test_salary_unicode_cli.py at the pinned upstream revision.
    sources/tests/test_salary_wrapped_header_cli.py.txt:
      type: example
      description: tests/test_salary_wrapped_header_cli.py at the pinned upstream revision.
    sources/tests/test_scrape_contract.py.txt:
      type: example
      description: tests/test_scrape_contract.py at the pinned upstream revision.
    sources/tests/test_scrape_provenance.py.txt:
      type: example
      description: tests/test_scrape_provenance.py at the pinned upstream revision.
    sources/tests/test_scrape_seen_jobs_path.py.txt:
      type: example
      description: tests/test_scrape_seen_jobs_path.py at the pinned upstream revision.
    sources/tests/test_scrape_state.py.txt:
      type: example
      description: tests/test_scrape_state.py at the pinned upstream revision.
    sources/tests/test_security_guards.py.txt:
      type: example
      description: tests/test_security_guards.py at the pinned upstream revision.
    sources/tests/test_setup_command.py.txt:
      type: example
      description: tests/test_setup_command.py at the pinned upstream revision.
    sources/tests/test_setup_tinytex.py.txt:
      type: example
      description: tests/test_setup_tinytex.py at the pinned upstream revision.
    sources/tests/test_tools_utf8_output.py.txt:
      type: example
      description: tests/test_tools_utf8_output.py at the pinned upstream revision.
    sources/tests/test_tracker_notes_csv_safe.py.txt:
      type: example
      description: tests/test_tracker_notes_csv_safe.py at the pinned upstream revision.
    sources/tests/test_tracker_status_vocab.py.txt:
      type: example
      description: tests/test_tracker_status_vocab.py at the pinned upstream revision.
    sources/tests/test_untrusted_input_rules.py.txt:
      type: example
      description: tests/test_untrusted_input_rules.py at the pinned upstream revision.
    sources/tests/test_upskill_skill.py.txt:
      type: example
      description: tests/test_upskill_skill.py at the pinned upstream revision.
    sources/tests/test_upstream_checkout.py.txt:
      type: example
      description: tests/test_upstream_checkout.py at the pinned upstream revision.
    sources/tests/test_upstream_crossrefs.py.txt:
      type: example
      description: tests/test_upstream_crossrefs.py at the pinned upstream revision.
    sources/tests/test_upstream_triage.py.txt:
      type: example
      description: tests/test_upstream_triage.py at the pinned upstream revision.
    sources/tests/test_verify_layout.py.txt:
      type: example
      description: tests/test_verify_layout.py at the pinned upstream revision.
    sources/tests/test_verify_pdf.py.txt:
      type: example
      description: tests/test_verify_pdf.py at the pinned upstream revision.
    sources/tests/test_workflow_hardening.py.txt:
      type: example
      description: tests/test_workflow_hardening.py at the pinned upstream revision.
    sources/tools/README_SALARY_TOOL.md.txt:
      type: documentation
      description: tools/README_SALARY_TOOL.md at the pinned upstream revision.
    sources/tools/check_framework_version.py.txt:
      type: script
      description: tools/check_framework_version.py at the pinned upstream revision.
    sources/tools/check_upstream_updates.py.txt:
      type: script
      description: tools/check_upstream_updates.py at the pinned upstream revision.
    sources/tools/convert_salary_excel.py.txt:
      type: script
      description: tools/convert_salary_excel.py at the pinned upstream revision.
    sources/tools/fetch_page.py.txt:
      type: script
      description: tools/fetch_page.py at the pinned upstream revision.
    sources/tools/html_report.py.txt:
      type: script
      description: tools/html_report.py at the pinned upstream revision.
    sources/tools/install_portal_clis.py.txt:
      type: script
      description: tools/install_portal_clis.py at the pinned upstream revision.
    sources/tools/job_key.py.txt:
      type: script
      description: tools/job_key.py at the pinned upstream revision.
    sources/tools/lint_skills.py.txt:
      type: script
      description: tools/lint_skills.py at the pinned upstream revision.
    sources/tools/page_decode.py.txt:
      type: script
      description: tools/page_decode.py at the pinned upstream revision.
    sources/tools/posting_guard.py.txt:
      type: script
      description: tools/posting_guard.py at the pinned upstream revision.
    sources/tools/rank_state.py.txt:
      type: script
      description: tools/rank_state.py at the pinned upstream revision.
    sources/tools/report_data.py.txt:
      type: script
      description: tools/report_data.py at the pinned upstream revision.
    sources/tools/robots_check.py.txt:
      type: script
      description: tools/robots_check.py at the pinned upstream revision.
    sources/tools/scrape_state.py.txt:
      type: script
      description: tools/scrape_state.py at the pinned upstream revision.
    sources/tools/security_guards.py.txt:
      type: script
      description: tools/security_guards.py at the pinned upstream revision.
    sources/tools/upstream_triage.py.txt:
      type: script
      description: tools/upstream_triage.py at the pinned upstream revision.
    sources/tools/verify_layout.py.txt:
      type: script
      description: tools/verify_layout.py at the pinned upstream revision.
    sources/tools/verify_pdf.py.txt:
      type: script
      description: tools/verify_pdf.py at the pinned upstream revision.
  omittedResources:
    - sourcePath: assets/mascot/pip_flight_loop.gif
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: assets/readme/apply.svg
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: assets/readme/hero.svg
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: assets/readme/letters.svg
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: assets/readme/route.svg
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: company_research/.gitkeep
      reason: Empty directory placeholder.
    - sourcePath: cover_letters/OpenFonts/fonts/lato/Lato-Bla.ttf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/lato/Lato-BlaIta.ttf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/lato/Lato-Bol.ttf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/lato/Lato-BolIta.ttf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/lato/Lato-Hai.ttf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/lato/Lato-HaiIta.ttf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/lato/Lato-Lig.ttf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/lato/Lato-LigIta.ttf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/lato/Lato-Reg.ttf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/lato/Lato-RegIta.ttf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/raleway/Raleway-Bold.otf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/raleway/Raleway-ExtraBold.otf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/raleway/Raleway-ExtraLight.otf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/raleway/Raleway-Heavy.otf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/raleway/Raleway-Light.otf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/raleway/Raleway-Medium.otf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/raleway/Raleway-Regular.otf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/raleway/Raleway-SemiBold.otf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: cover_letters/OpenFonts/fonts/raleway/Raleway-Thin.otf
      reason: Media, binary, generated output or distribution asset omitted.
    - sourcePath: documents/applications/.gitkeep
      reason: Empty directory placeholder.
    - sourcePath: documents/cv/.gitkeep
      reason: Empty directory placeholder.
    - sourcePath: documents/diplomas/.gitkeep
      reason: Empty directory placeholder.
    - sourcePath: documents/linkedin/.gitkeep
      reason: Empty directory placeholder.
    - sourcePath: documents/postings/.gitkeep
      reason: Empty directory placeholder.
    - sourcePath: documents/projects/.gitkeep
      reason: Empty directory placeholder.
    - sourcePath: documents/references/.gitkeep
      reason: Empty directory placeholder.
    - sourcePath: job_scraper/.gitkeep
      reason: Empty directory placeholder.
    - sourcePath: upskill/.gitkeep
      reason: Empty directory placeholder.
sourceKind: blob
fileMap:
  sources/upstream-claude/agents/application-reviewer.md.txt:
    sourcePath: .claude/agents/application-reviewer.md
    mode: "100644"
    sha256: 4f654807b70cbc1f170016a73a99d278a6b066d37653e9fd078799ca598a05a1
  sources/upstream-claude/agents/posting-fetcher.md.txt:
    sourcePath: .claude/agents/posting-fetcher.md
    mode: "100644"
    sha256: 23512218e47030eafe2745fe17e16ae5fd65435b7f86842e4927fb5551183bb5
  sources/upstream-claude/agents/posting-scorer.md.txt:
    sourcePath: .claude/agents/posting-scorer.md
    mode: "100644"
    sha256: d6c5d7eb911ee4d813a96f87437240dd1222883fa1adda28a50b3b70e9d9d367
  sources/upstream-claude/commands/add-portal.md.txt:
    sourcePath: .claude/commands/add-portal.md
    mode: "100644"
    sha256: d9454c69f841f0c59e4b6d691c8c0a2e815ef7f4d4010121c23f3d2f053a42f1
  sources/upstream-claude/commands/add-template.md.txt:
    sourcePath: .claude/commands/add-template.md
    mode: "100644"
    sha256: 77d761903ee2d93f085173e5762dd9ccf7b5198510ecd7cb5dac78ac3bdd2453
  sources/upstream-claude/commands/apply.md.txt:
    sourcePath: .claude/commands/apply.md
    mode: "100644"
    sha256: 3fcacc90ebf1a2abb0bfb6fcc0c82652da18f4b0c2d644d73dd785d89a1599a7
  sources/upstream-claude/commands/expand.md.txt:
    sourcePath: .claude/commands/expand.md
    mode: "100644"
    sha256: 9b45ed3944957932cd02787cf05860b404d1a20fd84f11f30aca5ad84fb1bb8a
  sources/upstream-claude/commands/gmail-sync.md.txt:
    sourcePath: .claude/commands/gmail-sync.md
    mode: "100644"
    sha256: 8ede20787f94b67b8f9cc57ebde60fa4863429fa7564eaee3dac226d4b77efc5
  sources/upstream-claude/commands/html-report.md.txt:
    sourcePath: .claude/commands/html-report.md
    mode: "100644"
    sha256: 175286edfeedc02a5c738634033011ff81134cf23a35b11dd46e7fecbd478b2e
  sources/upstream-claude/commands/interview.md.txt:
    sourcePath: .claude/commands/interview.md
    mode: "100644"
    sha256: e456c197fe1fbdc722ed2b06f2d2ecb0c1d973a24f4ed1b284c5e66c80f217c8
  sources/upstream-claude/commands/notion-sync.md.txt:
    sourcePath: .claude/commands/notion-sync.md
    mode: "100644"
    sha256: b73c7706922a15431eb86836d87ba99d8a34e90d86b74c94e74a4e15fd988fa8
  sources/upstream-claude/commands/outcome.md.txt:
    sourcePath: .claude/commands/outcome.md
    mode: "100644"
    sha256: 2f43a0c7b222588cf6bb0ee44807f228a53c98686abdd30b5a4b83a02ee0e24e
  sources/upstream-claude/commands/rank.md.txt:
    sourcePath: .claude/commands/rank.md
    mode: "100644"
    sha256: c778085d042c2eac2e721ed5a600ff01cd8f509d6e82350e5dfbfcaf17cc5024
  sources/upstream-claude/commands/reset.md.txt:
    sourcePath: .claude/commands/reset.md
    mode: "100644"
    sha256: aacf055b6e49a626bb5ca3b2353cefbac242d02eb6f78904382b453c53dd8e89
  sources/upstream-claude/commands/setup.md.txt:
    sourcePath: .claude/commands/setup.md
    mode: "100644"
    sha256: 8afb372cbf59ca9d899676445697e77076d6530ff2f5b9dc4f700b8453b264e2
  sources/upstream-claude/settings.json.txt:
    sourcePath: .claude/settings.json
    mode: "100644"
    sha256: c270e0e78c3d23fef84a6c7c2a264fbfaf88bd6576a1d6cd60d15020cd4cef61
  sources/upstream-cz.toml.txt:
    sourcePath: .cz.toml
    mode: "100644"
    sha256: b55ad589ad331d153b3c0fed5ec86897b93448509cae8e3909c63d687fdf6d1d
  sources/upstream-github/FUNDING.yml.txt:
    sourcePath: .github/FUNDING.yml
    mode: "100644"
    sha256: fa41f07a18bf3811a40881c315e9543f66ece2a8674bfad6265ce0b8f17b29ff
  sources/upstream-github/ISSUE_TEMPLATE/bug-report.md.txt:
    sourcePath: .github/ISSUE_TEMPLATE/bug-report.md
    mode: "100644"
    sha256: a638c854c09032514bb350d5a0245d1aa181af17ac89567a875b5e9ca2eba723
  sources/upstream-github/ISSUE_TEMPLATE/config.yml.txt:
    sourcePath: .github/ISSUE_TEMPLATE/config.yml
    mode: "100644"
    sha256: ec3d3c9123938f01a4230a72d78a1017d85f3ae0daa8701bfadbc721150fbb29
  sources/upstream-github/PULL_REQUEST_TEMPLATE.md.txt:
    sourcePath: .github/PULL_REQUEST_TEMPLATE.md
    mode: "100644"
    sha256: 8e8bbcefc4cfc705e854730f038ce1bdc34fb978cb7ba2901200554ca4ce5e3b
  sources/upstream-github/upstream-wontport.txt.txt:
    sourcePath: .github/upstream-wontport.txt
    mode: "100644"
    sha256: d195a6ed6128f67a0e82b75ed51fb18e4133c8dad0ed2f76567b3e2b5f8ffc64
  sources/upstream-github/workflows/ci.yml.txt:
    sourcePath: .github/workflows/ci.yml
    mode: "100644"
    sha256: ae4e9b1dc3a0176a32688ad8433b9c741e13152869e2455373be96a1f04aa71b
  sources/upstream-github/workflows/pr-title.yml.txt:
    sourcePath: .github/workflows/pr-title.yml
    mode: "100644"
    sha256: 7d94a73277f2091eec2fa1754aed732f57eae4b54c3d877c4fe045105dc90402
  sources/upstream-github/workflows/release.yml.txt:
    sourcePath: .github/workflows/release.yml
    mode: "100644"
    sha256: 2c0ae47b0a5f3afa105af07d06aff21ff191274144e50d8704ed0625413bcda7
  sources/upstream-github/workflows/upstream-watch.yml.txt:
    sourcePath: .github/workflows/upstream-watch.yml
    mode: "100644"
    sha256: ee4ac0d4c57958a928cd6395509e41034d6b8e5a21ce397c1a69915cf6e397cf
  sources/upstream-gitignore.txt:
    sourcePath: .gitignore
    mode: "100644"
    sha256: cf2d62a040fb1dada618990d5c6fe4cc2ef9a337b2ccb9a9a98e22da0920d6ee
  sources/AGENTS.md.txt:
    sourcePath: AGENTS.md
    mode: "100644"
    sha256: 2e7ac08a2aedf87f3aceb4d6c139861d734a119965bfbc910c1af8d79a92fa60
  sources/CHANGELOG.md.txt:
    sourcePath: CHANGELOG.md
    mode: "100644"
    sha256: 5a4f9ce8270ad872a3154fb872a7e287c27023d68a1b58c6415e2ec21b4b3815
  sources/CLAUDE.md.txt:
    sourcePath: CLAUDE.md
    mode: "100644"
    sha256: 35abe9461bbf5afd1f1ed9ea68dcfd0c9bf12c021391a6936da0cab30e0056d7
  sources/CONTRIBUTING.md.txt:
    sourcePath: CONTRIBUTING.md
    mode: "100644"
    sha256: db3fd1614a85c8ba80f2d9a6a66241ed5312bab24c7a72f6b1e515958cfe42ea
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: accbf0accb87b7b905dd7ee0c7013075f0453637acf354ddae6fc0e4d8282e8e
  sources/README.md.txt:
    sourcePath: README.md
    mode: "100644"
    sha256: f774e2eedb96a076e1247b2d5c6c9d137d70aafe7e98ac0b5801d2ee1d22e977
  sources/SECURITY.md.txt:
    sourcePath: SECURITY.md
    mode: "100644"
    sha256: a2c571d85bd0bc01e4c74190ddb0519a8b2e27855363d222a0242fb0a575e2cd
  sources/SETUP.md.txt:
    sourcePath: SETUP.md
    mode: "100644"
    sha256: fa0238919fa5c89c159afe7c4f0ad393b42503415243344e7344483a4ce9e5f8
  sources/cover_letters/cover.cls.txt:
    sourcePath: cover_letters/cover.cls
    mode: "100644"
    sha256: db606a00acbec168ce93fdd70b6cc380ccd0a4b8c62fea71b21e503f9e72d39e
  sources/cover_letters/cover_example.tex.txt:
    sourcePath: cover_letters/cover_example.tex
    mode: "100644"
    sha256: 0c25cb084d599003e6765619d78fc73acd0a18a150156651b07bacfa18dc4f15
  sources/cv/main_example.tex.txt:
    sourcePath: cv/main_example.tex
    mode: "100644"
    sha256: 78c620d26f71066f7b7634e1f6c32776c27f12d4944b52d622cf6c50e51de603
  sources/documents/README.md.txt:
    sourcePath: documents/README.md
    mode: "100644"
    sha256: 19abcedd268783a0c19ada3a4b89634bc9e263f6aab932f338bf2bd9a4b0c365
  sources/salary_lookup.py.txt:
    sourcePath: salary_lookup.py
    mode: "100644"
    sha256: 108d005f6a6b4ae314c13bb95c2dcc457de67377f116f5241f28948345fa9652
  sources/templates/README.md.txt:
    sourcePath: templates/README.md
    mode: "100644"
    sha256: a5e40952fea958b9cd71379fce2e70f9d26652855325507fd0532febd384ce89
  sources/tests/__init__.py.txt:
    sourcePath: tests/__init__.py
    mode: "100644"
    sha256: 01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b
  sources/tests/_bash.py.txt:
    sourcePath: tests/_bash.py
    mode: "100644"
    sha256: 5f02fc5bc560b5d8593e400172a92a00d52387d0a6965135677fbc6e103dc871
  sources/tests/_upstream.py.txt:
    sourcePath: tests/_upstream.py
    mode: "100644"
    sha256: 7a281d27952f3385279876a8cacd2582a638c97418725645380f85f937553403
  sources/tests/test_add_portal_command.py.txt:
    sourcePath: tests/test_add_portal_command.py
    mode: "100644"
    sha256: d124d149230b30db7cf9245c7af7f32b9aa6d6ac89022f2c5256b2ac14dd99fa
  sources/tests/test_add_template_build_dir.py.txt:
    sourcePath: tests/test_add_template_build_dir.py
    mode: "100644"
    sha256: beedce66e94b002abfc110f3e9a1530a4611d064aa817b01aee57918f68efbd1
  sources/tests/test_apply_host_check.py.txt:
    sourcePath: tests/test_apply_host_check.py
    mode: "100644"
    sha256: d1780f80184d1802a8b1f4abaa6f20c279439d45e5af6bb55fa502d526cdffe2
  sources/tests/test_apply_page_count.py.txt:
    sourcePath: tests/test_apply_page_count.py
    mode: "100644"
    sha256: a38aff409a6ddbfed886e5c13003bfbe0e6b5688ebbfbf126143d008c27ce734
  sources/tests/test_apply_records_application.py.txt:
    sourcePath: tests/test_apply_records_application.py
    mode: "100644"
    sha256: 9f98c40086d9932a90535a09be6cd195bb648fd5ed4e5d62b4ef12f6962e56c7
  sources/tests/test_bash.py.txt:
    sourcePath: tests/test_bash.py
    mode: "100644"
    sha256: 6b97f54244bcf73ba2330da181c1aeae6f80fa0e42d26b64c08d83b1a8b87a72
  sources/tests/test_changelog_structure.py.txt:
    sourcePath: tests/test_changelog_structure.py
    mode: "100644"
    sha256: 040019fffbaf2597902202212033fc4fb9d391d689f151339975bf233dac784d
  sources/tests/test_check_framework_version.py.txt:
    sourcePath: tests/test_check_framework_version.py
    mode: "100644"
    sha256: d478ea249fbbd87ca50514c463a1156f7cb6bb0845b919e9e3ba6dac7ece613b
  sources/tests/test_check_upstream_updates.py.txt:
    sourcePath: tests/test_check_upstream_updates.py
    mode: "100644"
    sha256: 7fa54bd09d3890d79eaccd4e8bc8e895d2f99d00a68c3cdb4e40e1f3de1e5e95
  sources/tests/test_company_research_cache.py.txt:
    sourcePath: tests/test_company_research_cache.py
    mode: "100644"
    sha256: f961f196dc577af78a583e234c64701c00cf95bea0a351bd1681fbe3639e811b
  sources/tests/test_convert_salary_excel.py.txt:
    sourcePath: tests/test_convert_salary_excel.py
    mode: "100644"
    sha256: a38352e59c5ae11a84f219c1702f32af8efbc7725d6ea3e2bfe3fac0e8fc2e61
  sources/tests/test_convert_salary_excel_integration.py.txt:
    sourcePath: tests/test_convert_salary_excel_integration.py
    mode: "100644"
    sha256: 7456f4b377688af11392fd137091471bf17886a3ba4f41c5eec7bdc2de312140
  sources/tests/test_expand_command.py.txt:
    sourcePath: tests/test_expand_command.py
    mode: "100644"
    sha256: a98259cf2dd7f5bba69e63cd794efab2b49beac3befdde9ea95622bef846b1dc
  sources/tests/test_fetch_page.py.txt:
    sourcePath: tests/test_fetch_page.py
    mode: "100644"
    sha256: 05a0ac1ab966d801f5ce61c9ecdc5a30ec58ec5e28523b927631e0ca23a16374
  sources/tests/test_gmail_sync_command.py.txt:
    sourcePath: tests/test_gmail_sync_command.py
    mode: "100644"
    sha256: 2473b5fd0273a2f368be50daa9d90ad32219ddc28030c296d638193e8b76bcd8
  sources/tests/test_html_report_command.py.txt:
    sourcePath: tests/test_html_report_command.py
    mode: "100644"
    sha256: 8490a38d36c11eaae58ec1fbc56857b363176c33c92aed980179452e7d374304
  sources/tests/test_install_portal_clis.py.txt:
    sourcePath: tests/test_install_portal_clis.py
    mode: "100644"
    sha256: 876e289be666cd6b0acd55fea9eed432155a535da5fc87602f3385e30c8bb90a
  sources/tests/test_install_portal_hooks.py.txt:
    sourcePath: tests/test_install_portal_hooks.py
    mode: "100644"
    sha256: ff0d69405c58ca24408a5ac90a3b53ef3422e692e3dfabdfb0db8a6ea4d5a7bd
  sources/tests/test_job_key.py.txt:
    sourcePath: tests/test_job_key.py
    mode: "100644"
    sha256: 7ee36880e25e5d7b6e6d1a4b2a7a8494320fb36dc4f01d8b2c984d28d2731a90
  sources/tests/test_latex_guidance.py.txt:
    sourcePath: tests/test_latex_guidance.py
    mode: "100644"
    sha256: a3ba2c573260043999c72c7fbf378a5e15e88b7a08964fff4b2907305bf839b5
  sources/tests/test_lint_skills.py.txt:
    sourcePath: tests/test_lint_skills.py
    mode: "100644"
    sha256: 435ffdeb54e6530ac3e674629dda5097e650b796b72f829bd29b50b9bb7bf857
  sources/tests/test_notion_sync_command.py.txt:
    sourcePath: tests/test_notion_sync_command.py
    mode: "100644"
    sha256: 3fdbdb7f6e1519d5ed5882139c3490d00e6129843f36cdd5064cd1434c1f9e4d
  sources/tests/test_onboarding_privacy.py.txt:
    sourcePath: tests/test_onboarding_privacy.py
    mode: "100644"
    sha256: 0fd00794655f8f78a0e34f9b875d2c83f98d2113ccbffb09507efa414cd7269d
  sources/tests/test_outcome_followup.py.txt:
    sourcePath: tests/test_outcome_followup.py
    mode: "100644"
    sha256: c706d8eb631636a2bb466422875d9a87e3d814ebba6860c520af0513c871070e
  sources/tests/test_outcome_stale.py.txt:
    sourcePath: tests/test_outcome_stale.py
    mode: "100644"
    sha256: 2ec685abab313ee7118e68155a45ab7b7c505f89fae35a9f0640219416b8567b
  sources/tests/test_page_decode.py.txt:
    sourcePath: tests/test_page_decode.py
    mode: "100644"
    sha256: fff404b6ad590ff217e6a4fd18fcb9e17b98a04a12efaf642082cbfa7fbe2b91
  sources/tests/test_placeholder_integrity.py.txt:
    sourcePath: tests/test_placeholder_integrity.py
    mode: "100644"
    sha256: 6e937c81dcfde6c6221027b07deba2f57aad408a868bb88ff5165c6e77aba79e
  sources/tests/test_posting_gate_wiring.py.txt:
    sourcePath: tests/test_posting_gate_wiring.py
    mode: "100644"
    sha256: a2481f478818ffd04cc9e59a66914f581e95514e2c96a9a41bff419cdd68f3c5
  sources/tests/test_posting_guard.py.txt:
    sourcePath: tests/test_posting_guard.py
    mode: "100644"
    sha256: 8570ea334efedae191e37383e2b8bc5ccb091bf889d20755cc41944e84cf81c2
  sources/tests/test_python_command_specs.py.txt:
    sourcePath: tests/test_python_command_specs.py
    mode: "100644"
    sha256: ce4b38d40be165c4c712197cb44fa79759af9183df48ce5d95f20c7ec577d156
  sources/tests/test_rank_command.py.txt:
    sourcePath: tests/test_rank_command.py
    mode: "100644"
    sha256: 51aa449a1b5ff0b5a6d95ce3b66aa72ab68494619e6812003e29e1a763765878
  sources/tests/test_rank_rounding_cli.py.txt:
    sourcePath: tests/test_rank_rounding_cli.py
    mode: "100644"
    sha256: 7e409c44d9922d6c09bd25d68c1d155b5b2a4355cb6893974f6c6388690e2eed
  sources/tests/test_rank_state.py.txt:
    sourcePath: tests/test_rank_state.py
    mode: "100644"
    sha256: dd56b0b7feb695786f84901ea394b4b0b72e3bda33397dbe3c6b012789b68195
  sources/tests/test_readme_assets.py.txt:
    sourcePath: tests/test_readme_assets.py
    mode: "100644"
    sha256: 85a6d2586fe862bf920995b2297cf0812e53bea1d80da34124c0b096a538d3ce
  sources/tests/test_release_workflow.py.txt:
    sourcePath: tests/test_release_workflow.py
    mode: "100644"
    sha256: dc91b9d00734b30c2cc7edaf18631712969c81a32054b05c7ac1f9b550036a20
  sources/tests/test_reset_command.py.txt:
    sourcePath: tests/test_reset_command.py
    mode: "100644"
    sha256: 6734273c364e8ed5168bbf0b8a99b589bfa3cf49df046d08860781eb133714a9
  sources/tests/test_reset_documents.py.txt:
    sourcePath: tests/test_reset_documents.py
    mode: "100644"
    sha256: 63bfa4674f3af9a1ec49f60c3e66104f822626d69bfa1d4b634618d60a4a50ab
  sources/tests/test_robots_check.py.txt:
    sourcePath: tests/test_robots_check.py
    mode: "100644"
    sha256: a27669b2ea041fd11a4d00141f11e7cd1a41d5af9aba85864798c84a2544bacd
  sources/tests/test_salary_baseline_cli.py.txt:
    sourcePath: tests/test_salary_baseline_cli.py
    mode: "100644"
    sha256: bacba160c9ddd41529d2e881337af8b50eedc749cb78fa58ec0186356d1dddde
  sources/tests/test_salary_chartsheet_cli.py.txt:
    sourcePath: tests/test_salary_chartsheet_cli.py
    mode: "100644"
    sha256: 7fdbc99936c5fcb297cc13e837de3c259271eee56c1b1e98496c09719d60b321
  sources/tests/test_salary_combined_city_cli.py.txt:
    sourcePath: tests/test_salary_combined_city_cli.py
    mode: "100644"
    sha256: 21f35c18a8772c443cca2102d41af3bea8aef85271dfe5a94b0e94092328559b
  sources/tests/test_salary_company_header_cli.py.txt:
    sourcePath: tests/test_salary_company_header_cli.py
    mode: "100644"
    sha256: 02f5705d2c476c4632938db0fb3b7080cc11ead6b3bf5bb6be4d38ba032a4002
  sources/tests/test_salary_count_only_cli.py.txt:
    sourcePath: tests/test_salary_count_only_cli.py
    mode: "100644"
    sha256: 1eb20f5522aa5b718933152f586fc00c1f2eeb73d69e2b2f6f2ff142899e243c
  sources/tests/test_salary_empty_company_cli.py.txt:
    sourcePath: tests/test_salary_empty_company_cli.py
    mode: "100644"
    sha256: 10e4f625b8f28335cd62780a878f39bd663a4f25ba9477cda149da70dbb20565
  sources/tests/test_salary_grouping_cli.py.txt:
    sourcePath: tests/test_salary_grouping_cli.py
    mode: "100644"
    sha256: 069393d8d3a07b9a31ec7bf881d3022aecb31ea70e41fa630c69cb6b69512fb6
  sources/tests/test_salary_lookup.py.txt:
    sourcePath: tests/test_salary_lookup.py
    mode: "100644"
    sha256: 57ae899b59bb83d9d993219acd3b9890173cf0397420477652819dbf50dbcb90
  sources/tests/test_salary_metadata_cli.py.txt:
    sourcePath: tests/test_salary_metadata_cli.py
    mode: "100644"
    sha256: b94f286572d50d958e092181a3eefd8cabb825b0d11c22422723076edcb8f539
  sources/tests/test_salary_nonfinite_cli.py.txt:
    sourcePath: tests/test_salary_nonfinite_cli.py
    mode: "100644"
    sha256: 2736b4e56b0aca93fd666e20356131c1048a2a4eba0bb9b58a21d85da7d563d8
  sources/tests/test_salary_notes_sheet_cli.py.txt:
    sourcePath: tests/test_salary_notes_sheet_cli.py
    mode: "100644"
    sha256: 428d29a86ba3875e533e3ecdbe271d3707218604c239cf0f2031881d1ca37a70
  sources/tests/test_salary_unicode_cli.py.txt:
    sourcePath: tests/test_salary_unicode_cli.py
    mode: "100644"
    sha256: 86ded955685cb996f1ecadfa7399d57ecb459cbbb29c57d98f1ccca32d0bc2b0
  sources/tests/test_salary_wrapped_header_cli.py.txt:
    sourcePath: tests/test_salary_wrapped_header_cli.py
    mode: "100644"
    sha256: 2f4f0544cbdb6c9494bf6531672cd98349ba2d17fa16d4be5b409562661ea432
  sources/tests/test_scrape_contract.py.txt:
    sourcePath: tests/test_scrape_contract.py
    mode: "100644"
    sha256: ff3607dc3972470e86bc6e69eab598ffee1cd3804012b2e47c9f6a413c9779e5
  sources/tests/test_scrape_provenance.py.txt:
    sourcePath: tests/test_scrape_provenance.py
    mode: "100644"
    sha256: cc226807915a6232a355dd9d6e5dad49c631f0fbebb7a616c50f46105eb4204c
  sources/tests/test_scrape_seen_jobs_path.py.txt:
    sourcePath: tests/test_scrape_seen_jobs_path.py
    mode: "100644"
    sha256: 8d22aee9c66d0b954091af4678e82b254e3c83a3c81bc6d27ce9accd43c19286
  sources/tests/test_scrape_state.py.txt:
    sourcePath: tests/test_scrape_state.py
    mode: "100644"
    sha256: ad3f6486ee1bcd94d8eee483f02ad7fa2c573ee8b2f41d68348fb08b30c06634
  sources/tests/test_security_guards.py.txt:
    sourcePath: tests/test_security_guards.py
    mode: "100644"
    sha256: a85e61a727abeed1f61d0a18542a6071c1d28e567a7192c00ebe3961b666edd2
  sources/tests/test_setup_command.py.txt:
    sourcePath: tests/test_setup_command.py
    mode: "100644"
    sha256: 8b140fcddf15adbb80360cc103038f113f41942ad8ab1af1bf70906b80d33082
  sources/tests/test_setup_tinytex.py.txt:
    sourcePath: tests/test_setup_tinytex.py
    mode: "100644"
    sha256: 5a36c4b06a28941cc18be9764bb4a07ba2f383d7971ffb8f7aa961bff0c82904
  sources/tests/test_tools_utf8_output.py.txt:
    sourcePath: tests/test_tools_utf8_output.py
    mode: "100644"
    sha256: c2ebeac56fe1c05511c091a7772eeba2d1bd8ac6aa322d1c1bcd422244fa39a2
  sources/tests/test_tracker_notes_csv_safe.py.txt:
    sourcePath: tests/test_tracker_notes_csv_safe.py
    mode: "100644"
    sha256: c6ff36b03ae37da00e2145d84f62dfc9141e271180b2d51dba8d5a0243593012
  sources/tests/test_tracker_status_vocab.py.txt:
    sourcePath: tests/test_tracker_status_vocab.py
    mode: "100644"
    sha256: a22b99ff048db85b8ae05734902100b679ae5f08c9f29f5ddd1ba49fbe254c94
  sources/tests/test_untrusted_input_rules.py.txt:
    sourcePath: tests/test_untrusted_input_rules.py
    mode: "100644"
    sha256: bc059cd8950b4c330279fcece95efad601112b73d8364c482e4df7cdb6ec3eb9
  sources/tests/test_upskill_skill.py.txt:
    sourcePath: tests/test_upskill_skill.py
    mode: "100644"
    sha256: c2dfc3782f83aa1f4d85f16aff21220eb95c5724ecfea0fcfa2c979de039fde6
  sources/tests/test_upstream_checkout.py.txt:
    sourcePath: tests/test_upstream_checkout.py
    mode: "100644"
    sha256: c2cc3c89ce4910a1e18cf1decee8bd5555c98e3a390542918888ad51983ba45d
  sources/tests/test_upstream_crossrefs.py.txt:
    sourcePath: tests/test_upstream_crossrefs.py
    mode: "100644"
    sha256: 55b4dde4b18023c5d41d6cd749c16521beaf682f5307ebebd840d52179f407d9
  sources/tests/test_upstream_triage.py.txt:
    sourcePath: tests/test_upstream_triage.py
    mode: "100644"
    sha256: 70025090021ef4fef139670c5db3380db51c673d1747cf09b207b381eedf03db
  sources/tests/test_verify_layout.py.txt:
    sourcePath: tests/test_verify_layout.py
    mode: "100644"
    sha256: 43ed0ac90f3da46ec48183b5620f207c855e9fb98c95dc34fc8aa2ea6e73bc92
  sources/tests/test_verify_pdf.py.txt:
    sourcePath: tests/test_verify_pdf.py
    mode: "100644"
    sha256: 57708ce946958ca56e656010ad39d7d332f6118f4982f0a410efcb6b44c4c1c1
  sources/tests/test_workflow_hardening.py.txt:
    sourcePath: tests/test_workflow_hardening.py
    mode: "100644"
    sha256: 60bef842a68d1db80b256dde54164d746f28355595f4caa0396128625b8c9e0c
  sources/tools/README_SALARY_TOOL.md.txt:
    sourcePath: tools/README_SALARY_TOOL.md
    mode: "100644"
    sha256: 5704f8daac893cddc210b3c010f7eb39c203ecb488feb09edd23af0cc2165849
  sources/tools/check_framework_version.py.txt:
    sourcePath: tools/check_framework_version.py
    mode: "100755"
    sha256: 2d1724d560c50dacc2049cd90af6478ffc757d3d1102912a6c47a0d4a3e65db6
  sources/tools/check_upstream_updates.py.txt:
    sourcePath: tools/check_upstream_updates.py
    mode: "100755"
    sha256: a0dc83588726326409cbe95d565305c6151fade813620c4dfc34169e8033506e
  sources/tools/convert_salary_excel.py.txt:
    sourcePath: tools/convert_salary_excel.py
    mode: "100644"
    sha256: b8099993c0b76642864a89ba03bbade517e4b4b8719fd0285e659c945e53011e
  sources/tools/fetch_page.py.txt:
    sourcePath: tools/fetch_page.py
    mode: "100644"
    sha256: 48555800be447eae07c4e4df9f2e46271e68a0575ea906b08419890bf2d8132d
  sources/tools/html_report.py.txt:
    sourcePath: tools/html_report.py
    mode: "100644"
    sha256: a3514041fb65b00b42cb5c94a6de0297a80577899603f9673b17ffdc0a8019a6
  sources/tools/install_portal_clis.py.txt:
    sourcePath: tools/install_portal_clis.py
    mode: "100644"
    sha256: 592ee4fe221dc2eb04e164af3f3acfd56751ae30dd3aa05c3fa98dbc700d7f11
  sources/tools/job_key.py.txt:
    sourcePath: tools/job_key.py
    mode: "100644"
    sha256: dfaff4a4b973e8d1b367016935a211bdd42b332419f2e1279979ae3fb8aba707
  sources/tools/lint_skills.py.txt:
    sourcePath: tools/lint_skills.py
    mode: "100644"
    sha256: ad1ab364f98d1de446f45d452177e7604f7c6d4e61e3330130d8e167743de825
  sources/tools/page_decode.py.txt:
    sourcePath: tools/page_decode.py
    mode: "100644"
    sha256: 34c124517ae4684837227b7dd70f70ee699d3d57c43e4f86ce14fec43804c7c0
  sources/tools/posting_guard.py.txt:
    sourcePath: tools/posting_guard.py
    mode: "100644"
    sha256: 85a065a1dadf57775f2054b5ba1a3c11e1bcd452d5814fdb599eda16feb2c65f
  sources/tools/rank_state.py.txt:
    sourcePath: tools/rank_state.py
    mode: "100644"
    sha256: ab2713e3e4de2c6b91307970fc2cca0b1f60537a8b60217b784a8ea9702567d2
  sources/tools/report_data.py.txt:
    sourcePath: tools/report_data.py
    mode: "100644"
    sha256: cb22caed725b37e133778eed8331b606229f21ffcbf36d64aeab0020903c0531
  sources/tools/robots_check.py.txt:
    sourcePath: tools/robots_check.py
    mode: "100644"
    sha256: 2348aa5a852fc24050811c57b72cfa87eac83e90579bf93e942371663341c7a3
  sources/tools/scrape_state.py.txt:
    sourcePath: tools/scrape_state.py
    mode: "100644"
    sha256: ad6642ec8639df8e52c619df544778ecd4bb245efc2574c499b6bdd9e76a2d65
  sources/tools/security_guards.py.txt:
    sourcePath: tools/security_guards.py
    mode: "100644"
    sha256: 9153fc12579d0b0a072a9426f09e99fe0f19efd468b57e6e6fc0fda61c83177a
  sources/tools/upstream_triage.py.txt:
    sourcePath: tools/upstream_triage.py
    mode: "100755"
    sha256: 225657e5ca6434f9b52685bf83eb7e37a5c185e7f15c2c3e3cd85a245c73ccdf
  sources/tools/verify_layout.py.txt:
    sourcePath: tools/verify_layout.py
    mode: "100644"
    sha256: 8394f4d130285dffd0bd93a811aca483c9afb3299e607fbc58748e02b49e24c0
  sources/tools/verify_pdf.py.txt:
    sourcePath: tools/verify_pdf.py
    mode: "100644"
    sha256: 414c879950539fc200c2e3418a57a8fdd8a18c74ac6b1b03b71211e419f7eb74
---

# Upstream
