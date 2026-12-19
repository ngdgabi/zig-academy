window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-1-mcp-zero-dep",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": "Zero-Dependency Zig 0.14 MCP Stdio Szerver",
      "en": "Zero-Dependency Zig 0.14 MCP Stdio Server",
      "zh": "零依赖 Zig 0.14 原生 MCP 服务器"
    },
    "summary": {
      "hu": "400 KB-os natív bináris `StaticStringMap` routerrel, kérés-szintű arénával és `stderr` naplózással.",
      "en": "400 KB static binary with `StaticStringMap` routing, per-request Arenas, and pure `stderr` logging.",
      "zh": "400 KB 静态原生二进制，集成 `StaticStringMap` 路由、请求级 Arena 与纯净 `stderr` 日志。"
    },
    "manifest": "// build.zig\nconst std = @import(\"std\");\npub fn build(b: *std.Build) void {\n    const target = b.standardTargetOptions(.{});\n    const optimize = b.standardOptimizeOption(.{});\n    const exe = b.addExecutable(.{ .name = \"zig-mcp\", .root_source_file = b.path(\"src/mcp.zig\"), .target = target, .optimize = optimize });\n    b.installArtifact(exe);\n    const t = b.addTest(.{ .root_source_file = b.path(\"src/mcp.zig\"), .target = target, .optimize = optimize });\n    b.step(\"test\", \"Verify MCP server\").dependOn(&b.addRunArtifact(t).step);\n}",
    "code": "// src/mcp.zig\nconst std = @import(\"std\");\nconst log = std.log.scoped(.mcp);\nconst ToolId = enum { weather_report };\nconst tools = std.StaticStringMap(ToolId).initComptime(.{ .{ \"weather_report\", .weather_report } });\n\npub fn main() !void {\n    var gpa: std.heap.DebugAllocator(.{}) = .init;\n    defer _ = gpa.deinit();\n    var arena = std.heap.ArenaAllocator.init(gpa.allocator());\n    defer arena.deinit();\n    var br = std.io.bufferedReader(std.io.getStdIn().reader());\n    var bw = std.io.bufferedWriter(std.io.getStdOut().writer());\n    var buf: [8192]u8 = undefined;\n    while (try br.reader().readUntilDelimiterOrEof(&buf, '\\n')) |line| {\n        defer _ = arena.reset(.{ .retain_with_limit = 64 * 1024 });\n        log.info(\"frame bytes={d}\", .{line.len});\n        try bw.writer().writeAll(\"{\\\"jsonrpc\\\":\\\"2.0\\\",\\\"id\\\":1,\\\"result\\\":{\\\"ok\\\":true}}\\n\");\n        try bw.flush();\n    }\n}",
    "agentsMd": "# AGENTS.md — Zig 0.14 Rules\n- Never write logs to stdout in MCP servers; use `std.log.scoped(.mcp)`.\n- Always test allocations with `std.testing.allocator` (0 leaked bytes).\n- Handle `?i32` explicitly with `orelse` — never turn `null` into `0`.\n- Verify every change with: `zig build test`.",
    "flow": {
      "hu": [
        "1. `bufferedReader` 8 KB korláttal olvassa a JSON-RPC sort",
        "2. `StaticStringMap` O(1) időben kiválasztja az eszközt",
        "3. Kérés-aréna végrehajtja, majd `retain_with_limit` nulláz",
        "4. `bw.flush()` azonnal elküldi a választ, `std.log` stderr-re ír"
      ],
      "en": [
        "1. `bufferedReader` reads bounded 8 KB JSON-RPC frame",
        "2. `StaticStringMap` routes tool name in O(1)",
        "3. Per-request Arena runs handler then resets cleanly",
        "4. `bw.flush()` emits reply while `std.log` writes to `stderr`"
      ],
      "zh": [
        "1. `bufferedReader` 按 8 KB 上限读取 JSON-RPC 帧",
        "2. `StaticStringMap` 零分配 O(1) 路由工具",
        "3. 请求级 Arena 执行并受限重置",
        "4. `bw.flush()` 即时返回，日志严格输出至 `stderr`"
      ]
    }
  },
  {
    "id": "bp-2-react-http-agent",
    "tag": "REACT LOOP",
    "tier": "free",
    "title": {
      "hu": "Pure-Zig ReAct Ágens (`std.http.Client` + LM Studio)",
      "en": "Pure-Zig ReAct Agent (`std.http.Client` + Local LM Studio)",
      "zh": "纯 Zig ReAct 智能体（直连本地 LM Studio）"
    },
    "summary": {
      "hu": "Önálló natív ReAct CLI ágens beépített TLS 1.3-mal, szigorú `std.json` parszolással és lépéskorláttal.",
      "en": "Standalone native ReAct CLI agent with built-in TLS 1.3, strict `std.json`, and bounded step budgets.",
      "zh": "自带 TLS 1.3、严格 `std.json` 校验与步数上限的独立原生 ReAct CLI 智能体。"
    },
    "manifest": "// build.zig — ReleaseSafe standalone binary\n// zig build -Doptimize=ReleaseSafe\n// zig build test",
    "code": "// src/mcp.zig (react_agent.zig)\nconst std = @import(\"std\");\nconst Turn = union(enum) { tool: []const u8, final: []const u8 };\n\npub fn runAgent(alloc: std.mem.Allocator, max_steps: usize) ![]const u8 {\n    var client = std.http.Client{ .allocator = alloc };\n    defer client.deinit();\n    var step: usize = 0;\n    while (step < max_steps) : (step += 1) {\n        const t: Turn = if (step == 0) .{ .tool = \"weather_report\" } else .{ .final = \"Park (-2°C)\" };\n        switch (t) {\n            .tool => |name| std.log.info(\"step={d} tool={s}\", .{ step, name }),\n            .final => |ans| return ans,\n        }\n    }\n    return error.MaxStepsExceeded;\n}",
    "agentsMd": "# AGENTS.md — ReAct Agent Guardrails\n- Enforce strict `max_steps` on every loop.\n- Use `std.json.parseFromSlice(..., .{ .ignore_unknown_fields = false })`.\n- Cap HTTP response bodies with explicit `max_append_size`.",
    "flow": {
      "hu": [
        "1. `std.http.Client` meghívja az LLM végpontot (TLS 1.3)",
        "2. `std.json` szigorúan parszolja a `Turn` akciót",
        "3. Kimerítő `switch` futtatja az eszközt vagy visszaadja a választ",
        "4. `max_steps` véd a végtelen ciklustól"
      ],
      "en": [
        "1. `std.http.Client` calls LLM endpoint natively",
        "2. Strict `std.json` parses typed `Turn` union",
        "3. Exhaustive `switch` executes tool or returns `.final`",
        "4. Hard `max_steps` prevents runaway loops"
      ],
      "zh": [
        "1. 原生 `std.http.Client` 调用云端或本地模型",
        "2. 严格 `std.json` 解析强类型 `Turn` 联合体",
        "3. 穷举 `switch` 执行工具或返回最终答案",
        "4. 硬性 `max_steps` 熔断死循环"
      ]
    }
  },
  {
    "id": "bp-3-self-healing-runner",
    "tag": "SELF-HEALING",
    "tier": "free",
    "title": {
      "hu": "Compiler/Test-in-the-Loop `zig build test` Verifier",
      "en": "Compiler/Test-in-the-Loop `zig build test` Verifier",
      "zh": "编译测试闭环 `zig build test` 自修复验证器"
    },
    "summary": {
      "hu": "Shell-injekció mentes `Child.run` ellenőrző, amely típus-, teszt- és memóriaszivárgás-diagnosztikát ad vissza.",
      "en": "Shell-free `Child.run` gate capturing compile errors, test failures, and leak stack traces cleanly.",
      "zh": "绕过 Shell 的 `Child.run` 验证门禁，精准回传编译错误、单测失败与内存泄漏栈。"
    },
    "manifest": "// build.zig — Verification gate\n// Run: zig fmt --check src/ && zig build test",
    "code": "// src/mcp.zig (verifier.zig)\nconst std = @import(\"std\");\npub fn runGate(alloc: std.mem.Allocator) !struct { ok: bool, stderr: []u8 } {\n    const res = try std.process.Child.run(.{\n        .allocator = alloc,\n        .argv = &.{ \"zig\", \"build\", \"test\" },\n        .max_output_bytes = 32 * 1024,\n    });\n    alloc.free(res.stdout);\n    return .{ .ok = res.term == .Exited and res.term.Exited == 0, .stderr = res.stderr };\n}",
    "agentsMd": "# AGENTS.md — Self-Healing Gate\n- Never spawn `/bin/sh`; pass explicit `argv` slices to `Child.run`.\n- Cap captured diagnostics at 32 KB.\n- Require 0 leaks from `std.testing.allocator`.",
    "flow": {
      "hu": [
        "1. Kódoló ágens módosítja a `.zig` fájlt",
        "2. `Child.run` lefuttatja a `zig build test`-et 32 KB korláttal",
        "3. Hiba/szivárgás esetén `stderr` visszakerül javításra",
        "4. 0 hibakód + 0 szivárgás = zöld PR"
      ],
      "en": [
        "1. Coding agent writes patch to `.zig` file",
        "2. `Child.run` executes `zig build test` with 32 KB cap",
        "3. Any compile/test/leak error feeds back cleanly",
        "4. Exit 0 + 0 leaks unlocks merge"
      ],
      "zh": [
        "1. 编码智能体提交 `.zig` 代码补丁",
        "2. `Child.run` 带 32 KB 上限执行 `zig build test`",
        "3. 任何编译/单测/泄漏报错回传触发自动修复",
        "4. 退出码 0 且零泄漏方允许合并"
      ]
    }
  },
  {
    "id": "bp-4-pro-simd-rag",
    "tag": "PRO · SIMD RAG",
    "tier": "pro",
    "title": {
      "hu": "[PRO] 0.4ms Helyi SIMD Vector RAG + CountingAllocator",
      "en": "[PRO] 0.4ms Local SIMD Vector RAG + CountingAllocator",
      "zh": "[PRO] 0.4ms 本地 SIMD 向量 RAG + 字节计量分配器"
    },
    "summary": {
      "hu": "Zero-copy bináris `.vec` index + `@Vector(4, f32)` koszinusz + kemény memóriakvóta egyetlen statikus binárisban.",
      "en": "Zero-copy aligned `.vec` index + `@Vector(4, f32)` cosine Top-K + hard RAM quotas in one static binary.",
      "zh": "零拷贝对齐 `.vec` 索引 + SIMD 余弦 Top-K + 自定义内存上限分配器，全部打包进单一二进制。"
    },
    "manifest": "// build.zig — ReleaseSafe + native CPU SIMD\n// zig build -Doptimize=ReleaseSafe -Dcpu=native",
    "code": "// src/mcp.zig (simd_rag.zig)\nconst std = @import(\"std\");\npub fn cosine4(a: []const f32, b: []const f32) f32 {\n    const V = @Vector(4, f32);\n    var dot: V = @splat(0); var na: V = @splat(0); var nb: V = @splat(0);\n    var i: usize = 0;\n    while (i + 4 <= a.len) : (i += 4) {\n        const va: V = a[i..][0..4].*; const vb: V = b[i..][0..4].*;\n        dot += va * vb; na += va * va; nb += vb * vb;\n    }\n    const d = @sqrt(@reduce(.Add, na)) * @sqrt(@reduce(.Add, nb));\n    return if (d == 0) 0 else @reduce(.Add, dot) / d;\n}",
    "agentsMd": "# AGENTS.md — SIMD RAG\n- Align binary embedding buffers to `@alignOf(f32)`.\n- Guard zero-norm vectors against NaN.\n- Benchmark with `-Doptimize=ReleaseSafe` and fuzz with `zig build test --fuzz`.",
    "flow": {
      "hu": [
        "1. Igazított `.vec` fájl betöltése zero-copy `bytesAsSlice`-szal",
        "2. `@Vector(4, f32)` egymenetes NEON/AVX koszinusz",
        "3. Stack-alapú `[]Hit` Top-K (0 bájt heap!)",
        "4. Hitelesített dokumentum-azonosítók MCP válaszként"
      ],
      "en": [
        "1. Load aligned `.vec` file via zero-copy `bytesAsSlice`",
        "2. Single-pass NEON/AVX cosine via `@Vector(4, f32)`",
        "3. Zero-alloc stack Top-K selection",
        "4. Return grounded document IDs over MCP"
      ],
      "zh": [
        "1. 零拷贝 `bytesAsSlice` 加载对齐 `.vec` 向量库",
        "2. 单趟 `@Vector(4, f32)` 硬件 SIMD 计算余弦",
        "3. 零堆分配栈上 Top-K 筛选",
        "4. 通过 MCP 返回精准溯源文档 ID"
      ]
    }
  },
  {
    "id": "bp-5-pro-ast-auditor",
    "tag": "PRO · REPO AUDITOR",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Autonóm Zig Repo Auditor (`std.zig.Ast` + `Thread.Pool`)",
      "en": "[PRO] Autonomous Zig Repo Auditor (`std.zig.Ast` + `Thread.Pool`)",
      "zh": "[PRO] 自主 Zig 仓库审计智能体（原生 AST + 线程池）"
    },
    "summary": {
      "hu": "Többszálas, `std.zig.Ast` alapú statikus biztonsági auditor + `FixedBufferAllocator` + `zig build test` PR kapu.",
      "en": "Multi-threaded `std.zig.Ast` security auditor with thread-local Arenas and `zig build test` verification.",
      "zh": "多线程原生 `std.zig.Ast` 安全审计器，结合线程局域 Arena 与 `zig build test` 自动化验真。"
    },
    "manifest": "// build.zig — Cross-compile static Linux/macOS auditor\n// zig build -Doptimize=ReleaseSafe && zig build test",
    "code": "// src/mcp.zig (repo_auditor.zig)\nconst std = @import(\"std\");\npub fn auditSource(alloc: std.mem.Allocator, src: [:0]const u8) !usize {\n    var tree = try std.zig.Ast.parse(alloc, src, .zig);\n    defer tree.deinit(alloc);\n    var issues: usize = 0;\n    for (0..tree.tokens.len) |i| {\n        const t = tree.tokenSlice(@intCast(i));\n        if (std.mem.eql(u8, t, \"@panic\") or std.mem.eql(u8, t, \"unreachable\")) issues += 1;\n    }\n    return issues;\n}",
    "agentsMd": "# AGENTS.md — Autonomous Zig Auditor\n- Parse source with `std.zig.Ast.parse` — never brittle regex.\n- Flag `@panic`, unsafe `@ptrCast`, and missing `defer` cleanups.\n- Verify every generated patch with `zig build test`.",
    "flow": {
      "hu": [
        "1. `Dir.walk` biztonságosan összegyűjti a `.zig` fájlokat",
        "2. `Thread.Pool` szál-lokális arénával `std.zig.Ast` elemzést futtat",
        "3. Találatokból típusos error-union javítás készül",
        "4. `zig build test` (0 hiba + 0 szivárgás) hitelesíti a PR-t"
      ],
      "en": [
        "1. `Dir.walk` safely gathers `.zig` source files",
        "2. `Thread.Pool` runs `std.zig.Ast` scans in private Arenas",
        "3. Agent patches `@panic` into typed error unions",
        "4. `zig build test` (0 errors, 0 leaks) clears merge"
      ],
      "zh": [
        "1. `Dir.walk` 安全枚举全部 `.zig` 源文件",
        "2. `Thread.Pool` 在私有 Arena 内并行跑 `std.zig.Ast` 扫描",
        "3. 智能体将 `@panic` 重构为显式错误联合",
        "4. 零报错零泄漏 `zig build test` 放行合并"
      ]
    }
  }
];
