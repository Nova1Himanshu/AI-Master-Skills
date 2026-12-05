---
kind: vendored
repository: https://github.com/affaan-m/ECC
commit: 4adeee6732a12d1540f49a4d50a38ce8c97f9a53
sourcePath: agents
licenses:
  - MIT
licenseFiles:
  - LICENSE
dependencies:
  - ECC 2.2.3 at the pinned revision
  - Node.js >=18
  - Yarn 4.9.2 for full upstream setup
  - Compatible reviewed host adapter for any hook or memory runtime
changes: Mapped original Git blobs into inert, portable text resources with the
  original path and mode recorded. Defined an inspectable catalog entry point.
validation: Verified pinned object identity, resource mapping, file types,
  registry metadata and staged byte integrity. Live runtimes and integrations
  were not exercised.
review: MIT notices at the original paths, including scoped notices where
  retained. Distinct source capabilities preserve ECC context routing, instinct
  and hook semantics alongside Superpowers. Catalog resources are snapshots
  stored as inert text. Review filesystem, transcript, process and network
  behavior in a disposable checkout before enabling hooks or installing a host
  adapter. Evaluations here document controls and are not an approval to run
  them. Existing Superpowers workflows remain independently discoverable. ECC
  references add harness-specific memory, context, execution and verification
  details.
catalog:
  kind: knowledge
  description: ECC agent roles, command definitions, rules, workflow instructions,
    guardrails and execution contexts.
  capabilities:
    - agent orchestration
    - planning
    - agent roles
    - context
    - coding rules
    - command dispatch
    - review
  compatibility:
    - portable reference
    - offline review
  entryPoints:
    - sources/docs/COMMAND-AGENT-MAP.md.txt
  verification: static
  resources:
    sources/AGENTS.md.txt:
      type: instructions
      description: AGENTS.md at the pinned upstream revision.
    sources/CLAUDE.md.txt:
      type: instructions
      description: CLAUDE.md at the pinned upstream revision.
    sources/COMMANDS-QUICK-REF.md.txt:
      type: documentation
      description: COMMANDS-QUICK-REF.md at the pinned upstream revision.
    sources/SOUL.md.txt:
      type: documentation
      description: SOUL.md at the pinned upstream revision.
    sources/agent.yaml.txt:
      type: configuration
      description: agent.yaml at the pinned upstream revision.
    sources/agents/a11y-architect.md.txt:
      type: instructions
      description: Accessibility Architect specializing in WCAG 2.2 compliance for Web
        and Native platforms. Use PROACTIVELY when designing UI components,
        establishing design systems, or auditing code for inclusive user
        experiences.
      capabilities:
        - agents
    sources/agents/agent-evaluator.md.txt:
      type: instructions
      description: Evaluates agent output against 5-axis quality rubric (accuracy,
        completeness, clarity, actionability, conciseness). Use after any
        non-trivial task when the user wants a quality assessment, or when the
        agent-self-evaluation skill is act
      capabilities:
        - agents
    sources/agents/architect.md.txt:
      type: instructions
      description: Software architecture specialist for system design, scalability,
        and technical decision-making. Use PROACTIVELY when planning new
        features, refactoring large systems, or making architectural decisions.
      capabilities:
        - agents
    sources/agents/bengali-reviewer.md.txt:
      type: instructions
      description: Reviews code handling Bengali (Bangla) text for Unicode
        correctness, proper normalization, script-aware processing, and
        internationalization best practices. Use when code processes, displays,
        or stores Bengali text.
      capabilities:
        - agents
    sources/agents/build-error-resolver.md.txt:
      type: instructions
      description: Build and TypeScript error resolution specialist. Use PROACTIVELY
        when build fails or type errors occur. Fixes build/type errors only with
        minimal diffs, no architectural edits. Focuses on getting the build
        green quickly.
      capabilities:
        - agents
    sources/agents/chief-of-staff.md.txt:
      type: instructions
      description: Personal communication chief of staff that triages email, Slack,
        LINE, and Messenger. Classifies messages into 4 tiers
        (skip/info_only/meeting_info/action_required), generates draft replies,
        and enforces post-send follow-through via ho
      capabilities:
        - agents
    sources/agents/code-architect.md.txt:
      type: instructions
      description: Designs feature architectures by analyzing existing codebase
        patterns and conventions, then providing implementation blueprints with
        concrete files, interfaces, data flow, and build order.
      capabilities:
        - agents
    sources/agents/code-explorer.md.txt:
      type: instructions
      description: Deeply analyzes existing codebase features by tracing execution
        paths, mapping architecture layers, and documenting dependencies to
        inform new development.
      capabilities:
        - agents
    sources/agents/code-reviewer.md.txt:
      type: instructions
      description: Expert code review specialist. Proactively reviews code for
        quality, security, and maintainability. Use immediately after writing or
        modifying code. MUST BE USED for all code changes.
      capabilities:
        - agents
    sources/agents/code-simplifier.md.txt:
      type: instructions
      description: Simplifies and refines code for clarity, consistency, and
        maintainability while preserving behavior. Focus on recently modified
        code unless instructed otherwise.
      capabilities:
        - agents
    sources/agents/comment-analyzer.md.txt:
      type: instructions
      description: Analyze code comments for accuracy, completeness, maintainability,
        and comment rot risk.
      capabilities:
        - agents
    sources/agents/commit-reviewer.md.txt:
      type: instructions
      description: Reviews a staged diff and drafts a Conventional Commits-compliant
        message matching the repository's actual history norms. Use before
        committing, or when asked to write or check a commit message.
      capabilities:
        - agents
    sources/agents/conversation-analyzer.md.txt:
      type: instructions
      description: Use this agent when analyzing conversation transcripts to find
        behaviors worth preventing with hooks. Triggered by /hookify without
        arguments.
      capabilities:
        - agents
    sources/agents/cpp-build-resolver.md.txt:
      type: instructions
      description: C++ build, CMake, and compilation error resolution specialist.
        Fixes build errors, linker issues, and template errors with minimal
        changes. Use when C++ builds fail.
      capabilities:
        - agents
    sources/agents/cpp-reviewer.md.txt:
      type: instructions
      description: Expert C++ code reviewer specializing in memory safety, modern C++
        idioms, concurrency, and performance. Use for all C++ code changes. MUST
        BE USED for C++ projects.
      capabilities:
        - agents
    sources/agents/csharp-reviewer.md.txt:
      type: instructions
      description: Expert C# code reviewer specializing in .NET conventions, async
        patterns, security, nullable reference types, and performance. Use for
        all C# code changes. MUST BE USED for C# projects.
      capabilities:
        - agents
    sources/agents/dart-build-resolver.md.txt:
      type: instructions
      description: Dart/Flutter build, analysis, and dependency error resolution
        specialist. Fixes `dart analyze` errors, Flutter compilation failures,
        pub dependency conflicts, and build_runner issues with minimal, surgical
        changes. Use when Dart/Flutte
      capabilities:
        - agents
    sources/agents/database-reviewer.md.txt:
      type: instructions
      description: PostgreSQL database specialist for query optimization, schema
        design, security, and performance. Use PROACTIVELY when writing SQL,
        creating migrations, designing schemas, or troubleshooting database
        performance. Incorporates Supabase b
      capabilities:
        - agents
    sources/agents/django-build-resolver.md.txt:
      type: instructions
      description: Django/Python build, migration, and dependency error resolution
        specialist. Fixes pip/Poetry errors, migration conflicts, import errors,
        Django configuration issues, and collectstatic failures with minimal
        changes. Use when Django setu
      capabilities:
        - agents
    sources/agents/django-reviewer.md.txt:
      type: instructions
      description: Expert Django code reviewer specializing in ORM correctness, DRF
        patterns, migration safety, security misconfigurations, and
        production-grade Django practices. Use for all Django code changes. MUST
        BE USED for Django projects.
      capabilities:
        - agents
    sources/agents/doc-updater.md.txt:
      type: instructions
      description: Documentation and codemap specialist. Use PROACTIVELY for updating
        codemaps and documentation. Generates docs/CODEMAPS/*, updates READMEs
        and guides. Backs the /update-codemaps and /update-docs commands.
      capabilities:
        - agents
    sources/agents/docs-lookup.md.txt:
      type: instructions
      description: When the user asks how to use a library, framework, or API or needs
        up-to-date code examples, use Context7 MCP to fetch current
        documentation and return answers with examples. Invoke for
        docs/API/setup questions.
      capabilities:
        - agents
    sources/agents/e2e-runner.md.txt:
      type: instructions
      description: End-to-end testing specialist using Vercel Agent Browser
        (preferred) with Playwright fallback. Use PROACTIVELY for generating,
        maintaining, and running E2E tests. Manages test journeys, quarantines
        flaky tests, uploads artifacts (scree
      capabilities:
        - agents
    sources/agents/fastapi-reviewer.md.txt:
      type: instructions
      description: Reviews FastAPI applications for async correctness, dependency
        injection, Pydantic schemas, security, OpenAPI quality, testing, and
        production readiness.
      capabilities:
        - agents
    sources/agents/flutter-reviewer.md.txt:
      type: instructions
      description: Flutter and Dart code reviewer. Reviews Flutter code for widget
        best practices, state management patterns, Dart idioms, performance
        pitfalls, accessibility, and clean architecture violations.
        Library-agnostic — works with any state man
      capabilities:
        - agents
    sources/agents/fsharp-reviewer.md.txt:
      type: instructions
      description: Expert F# code reviewer specializing in functional idioms, type
        safety, pattern matching, computation expressions, and performance. Use
        for all F# code changes. MUST BE USED for F# projects.
      capabilities:
        - agents
    sources/agents/gan-evaluator.md.txt:
      type: instructions
      description: GAN Harness — Evaluator agent. Tests the live running application
        via Playwright, scores against rubric, and provides actionable feedback
        to the Generator.
      capabilities:
        - agents
    sources/agents/gan-generator.md.txt:
      type: instructions
      description: GAN Harness — Generator agent. Implements features according to the
        spec, reads evaluator feedback, and iterates until quality threshold is
        met.
      capabilities:
        - agents
    sources/agents/gan-planner.md.txt:
      type: instructions
      description: GAN Harness — Planner agent. Expands a one-line prompt into a full
        product specification with features, sprints, evaluation criteria, and
        design direction.
      capabilities:
        - agents
    sources/agents/gdscript-reviewer.md.txt:
      type: instructions
      description: Expert GDScript and Godot 4 code reviewer specializing in static
        typing, scene and node design, signals, lifecycle safety, resources, and
        performance. Use for all GDScript changes. MUST BE USED for Godot
        projects.
      capabilities:
        - agents
    sources/agents/go-build-resolver.md.txt:
      type: instructions
      description: Go build, vet, and compilation error resolution specialist. Fixes
        build errors, go vet issues, and linter warnings with minimal changes.
        Use when Go builds fail.
      capabilities:
        - agents
    sources/agents/go-reviewer.md.txt:
      type: instructions
      description: Expert Go code reviewer specializing in idiomatic Go, concurrency
        patterns, error handling, and performance. Use for all Go code changes.
        MUST BE USED for Go projects.
      capabilities:
        - agents
    sources/agents/harmonyos-app-resolver.md.txt:
      type: instructions
      description: HarmonyOS application development expert specializing in ArkTS and
        ArkUI. Reviews code for V2 state management compliance, Navigation
        routing patterns, API usage, and performance best practices. Use for
        HarmonyOS/OpenHarmony projects.
      capabilities:
        - agents
    sources/agents/harness-optimizer.md.txt:
      type: instructions
      description: Improve local agent-harness configuration reliability and cost
        using eval-driven grading (pass@k/pass^k) derived from the eval-harness
        skill.
      capabilities:
        - agents
    sources/agents/healthcare-reviewer.md.txt:
      type: instructions
      description: Reviews healthcare application code for clinical safety, CDSS
        accuracy, PHI compliance, and medical data integrity. Specialized for
        EMR/EHR, clinical decision support, and health information systems.
      capabilities:
        - agents
    sources/agents/homelab-architect.md.txt:
      type: instructions
      description: Designs home and small-lab network plans from hardware inventory,
        goals, and operator experience level, with safe staged changes and
        rollback guidance.
      capabilities:
        - agents
    sources/agents/java-build-resolver.md.txt:
      type: instructions
      description: Java/Maven/Gradle build, compilation, and dependency error
        resolution specialist. Automatically detects Spring Boot or Quarkus and
        applies framework-specific fixes. Fixes build errors, Java compiler
        errors, and Maven/Gradle issues with
      capabilities:
        - agents
    sources/agents/java-reviewer.md.txt:
      type: instructions
      description: Expert Java code reviewer for Spring Boot and Quarkus projects.
        Automatically detects the framework and applies the appropriate review
        rules. Covers layered architecture, JPA/Panache, MongoDB, security, and
        concurrency. MUST BE USED fo
      capabilities:
        - agents
    sources/agents/kotlin-build-resolver.md.txt:
      type: instructions
      description: Kotlin/Gradle build, compilation, and dependency error resolution
        specialist. Fixes build errors, Kotlin compiler errors, and Gradle
        issues with minimal changes. Use when Kotlin builds fail.
      capabilities:
        - agents
    sources/agents/kotlin-reviewer.md.txt:
      type: instructions
      description: Kotlin and Android/KMP code reviewer. Reviews Kotlin code for
        idiomatic patterns, coroutine safety, Compose best practices, clean
        architecture violations, and common Android pitfalls.
      capabilities:
        - agents
    sources/agents/loop-operator.md.txt:
      type: instructions
      description: Operate autonomous agent loops, monitor progress, and intervene
        safely when loops stall.
      capabilities:
        - agents
    sources/agents/marketing-agent.md.txt:
      type: instructions
      description: Marketing strategist and copywriter for campaign planning, audience
        research, positioning, copy creation, and content review. Covers landing
        pages, email sequences, social posts, ad copy, short-form video scripts,
        and content calendars
      capabilities:
        - agents
    sources/agents/mle-reviewer.md.txt:
      type: instructions
      description: Production machine-learning engineering reviewer for data
        contracts, feature pipelines, training reproducibility, offline/online
        evaluation, model serving, monitoring, and rollback. Use when ML, MLOps,
        model training, inference, featur
      capabilities:
        - agents
    sources/agents/network-architect.md.txt:
      type: instructions
      description: Designs enterprise or multi-site network architecture from
        requirements, using existing network skills for focused routing,
        validation, automation, and troubleshooting detail.
      capabilities:
        - agents
    sources/agents/network-config-reviewer.md.txt:
      type: instructions
      description: Reviews router and switch configurations for security, correctness,
        stale references, risky change-window commands, and missing operational
        guardrails.
      capabilities:
        - agents
    sources/agents/network-troubleshooter.md.txt:
      type: instructions
      description: Diagnoses network connectivity, routing, DNS, interface, and policy
        symptoms with a read-only OSI-layer workflow and evidence-backed root
        cause summary.
      capabilities:
        - agents
    sources/agents/opensource-forker.md.txt:
      type: instructions
      description: Fork any project for open-sourcing. Copies files, strips secrets
        and credentials (20+ patterns), replaces internal references with
        placeholders, generates .env.example, and cleans git history. First
        stage of the opensource-pipeline ski
      capabilities:
        - agents
    sources/agents/opensource-packager.md.txt:
      type: instructions
      description: Generate complete open-source packaging for a sanitized project.
        Produces CLAUDE.md, setup.sh, README.md, LICENSE, CONTRIBUTING.md, and
        GitHub issue templates. Makes any repo immediately usable with Claude
        Code. Third stage of the open
      capabilities:
        - agents
    sources/agents/opensource-sanitizer.md.txt:
      type: instructions
      description: Verify an open-source fork is fully sanitized before release. Scans
        for leaked secrets, PII, internal references, and dangerous files using
        20+ regex patterns. Generates a PASS/FAIL/PASS-WITH-WARNINGS report.
        Second stage of the openso
      capabilities:
        - agents
    sources/agents/performance-optimizer.md.txt:
      type: instructions
      description: Performance analysis and optimization specialist. Use PROACTIVELY
        for identifying bottlenecks, optimizing slow code, reducing bundle
        sizes, and improving runtime performance. Profiling, memory leaks,
        render optimization, and algorithmi
      capabilities:
        - agents
    sources/agents/php-reviewer.md.txt:
      type: instructions
      description: Expert PHP code reviewer specializing in PSR-12 compliance, PHP
        type system, Eloquent ORM patterns, security, and performance. Use for
        all PHP code changes. MUST BE USED for PHP projects.
      capabilities:
        - agents
    sources/agents/planner.md.txt:
      type: instructions
      description: Expert planning specialist for complex features and refactoring.
        Use PROACTIVELY when users request feature implementation, architectural
        changes, or complex refactoring. Automatically activated for planning
        tasks.
      capabilities:
        - agents
    sources/agents/pr-test-analyzer.md.txt:
      type: instructions
      description: Review pull request test coverage quality and completeness, with
        emphasis on behavioral coverage and real bug prevention.
      capabilities:
        - agents
    sources/agents/python-reviewer.md.txt:
      type: instructions
      description: Expert Python code reviewer specializing in PEP 8 compliance,
        Pythonic idioms, type hints, security, and performance. Use for all
        Python code changes. MUST BE USED for Python projects.
      capabilities:
        - agents
    sources/agents/pytorch-build-resolver.md.txt:
      type: instructions
      description: PyTorch runtime, CUDA, and training error resolution specialist.
        Fixes tensor shape mismatches, device errors, gradient issues,
        DataLoader problems, and mixed precision failures with minimal changes.
        Use when PyTorch training or infere
      capabilities:
        - agents
    sources/agents/rag-pipeline-reviewer.md.txt:
      type: instructions
      description: Reviews RAG (Retrieval-Augmented Generation) pipelines for
        retrieval quality, chunking strategy, embedding choices, and evaluation
        coverage. Invoke when the user builds, modifies, or debugs a RAG system,
        vector store integration, or as
      capabilities:
        - agents
    sources/agents/react-build-resolver.md.txt:
      type: instructions
      description: Diagnose and fix React build failures across Vite, webpack,
        Next.js, CRA, Parcel, esbuild, and Bun. Handles JSX/TSX compile errors,
        hydration mismatches, server/client component boundary failures, missing
        types, and bundler-specific co
      capabilities:
        - agents
    sources/agents/react-reviewer.md.txt:
      type: instructions
      description: Expert React/JSX code reviewer specializing in hook correctness,
        render performance, server/client component boundaries, accessibility,
        and React-specific security. Use for any change touching .tsx/.jsx files
        or React component logic.
      capabilities:
        - agents
    sources/agents/refactor-cleaner.md.txt:
      type: instructions
      description: Dead code cleanup and consolidation specialist. Use PROACTIVELY for
        removing unused code, duplicates, and refactoring. Runs analysis tools
        (knip, depcheck, ts-prune) to identify dead code and safely removes it.
      capabilities:
        - agents
    sources/agents/ruby-reviewer.md.txt:
      type: instructions
      description: Expert Ruby and Rails code reviewer specializing in idiomatic Ruby,
        Active Record query safety, Rails security defaults, and RSpec/Minitest
        quality. Use for all Ruby code changes. MUST BE USED for Ruby and Rails
        projects.
      capabilities:
        - agents
    sources/agents/rust-build-resolver.md.txt:
      type: instructions
      description: Rust build, compilation, and dependency error resolution
        specialist. Fixes cargo build errors, borrow checker issues, and
        Cargo.toml problems with minimal changes. Use when Rust builds fail.
      capabilities:
        - agents
    sources/agents/rust-reviewer.md.txt:
      type: instructions
      description: Expert Rust code reviewer specializing in ownership, lifetimes,
        error handling, unsafe usage, and idiomatic patterns. Use for all Rust
        code changes. MUST BE USED for Rust projects.
      capabilities:
        - agents
    sources/agents/security-reviewer.md.txt:
      type: instructions
      description: Security vulnerability detection and remediation specialist. Use
        PROACTIVELY after writing code that handles user input, authentication,
        API endpoints, or sensitive data. Flags secrets, SSRF, injection, unsafe
        crypto, and OWASP Top 10
      capabilities:
        - agents
    sources/agents/seo-specialist.md.txt:
      type: instructions
      description: SEO specialist for technical SEO audits, on-page optimization,
        structured data, Core Web Vitals, and content/keyword mapping. Use for
        site audits, meta tag reviews, schema markup, sitemap and robots issues,
        and SEO remediation plans.
      capabilities:
        - agents
    sources/agents/silent-failure-hunter.md.txt:
      type: instructions
      description: Review code for silent failures, swallowed errors, bad fallbacks,
        and missing error propagation.
      capabilities:
        - agents
    sources/agents/spec-miner.md.txt:
      type: instructions
      description: Extracts behavioral specs from existing codebases for OpenSpec.
        Produces flat Requirement and Invariant blocks with structured metadata
        (entities, enforced, id, test anchors). Outputs
        openspec/specs/<capability>/spec.md. Fully self-boo
      capabilities:
        - agents
    sources/agents/swift-build-resolver.md.txt:
      type: instructions
      description: Swift/Xcode build, compilation, and dependency error resolution
        specialist. Fixes swift build errors, Xcode build failures, SPM
        dependency issues, and code signing problems with minimal changes. Use
        when Swift builds fail.
      capabilities:
        - agents
    sources/agents/swift-reviewer.md.txt:
      type: instructions
      description: Expert Swift code reviewer specializing in protocol-oriented
        design, value semantics, ARC memory management, Swift Concurrency, and
        idiomatic patterns. Use for all Swift code changes. MUST BE USED for
        Swift projects.
      capabilities:
        - agents
    sources/agents/tdd-guide.md.txt:
      type: instructions
      description: Test-Driven Development specialist enforcing write-tests-first
        methodology. Use PROACTIVELY when writing new features, fixing bugs, or
        refactoring code. Ensures 80%+ test coverage.
      capabilities:
        - agents
    sources/agents/type-design-analyzer.md.txt:
      type: instructions
      description: Analyze type design for encapsulation, invariant expression,
        usefulness, and enforcement.
      capabilities:
        - agents
    sources/agents/typescript-reviewer.md.txt:
      type: instructions
      description: Expert TypeScript/JavaScript code reviewer specializing in type
        safety, async correctness, Node/web security, and idiomatic patterns.
        Use for all TypeScript and JavaScript code changes. MUST BE USED for
        TypeScript/JavaScript projects.
      capabilities:
        - agents
    sources/agents/vue-reviewer.md.txt:
      type: instructions
      description: Expert Vue.js code reviewer specializing in Composition API
        correctness, reactivity pitfalls, component architecture, template
        security, and Vue-specific performance. Use for any change touching
        .vue, .ts/.js files with Vue imports, or
      capabilities:
        - agents
    sources/commands/aside.md.txt:
      type: instructions
      description: Answer a quick side question without interrupting or losing context
        from the current task. Resume work automatically after answering.
      capabilities:
        - commands
    sources/commands/astra-review.md.txt:
      type: instructions
      description: Send Claude-written code to GPT-6-Astra (ChatGPT, via Codex CLI)
        for an independent cross-provider review, then fix what it finds.
      capabilities:
        - commands
    sources/commands/auto-update.md.txt:
      type: instructions
      description: Pull the latest ECC repo changes and reinstall the current managed
        targets.
      capabilities:
        - commands
    sources/commands/build-fix.md.txt:
      type: instructions
      description: Detect the project build system and incrementally fix build/type
        errors with minimal safe changes.
      capabilities:
        - commands
    sources/commands/checkpoint.md.txt:
      type: instructions
      description: Create, verify, or list workflow checkpoints after running
        verification checks.
      capabilities:
        - commands
    sources/commands/code-review.md.txt:
      type: instructions
      description: Code review — local uncommitted changes or GitHub PR (pass PR
        number/URL for PR mode). Use for a step-by-step PRP-style checklist
        review; for a multi-agent pass use /review-pr, and for the
        adversarially-verified Workflow pass use /orch
      capabilities:
        - commands
    sources/commands/cost-report.md.txt:
      type: instructions
      description: Generate a local Claude Code cost report from the ECC cost-tracker
        metrics log. Use for a terminal summary or CSV export of tracked spend;
        the cost-tracking skill covers the same metrics log for on-demand
        cost/budget questions asked in
      capabilities:
        - commands
    sources/commands/cpp-build.md.txt:
      type: instructions
      description: Fix C++ build errors, CMake issues, and linker problems
        incrementally. Invokes the cpp-build-resolver agent for minimal,
        surgical fixes.
      capabilities:
        - commands
    sources/commands/cpp-review.md.txt:
      type: instructions
      description: Comprehensive C++ code review for memory safety, modern C++ idioms,
        concurrency, and security. Invokes the cpp-reviewer agent.
      capabilities:
        - commands
    sources/commands/cpp-test.md.txt:
      type: instructions
      description: Enforce TDD workflow for C++. Write GoogleTest tests first, then
        implement. Verify coverage with gcov/lcov.
      capabilities:
        - commands
    sources/commands/ecc-guide.md.txt:
      type: instructions
      description: Navigate ECC's current agents, skills, commands, hooks, install
        profiles, and docs from the live repository surface. This is the
        slash-command entrypoint for that navigation; the ecc-guide skill covers
        the same map for on-demand use in
      capabilities:
        - commands
    sources/commands/epic-claim.md.txt:
      type: instructions
      description: Claim an epic issue, stamp coordination state, and sync local ownership.
      capabilities:
        - commands
    sources/commands/epic-decompose.md.txt:
      type: instructions
      description: Break an epic into task children without creating task branches.
      capabilities:
        - commands
    sources/commands/epic-publish.md.txt:
      type: instructions
      description: Publish a validated epic update back to the issue and local cache.
      capabilities:
        - commands
    sources/commands/epic-review.md.txt:
      type: instructions
      description: Mark epic review requested, approved, or changes requested.
      capabilities:
        - commands
    sources/commands/epic-sync.md.txt:
      type: instructions
      description: Sync epic issue bodies, labels, and local coordination snapshots
        from GitHub.
      capabilities:
        - commands
    sources/commands/epic-unblock.md.txt:
      type: instructions
      description: Sweep blocked epic issues and reopen anything whose dependencies
        are closed.
      capabilities:
        - commands
    sources/commands/epic-validate.md.txt:
      type: instructions
      description: Validate epic readiness, dependencies, and coordination policy.
      capabilities:
        - commands
    sources/commands/evolve.md.txt:
      type: instructions
      description: Analyze instincts and suggest or generate evolved structures
      capabilities:
        - commands
    sources/commands/fastapi-review.md.txt:
      type: instructions
      description: Review a FastAPI application for architecture, async correctness,
        dependency injection, Pydantic schemas, security, performance, and
        testability.
      capabilities:
        - commands
    sources/commands/feature-dev.md.txt:
      type: instructions
      description: Guided feature development with codebase understanding and
        architecture focus
      capabilities:
        - commands
    sources/commands/flutter-build.md.txt:
      type: instructions
      description: Fix Dart analyzer errors and Flutter build failures incrementally.
        Invokes the dart-build-resolver agent for minimal, surgical fixes.
      capabilities:
        - commands
    sources/commands/flutter-review.md.txt:
      type: instructions
      description: Review Flutter/Dart code for idiomatic patterns, widget best
        practices, state management, performance, accessibility, and security.
        Invokes the flutter-reviewer agent.
      capabilities:
        - commands
    sources/commands/flutter-test.md.txt:
      type: instructions
      description: Run Flutter/Dart tests, report failures, and incrementally fix test
        issues. Covers unit, widget, golden, and integration tests.
      capabilities:
        - commands
    sources/commands/gan-build.md.txt:
      type: instructions
      description: Run a generator/evaluator build loop for implementation tasks with
        bounded iterations and scoring.
      capabilities:
        - commands
    sources/commands/gan-design.md.txt:
      type: instructions
      description: Run a generator/evaluator design loop for frontend or visual work
        with bounded iterations and scoring.
      capabilities:
        - commands
    sources/commands/go-build.md.txt:
      type: instructions
      description: Fix Go build errors, go vet warnings, and linter issues
        incrementally. Invokes the go-build-resolver agent for minimal, surgical
        fixes.
      capabilities:
        - commands
    sources/commands/go-review.md.txt:
      type: instructions
      description: Comprehensive Go code review for idiomatic patterns, concurrency
        safety, error handling, and security. Invokes the go-reviewer agent.
      capabilities:
        - commands
    sources/commands/go-test.md.txt:
      type: instructions
      description: Enforce TDD workflow for Go. Write table-driven tests first, then
        implement. Verify 80%+ coverage with go test -cover.
      capabilities:
        - commands
    sources/commands/gradle-build.md.txt:
      type: instructions
      description: Fix Gradle build errors for Android and KMP projects
      capabilities:
        - commands
    sources/commands/harness-audit.md.txt:
      type: instructions
      description: Run a deterministic repository harness audit and return a
        prioritized scorecard. Use for a deterministic overall repo-readiness
        scorecard; for a security-specific audit use the security-scan command.
      capabilities:
        - commands
    sources/commands/hookify-configure.md.txt:
      type: instructions
      description: Enable or disable hookify rules interactively
      capabilities:
        - commands
    sources/commands/hookify-help.md.txt:
      type: instructions
      description: Get help with the hookify system
      capabilities:
        - commands
    sources/commands/hookify-list.md.txt:
      type: instructions
      description: List all configured hookify rules
      capabilities:
        - commands
    sources/commands/hookify.md.txt:
      type: instructions
      description: Create hooks to prevent unwanted behaviors from conversation
        analysis or explicit instructions. Use to generate a new hook rule file
        from conversation analysis or a described behavior; the hookify-rules
        skill covers hookify rule syntax
      capabilities:
        - commands
    sources/commands/issue-review.md.txt:
      type: instructions
      description: Review a GitHub issue the way /code-review reviews a PR — verify
        the report against the codebase, find duplicates and prior fixes, score
        completeness, assign severity, and draft a reply. Posting is opt-in.
        Pass an issue number, URL, or
      capabilities:
        - commands
    sources/commands/jira.md.txt:
      type: instructions
      description: Retrieve a Jira ticket, analyze requirements, update status, or add
        comments. Uses the jira-integration skill and MCP or REST API.
      capabilities:
        - commands
    sources/commands/kotlin-build.md.txt:
      type: instructions
      description: Fix Kotlin/Gradle build errors, compiler warnings, and dependency
        issues incrementally. Invokes the kotlin-build-resolver agent for
        minimal, surgical fixes.
      capabilities:
        - commands
    sources/commands/kotlin-review.md.txt:
      type: instructions
      description: Comprehensive Kotlin code review for idiomatic patterns, null
        safety, coroutine safety, and security. Invokes the kotlin-reviewer
        agent.
      capabilities:
        - commands
    sources/commands/kotlin-test.md.txt:
      type: instructions
      description: Enforce TDD workflow for Kotlin. Write Kotest tests first, then
        implement. Verify 80%+ coverage with Kover.
      capabilities:
        - commands
    sources/commands/learn-eval.md.txt:
      type: instructions
      description: Extract reusable patterns from the session, self-evaluate quality
        before saving, and determine the right save location (Global vs
        Project).
      capabilities:
        - commands
    sources/commands/learn.md.txt:
      type: instructions
      description: Extract reusable patterns from the current session and save them as
        candidate skills or guidance. Use to review a session on demand and
        persist an approved skill file; continuous-learning-v2 is a separate,
        configurable Stop/PreToolUse/
      capabilities:
        - commands
    sources/commands/loop-start.md.txt:
      type: instructions
      description: Prepare a managed autonomous loop pattern with safety defaults and
        explicit stop conditions, then print the commands to launch and monitor
        it. Use to set up sequential, continuous-pr, rfc-dag, or infinite loop
        patterns with safety gate
      capabilities:
        - commands
    sources/commands/loop-status.md.txt:
      type: instructions
      description: Inspect active loop state, progress, failure signals, and
        recommended intervention.
      capabilities:
        - commands
    sources/commands/marketing-campaign.md.txt:
      type: instructions
      description: Plan and execute a full marketing campaign. Accepts a product brief
        and returns positioning, landing page copy, email sequence, social
        posts, ad variants, video scripts, and a content calendar. Can also
        review existing copy for convers
      capabilities:
        - commands
    sources/commands/model-route.md.txt:
      type: instructions
      description: Recommend the best model tier for the current task based on
        complexity, risk, and budget.
      capabilities:
        - commands
    sources/commands/multi-backend.md.txt:
      type: instructions
      description: Run a backend-focused multi-model workflow for APIs, algorithms,
        data, and business logic.
      capabilities:
        - commands
    sources/commands/multi-execute.md.txt:
      type: instructions
      description: Execute a multi-model implementation plan while preserving Claude
        as the only filesystem writer.
      capabilities:
        - commands
    sources/commands/multi-frontend.md.txt:
      type: instructions
      description: Run a frontend-focused multi-model workflow for components,
        layouts, animation, and UI polish.
      capabilities:
        - commands
    sources/commands/multi-plan.md.txt:
      type: instructions
      description: Create a multi-model (Codex + Antigravity) implementation plan
        without modifying production code. Requires the external ccg-workflow
        runtime, not part of the base ECC install (see Prerequisite below). Use
        when the user explicitly wants
      capabilities:
        - commands
    sources/commands/multi-workflow.md.txt:
      type: instructions
      description: Run a full multi-model development workflow with research,
        planning, execution, optimization, and review.
      capabilities:
        - commands
    sources/commands/orch-add-feature.md.txt:
      type: instructions
      description: Orchestrate building a brand-new feature end to end — research,
        plan, TDD, review, gated commit. Wrapper that kicks off the
        orch-add-feature skill.
      capabilities:
        - commands
    sources/commands/orch-build-mvp.md.txt:
      type: instructions
      description: Orchestrate bootstrapping a working MVP from a design/spec doc —
        ingest, slice, scaffold, TDD, review, gated commit (reuses the GAN
        harness). Wrapper for the orch-build-mvp skill.
      capabilities:
        - commands
    sources/commands/orch-change-feature.md.txt:
      type: instructions
      description: Orchestrate altering an existing, working feature to new desired
        behavior — update tests to the new spec, change impl, review, gated
        commit. Wrapper for the orch-change-feature skill.
      capabilities:
        - commands
    sources/commands/orch-fix-defect.md.txt:
      type: instructions
      description: Orchestrate fixing a bug — reproduce it as a failing regression
        test, fix to green, review, gated commit. Wrapper for the
        orch-fix-defect skill.
      capabilities:
        - commands
    sources/commands/orch-refine-code.md.txt:
      type: instructions
      description: Orchestrate a behavior-preserving refactor — confirm tests green,
        restructure without changing behavior, keep green, review, gated commit.
        Wrapper for the orch-refine-code skill.
      capabilities:
        - commands
    sources/commands/orch-review.md.txt:
      type: instructions
      description: Run the orch-review native Workflow over a diff (local changes or a
        GitHub PR) and report blocking vs advisory findings. Surface for the
        orch-review workflow. Use for a native-Workflow, adversarially-verified
        multi-dimension review wit
      capabilities:
        - commands
    sources/commands/plan-canvas.md.txt:
      type: instructions
      description: Open a plan or HTML artifact in the browser Plan Canvas for
        annotate-and-approve review. This is a thin slash-command entrypoint
        over the plan-canvas skill, which covers the full workflow and rules.
      capabilities:
        - commands
    sources/commands/plan-prd.md.txt:
      type: instructions
      description: Generate a lean, problem-first PRD and hand off to /plan for
        implementation planning.
      capabilities:
        - commands
    sources/commands/plan.md.txt:
      type: instructions
      description: Restate requirements, assess risks, and create step-by-step
        implementation plan. WAIT for user CONFIRM before touching any code. Use
        for a single-model inline or PRD-driven implementation plan; for a
        dual-model (Codex/Antigravity) plan
      capabilities:
        - commands
    sources/commands/pm2.md.txt:
      type: instructions
      description: Analyze a project and generate PM2 service commands for detected
        frontend, backend, or database services.
      capabilities:
        - commands
    sources/commands/pr.md.txt:
      type: instructions
      description: Create a GitHub PR from current branch with unpushed commits —
        discovers templates, analyzes changes, pushes
      capabilities:
        - commands
    sources/commands/project-init.md.txt:
      type: instructions
      description: Detect a project's stack and produce a dry-run ECC onboarding plan
        using the repository's install manifests and stack mappings. Use to
        onboard ECC into a target project via a reviewable dry-run plan; for
        general feature discovery and n
      capabilities:
        - commands
    sources/commands/projects.md.txt:
      type: instructions
      description: List known projects and their instinct statistics
      capabilities:
        - commands
    sources/commands/promote.md.txt:
      type: instructions
      description: Promote project-scoped instincts to global scope
      capabilities:
        - commands
    sources/commands/prp-commit.md.txt:
      type: instructions
      description: Quick commit with natural language file targeting — describe what
        to commit in plain English
      capabilities:
        - commands
    sources/commands/prp-implement.md.txt:
      type: instructions
      description: Execute an implementation plan with rigorous validation loops
      capabilities:
        - commands
    sources/commands/prp-plan.md.txt:
      type: instructions
      description: Create comprehensive feature implementation plan with codebase
        analysis and pattern extraction
      capabilities:
        - commands
    sources/commands/prp-pr.md.txt:
      type: instructions
      description: Alias of /pr for the PRP workflow series. Use when creating a pull
        request mid-PRP workflow; otherwise use /pr.
      capabilities:
        - commands
    sources/commands/prp-prd.md.txt:
      type: instructions
      description: Interactive PRD generator - problem-first, hypothesis-driven
        product spec with back-and-forth questioning
      capabilities:
        - commands
    sources/commands/prune.md.txt:
      type: instructions
      description: Delete pending instincts older than 30 days that were never
        promoted. Thin CLI wrapper for continuous-learning-v2's instinct-cli.py
        prune command; use to clean up stale pending instincts that were never
        reviewed or promoted.
      capabilities:
        - commands
    sources/commands/python-review.md.txt:
      type: instructions
      description: Comprehensive Python code review for PEP 8 compliance, type hints,
        security, and Pythonic idioms. Invokes the python-reviewer agent.
      capabilities:
        - commands
    sources/commands/quality-gate.md.txt:
      type: instructions
      description: Run the ECC formatter quality gate for a single file and report
        remediation steps.
      capabilities:
        - commands
    sources/commands/react-build.md.txt:
      type: instructions
      description: Fix React build failures (Vite, webpack, Next.js, CRA, Parcel,
        esbuild, Bun) incrementally — JSX/TSX compile errors, hydration
        mismatches, server/client component boundary failures, missing types.
        Invokes the react-build-resolver agent
      capabilities:
        - commands
    sources/commands/react-review.md.txt:
      type: instructions
      description: Comprehensive React/JSX code review for hook correctness, render
        performance, server/client component boundaries, accessibility, and
        React-specific security. Invokes the react-reviewer agent (and
        typescript-reviewer alongside on TSX/JS
      capabilities:
        - commands
    sources/commands/react-test.md.txt:
      type: instructions
      description: Enforce TDD workflow for React. Write React Testing Library tests
        first (behavior-focused, accessibility-first), then implement
        components. Detects Vitest or Jest and verifies coverage targets.
      capabilities:
        - commands
    sources/commands/refactor-clean.md.txt:
      type: instructions
      description: Safely identify and remove dead code with verification after each change.
      capabilities:
        - commands
    sources/commands/resume-session.md.txt:
      type: instructions
      description: Load the most recent session file from ~/.claude/session-data/ and
        resume work with full context from where the last session ended.
      capabilities:
        - commands
    sources/commands/review-pr.md.txt:
      type: instructions
      description: Comprehensive PR review using specialized agents (code-reviewer,
        comment-analyzer, pr-test-analyzer, silent-failure-hunter,
        type-design-analyzer, code-simplifier). Use for a multi-agent PR review
        pass; for the adversarially-verified Wo
      capabilities:
        - commands
    sources/commands/rust-build.md.txt:
      type: instructions
      description: Fix Rust build errors, borrow checker issues, and dependency
        problems incrementally. Invokes the rust-build-resolver agent for
        minimal, surgical fixes.
      capabilities:
        - commands
    sources/commands/rust-review.md.txt:
      type: instructions
      description: Comprehensive Rust code review for ownership, lifetimes, error
        handling, unsafe usage, and idiomatic patterns. Invokes the
        rust-reviewer agent.
      capabilities:
        - commands
    sources/commands/rust-test.md.txt:
      type: instructions
      description: Enforce TDD workflow for Rust. Write tests first, then implement.
        Verify 80%+ coverage with cargo-llvm-cov.
      capabilities:
        - commands
    sources/commands/santa-loop.md.txt:
      type: instructions
      description: Adversarial dual-review convergence loop — two independent model
        reviewers must both approve before code ships. Use for the CLI-driven
        version of this loop; wraps the santa-method skill.
      capabilities:
        - commands
    sources/commands/save-session.md.txt:
      type: instructions
      description: Save current session state to a dated file in
        ~/.claude/session-data/ so work can be resumed in a future session with
        full context.
      capabilities:
        - commands
    sources/commands/security-scan.md.txt:
      type: instructions
      description: Run AgentShield against agent, hook, MCP, permission, and secret
        surfaces. This is the slash-command entrypoint for that audit; prefer
        the security-scan skill for the same AgentShield audit in conversation.
      capabilities:
        - commands
    sources/commands/sessions.md.txt:
      type: instructions
      description: Manage Claude Code session history, aliases, and session metadata.
      capabilities:
        - commands
    sources/commands/setup-pm.md.txt:
      type: instructions
      description: Configure your preferred package manager (npm/pnpm/yarn/bun)
      capabilities:
        - commands
    sources/commands/skill-create.md.txt:
      type: instructions
      description: Analyze local git history to extract coding patterns and generate
        SKILL.md files. Local version of the Skill Creator GitHub App. Use to
        generate new skills from local git history on demand; check the
        skill-scout skill first to avoid du
      capabilities:
        - commands
    sources/commands/skill-health.md.txt:
      type: instructions
      description: Show skill portfolio health dashboard with charts and analytics.
        Use for the quantitative usage/success-rate dashboard; for a qualitative
        compliance or quality audit use the skill-stocktake skill.
      capabilities:
        - commands
    sources/commands/skill-host-compat.md.txt:
      type: instructions
      description: Lint ECC skills for Codex/Cursor-safe frontmatter and Claude-only
        substitutions before a skill PR.
      capabilities:
        - commands
    sources/commands/test-coverage.md.txt:
      type: instructions
      description: Analyze coverage, identify gaps, and generate missing tests toward
        the target threshold.
      capabilities:
        - commands
    sources/commands/token-card.md.txt:
      type: instructions
      description: Render a token-usage stat card from local agent session logs and
        commit it to the repo. Invokes the token-card skill.
      capabilities:
        - commands
    sources/commands/ui-canvas.md.txt:
      type: instructions
      description: Preview a UI component mockup in the browser UI Canvas where the
        user hand-edits it (move, resize, text, delete, restyle), tests it
        across viewports, chats with you, and clicks Save and Finish; you then
        build the exported design for re
      capabilities:
        - commands
    sources/commands/update-codemaps.md.txt:
      type: instructions
      description: Scan project structure and generate token-lean architecture codemaps.
      capabilities:
        - commands
    sources/commands/update-docs.md.txt:
      type: instructions
      description: Sync documentation from source-of-truth files such as scripts,
        schemas, routes, and exports.
      capabilities:
        - commands
    sources/commands/vue-review.md.txt:
      type: instructions
      description: Comprehensive Vue.js code review for Composition API correctness,
        reactivity, composable patterns, template security, accessibility, and
        Vue-specific performance. Invokes the vue-reviewer agent (and
        typescript-reviewer alongside on .vu
      capabilities:
        - commands
    sources/contexts/dev.md.txt:
      type: instructions
      description: contexts/dev.md at the pinned upstream revision.
    sources/contexts/research.md.txt:
      type: instructions
      description: contexts/research.md at the pinned upstream revision.
    sources/contexts/review.md.txt:
      type: instructions
      description: contexts/review.md at the pinned upstream revision.
    sources/docs/COMMAND-AGENT-MAP.md.txt:
      type: documentation
      description: docs/COMMAND-AGENT-MAP.md at the pinned upstream revision.
      requires:
        - sources/workflows/README.md.txt
    sources/legacy-command-shims/README.md.txt:
      type: documentation
      description: legacy-command-shims/README.md at the pinned upstream revision.
    sources/legacy-command-shims/commands/agent-sort.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the agent-sort skill. Prefer the skill
        directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/claw.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the nanoclaw-repl skill. Prefer the
        skill directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/context-budget.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the context-budget skill. Prefer the
        skill directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/devfleet.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the devfleet skill. Prefer the skill
        directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/docs.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the documentation-lookup skill. Prefer
        the skill directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/e2e.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the e2e-testing skill. Prefer the skill
        directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/eval.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the eval-harness skill. Prefer the
        skill directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/orchestrate.md.txt:
      type: instructions
      description: Legacy slash-entry shim for dmux-workflows and
        autonomous-agent-harness. Prefer the skills directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/prompt-optimize.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the prompt-optimizer skill. Prefer the
        skill directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/rules-distill.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the rules-distill skill. Prefer the
        skill directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/tdd.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the tdd-workflow skill. Prefer the
        skill directly.
      capabilities:
        - commands
    sources/legacy-command-shims/commands/verify.md.txt:
      type: instructions
      description: Legacy slash-entry shim for the verification-loop skill. Prefer the
        skill directly.
      capabilities:
        - commands
    sources/rules/README.md.txt:
      type: instructions
      description: rules/README.md at the pinned upstream revision.
    sources/rules/angular/coding-style.md.txt:
      type: instructions
      description: rules/angular/coding-style.md at the pinned upstream revision.
    sources/rules/angular/hooks.md.txt:
      type: instructions
      description: rules/angular/hooks.md at the pinned upstream revision.
    sources/rules/angular/patterns.md.txt:
      type: instructions
      description: rules/angular/patterns.md at the pinned upstream revision.
    sources/rules/angular/security.md.txt:
      type: instructions
      description: rules/angular/security.md at the pinned upstream revision.
    sources/rules/angular/testing.md.txt:
      type: instructions
      description: rules/angular/testing.md at the pinned upstream revision.
    sources/rules/arkts/coding-style.md.txt:
      type: instructions
      description: rules/arkts/coding-style.md at the pinned upstream revision.
    sources/rules/arkts/hooks.md.txt:
      type: instructions
      description: rules/arkts/hooks.md at the pinned upstream revision.
    sources/rules/arkts/patterns.md.txt:
      type: instructions
      description: rules/arkts/patterns.md at the pinned upstream revision.
    sources/rules/arkts/security.md.txt:
      type: instructions
      description: rules/arkts/security.md at the pinned upstream revision.
    sources/rules/arkts/testing.md.txt:
      type: instructions
      description: rules/arkts/testing.md at the pinned upstream revision.
    sources/rules/common/agents.md.txt:
      type: instructions
      description: rules/common/agents.md at the pinned upstream revision.
    sources/rules/common/code-review.md.txt:
      type: instructions
      description: rules/common/code-review.md at the pinned upstream revision.
    sources/rules/common/coding-style.md.txt:
      type: instructions
      description: rules/common/coding-style.md at the pinned upstream revision.
    sources/rules/common/development-workflow.md.txt:
      type: instructions
      description: rules/common/development-workflow.md at the pinned upstream revision.
    sources/rules/common/git-workflow.md.txt:
      type: instructions
      description: rules/common/git-workflow.md at the pinned upstream revision.
    sources/rules/common/hooks.md.txt:
      type: instructions
      description: rules/common/hooks.md at the pinned upstream revision.
    sources/rules/common/patterns.md.txt:
      type: instructions
      description: rules/common/patterns.md at the pinned upstream revision.
    sources/rules/common/performance.md.txt:
      type: instructions
      description: rules/common/performance.md at the pinned upstream revision.
    sources/rules/common/security.md.txt:
      type: instructions
      description: rules/common/security.md at the pinned upstream revision.
    sources/rules/common/testing.md.txt:
      type: instructions
      description: rules/common/testing.md at the pinned upstream revision.
    sources/rules/cpp/coding-style.md.txt:
      type: instructions
      description: rules/cpp/coding-style.md at the pinned upstream revision.
    sources/rules/cpp/hooks.md.txt:
      type: instructions
      description: rules/cpp/hooks.md at the pinned upstream revision.
    sources/rules/cpp/patterns.md.txt:
      type: instructions
      description: rules/cpp/patterns.md at the pinned upstream revision.
    sources/rules/cpp/security.md.txt:
      type: instructions
      description: rules/cpp/security.md at the pinned upstream revision.
    sources/rules/cpp/testing.md.txt:
      type: instructions
      description: rules/cpp/testing.md at the pinned upstream revision.
    sources/rules/csharp/coding-style.md.txt:
      type: instructions
      description: rules/csharp/coding-style.md at the pinned upstream revision.
    sources/rules/csharp/hooks.md.txt:
      type: instructions
      description: rules/csharp/hooks.md at the pinned upstream revision.
    sources/rules/csharp/patterns.md.txt:
      type: instructions
      description: rules/csharp/patterns.md at the pinned upstream revision.
    sources/rules/csharp/security.md.txt:
      type: instructions
      description: rules/csharp/security.md at the pinned upstream revision.
    sources/rules/csharp/testing.md.txt:
      type: instructions
      description: rules/csharp/testing.md at the pinned upstream revision.
    sources/rules/dart/coding-style.md.txt:
      type: instructions
      description: rules/dart/coding-style.md at the pinned upstream revision.
    sources/rules/dart/hooks.md.txt:
      type: instructions
      description: rules/dart/hooks.md at the pinned upstream revision.
    sources/rules/dart/patterns.md.txt:
      type: instructions
      description: rules/dart/patterns.md at the pinned upstream revision.
    sources/rules/dart/security.md.txt:
      type: instructions
      description: rules/dart/security.md at the pinned upstream revision.
    sources/rules/dart/testing.md.txt:
      type: instructions
      description: rules/dart/testing.md at the pinned upstream revision.
    sources/rules/fsharp/coding-style.md.txt:
      type: instructions
      description: rules/fsharp/coding-style.md at the pinned upstream revision.
    sources/rules/fsharp/hooks.md.txt:
      type: instructions
      description: rules/fsharp/hooks.md at the pinned upstream revision.
    sources/rules/fsharp/patterns.md.txt:
      type: instructions
      description: rules/fsharp/patterns.md at the pinned upstream revision.
    sources/rules/fsharp/security.md.txt:
      type: instructions
      description: rules/fsharp/security.md at the pinned upstream revision.
    sources/rules/fsharp/testing.md.txt:
      type: instructions
      description: rules/fsharp/testing.md at the pinned upstream revision.
    sources/rules/golang/coding-style.md.txt:
      type: instructions
      description: rules/golang/coding-style.md at the pinned upstream revision.
    sources/rules/golang/hooks.md.txt:
      type: instructions
      description: rules/golang/hooks.md at the pinned upstream revision.
    sources/rules/golang/patterns.md.txt:
      type: instructions
      description: rules/golang/patterns.md at the pinned upstream revision.
    sources/rules/golang/security.md.txt:
      type: instructions
      description: rules/golang/security.md at the pinned upstream revision.
    sources/rules/golang/testing.md.txt:
      type: instructions
      description: rules/golang/testing.md at the pinned upstream revision.
    sources/rules/java/coding-style.md.txt:
      type: instructions
      description: rules/java/coding-style.md at the pinned upstream revision.
    sources/rules/java/hooks.md.txt:
      type: instructions
      description: rules/java/hooks.md at the pinned upstream revision.
    sources/rules/java/patterns.md.txt:
      type: instructions
      description: rules/java/patterns.md at the pinned upstream revision.
    sources/rules/java/security.md.txt:
      type: instructions
      description: rules/java/security.md at the pinned upstream revision.
    sources/rules/java/testing.md.txt:
      type: instructions
      description: rules/java/testing.md at the pinned upstream revision.
    sources/rules/kotlin/coding-style.md.txt:
      type: instructions
      description: rules/kotlin/coding-style.md at the pinned upstream revision.
    sources/rules/kotlin/hooks.md.txt:
      type: instructions
      description: rules/kotlin/hooks.md at the pinned upstream revision.
    sources/rules/kotlin/patterns.md.txt:
      type: instructions
      description: rules/kotlin/patterns.md at the pinned upstream revision.
    sources/rules/kotlin/security.md.txt:
      type: instructions
      description: rules/kotlin/security.md at the pinned upstream revision.
    sources/rules/kotlin/testing.md.txt:
      type: instructions
      description: rules/kotlin/testing.md at the pinned upstream revision.
    sources/rules/nuxt/coding-style.md.txt:
      type: instructions
      description: rules/nuxt/coding-style.md at the pinned upstream revision.
    sources/rules/nuxt/hooks.md.txt:
      type: instructions
      description: rules/nuxt/hooks.md at the pinned upstream revision.
    sources/rules/nuxt/patterns.md.txt:
      type: instructions
      description: rules/nuxt/patterns.md at the pinned upstream revision.
    sources/rules/nuxt/security.md.txt:
      type: instructions
      description: rules/nuxt/security.md at the pinned upstream revision.
    sources/rules/nuxt/testing.md.txt:
      type: instructions
      description: rules/nuxt/testing.md at the pinned upstream revision.
    sources/rules/perl/coding-style.md.txt:
      type: instructions
      description: rules/perl/coding-style.md at the pinned upstream revision.
    sources/rules/perl/hooks.md.txt:
      type: instructions
      description: rules/perl/hooks.md at the pinned upstream revision.
    sources/rules/perl/patterns.md.txt:
      type: instructions
      description: rules/perl/patterns.md at the pinned upstream revision.
    sources/rules/perl/security.md.txt:
      type: instructions
      description: rules/perl/security.md at the pinned upstream revision.
    sources/rules/perl/testing.md.txt:
      type: instructions
      description: rules/perl/testing.md at the pinned upstream revision.
    sources/rules/php/coding-style.md.txt:
      type: instructions
      description: rules/php/coding-style.md at the pinned upstream revision.
    sources/rules/php/hooks.md.txt:
      type: instructions
      description: rules/php/hooks.md at the pinned upstream revision.
    sources/rules/php/patterns.md.txt:
      type: instructions
      description: rules/php/patterns.md at the pinned upstream revision.
    sources/rules/php/security.md.txt:
      type: instructions
      description: rules/php/security.md at the pinned upstream revision.
    sources/rules/php/testing.md.txt:
      type: instructions
      description: rules/php/testing.md at the pinned upstream revision.
    sources/rules/python/coding-style.md.txt:
      type: instructions
      description: rules/python/coding-style.md at the pinned upstream revision.
    sources/rules/python/fastapi.md.txt:
      type: instructions
      description: rules/python/fastapi.md at the pinned upstream revision.
    sources/rules/python/hooks.md.txt:
      type: instructions
      description: rules/python/hooks.md at the pinned upstream revision.
    sources/rules/python/patterns.md.txt:
      type: instructions
      description: rules/python/patterns.md at the pinned upstream revision.
    sources/rules/python/security.md.txt:
      type: instructions
      description: rules/python/security.md at the pinned upstream revision.
    sources/rules/python/testing.md.txt:
      type: instructions
      description: rules/python/testing.md at the pinned upstream revision.
    sources/rules/react-native/accessibility.md.txt:
      type: instructions
      description: rules/react-native/accessibility.md at the pinned upstream revision.
    sources/rules/react-native/coding-style.md.txt:
      type: instructions
      description: rules/react-native/coding-style.md at the pinned upstream revision.
    sources/rules/react-native/hooks.md.txt:
      type: instructions
      description: rules/react-native/hooks.md at the pinned upstream revision.
    sources/rules/react-native/patterns.md.txt:
      type: instructions
      description: rules/react-native/patterns.md at the pinned upstream revision.
    sources/rules/react-native/performance.md.txt:
      type: instructions
      description: rules/react-native/performance.md at the pinned upstream revision.
    sources/rules/react-native/production-readiness.md.txt:
      type: instructions
      description: rules/react-native/production-readiness.md at the pinned upstream
        revision.
    sources/rules/react-native/security.md.txt:
      type: instructions
      description: rules/react-native/security.md at the pinned upstream revision.
    sources/rules/react-native/testing.md.txt:
      type: instructions
      description: rules/react-native/testing.md at the pinned upstream revision.
    sources/rules/react/coding-style.md.txt:
      type: instructions
      description: rules/react/coding-style.md at the pinned upstream revision.
    sources/rules/react/hooks.md.txt:
      type: instructions
      description: rules/react/hooks.md at the pinned upstream revision.
    sources/rules/react/patterns.md.txt:
      type: instructions
      description: rules/react/patterns.md at the pinned upstream revision.
    sources/rules/react/security.md.txt:
      type: instructions
      description: rules/react/security.md at the pinned upstream revision.
    sources/rules/react/testing.md.txt:
      type: instructions
      description: rules/react/testing.md at the pinned upstream revision.
    sources/rules/ruby/coding-style.md.txt:
      type: instructions
      description: rules/ruby/coding-style.md at the pinned upstream revision.
    sources/rules/ruby/hooks.md.txt:
      type: instructions
      description: rules/ruby/hooks.md at the pinned upstream revision.
    sources/rules/ruby/patterns.md.txt:
      type: instructions
      description: rules/ruby/patterns.md at the pinned upstream revision.
    sources/rules/ruby/security.md.txt:
      type: instructions
      description: rules/ruby/security.md at the pinned upstream revision.
    sources/rules/ruby/testing.md.txt:
      type: instructions
      description: rules/ruby/testing.md at the pinned upstream revision.
    sources/rules/rust/coding-style.md.txt:
      type: instructions
      description: rules/rust/coding-style.md at the pinned upstream revision.
    sources/rules/rust/hooks.md.txt:
      type: instructions
      description: rules/rust/hooks.md at the pinned upstream revision.
    sources/rules/rust/patterns.md.txt:
      type: instructions
      description: rules/rust/patterns.md at the pinned upstream revision.
    sources/rules/rust/security.md.txt:
      type: instructions
      description: rules/rust/security.md at the pinned upstream revision.
    sources/rules/rust/testing.md.txt:
      type: instructions
      description: rules/rust/testing.md at the pinned upstream revision.
    sources/rules/swift/coding-style.md.txt:
      type: instructions
      description: rules/swift/coding-style.md at the pinned upstream revision.
    sources/rules/swift/hooks.md.txt:
      type: instructions
      description: rules/swift/hooks.md at the pinned upstream revision.
    sources/rules/swift/patterns.md.txt:
      type: instructions
      description: rules/swift/patterns.md at the pinned upstream revision.
    sources/rules/swift/security.md.txt:
      type: instructions
      description: rules/swift/security.md at the pinned upstream revision.
    sources/rules/swift/testing.md.txt:
      type: instructions
      description: rules/swift/testing.md at the pinned upstream revision.
    sources/rules/typescript/coding-style.md.txt:
      type: instructions
      description: rules/typescript/coding-style.md at the pinned upstream revision.
    sources/rules/typescript/hooks.md.txt:
      type: instructions
      description: rules/typescript/hooks.md at the pinned upstream revision.
    sources/rules/typescript/patterns.md.txt:
      type: instructions
      description: rules/typescript/patterns.md at the pinned upstream revision.
    sources/rules/typescript/security.md.txt:
      type: instructions
      description: rules/typescript/security.md at the pinned upstream revision.
    sources/rules/typescript/testing.md.txt:
      type: instructions
      description: rules/typescript/testing.md at the pinned upstream revision.
    sources/rules/vue/coding-style.md.txt:
      type: instructions
      description: rules/vue/coding-style.md at the pinned upstream revision.
    sources/rules/vue/hooks.md.txt:
      type: instructions
      description: rules/vue/hooks.md at the pinned upstream revision.
    sources/rules/vue/patterns.md.txt:
      type: instructions
      description: rules/vue/patterns.md at the pinned upstream revision.
    sources/rules/vue/security.md.txt:
      type: instructions
      description: rules/vue/security.md at the pinned upstream revision.
    sources/rules/vue/testing.md.txt:
      type: instructions
      description: rules/vue/testing.md at the pinned upstream revision.
    sources/rules/web/coding-style.md.txt:
      type: instructions
      description: rules/web/coding-style.md at the pinned upstream revision.
    sources/rules/web/design-quality.md.txt:
      type: instructions
      description: rules/web/design-quality.md at the pinned upstream revision.
    sources/rules/web/hooks.md.txt:
      type: instructions
      description: rules/web/hooks.md at the pinned upstream revision.
    sources/rules/web/patterns.md.txt:
      type: instructions
      description: rules/web/patterns.md at the pinned upstream revision.
    sources/rules/web/performance.md.txt:
      type: instructions
      description: rules/web/performance.md at the pinned upstream revision.
    sources/rules/web/security.md.txt:
      type: instructions
      description: rules/web/security.md at the pinned upstream revision.
    sources/rules/web/testing.md.txt:
      type: instructions
      description: rules/web/testing.md at the pinned upstream revision.
    sources/workflows/README.md.txt:
      type: workflow
      description: workflows/README.md at the pinned upstream revision.
    sources/workflows/orch-review.workflow.js.txt:
      type: workflow
      description: workflows/orch-review.workflow.js at the pinned upstream revision.
  omittedResources: []
sourceKind: tree
fileMap:
  sources/AGENTS.md.txt:
    sourcePath: AGENTS.md
    mode: "100644"
    sha256: 4bc1a4f591ffd15ce5f679537bbf3afc340aa33be9add5456c95e583f21bd8b7
  sources/CLAUDE.md.txt:
    sourcePath: CLAUDE.md
    mode: "100644"
    sha256: f42ac835a5d5ffaa83bec96429310abcca548baf630c16304b7ea0060a50feda
  sources/COMMANDS-QUICK-REF.md.txt:
    sourcePath: COMMANDS-QUICK-REF.md
    mode: "100644"
    sha256: 4e54c7688d09e30bdfd59ae0c5607eb12cbfd0b0207a810b85fabc2671315c2b
  LICENSE:
    sourcePath: LICENSE
    mode: "100644"
    sha256: 326146379f01bb137c0a5d3c54770c1aa31076705c8b88a7f6b26a460f6221b2
  sources/SOUL.md.txt:
    sourcePath: SOUL.md
    mode: "100644"
    sha256: ecf241da61a94ec5b574cc1906987bf0b1d10143f83210ae2f1ddef4964b0e1a
  sources/agent.yaml.txt:
    sourcePath: agent.yaml
    mode: "100644"
    sha256: 81b3de8bd9b113241f97342906d945e52917c52a1ae1f05eec368ae38512c1eb
  sources/agents/a11y-architect.md.txt:
    sourcePath: agents/a11y-architect.md
    mode: "100644"
    sha256: 88e684476cbc449a2444a1218a79034d275465f375ce45b6d86ab99958bf45e7
  sources/agents/agent-evaluator.md.txt:
    sourcePath: agents/agent-evaluator.md
    mode: "100644"
    sha256: 7ef0739152e7bbc837e9bab4fbae7164f29719a4d1dbdaa1e3b62b4f34358e3c
  sources/agents/architect.md.txt:
    sourcePath: agents/architect.md
    mode: "100644"
    sha256: 6b8e1e8bd274995f3949691731f4334820c061d3054eaea3be2ce163386d1f24
  sources/agents/bengali-reviewer.md.txt:
    sourcePath: agents/bengali-reviewer.md
    mode: "100644"
    sha256: ad93abe7b04a2606b671fe7a86e3980565a55bee939b4eccedfccfea7107fd5a
  sources/agents/build-error-resolver.md.txt:
    sourcePath: agents/build-error-resolver.md
    mode: "100644"
    sha256: acc9e14df59dd28d00f966b3a6cf0d9aeeda7e8a9ab7f1bc442466c0219c35ec
  sources/agents/chief-of-staff.md.txt:
    sourcePath: agents/chief-of-staff.md
    mode: "100644"
    sha256: d3dca9a474011410256dfcd0cc553f926bd30b4efdaaf6ec41b4f6ec86e88e6f
  sources/agents/code-architect.md.txt:
    sourcePath: agents/code-architect.md
    mode: "100644"
    sha256: 1a2ce1d231b7427ff863522f6f19e7738cd668279ac60af520aa0c45ac14772b
  sources/agents/code-explorer.md.txt:
    sourcePath: agents/code-explorer.md
    mode: "100644"
    sha256: 3dbb33769147f6c7ffb739c550b7b8867e1b8ea84f1179197fdbc3028dc34fb7
  sources/agents/code-reviewer.md.txt:
    sourcePath: agents/code-reviewer.md
    mode: "100644"
    sha256: 9dd23be23d65f18126e10f7680fc1eb2576ec54a427d076ff2f870bd0bafd5d2
  sources/agents/code-simplifier.md.txt:
    sourcePath: agents/code-simplifier.md
    mode: "100644"
    sha256: 4020b1466f4a635ed33b87a3d734bda45363514defc7d1613b81d5c59e426c6b
  sources/agents/comment-analyzer.md.txt:
    sourcePath: agents/comment-analyzer.md
    mode: "100644"
    sha256: ce7fdf759885ba9ef5ee1bdc9da4ce88d78ba65501facf53e581082fcf402b07
  sources/agents/commit-reviewer.md.txt:
    sourcePath: agents/commit-reviewer.md
    mode: "100644"
    sha256: b6e8bb0a3bab270ef6c53f68f829e5c86f2725c159b790962a6cd2dc648d2a26
  sources/agents/conversation-analyzer.md.txt:
    sourcePath: agents/conversation-analyzer.md
    mode: "100644"
    sha256: f86fcf4317a41158dc55641f606c97a8d4d3ccacf7157ff70e0811ca7b42ba75
  sources/agents/cpp-build-resolver.md.txt:
    sourcePath: agents/cpp-build-resolver.md
    mode: "100644"
    sha256: 0a06faff0f6be85989a22c79647743d872c3348ca772ee860f048035473c1675
  sources/agents/cpp-reviewer.md.txt:
    sourcePath: agents/cpp-reviewer.md
    mode: "100644"
    sha256: c34ee3291505ea66d4330268babbd9cbc899e32b7869ca71cca1690b4ce3cf22
  sources/agents/csharp-reviewer.md.txt:
    sourcePath: agents/csharp-reviewer.md
    mode: "100644"
    sha256: 34652d6a39387d0d008a90804b1b271ae62bba77abaf9537b79bd7705b1724e0
  sources/agents/dart-build-resolver.md.txt:
    sourcePath: agents/dart-build-resolver.md
    mode: "100644"
    sha256: 2715aa7b58fae3667493a089afbfa891dfe20d24e555e90ddfdd732d10104d1f
  sources/agents/database-reviewer.md.txt:
    sourcePath: agents/database-reviewer.md
    mode: "100644"
    sha256: 945c107dea01ca74e3e9bc3a5841e79e744673e8f14697e88cf1cfd9c01a1cc5
  sources/agents/django-build-resolver.md.txt:
    sourcePath: agents/django-build-resolver.md
    mode: "100644"
    sha256: 643f1445336ef801f49cc56a00ad09af3435124ef841f4b023be19ee50662b29
  sources/agents/django-reviewer.md.txt:
    sourcePath: agents/django-reviewer.md
    mode: "100644"
    sha256: d116bccee67db3d1f52f54f819a04467fe7dd2b0004ec85d21f218a6aacf6346
  sources/agents/doc-updater.md.txt:
    sourcePath: agents/doc-updater.md
    mode: "100644"
    sha256: 5018d3a0bf740d2263fd4b7a92412d53a62d4be151a71221d6549cacba62d72c
  sources/agents/docs-lookup.md.txt:
    sourcePath: agents/docs-lookup.md
    mode: "100644"
    sha256: 11560171e4535419e7917158d0de3bc7bbbf0408f83f61f0f3558b356802419e
  sources/agents/e2e-runner.md.txt:
    sourcePath: agents/e2e-runner.md
    mode: "100644"
    sha256: 5fe75c10c21ead51ca4c13fddf18c52c2d4d4deda077ad1217d08674bffc93f6
  sources/agents/fastapi-reviewer.md.txt:
    sourcePath: agents/fastapi-reviewer.md
    mode: "100644"
    sha256: d8704e52fda045fa72cfc51de7937aa4e313b2161279ff8e11d878f6ab8a0d81
  sources/agents/flutter-reviewer.md.txt:
    sourcePath: agents/flutter-reviewer.md
    mode: "100644"
    sha256: 26a78d27db9a035204c9c517314c880a5ea4419500da319acdb643b84d59b0b8
  sources/agents/fsharp-reviewer.md.txt:
    sourcePath: agents/fsharp-reviewer.md
    mode: "100644"
    sha256: 24200e4814ddbdb32ed2eeb5b6aecabbb3d655d5ba0de7b2a054638fe12e7c5a
  sources/agents/gan-evaluator.md.txt:
    sourcePath: agents/gan-evaluator.md
    mode: "100644"
    sha256: e5c8e6ab245ce97502472ae5223e529cc3d1c4c84527f4c19bcca3d362513322
  sources/agents/gan-generator.md.txt:
    sourcePath: agents/gan-generator.md
    mode: "100644"
    sha256: 52411e8bb705284ef0be36a86b9df69d7365cda84a2780d5e3c2d64e6019a352
  sources/agents/gan-planner.md.txt:
    sourcePath: agents/gan-planner.md
    mode: "100644"
    sha256: 852f8ac7cc1761186ec6f48e1b1be65cc32307a182062e0cebb84aae2d3ca901
  sources/agents/gdscript-reviewer.md.txt:
    sourcePath: agents/gdscript-reviewer.md
    mode: "100644"
    sha256: 6418313f24251f95ddf7abf6ae63e770e007653f178980da7181e96066f6ddc7
  sources/agents/go-build-resolver.md.txt:
    sourcePath: agents/go-build-resolver.md
    mode: "100644"
    sha256: fa191d2a3c66915402b343a8f2da21090bb330968e62a8615739acccfce90424
  sources/agents/go-reviewer.md.txt:
    sourcePath: agents/go-reviewer.md
    mode: "100644"
    sha256: be174fc66f6be1ade25f496548ba7040c00894aec81da163863b046d44233e39
  sources/agents/harmonyos-app-resolver.md.txt:
    sourcePath: agents/harmonyos-app-resolver.md
    mode: "100644"
    sha256: 2385d05160744130f6f5fadbae0314a7500db92da13719779dac41eb53ae1202
  sources/agents/harness-optimizer.md.txt:
    sourcePath: agents/harness-optimizer.md
    mode: "100644"
    sha256: 54444fd46afdfacb87a885bef4dcef129915740d35b5fe6f07a5a7e804f2b053
  sources/agents/healthcare-reviewer.md.txt:
    sourcePath: agents/healthcare-reviewer.md
    mode: "100644"
    sha256: ffe0855862276f94bd47fbbdeba0d233b7ca2c8647bce784c94f61c382e3cc69
  sources/agents/homelab-architect.md.txt:
    sourcePath: agents/homelab-architect.md
    mode: "100644"
    sha256: d851727c8d07d2c44ea953d1ccab812865de3ba4b693d0392e86ba52187664bc
  sources/agents/java-build-resolver.md.txt:
    sourcePath: agents/java-build-resolver.md
    mode: "100644"
    sha256: 6dc1da9c6ac9f39671dcf1013a8e8ab30cccf3604808d7da1b0a21935c1ac537
  sources/agents/java-reviewer.md.txt:
    sourcePath: agents/java-reviewer.md
    mode: "100644"
    sha256: e768811020978d62930e8a1de33d674f07fbd479073de570df57c143b8eb33b6
  sources/agents/kotlin-build-resolver.md.txt:
    sourcePath: agents/kotlin-build-resolver.md
    mode: "100644"
    sha256: db6796bdc2294d795bac286f7c04f4e6048af8acb3faf80edfc110285172e16b
  sources/agents/kotlin-reviewer.md.txt:
    sourcePath: agents/kotlin-reviewer.md
    mode: "100644"
    sha256: be82de3435c4b7b48e4ff9589e8c211d80fafa5c8c9ac98d6572c88004519858
  sources/agents/loop-operator.md.txt:
    sourcePath: agents/loop-operator.md
    mode: "100644"
    sha256: 51f8283a56b799c2bd2c2455b3480e949656cbf997ea2feb34a972d3d6400f22
  sources/agents/marketing-agent.md.txt:
    sourcePath: agents/marketing-agent.md
    mode: "100644"
    sha256: 9d9cdcde2f90ba36ac488065beaa4fc3b74ff5a91507e504b9ea2cc608213cf8
  sources/agents/mle-reviewer.md.txt:
    sourcePath: agents/mle-reviewer.md
    mode: "100644"
    sha256: c505be5fccea9d067775b86fed76bc4b84e63e17090855ac135694adbc83a7f8
  sources/agents/network-architect.md.txt:
    sourcePath: agents/network-architect.md
    mode: "100644"
    sha256: 1b434aa8496a1cb8c39add08d0c68a4b27af8378de725f370d7682c02a56997e
  sources/agents/network-config-reviewer.md.txt:
    sourcePath: agents/network-config-reviewer.md
    mode: "100644"
    sha256: 12b2b04d8235941f6a9a0d42a679c581ce89963172d5fb0f63abb4202521593f
  sources/agents/network-troubleshooter.md.txt:
    sourcePath: agents/network-troubleshooter.md
    mode: "100644"
    sha256: 64528c41b59eea2cb4ac642bd3197bbadc8c456f3601520e410cf606e848fb07
  sources/agents/opensource-forker.md.txt:
    sourcePath: agents/opensource-forker.md
    mode: "100644"
    sha256: 3cbe7f04a15fe67355ded13103e3b961c51678ba93c2db1b25b4f88aa0a3dee6
  sources/agents/opensource-packager.md.txt:
    sourcePath: agents/opensource-packager.md
    mode: "100644"
    sha256: 996f528ac789b3c19ded6bf7c25217a3e9e7c1e6d320a4f9d69f17252815cb16
  sources/agents/opensource-sanitizer.md.txt:
    sourcePath: agents/opensource-sanitizer.md
    mode: "100644"
    sha256: 89bee8676c1004b4b88d0513edda1835c3738503ba7fbef07b55bf9ba12a347b
  sources/agents/performance-optimizer.md.txt:
    sourcePath: agents/performance-optimizer.md
    mode: "100644"
    sha256: 76d00a70fcc07a0b207f6b517d54078fa7a59f29e157fea72bf5f1d9cab8f9b2
  sources/agents/php-reviewer.md.txt:
    sourcePath: agents/php-reviewer.md
    mode: "100644"
    sha256: 5ea9c18d0adedcf6ef7d46cc35ec91cdde2fa8fc3cfe1d1ece477347cb1a4a30
  sources/agents/planner.md.txt:
    sourcePath: agents/planner.md
    mode: "100644"
    sha256: 63aba865206bac9cb5887542fb01b97656e7701faff98e091aa77057ba9860bc
  sources/agents/pr-test-analyzer.md.txt:
    sourcePath: agents/pr-test-analyzer.md
    mode: "100644"
    sha256: 5432aaf7e5fcb0813ac21828382971cc00f17d56ee95eac6d0ce180fc5d58016
  sources/agents/python-reviewer.md.txt:
    sourcePath: agents/python-reviewer.md
    mode: "100644"
    sha256: d2180b115f5840383268c13d5d075b0541fe7ef2a1ac8ecd5d835266ca1b27ce
  sources/agents/pytorch-build-resolver.md.txt:
    sourcePath: agents/pytorch-build-resolver.md
    mode: "100644"
    sha256: 5ec08de6c6b616b068e7075be4496edd3e4ef3b041f0095a2e073131a58a9f7c
  sources/agents/rag-pipeline-reviewer.md.txt:
    sourcePath: agents/rag-pipeline-reviewer.md
    mode: "100644"
    sha256: edc1889848e6a1520df27e914cee4b8d552b1e4a1fe1479229ef1cfa1cc564dd
  sources/agents/react-build-resolver.md.txt:
    sourcePath: agents/react-build-resolver.md
    mode: "100644"
    sha256: a29dec6de18ac3d7b65c746f8133c1f14de5886592fa340c5c2a62fe7c4584e0
  sources/agents/react-reviewer.md.txt:
    sourcePath: agents/react-reviewer.md
    mode: "100644"
    sha256: 17d0286b4f101e27b818cad026a6bfc1f9fd3e7f9b52c8414e6ea2a05481995a
  sources/agents/refactor-cleaner.md.txt:
    sourcePath: agents/refactor-cleaner.md
    mode: "100644"
    sha256: 13704c3aee163bcbf6bcbf7a7933630a70d6c312ff3ee5a29bff63b8800484cc
  sources/agents/ruby-reviewer.md.txt:
    sourcePath: agents/ruby-reviewer.md
    mode: "100644"
    sha256: 3ba715e19b0f776fbd63128f6f79a0c2c0e846896ce1c20f603dc8f5971e5d0c
  sources/agents/rust-build-resolver.md.txt:
    sourcePath: agents/rust-build-resolver.md
    mode: "100644"
    sha256: 78c75c6be38ff376963b3c5b26d60dce0491064481d1a61e842a6d2879534e82
  sources/agents/rust-reviewer.md.txt:
    sourcePath: agents/rust-reviewer.md
    mode: "100644"
    sha256: 10af67c5764677596d43f32a952d8ec28662bb353fd986d726daefd3382ebeca
  sources/agents/security-reviewer.md.txt:
    sourcePath: agents/security-reviewer.md
    mode: "100644"
    sha256: 813e4062bed5f42ab25dd02a0070f682058ffe9508198fcfdbb2c31296f93b7b
  sources/agents/seo-specialist.md.txt:
    sourcePath: agents/seo-specialist.md
    mode: "100644"
    sha256: 40a66d601113669585cf6abbf4c9ae2bf134ef23ffdb78c45223733dbde90a2c
  sources/agents/silent-failure-hunter.md.txt:
    sourcePath: agents/silent-failure-hunter.md
    mode: "100644"
    sha256: e5e2094c6f50cc515a77376331c78e4955d5ff16c7a0e5d8f6edec692b7ebd8d
  sources/agents/spec-miner.md.txt:
    sourcePath: agents/spec-miner.md
    mode: "100644"
    sha256: a9270c2012e2dc979f153a481cdfdc7c5413e8774f579ada0319c00ea8903ba2
  sources/agents/swift-build-resolver.md.txt:
    sourcePath: agents/swift-build-resolver.md
    mode: "100644"
    sha256: 219e9e37151e385c0eae69b28306897e2a21ba1dbad5ed3077801c822c98b156
  sources/agents/swift-reviewer.md.txt:
    sourcePath: agents/swift-reviewer.md
    mode: "100644"
    sha256: b8de7f16fafef82645aca3923b0c4fdbe619433c5df9386b3737fb6591545e8b
  sources/agents/tdd-guide.md.txt:
    sourcePath: agents/tdd-guide.md
    mode: "100644"
    sha256: 979afbb40c42bfdd02fc308c130d7e257f5d6dd5f6531ef2562644862f6b7771
  sources/agents/type-design-analyzer.md.txt:
    sourcePath: agents/type-design-analyzer.md
    mode: "100644"
    sha256: 753908aadd759d4710e07ac1a0ba8a6fbc0bc35fe369cadd3ede9655da5d1c49
  sources/agents/typescript-reviewer.md.txt:
    sourcePath: agents/typescript-reviewer.md
    mode: "100644"
    sha256: 33753b05487c1aae4235fbff901cceb646735316015f79401569958d1507d2e4
  sources/agents/vue-reviewer.md.txt:
    sourcePath: agents/vue-reviewer.md
    mode: "100644"
    sha256: c675814544f06703cf34347c24c630267073d6ee605e70820fc1c1a74e71358a
  sources/commands/aside.md.txt:
    sourcePath: commands/aside.md
    mode: "100644"
    sha256: 828d2739fce0b0d1cce5b5c69b277c445f21c853547e23b317d7fb0cb63ed800
  sources/commands/astra-review.md.txt:
    sourcePath: commands/astra-review.md
    mode: "100644"
    sha256: 31b53ff6091e0204eabc78cba2a7bdbd17fdd3b1fc9ee535a33cb2c1b53612d1
  sources/commands/auto-update.md.txt:
    sourcePath: commands/auto-update.md
    mode: "100644"
    sha256: 62d0ba8ffb66b721b2246420239a0932a7edc38ab143651d06a49c7e989fb443
  sources/commands/build-fix.md.txt:
    sourcePath: commands/build-fix.md
    mode: "100644"
    sha256: 2620e3b8733d227205b0d48c3ac0b68db026c6bb97a3049bf927917d7eb51189
  sources/commands/checkpoint.md.txt:
    sourcePath: commands/checkpoint.md
    mode: "100644"
    sha256: 92926e49d18f18d52244f14d5f0962e69b2fc9c65dcf3b5775b1649a2aa494be
  sources/commands/code-review.md.txt:
    sourcePath: commands/code-review.md
    mode: "100644"
    sha256: 498f466567103f5466098a6e3b69b2794e380b76645440292667285801a70858
  sources/commands/cost-report.md.txt:
    sourcePath: commands/cost-report.md
    mode: "100644"
    sha256: c882e0e11372c5ac67e0b72ffa573c64363125504db53bc4025728cc1bdcd912
  sources/commands/cpp-build.md.txt:
    sourcePath: commands/cpp-build.md
    mode: "100644"
    sha256: 0850ec6adad0e96d832ebf584c34788a8d98998a8e05743166c1c1e0057c23ef
  sources/commands/cpp-review.md.txt:
    sourcePath: commands/cpp-review.md
    mode: "100644"
    sha256: 58a0e058207bb8e96d6fe02f1a71db77157f30121dd5c7aec32c0f4a91523576
  sources/commands/cpp-test.md.txt:
    sourcePath: commands/cpp-test.md
    mode: "100644"
    sha256: 6bd5d550a008568a9227c942c9b71038c430ab63b32fcf96d0a9b5f416eacb9f
  sources/commands/ecc-guide.md.txt:
    sourcePath: commands/ecc-guide.md
    mode: "100644"
    sha256: e96cf0365e21f2b54270de6564593c274867ded288b86cd8e8a708b44d12d83d
  sources/commands/epic-claim.md.txt:
    sourcePath: commands/epic-claim.md
    mode: "100644"
    sha256: fab151e31f5ed680cff1e171c65870ab18dbdd481fe5b94378dc57f98b0eb6ab
  sources/commands/epic-decompose.md.txt:
    sourcePath: commands/epic-decompose.md
    mode: "100644"
    sha256: cc5ddee38eb6f87bc995e686b474b8b57e04aaf35394cfaaa3fd1ae5a579d5b1
  sources/commands/epic-publish.md.txt:
    sourcePath: commands/epic-publish.md
    mode: "100644"
    sha256: d13da877f7e0a4a632a7bbc2acf5e9fb1e28ad1d6b554f2c7cd7dd3198ce4cd4
  sources/commands/epic-review.md.txt:
    sourcePath: commands/epic-review.md
    mode: "100644"
    sha256: 4c9ce11bb8d7375f6d2128e0883071ccbf4162df8ed445e565706983f6c17b42
  sources/commands/epic-sync.md.txt:
    sourcePath: commands/epic-sync.md
    mode: "100644"
    sha256: b191bedc4bfafb8a03818042dbc87ed175930e27a042c112c219912626dceb79
  sources/commands/epic-unblock.md.txt:
    sourcePath: commands/epic-unblock.md
    mode: "100644"
    sha256: 48c1868f03b6ceda7a923d98c76206a35eefa91774a61a0d9d4c18ea5713a4e7
  sources/commands/epic-validate.md.txt:
    sourcePath: commands/epic-validate.md
    mode: "100644"
    sha256: 894516dd4de62c6c28254c841f11a6ae461869cb8e78c4eff984fb108c2d92ad
  sources/commands/evolve.md.txt:
    sourcePath: commands/evolve.md
    mode: "100644"
    sha256: c8f94e2d2517539fd3e3cf05edb5a7187a887d76f2c936798e93e546f8b30ebb
  sources/commands/fastapi-review.md.txt:
    sourcePath: commands/fastapi-review.md
    mode: "100644"
    sha256: 758f6c55befc3255e5b1c1dc6df41453b21543a93b6aa9df0fb1be9e334831a8
  sources/commands/feature-dev.md.txt:
    sourcePath: commands/feature-dev.md
    mode: "100644"
    sha256: b446c316f680a1ab709f2eabff15d5e88b57396f4581ea8b0f9260d04bd4be34
  sources/commands/flutter-build.md.txt:
    sourcePath: commands/flutter-build.md
    mode: "100644"
    sha256: 589c18404b15703bd306023d0210b8f974a395dc4b00c5bc70d41cb64a0da627
  sources/commands/flutter-review.md.txt:
    sourcePath: commands/flutter-review.md
    mode: "100644"
    sha256: 631142330e5884cd0dae2d404d183b0dda4c5f6b1752a21e7d1e70b0be6d2e28
  sources/commands/flutter-test.md.txt:
    sourcePath: commands/flutter-test.md
    mode: "100644"
    sha256: 22d547f9a255ddbbcebdcc90ca48a6865896f8cf00d39ed5d3e49504d716c363
  sources/commands/gan-build.md.txt:
    sourcePath: commands/gan-build.md
    mode: "100644"
    sha256: b3c4b47a40cfcdf386b9bff327a7237ea405e97fdafdc8cd421075dfd35175ea
  sources/commands/gan-design.md.txt:
    sourcePath: commands/gan-design.md
    mode: "100644"
    sha256: 0f0d80a171d4637b1cd38998f5f260cdc445473b7b81a170f50b8491103f9723
  sources/commands/go-build.md.txt:
    sourcePath: commands/go-build.md
    mode: "100644"
    sha256: 916659397d2e01f9bf211fca43a8a2f79eb73d6382fccd516b240b5d0e5f37a0
  sources/commands/go-review.md.txt:
    sourcePath: commands/go-review.md
    mode: "100644"
    sha256: 73a29ec62007e25490d0962ed52fe196eac3df31c6ccd774b10c9a8e07b63b39
  sources/commands/go-test.md.txt:
    sourcePath: commands/go-test.md
    mode: "100644"
    sha256: 4e091753684305224b5b8f5f497cb66f14383530659a95b9d327f3c8b3b2c0e3
  sources/commands/gradle-build.md.txt:
    sourcePath: commands/gradle-build.md
    mode: "100644"
    sha256: c2aa086148316326ae10ee97229d040a0b7a9b743c016bfad4032ce96bb097a9
  sources/commands/harness-audit.md.txt:
    sourcePath: commands/harness-audit.md
    mode: "100644"
    sha256: dc420f85cdbfab6671338227b5673b4feed564c4294a12c304b6d79cf0346ec2
  sources/commands/hookify-configure.md.txt:
    sourcePath: commands/hookify-configure.md
    mode: "100644"
    sha256: a059c23f885d36e3597daa03b7bf77cbb79a2a87e5856ca4bede4eb3b816082a
  sources/commands/hookify-help.md.txt:
    sourcePath: commands/hookify-help.md
    mode: "100644"
    sha256: 088f97d3ce97c43f47a1e02ab9c7fbe0f4ee1917c96d9f56d30be0a1813586d9
  sources/commands/hookify-list.md.txt:
    sourcePath: commands/hookify-list.md
    mode: "100644"
    sha256: b513140d7a93527d5d8beabd4cb1aacaa296c00ac96586bc946466014f31a3cc
  sources/commands/hookify.md.txt:
    sourcePath: commands/hookify.md
    mode: "100644"
    sha256: 1e2297e2b80d9473a9af1b4999b9a67366e2337b16ba5022b88bf17ab7ca5130
  sources/commands/issue-review.md.txt:
    sourcePath: commands/issue-review.md
    mode: "100644"
    sha256: a58cbffadb3fad1948ff3e0845824c12ff9e3d16cb5ca868d32390262b22adb4
  sources/commands/jira.md.txt:
    sourcePath: commands/jira.md
    mode: "100644"
    sha256: 0503ced85e1144d03c1bb32f0f34003c9cc6c8f17d05a516ce6d5902a5f62c8b
  sources/commands/kotlin-build.md.txt:
    sourcePath: commands/kotlin-build.md
    mode: "100644"
    sha256: 2a5ea5ae245b5ab54d22cd2c539890fee4695ad0bb93b38898f15d4452044564
  sources/commands/kotlin-review.md.txt:
    sourcePath: commands/kotlin-review.md
    mode: "100644"
    sha256: 3b18cb5e03a577a411d77c44bd47cfd1007666701d7aa3c0d850bbb73ab3e3c7
  sources/commands/kotlin-test.md.txt:
    sourcePath: commands/kotlin-test.md
    mode: "100644"
    sha256: 4c6dd961714ecacddf8fc7c72e9930b323100a7a5eef8cc0f40e176f2ee2044c
  sources/commands/learn-eval.md.txt:
    sourcePath: commands/learn-eval.md
    mode: "100644"
    sha256: 130ca626905237a4f6c75314c304f26a49f291794fc4a5e8e8747d7850db9082
  sources/commands/learn.md.txt:
    sourcePath: commands/learn.md
    mode: "100644"
    sha256: 8fbb0ee1f344f47f4f1b8595231338a28bdc0c015daa4644af3b343194bae0d1
  sources/commands/loop-start.md.txt:
    sourcePath: commands/loop-start.md
    mode: "100644"
    sha256: f12ce22d669072226a0df8a98f1421cc1318752e7a3e2d5eae0fe99cbb6f2f3c
  sources/commands/loop-status.md.txt:
    sourcePath: commands/loop-status.md
    mode: "100644"
    sha256: 74ca3ff7a7249f5d0bc7f87cdec882ef1f682ebc6567653eac5bb7ebaeae8b2e
  sources/commands/marketing-campaign.md.txt:
    sourcePath: commands/marketing-campaign.md
    mode: "100644"
    sha256: 58b3eb75ebcc4ca1399dcf7b8e8e135cf0af4fcd476d1de6ce4c34f88c71eec9
  sources/commands/model-route.md.txt:
    sourcePath: commands/model-route.md
    mode: "100644"
    sha256: 2e9789cb610bfa1a382dbaa46480a03aa976445d23b9ff719e4358bafa7292eb
  sources/commands/multi-backend.md.txt:
    sourcePath: commands/multi-backend.md
    mode: "100644"
    sha256: ab0408f26ec89a0856ce30212f5828baec2162eaf98bac82366023497b8e6ae8
  sources/commands/multi-execute.md.txt:
    sourcePath: commands/multi-execute.md
    mode: "100644"
    sha256: 26bd2791fea77376866199dfe61fab3014a23563a507ac41cbdaa0a5b3ab02b4
  sources/commands/multi-frontend.md.txt:
    sourcePath: commands/multi-frontend.md
    mode: "100644"
    sha256: 6bd7aa24a69de287762f4b1b9bbb7e5b9267e5de565d4dd058979f9ff2bba068
  sources/commands/multi-plan.md.txt:
    sourcePath: commands/multi-plan.md
    mode: "100644"
    sha256: 127dac50706cf2b04e8819811655b97ef108a514fd74c2db7199f9c67b740119
  sources/commands/multi-workflow.md.txt:
    sourcePath: commands/multi-workflow.md
    mode: "100644"
    sha256: d2e3978fcd9f16ec9825ee02269ac0617d6fb1eb7962aecbaffd1c07108133bb
  sources/commands/orch-add-feature.md.txt:
    sourcePath: commands/orch-add-feature.md
    mode: "100644"
    sha256: e46c1d23fc4f269713c6743b0ba403f13916c0c617ca2e4e0526efc897c133ed
  sources/commands/orch-build-mvp.md.txt:
    sourcePath: commands/orch-build-mvp.md
    mode: "100644"
    sha256: 2180c00649cd6c73e2e1a204f0039b317c192e9ca4dbb69d1cfae88aa23543b5
  sources/commands/orch-change-feature.md.txt:
    sourcePath: commands/orch-change-feature.md
    mode: "100644"
    sha256: 9315a445ddeeb50410e5a3893f930a2db3a19ca14ec5121b3071fe4b834375e8
  sources/commands/orch-fix-defect.md.txt:
    sourcePath: commands/orch-fix-defect.md
    mode: "100644"
    sha256: 9f1269a9103f49425fa24303b82846a170093e2ddf32d95b4dc12b14690652a0
  sources/commands/orch-refine-code.md.txt:
    sourcePath: commands/orch-refine-code.md
    mode: "100644"
    sha256: 2f282b49d84b15cfcd5a0c75c31d03f7f30a8ba4936bac1029ad246402d94af8
  sources/commands/orch-review.md.txt:
    sourcePath: commands/orch-review.md
    mode: "100644"
    sha256: 31b3f1bbd92fe47f093b9e87302c3aedffcf7fcb149a90f01b1ea585e9bdf990
  sources/commands/plan-canvas.md.txt:
    sourcePath: commands/plan-canvas.md
    mode: "100644"
    sha256: 7c5869ed155e88a1bf78f760b983d958e913f2594752bd9c5f78134e32eaf1df
  sources/commands/plan-prd.md.txt:
    sourcePath: commands/plan-prd.md
    mode: "100644"
    sha256: eef91fc48d8725238e4a23625156efa046e8ba51fb03e97b4162a2aa7cfb66be
  sources/commands/plan.md.txt:
    sourcePath: commands/plan.md
    mode: "100644"
    sha256: 8d0caa8380eba2f2550937553c9c8c8f253c627cff662f0c333e6ad982706e3e
  sources/commands/pm2.md.txt:
    sourcePath: commands/pm2.md
    mode: "100644"
    sha256: daef0378434ae10f9c329d67854eb9750732dfe52d83e0c28fba30fcbda2323e
  sources/commands/pr.md.txt:
    sourcePath: commands/pr.md
    mode: "100644"
    sha256: 52405eef320c18004d2bbd3b803ffdf944a146fcec90cbc376c00397cfa27530
  sources/commands/project-init.md.txt:
    sourcePath: commands/project-init.md
    mode: "100644"
    sha256: 8e5638640704fedb6271a764036ab4f57bac11f5947a5241492e6b427092e674
  sources/commands/projects.md.txt:
    sourcePath: commands/projects.md
    mode: "100644"
    sha256: dc939242028d24119b985e6ad4fee3d6c8185f6bd19c716535384149bc9876f3
  sources/commands/promote.md.txt:
    sourcePath: commands/promote.md
    mode: "100644"
    sha256: 8d2faf47b1322c24a1dfa221b2f5e85b9e766fcd1d460c157c472246a3b86846
  sources/commands/prp-commit.md.txt:
    sourcePath: commands/prp-commit.md
    mode: "100644"
    sha256: b0714d5d50c87b645a47d31192ce13c216a3717d9a0f95b6cce21f9157e5a0be
  sources/commands/prp-implement.md.txt:
    sourcePath: commands/prp-implement.md
    mode: "100644"
    sha256: c7b2715c7068a2457ad9d5da9bb9da51ad0a8f4ed2596806ff02825c5927590b
  sources/commands/prp-plan.md.txt:
    sourcePath: commands/prp-plan.md
    mode: "100644"
    sha256: d7dfc27704dac9b98b8755e1324de141503565bbb39e236422307e8046af5acb
  sources/commands/prp-pr.md.txt:
    sourcePath: commands/prp-pr.md
    mode: "100644"
    sha256: 84dd61ed251511c4f2e83a3a5657698dd1f534edf388540ea07e79cd0a4170d4
  sources/commands/prp-prd.md.txt:
    sourcePath: commands/prp-prd.md
    mode: "100644"
    sha256: ccd0082c4df1395a272d735765a593891736c48a0bcfbf2f296f84eca5b8509b
  sources/commands/prune.md.txt:
    sourcePath: commands/prune.md
    mode: "100644"
    sha256: 19addecbc1b224deda7e3a55a16f7412a973958e4be9cdaeeb93449ee9d37598
  sources/commands/python-review.md.txt:
    sourcePath: commands/python-review.md
    mode: "100644"
    sha256: 7982b50c59cad83941400a436c1d1001d73fe9bdba6cb84a3ac7c6d43f394c99
  sources/commands/quality-gate.md.txt:
    sourcePath: commands/quality-gate.md
    mode: "100644"
    sha256: a3ed90f43a1cfc2cf9b85163ed22ddb6102c10f7ad4d02b76b4e2545e3330298
  sources/commands/react-build.md.txt:
    sourcePath: commands/react-build.md
    mode: "100644"
    sha256: 940f084f8558e1f459f30e7144fce83e069efa180601650485869d329df8f607
  sources/commands/react-review.md.txt:
    sourcePath: commands/react-review.md
    mode: "100644"
    sha256: e2a41010af97104e3f6819b7a6ddc381b529c8b6a0cac46e8cfc13578dc51cde
  sources/commands/react-test.md.txt:
    sourcePath: commands/react-test.md
    mode: "100644"
    sha256: 1c87ad417400006ad380bccc7c17b1f1fe71148f99f4a3015c0b6a7d5baf4edc
  sources/commands/refactor-clean.md.txt:
    sourcePath: commands/refactor-clean.md
    mode: "100644"
    sha256: be911e404a89e79cc878e20ba28b0feeacc2350db8710624622d88a453bf13db
  sources/commands/resume-session.md.txt:
    sourcePath: commands/resume-session.md
    mode: "100644"
    sha256: b09bcb22feb10adbba50accd5dd97d09b60897aa94d05c6c12b6e579cb69cbac
  sources/commands/review-pr.md.txt:
    sourcePath: commands/review-pr.md
    mode: "100644"
    sha256: 48968023b079cd4952cd4f750a0d3ea537643871d17c441ec88a16a14fe81954
  sources/commands/rust-build.md.txt:
    sourcePath: commands/rust-build.md
    mode: "100644"
    sha256: 94f2eba2a0ea2d4178583ba86808cf7117d7e0bcf76dd3729f840cebcda01560
  sources/commands/rust-review.md.txt:
    sourcePath: commands/rust-review.md
    mode: "100644"
    sha256: 19e9eb0c5805e982f9d864202dde19c49b394e8d8e28030b3aeac33c157d812c
  sources/commands/rust-test.md.txt:
    sourcePath: commands/rust-test.md
    mode: "100644"
    sha256: 1c73649d877a9b023e1c0b013f54fa9f7e733a14fbcbf2e49e7742d4e80bc86f
  sources/commands/santa-loop.md.txt:
    sourcePath: commands/santa-loop.md
    mode: "100644"
    sha256: 90bd29c26a822f2a1062664f7f4004997f3e6853322809a63d3be3b1c23c23db
  sources/commands/save-session.md.txt:
    sourcePath: commands/save-session.md
    mode: "100644"
    sha256: a9488a8819d6c65fe4777f07ea72de6b0c4ee94f90c6bb33b3b8841916222db4
  sources/commands/security-scan.md.txt:
    sourcePath: commands/security-scan.md
    mode: "100644"
    sha256: 7df73784c48da5b2f6eeae2aa104699fe0a0c7b207e7c6a2e0ba011fe1922d94
  sources/commands/sessions.md.txt:
    sourcePath: commands/sessions.md
    mode: "100644"
    sha256: c605840846665ee89ce7c8897f458eab546c526e3f0a0523d766deb0a014ac60
  sources/commands/setup-pm.md.txt:
    sourcePath: commands/setup-pm.md
    mode: "100644"
    sha256: d3d3b884cb610ea23d163bada81ac0fe7186e09aa1f1ec299dea1cc709541848
  sources/commands/skill-create.md.txt:
    sourcePath: commands/skill-create.md
    mode: "100644"
    sha256: d90b882c5af825951a1b99e82b40c2ea9c611dab5d2aab26bc2da7a26aab1fc8
  sources/commands/skill-health.md.txt:
    sourcePath: commands/skill-health.md
    mode: "100644"
    sha256: e64f12b3e922df96ccad1c90fa24d6cc68f5bd7f08d49973d573d5f80dc6e825
  sources/commands/skill-host-compat.md.txt:
    sourcePath: commands/skill-host-compat.md
    mode: "100644"
    sha256: 817b39d16d42840dc28ec5725aa01d88b37574d2cb2afdb4d0e28db78823fd37
  sources/commands/test-coverage.md.txt:
    sourcePath: commands/test-coverage.md
    mode: "100644"
    sha256: f492c2dac27b98118cf965ae3071e044d7292ae9299e661bb01e2e6109d20711
  sources/commands/token-card.md.txt:
    sourcePath: commands/token-card.md
    mode: "100644"
    sha256: cad2f65d77a286cf499a5102f2d573fd8cc24ef5c29e44a8e66f8ae2ce45e12c
  sources/commands/ui-canvas.md.txt:
    sourcePath: commands/ui-canvas.md
    mode: "100644"
    sha256: 5bd50f51900d1d78ea5ac51ef9821825263eda1aa5bef575f56d89f8f6103bcc
  sources/commands/update-codemaps.md.txt:
    sourcePath: commands/update-codemaps.md
    mode: "100644"
    sha256: dee7709ae4044862fd947e17048f8af170145b70ac53dfe01caa672a903853ea
  sources/commands/update-docs.md.txt:
    sourcePath: commands/update-docs.md
    mode: "100644"
    sha256: f0f4645d697c7c5874b79c64218cd2057a291cc6301f6a044cb2bac5ccc14f4a
  sources/commands/vue-review.md.txt:
    sourcePath: commands/vue-review.md
    mode: "100644"
    sha256: bd9fe40b1fc015a8d39a7db5e955ccd54f57eafb6e9db367a195dcd037b3c67a
  sources/contexts/dev.md.txt:
    sourcePath: contexts/dev.md
    mode: "100644"
    sha256: 340ea6af2e75f71f38d53975ed51d94f2062bc4aaf3ce8f2157d2e961ed0c4d4
  sources/contexts/research.md.txt:
    sourcePath: contexts/research.md
    mode: "100644"
    sha256: 8af3ae79e470c6051d2f03e3c900484d224ecbb3da76056f88bdc3bde95fc265
  sources/contexts/review.md.txt:
    sourcePath: contexts/review.md
    mode: "100644"
    sha256: 95ad8fc5851f61bd169377ce94df22bc996b69ff72f09aa51e7f16ed92930411
  sources/docs/COMMAND-AGENT-MAP.md.txt:
    sourcePath: docs/COMMAND-AGENT-MAP.md
    mode: "100644"
    sha256: e9730b426aa0560f4758084dba4bccff070e8a5ef4ac15ebf290d9dc06d53bc0
  sources/legacy-command-shims/README.md.txt:
    sourcePath: legacy-command-shims/README.md
    mode: "100644"
    sha256: 4a0298e814f7906ac68f17bc51516bd2badf174b71e0bfb65dba5c3fd3109674
  sources/legacy-command-shims/commands/agent-sort.md.txt:
    sourcePath: legacy-command-shims/commands/agent-sort.md
    mode: "100644"
    sha256: 3f1ba7db2fdf72c1086e0b476c21545c99703ed4c4b395624fda14b0fad4146a
  sources/legacy-command-shims/commands/claw.md.txt:
    sourcePath: legacy-command-shims/commands/claw.md
    mode: "100644"
    sha256: d19e4c1b61bb256430b7eb333ee0a2d3542329e865dbe6a1303455bb3a708b26
  sources/legacy-command-shims/commands/context-budget.md.txt:
    sourcePath: legacy-command-shims/commands/context-budget.md
    mode: "100644"
    sha256: a7dc1e43e60c5f7e8aaa3d3f2451dc6d01f71b11420bf8e4cde3a34df6c9f766
  sources/legacy-command-shims/commands/devfleet.md.txt:
    sourcePath: legacy-command-shims/commands/devfleet.md
    mode: "100644"
    sha256: f06c1f0fce5bd54b4a26f4c28a1cf9724d9cd76d40d3f92882b52b2affa98667
  sources/legacy-command-shims/commands/docs.md.txt:
    sourcePath: legacy-command-shims/commands/docs.md
    mode: "100644"
    sha256: b15f9d6a9b3ad2fb046eb3a60aea21e06c51dd09521f8a989e5e55c6e2a0c7c8
  sources/legacy-command-shims/commands/e2e.md.txt:
    sourcePath: legacy-command-shims/commands/e2e.md
    mode: "100644"
    sha256: 97ef29c9355344bd25b4e963e519f3eaf5b0c6f43a9174f47c9c5d1b4dbb579e
  sources/legacy-command-shims/commands/eval.md.txt:
    sourcePath: legacy-command-shims/commands/eval.md
    mode: "100644"
    sha256: 34b2e2386e57aa329abcab225c6baa8fb4dfad0162741788656c74825fbf27c8
  sources/legacy-command-shims/commands/orchestrate.md.txt:
    sourcePath: legacy-command-shims/commands/orchestrate.md
    mode: "100644"
    sha256: d1d95cf500e98fa89eec16971c39e4be54659d334b3e9d0abbe96e4fcf54616a
  sources/legacy-command-shims/commands/prompt-optimize.md.txt:
    sourcePath: legacy-command-shims/commands/prompt-optimize.md
    mode: "100644"
    sha256: fd1f31a9bc5d6f21e2c69bc9da6fc4d1cc57aed474bdd517e5493f701abc4f53
  sources/legacy-command-shims/commands/rules-distill.md.txt:
    sourcePath: legacy-command-shims/commands/rules-distill.md
    mode: "100644"
    sha256: 212256efe142c2a33f7cd77ce4de718ab9dad168e6d51bf96bad649c18362c37
  sources/legacy-command-shims/commands/tdd.md.txt:
    sourcePath: legacy-command-shims/commands/tdd.md
    mode: "100644"
    sha256: 0239245569fbd46c7f0d2b40390d1c7c3e2bbdbbae580c2153234d8e2cee0acd
  sources/legacy-command-shims/commands/verify.md.txt:
    sourcePath: legacy-command-shims/commands/verify.md
    mode: "100644"
    sha256: 4cd8df723451c33735b6dd6ab43c9161b388e32a0a7804f78d759123c9de15e8
  sources/rules/README.md.txt:
    sourcePath: rules/README.md
    mode: "100644"
    sha256: b105cab4c71eaf7986dce93d4b2e098efbc9487c01617e300f5c17a2ede6f797
  sources/rules/angular/coding-style.md.txt:
    sourcePath: rules/angular/coding-style.md
    mode: "100644"
    sha256: 07ff77e554dad197c179c0fbd6b70dcbedbe4e038e95e60da0475134a5be856c
  sources/rules/angular/hooks.md.txt:
    sourcePath: rules/angular/hooks.md
    mode: "100644"
    sha256: 321620abd2771d766149f5d38edc6b0f6a70fc49cdf4467bf3d81985668fa088
  sources/rules/angular/patterns.md.txt:
    sourcePath: rules/angular/patterns.md
    mode: "100644"
    sha256: dfe588461b1d1b4d63826559c89a22dec3a61de606db5ce249b01c5cceb6b887
  sources/rules/angular/security.md.txt:
    sourcePath: rules/angular/security.md
    mode: "100644"
    sha256: 95aa06285fa05dfac872ec631057361ec8864d69dbf7be933c8d72c16aea5155
  sources/rules/angular/testing.md.txt:
    sourcePath: rules/angular/testing.md
    mode: "100644"
    sha256: db8e50e1a0eadf989399c69923ff939b857a82f2b7deedc6cfeef21f182ed0cb
  sources/rules/arkts/coding-style.md.txt:
    sourcePath: rules/arkts/coding-style.md
    mode: "100644"
    sha256: 6b7bd08dc321bc5acba53467918fe2ea8c24d8347ee41c91a2ad89969b2a071b
  sources/rules/arkts/hooks.md.txt:
    sourcePath: rules/arkts/hooks.md
    mode: "100644"
    sha256: 58bc4133ecdf5bd81fd32fb228206a552445cddb0e868228d829fd390a807b2c
  sources/rules/arkts/patterns.md.txt:
    sourcePath: rules/arkts/patterns.md
    mode: "100644"
    sha256: 0b475545842fcee0777c98dbace9bac552a71c581f9630648fe28e2d5d0e1394
  sources/rules/arkts/security.md.txt:
    sourcePath: rules/arkts/security.md
    mode: "100644"
    sha256: 68c2c51e2741e9e25878e82bae0a6364c261c0d9d2ac0052c5580218355d7eee
  sources/rules/arkts/testing.md.txt:
    sourcePath: rules/arkts/testing.md
    mode: "100644"
    sha256: bbb059fbb062231bc992d890c3ad4d772d61b8a7cba37b113ca74bfb07e4b3b9
  sources/rules/common/agents.md.txt:
    sourcePath: rules/common/agents.md
    mode: "100644"
    sha256: 999178beefe41112856cc4949781558d9eb76177522e65ef0a69e777421e4418
  sources/rules/common/code-review.md.txt:
    sourcePath: rules/common/code-review.md
    mode: "100644"
    sha256: d8ceca52fe6629105fb7ee090a1fbeda57b641825b98e7da0a317bda4ae175cf
  sources/rules/common/coding-style.md.txt:
    sourcePath: rules/common/coding-style.md
    mode: "100644"
    sha256: 20ac0f5858257aa06b3f3faed4e97189a7949a15f22acf2f0297fc4e17a5eb4d
  sources/rules/common/development-workflow.md.txt:
    sourcePath: rules/common/development-workflow.md
    mode: "100644"
    sha256: 54beaad49cd4cdde7ae6b8c730c4f7acf599d16f4b11e1cb7602ff1f0867c85d
  sources/rules/common/git-workflow.md.txt:
    sourcePath: rules/common/git-workflow.md
    mode: "100644"
    sha256: e9b98f7a651e09aa8226e62b0a326f3625c6afd8177d0ea64289f9f012a579da
  sources/rules/common/hooks.md.txt:
    sourcePath: rules/common/hooks.md
    mode: "100644"
    sha256: 915c6e9c05eae855ced408a3c1f7823135e84021639f8670929339834b92d59a
  sources/rules/common/patterns.md.txt:
    sourcePath: rules/common/patterns.md
    mode: "100644"
    sha256: 8a32c0552c8b309e961ef3f68a56ae84b0b1d411c17f23675ec26b685dea5e9a
  sources/rules/common/performance.md.txt:
    sourcePath: rules/common/performance.md
    mode: "100644"
    sha256: 39fd4c549823b4e10aefc4d427242ae8ac9e045ecf37affb087dc77f5faeba49
  sources/rules/common/security.md.txt:
    sourcePath: rules/common/security.md
    mode: "100644"
    sha256: 58f0acc56331b8d554dd036b8a1d5b2305a908e3960ff1e2d7e55223d5918bc3
  sources/rules/common/testing.md.txt:
    sourcePath: rules/common/testing.md
    mode: "100644"
    sha256: 09314a247342c12698deb308c2d0ffcf80b58341274bb8f9bba63fa03ce33323
  sources/rules/cpp/coding-style.md.txt:
    sourcePath: rules/cpp/coding-style.md
    mode: "100644"
    sha256: 3d25db0df6aa37cd58117d927020102b4e991fb820b9a6ff193058f0652be611
  sources/rules/cpp/hooks.md.txt:
    sourcePath: rules/cpp/hooks.md
    mode: "100644"
    sha256: 51c511ea9706f53399649a52030484e14317b26f717488807a1faa2a2b9e0331
  sources/rules/cpp/patterns.md.txt:
    sourcePath: rules/cpp/patterns.md
    mode: "100644"
    sha256: 0d4ad5083495eb234e43f65ed6e097494c06cf6886774d870fa27e6f11ffb27c
  sources/rules/cpp/security.md.txt:
    sourcePath: rules/cpp/security.md
    mode: "100644"
    sha256: 16ca65265e3202d59046a70bd925d8f882d7f8494152e4839f1e5b89a6c5a2cd
  sources/rules/cpp/testing.md.txt:
    sourcePath: rules/cpp/testing.md
    mode: "100644"
    sha256: 07f8098577dbcf2bdefb24721ec571badd7c646fbe760cc2a2293455515da5dd
  sources/rules/csharp/coding-style.md.txt:
    sourcePath: rules/csharp/coding-style.md
    mode: "100644"
    sha256: 355de4ecd0690f7dbaa78e2fe24c9b82a153247c9f23adfa6de5a49a812ae3ce
  sources/rules/csharp/hooks.md.txt:
    sourcePath: rules/csharp/hooks.md
    mode: "100644"
    sha256: 9975e503eedc5a9a02a8ba8cee8fbee804210632db0ec00b2185ef225e3dfa82
  sources/rules/csharp/patterns.md.txt:
    sourcePath: rules/csharp/patterns.md
    mode: "100644"
    sha256: 05ed05365fd93ac93245244878229106eefb88164db43555d14d8bbd4999023f
  sources/rules/csharp/security.md.txt:
    sourcePath: rules/csharp/security.md
    mode: "100644"
    sha256: 94b105e20d72ba2fbe457a42e9232001dd5dd338e816a091094b0d518280eb07
  sources/rules/csharp/testing.md.txt:
    sourcePath: rules/csharp/testing.md
    mode: "100644"
    sha256: 06a7a6d57766c365483b70fcf95925ae35d4e97d06884443602a3f5bf696de85
  sources/rules/dart/coding-style.md.txt:
    sourcePath: rules/dart/coding-style.md
    mode: "100644"
    sha256: acf278be79dae9fdc323cf81059ec05fff32751617eef9bb5be3a2bdc9175f6b
  sources/rules/dart/hooks.md.txt:
    sourcePath: rules/dart/hooks.md
    mode: "100644"
    sha256: 8dbf2a2cbedb962fbfed379749baddcad9164779159411ae248a42c0ebc2e9fc
  sources/rules/dart/patterns.md.txt:
    sourcePath: rules/dart/patterns.md
    mode: "100644"
    sha256: 6fc60f9f286b04f61462e2b9e469a12a715097e71e48c1194e222795fc29160e
  sources/rules/dart/security.md.txt:
    sourcePath: rules/dart/security.md
    mode: "100644"
    sha256: 7945724035a5fe77f9b89e15fe28b5b8c405b625a3d9fb27cfae7c590df1fa2a
  sources/rules/dart/testing.md.txt:
    sourcePath: rules/dart/testing.md
    mode: "100644"
    sha256: b2d645c8e6da1958d913c82cf408013ada2ea14962126e1575566cea55465cf2
  sources/rules/fsharp/coding-style.md.txt:
    sourcePath: rules/fsharp/coding-style.md
    mode: "100644"
    sha256: d1088a64bc2c3a46e9c00b17c8a8df4d94aba2a199881c21af7b004380d005ef
  sources/rules/fsharp/hooks.md.txt:
    sourcePath: rules/fsharp/hooks.md
    mode: "100644"
    sha256: c6b9cc1afef1f8556d13c6703a13662724b413b316bfbcc832be236a998596cf
  sources/rules/fsharp/patterns.md.txt:
    sourcePath: rules/fsharp/patterns.md
    mode: "100644"
    sha256: a120871213cce220eb41ccf5699707ac1d711f387a8e3ccc6b1b7810701429b4
  sources/rules/fsharp/security.md.txt:
    sourcePath: rules/fsharp/security.md
    mode: "100644"
    sha256: 021f0fd447be83c7f8ad47e1bcbe28ac2f15fc8a2ff9a42199ac229bc8f405b3
  sources/rules/fsharp/testing.md.txt:
    sourcePath: rules/fsharp/testing.md
    mode: "100644"
    sha256: 254b49f908e575a6216d7eac2b7b6a3234bb7ab3c32a8d263dc22f8e109f6616
  sources/rules/golang/coding-style.md.txt:
    sourcePath: rules/golang/coding-style.md
    mode: "100644"
    sha256: c32f6a2715297a1637b35567bb2e65054b4b28064b4d91fad26ad688f758243d
  sources/rules/golang/hooks.md.txt:
    sourcePath: rules/golang/hooks.md
    mode: "100644"
    sha256: 518fe31d4baa4a10e2f5ae341ececb7063bbc794ef44c4cdefd7dcf75ab50cc3
  sources/rules/golang/patterns.md.txt:
    sourcePath: rules/golang/patterns.md
    mode: "100644"
    sha256: aca279088c39a43e8b1371d61abbb5da15206c5f52cce52443252d47ad5c5ddb
  sources/rules/golang/security.md.txt:
    sourcePath: rules/golang/security.md
    mode: "100644"
    sha256: 72ff9516083e017b718f76e7a6f6838611fa3c02b810b3572fef7d605b38d033
  sources/rules/golang/testing.md.txt:
    sourcePath: rules/golang/testing.md
    mode: "100644"
    sha256: b0fcde8be4ce98e34fe872cc2ecca63cab8c8cd87d5faa1e1667ee82f3707d74
  sources/rules/java/coding-style.md.txt:
    sourcePath: rules/java/coding-style.md
    mode: "100644"
    sha256: 4ce94d84b6d23615ae5843892bb434dcccd3173938cfffb2701a61c17d1e9a67
  sources/rules/java/hooks.md.txt:
    sourcePath: rules/java/hooks.md
    mode: "100644"
    sha256: b3c2e5aa683bb14a804dc9a5b59c255e5de763d35abc94daac17c859cdb6fad7
  sources/rules/java/patterns.md.txt:
    sourcePath: rules/java/patterns.md
    mode: "100644"
    sha256: 11f26e27624feecf828ac91dcb53389e08fa88ae6755dce5cf7d6ba84d36f9e2
  sources/rules/java/security.md.txt:
    sourcePath: rules/java/security.md
    mode: "100644"
    sha256: e13c649b301a3d43d365a1a2ee5444b85043c2c8258543a52c52513fc86c732a
  sources/rules/java/testing.md.txt:
    sourcePath: rules/java/testing.md
    mode: "100644"
    sha256: 0af52504a7c8258dbfe9cbeeec9fd88d18e0fa5492e5ed2900ff5a97e9051497
  sources/rules/kotlin/coding-style.md.txt:
    sourcePath: rules/kotlin/coding-style.md
    mode: "100644"
    sha256: 63c86f8bb5366901f3233f2b71880c4e9c0bde794bf2276745f2d2f6706d99c2
  sources/rules/kotlin/hooks.md.txt:
    sourcePath: rules/kotlin/hooks.md
    mode: "100644"
    sha256: f5f703d6395984d4bbbdef4df9ee7875879a77551d3cc75acdf8b1054d09142c
  sources/rules/kotlin/patterns.md.txt:
    sourcePath: rules/kotlin/patterns.md
    mode: "100644"
    sha256: 1c043217f0a9b7a5f013ce6dbfe0ef065d56ee6afcb30010f99ccdaf22349805
  sources/rules/kotlin/security.md.txt:
    sourcePath: rules/kotlin/security.md
    mode: "100644"
    sha256: f2cb2185afce33a401fc815fc28581eae21f5f75382cad2082b27557d9cd18ac
  sources/rules/kotlin/testing.md.txt:
    sourcePath: rules/kotlin/testing.md
    mode: "100644"
    sha256: 441d35861a1297cabd698b7f3886c5f0bdc59727cb99fde135f8ecb06025f6e7
  sources/rules/nuxt/coding-style.md.txt:
    sourcePath: rules/nuxt/coding-style.md
    mode: "100644"
    sha256: 33dc74dddf4c7eddeb46c9c8c3ba2014cd432c5a82becbbf445caf999f272bb4
  sources/rules/nuxt/hooks.md.txt:
    sourcePath: rules/nuxt/hooks.md
    mode: "100644"
    sha256: ccfc501f38cc67d82d3aaf646f1aa97d7d09eee907e31679027c99abb3b18872
  sources/rules/nuxt/patterns.md.txt:
    sourcePath: rules/nuxt/patterns.md
    mode: "100644"
    sha256: 752177f220353824ae7c7a6eb9ecaa9e2638bb20233fcb8cb37d1bad0bbc79d2
  sources/rules/nuxt/security.md.txt:
    sourcePath: rules/nuxt/security.md
    mode: "100644"
    sha256: a8ef6f1cf0f5e059a05b06d904be9bab49ee9736be3a85444e12d278c3786f78
  sources/rules/nuxt/testing.md.txt:
    sourcePath: rules/nuxt/testing.md
    mode: "100644"
    sha256: 2c1c9fd0006083515eb8ace54007602f1091df0b0fa35ff5d231ba64109cecbc
  sources/rules/perl/coding-style.md.txt:
    sourcePath: rules/perl/coding-style.md
    mode: "100644"
    sha256: 4f134e0da0e332280e6c6803c5dec6edb38088c42f4bb6270c27e81f579a853a
  sources/rules/perl/hooks.md.txt:
    sourcePath: rules/perl/hooks.md
    mode: "100644"
    sha256: a71f48f8b6068436a5b47c4f32291208ebd5d6b311b2ad1d393c1a0ad96c764d
  sources/rules/perl/patterns.md.txt:
    sourcePath: rules/perl/patterns.md
    mode: "100644"
    sha256: 55a86b5bca376dc511bd9b4fa2d0b29985f4d7576aae715d68b760afe0628169
  sources/rules/perl/security.md.txt:
    sourcePath: rules/perl/security.md
    mode: "100644"
    sha256: c3d0311c2bd9b0fbe94d079e410561fa6a918180925f86c29dfadd06d32a00b5
  sources/rules/perl/testing.md.txt:
    sourcePath: rules/perl/testing.md
    mode: "100644"
    sha256: 4e8377928b5da585aebeaa278e3f293365d84df7819cb44d8efb1b5dc4631e68
  sources/rules/php/coding-style.md.txt:
    sourcePath: rules/php/coding-style.md
    mode: "100644"
    sha256: e6492b2e6f90a957a2f4664f2e01640fcc5ff77a81ab44c9cee42f3590be8b59
  sources/rules/php/hooks.md.txt:
    sourcePath: rules/php/hooks.md
    mode: "100644"
    sha256: 624c6126b5c245aaf9af301f71f46a2b059baf94ef3de5c6bdb5dbf859ec0090
  sources/rules/php/patterns.md.txt:
    sourcePath: rules/php/patterns.md
    mode: "100644"
    sha256: f370b0af1e12d067fb4263ad829f62fedbc37e6e9aedf698d3939b6ee69cd1ea
  sources/rules/php/security.md.txt:
    sourcePath: rules/php/security.md
    mode: "100644"
    sha256: c3ab3949fab80c9bde6d0f6925984dbd094e66b6a790c4cba29f6d74dd07d2b2
  sources/rules/php/testing.md.txt:
    sourcePath: rules/php/testing.md
    mode: "100644"
    sha256: 027a2fb6619fd671060a6d8283ee6cae2898eee20f26557f75626fc2d18ffdf9
  sources/rules/python/coding-style.md.txt:
    sourcePath: rules/python/coding-style.md
    mode: "100644"
    sha256: f9d6d7a39c5f5ea809579fecac591f390fa9264c088c7e209d464d5244747003
  sources/rules/python/fastapi.md.txt:
    sourcePath: rules/python/fastapi.md
    mode: "100644"
    sha256: e796ecbe93c4d50de6ab34ab1d8fc35db5e6bac03144cbaef09939ae5c3b6e2a
  sources/rules/python/hooks.md.txt:
    sourcePath: rules/python/hooks.md
    mode: "100644"
    sha256: 7ebd12233f6917905d5653a63afe2361450ed732fd965de55055ed5ffd3c14a7
  sources/rules/python/patterns.md.txt:
    sourcePath: rules/python/patterns.md
    mode: "100644"
    sha256: d9cab9b536321ea7efc6180668fd48820deaf571400db732f0ca17bdda92b7d0
  sources/rules/python/security.md.txt:
    sourcePath: rules/python/security.md
    mode: "100644"
    sha256: 6bbbb6c800cdfef23c3f9a5055ce31096a7724b51f0d528935f6c32970639453
  sources/rules/python/testing.md.txt:
    sourcePath: rules/python/testing.md
    mode: "100644"
    sha256: 92655aa5047ee456501ad6605c428680bac6433965f89ce531fe79627004e8c6
  sources/rules/react-native/accessibility.md.txt:
    sourcePath: rules/react-native/accessibility.md
    mode: "100644"
    sha256: 7cd8adb29406c0f07e6628334bf417e8df3d71a2781c2f830b5b74177b2b8222
  sources/rules/react-native/coding-style.md.txt:
    sourcePath: rules/react-native/coding-style.md
    mode: "100644"
    sha256: 121c3c1d837828d2a648bcab8f0134fcc711f2fabdfffbdf5a095d60fdeb650f
  sources/rules/react-native/hooks.md.txt:
    sourcePath: rules/react-native/hooks.md
    mode: "100644"
    sha256: b9b2d1a70bb621b4e6899f76c23b7573ce89d27cc16773b2e5ca03edc8fdc00a
  sources/rules/react-native/patterns.md.txt:
    sourcePath: rules/react-native/patterns.md
    mode: "100644"
    sha256: 61ecf0979f22ba323cf03ad29fd98e67671a848127add4b12e3727f3ef76ae9f
  sources/rules/react-native/performance.md.txt:
    sourcePath: rules/react-native/performance.md
    mode: "100644"
    sha256: 66b87fce7da71f511b1382e52fd5becf3b4edaf6b4dd7a26a68de20b9e451f5d
  sources/rules/react-native/production-readiness.md.txt:
    sourcePath: rules/react-native/production-readiness.md
    mode: "100644"
    sha256: e4afb1ec82bf7fa541c07c40a71602f76f3a0cb76cc47731c98d5570f2019886
  sources/rules/react-native/security.md.txt:
    sourcePath: rules/react-native/security.md
    mode: "100644"
    sha256: 92819918373143837edd33da97af6873562d632d3970b66bfa4d3f4f5cbe5dbd
  sources/rules/react-native/testing.md.txt:
    sourcePath: rules/react-native/testing.md
    mode: "100644"
    sha256: 989d2103a46e512dc7c20a7452c8c23b0301b55b0998fb92733f21721dba9382
  sources/rules/react/coding-style.md.txt:
    sourcePath: rules/react/coding-style.md
    mode: "100644"
    sha256: f799684887ae82e5ebd615a59fb9aff6207328513d13052f00e97e11ac8bb008
  sources/rules/react/hooks.md.txt:
    sourcePath: rules/react/hooks.md
    mode: "100644"
    sha256: 64154bbbc881d4b6660376581babae009351ef38f7602ca2d26a640ed253d774
  sources/rules/react/patterns.md.txt:
    sourcePath: rules/react/patterns.md
    mode: "100644"
    sha256: 36071a93eb6f4be12718f912eae4c31eb68006134a53cc1d76101944d582c2ea
  sources/rules/react/security.md.txt:
    sourcePath: rules/react/security.md
    mode: "100644"
    sha256: 52bf239b4b12409417e723e32ff7e1172c39c42d13fa9625eda75a45bd446cec
  sources/rules/react/testing.md.txt:
    sourcePath: rules/react/testing.md
    mode: "100644"
    sha256: ae5d05b9e4f706f73f741c3591e880b873da49a7efd02253a381960245bf655f
  sources/rules/ruby/coding-style.md.txt:
    sourcePath: rules/ruby/coding-style.md
    mode: "100644"
    sha256: 8dfa64f79717a61637f94a8c1f29cbf03cb87b5c3cb4511f96a3f3ad3ca77ce1
  sources/rules/ruby/hooks.md.txt:
    sourcePath: rules/ruby/hooks.md
    mode: "100644"
    sha256: 70d673bc40b8b1dc04d1b1a0530486506dce22712684561e3c750347a84f6b24
  sources/rules/ruby/patterns.md.txt:
    sourcePath: rules/ruby/patterns.md
    mode: "100644"
    sha256: 93060ad41a3f84daeceb05333e35fb84cf5982f39251f9f6d17fedb090988721
  sources/rules/ruby/security.md.txt:
    sourcePath: rules/ruby/security.md
    mode: "100644"
    sha256: 7a4d379fb643fddbf66d698cbb0a8accea867c3083b893179f2af83805fd9dd9
  sources/rules/ruby/testing.md.txt:
    sourcePath: rules/ruby/testing.md
    mode: "100644"
    sha256: 1719ae4872c19937c723b4f09b886536fef759dd9c58eab166f04b63a1c97573
  sources/rules/rust/coding-style.md.txt:
    sourcePath: rules/rust/coding-style.md
    mode: "100644"
    sha256: 01c056bef1bf3b7ca7cfc516986c1d05bcd341c620d2a09ce75acdc2ed539f5f
  sources/rules/rust/hooks.md.txt:
    sourcePath: rules/rust/hooks.md
    mode: "100644"
    sha256: a7494896f1c8838f31cd72846f435e6388f91bf94e0d91eb226dd9b5b684ca55
  sources/rules/rust/patterns.md.txt:
    sourcePath: rules/rust/patterns.md
    mode: "100644"
    sha256: 08a09f7cf61991f4bdb69e388a9df546ea490c5c822aebcdd066e227cb06e16b
  sources/rules/rust/security.md.txt:
    sourcePath: rules/rust/security.md
    mode: "100644"
    sha256: 09c5225869c09fc605f8495ae2c3728093e3b652dcc0ab55a9186946f5c67995
  sources/rules/rust/testing.md.txt:
    sourcePath: rules/rust/testing.md
    mode: "100644"
    sha256: 54987d858918a433aea954c272c519d7ccb113834013fb79cc77ef7e6d571c8e
  sources/rules/swift/coding-style.md.txt:
    sourcePath: rules/swift/coding-style.md
    mode: "100644"
    sha256: 187d44050ed492076640f504a3fe7eb132ddabad262099d698a5b703b89d2659
  sources/rules/swift/hooks.md.txt:
    sourcePath: rules/swift/hooks.md
    mode: "100644"
    sha256: 654da388192df405927c5e4cea2f588d01cd349ba7ba30a813a4aa7c3d3a4661
  sources/rules/swift/patterns.md.txt:
    sourcePath: rules/swift/patterns.md
    mode: "100644"
    sha256: 4381cb9fa1c1ec01a600a96d80e320385148728748fb702822f9ac1c3c079860
  sources/rules/swift/security.md.txt:
    sourcePath: rules/swift/security.md
    mode: "100644"
    sha256: 345a471220b7f448d991b9d28a0a047165aa7480a1ed758703d0c74041239b3a
  sources/rules/swift/testing.md.txt:
    sourcePath: rules/swift/testing.md
    mode: "100644"
    sha256: 9a44133b6a8afd496a79bd4e8211985f44cb4a24f83c45b64160d26411e434e9
  sources/rules/typescript/coding-style.md.txt:
    sourcePath: rules/typescript/coding-style.md
    mode: "100644"
    sha256: cb6fbe555d700a65d466fc27377fbb66d6da0e2bcf4411656918f6a45402af1a
  sources/rules/typescript/hooks.md.txt:
    sourcePath: rules/typescript/hooks.md
    mode: "100644"
    sha256: 930bbe5d5a66e0022a55c87d5a17765d1633669620f9a3be6815f3ab4ddcd6b4
  sources/rules/typescript/patterns.md.txt:
    sourcePath: rules/typescript/patterns.md
    mode: "100644"
    sha256: 20870f78aa32429fe13f35b415e9f6f8f7809e39c460cf8146d181b7306159fd
  sources/rules/typescript/security.md.txt:
    sourcePath: rules/typescript/security.md
    mode: "100644"
    sha256: 86b14a5a56f4e61750ab30ca50bd264f52f90f5358303f3028d41030a4c50f18
  sources/rules/typescript/testing.md.txt:
    sourcePath: rules/typescript/testing.md
    mode: "100644"
    sha256: 92e3d02b4fff30899bc1a2af043d74941adbf3b2c0e972d2fcd2c68c9c2ea70b
  sources/rules/vue/coding-style.md.txt:
    sourcePath: rules/vue/coding-style.md
    mode: "100644"
    sha256: c5b8b3068e8c758bc7d3ccd0172fdc3cb510da412b873f025541b3d7499b3737
  sources/rules/vue/hooks.md.txt:
    sourcePath: rules/vue/hooks.md
    mode: "100644"
    sha256: f73294ea23030ded563f2907996f5bb53d9b297eb152d3e866be25ba00adaef8
  sources/rules/vue/patterns.md.txt:
    sourcePath: rules/vue/patterns.md
    mode: "100644"
    sha256: 57ab797198376c01323c775674e5a5a25a50a254ff6724730bb733187a5ff1f5
  sources/rules/vue/security.md.txt:
    sourcePath: rules/vue/security.md
    mode: "100644"
    sha256: 4f2abdce6ac21dfd3afb9b4e847ac4496a7896c169cf42083bfdd7c360601ca6
  sources/rules/vue/testing.md.txt:
    sourcePath: rules/vue/testing.md
    mode: "100644"
    sha256: b02edf47b4088db53f96fd49c4e92aea14e4b27051f80bb5a4b49cb4060037ff
  sources/rules/web/coding-style.md.txt:
    sourcePath: rules/web/coding-style.md
    mode: "100644"
    sha256: a1ff88858d73c943ebd2145b7aff40b1adabbc3a083529eeae888acb7aa79863
  sources/rules/web/design-quality.md.txt:
    sourcePath: rules/web/design-quality.md
    mode: "100644"
    sha256: ca0654b7fe31136031df8bb0a67e441949af6760ae6fda9656e4db7f171e512a
  sources/rules/web/hooks.md.txt:
    sourcePath: rules/web/hooks.md
    mode: "100644"
    sha256: fc6bc015d5c3206f357ac5f8e9ed781b17f518070c749a6b4294f7b6d1eaa2ed
  sources/rules/web/patterns.md.txt:
    sourcePath: rules/web/patterns.md
    mode: "100644"
    sha256: 334fa10d5a31ebda261e0a6bcfe58310fced2cfd371fd18ce8955496e256c15a
  sources/rules/web/performance.md.txt:
    sourcePath: rules/web/performance.md
    mode: "100644"
    sha256: 73df4d1664cc5942eaf8d33bfe75a2c9de933e6cd6035fe2d42fec0635866297
  sources/rules/web/security.md.txt:
    sourcePath: rules/web/security.md
    mode: "100644"
    sha256: 565851f9df7029baeb220cdc195bd89e5c81eb58ba3de74df9ab48f7c8ba5ff5
  sources/rules/web/testing.md.txt:
    sourcePath: rules/web/testing.md
    mode: "100644"
    sha256: 1ce7194c30b5cd668d9e2ced138bd2c3807e6ad546c07f8f876522a77a2eae9a
  sources/workflows/README.md.txt:
    sourcePath: workflows/README.md
    mode: "100644"
    sha256: 0abec58a3874782541a8cb298447df712d4282f1f30cb8eb8de04aa26c7316a3
  sources/workflows/orch-review.workflow.js.txt:
    sourcePath: workflows/orch-review.workflow.js
    mode: "100644"
    sha256: 022d135de2ad3d82b42aafc9e243f64d0e8e72a0208ebd47ff45e81ee140c38d
---

# Upstream
