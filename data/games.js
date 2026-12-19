window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "Optional `?i32`: `0` vs `null`",
        "en": "Optional `?i32`: `0` vs `null`",
        "zh": "可选类型 `?i32`：`0` 对比 `null`"
      },
      "prompt": {
        "hu": "Mit ad vissza ez a Zig kifejezés?",
        "en": "What does this Zig expression evaluate to?",
        "zh": "这段 Zig 表达式求值结果是什么？"
      },
      "code": "const t: ?i32 = 0;\nconst out: i32 = t orelse -999;",
      "options": [
        {
          "hu": "`0` (mert `t` nem null, hanem jelenlévő 0°C!)",
          "en": "`0` (because `t` is present 0°C, not null!)",
          "zh": "`0`（`t` 是有效值 0°C，非 null！）"
        },
        {
          "hu": "`-999`",
          "en": "`-999`",
          "zh": "`-999`"
        },
        {
          "hu": "Fordítási hiba",
          "en": "Compile error",
          "zh": "编译错误"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az `orelse` kizárólag `null` esetén lép életbe — a `0` tökéletesen megmarad!",
        "en": "`orelse` triggers strictly on `null` — genuine `0` passes straight through!",
        "zh": "`orelse` 仅在 `null` 时触发，真实 `0` 原样保留！"
      }
    },
    {
      "title": {
        "hu": "defer végrehajtási sorrend",
        "en": "`defer` Execution Order",
        "zh": "`defer` 执行顺序"
      },
      "prompt": {
        "hu": "Milyen sorrendben íródik ki a két betű?",
        "en": "In what order are the two letters printed?",
        "zh": "两个字母按什么顺序打印？"
      },
      "code": "defer std.debug.print(\"A\", .{});\ndefer std.debug.print(\"B\", .{});",
      "options": [
        {
          "hu": "`BA` (fordított LIFO sorrend)",
          "en": "`BA` (reverse LIFO order)",
          "zh": "`BA`（后进先出 LIFO）"
        },
        {
          "hu": "`AB`",
          "en": "`AB`",
          "zh": "`AB`"
        },
        {
          "hu": "Nem determinisztikus",
          "en": "Non-deterministic",
          "zh": "不确定"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `defer` blokkok mindig fordított (LIFO) sorrendben futnak le kilépéskor.",
        "en": "`defer` always unwinds in reverse (LIFO) order on scope exit.",
        "zh": "`defer` 退出作用域时始终严格按逆序执行。"
      }
    },
    {
      "title": {
        "hu": "Használatlan `var` fordítási szabály",
        "en": "Unmutated `var` Compiler Rule",
        "zh": "未修改 `var` 编译规则"
      },
      "prompt": {
        "hu": "Mi történik ennek a kódnak a fordításakor?",
        "en": "What happens when compiling this snippet?",
        "zh": "编译下面代码时会发生什么？"
      },
      "code": "var temp: i32 = -7;\nstd.debug.print(\"{d}\", .{temp});",
      "options": [
        {
          "hu": "Fordítási hiba: `local variable is never mutated` (cseréld `const`-ra)",
          "en": "Compile error: `local variable is never mutated` (use `const`)",
          "zh": "编译报错：`local variable is never mutated`（需改为 `const`）"
        },
        {
          "hu": "Kiírja: `-7`",
          "en": "Prints `-7`",
          "zh": "打印 `-7`"
        },
        {
          "hu": "Futásidejű pánik",
          "en": "Runtime panic",
          "zh": "运行时 Panic"
        }
      ],
      "answer": 0,
      "exp": {
        "hu": "Zig kikényszeríti a `const` használatát minden nem módosított változónál.",
        "en": "Zig strictly enforces `const` for any binding that is never mutated.",
        "zh": "Zig 强制所有未修改的局部变量使用 `const`。"
      },
      "explain": {
        "hu": "Zig kikényszeríti a `const` használatát minden nem módosított változónál.",
        "en": "Zig strictly enforces `const` for any binding that is never mutated.",
        "zh": "Zig 强制所有未修改的局部变量使用 `const`。"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Weather Capstone függvény összeállítása",
        "en": "Assemble the Zig Weather Capstone",
        "zh": "拼装 Zig 气象站实战函数"
      },
      "correctLines": [
        "var best: ?Station = null;",
        "for (stations) |s| {",
        "    const t = s.temp_c orelse continue;",
        "    if (best == null or t > best.?.temp_c.?) best = s;",
        "} return best;"
      ],
      "scrambledOrder": [
        3,
        0,
        4,
        1,
        2
      ],
      "hint": {
        "hu": "Inicializáld `best`-et `null`-ra, iterálj, ugorj át `orelse continue`-val, hasonlíts, majd térj vissza.",
        "en": "Init `best = null`, loop, skip nulls with `orelse continue`, compare, then return.",
        "zh": "先初始化 `best = null`，再循环，用 `orelse continue` 跳过空值，比较更新后返回。"
      }
    },
    {
      "title": {
        "hu": "Szivárgásmentes Arena kérés-ciklus",
        "en": "Leak-Free Arena Request Loop",
        "zh": "零泄漏 Arena 请求循环"
      },
      "correctLines": [
        "var arena = std.heap.ArenaAllocator.init(backing);",
        "defer arena.deinit();",
        "const parsed = try std.json.parseFromSlice(Req, arena.allocator(), raw, .{});",
        "try handle(parsed.value);"
      ],
      "scrambledOrder": [
        2,
        0,
        3,
        1
      ],
      "hint": {
        "hu": "Hozd létre az arénát, tedd rögtön alá `defer arena.deinit()`, parszolj, majd kezeld.",
        "en": "Init arena, immediately `defer arena.deinit()`, parse, then handle.",
        "zh": "创建 Arena，紧跟 `defer deinit()`，再解析并处理。"
      }
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "Allokátor Aréna — Nem megbízható MCP JSON csomag",
        "en": "Allocator Arena — Untrusted MCP JSON Payload",
        "zh": "分配器竞技场 — 不可信 MCP JSON 载荷"
      },
      "prompt": {
        "hu": "Külső kliensből érkező, legfeljebb 16 KB-os JSON csomagot kell parszolni heap-támadás nélkül. Melyik allokátort választod?",
        "en": "You must parse an untrusted <=16 KB JSON frame with zero heap-bomb risk. Pick the allocator.",
        "zh": "需要解析不可信且不超过 16 KB 的 JSON 帧并彻底防止堆内存炸弹，选哪个分配器？"
      },
      "options": [
        {
          "hu": "`std.heap.FixedBufferAllocator` egy 16 KB-os stack pufferen",
          "en": "`std.heap.FixedBufferAllocator` backed by a 16 KB stack buffer",
          "zh": "基于 16 KB 栈缓冲区的 `std.heap.FixedBufferAllocator`"
        },
        {
          "hu": "Korlátlan `c_allocator`",
          "en": "Unbounded `c_allocator`",
          "zh": "无上限 `c_allocator`"
        },
        {
          "hu": "`page_allocator` minden mezőre",
          "en": "`page_allocator` per field",
          "zh": "每字段调 `page_allocator`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `FixedBufferAllocator` zéró rendszerhívással, kemény 16 KB korláttal utasítja el a túlméretezett payloadokat.",
        "en": "`FixedBufferAllocator` enforces a hard 16 KB ceiling with zero OS syscalls.",
        "zh": "`FixedBufferAllocator` 零系统调用，硬性执行 16 KB 内存上限。"
      }
    },
    {
      "title": {
        "hu": "Allokátor Aréna — Unit teszt memóriaszivárgás ellen",
        "en": "Allocator Arena — Unit Test Leak Detection",
        "zh": "分配器竞技场 — 单元测试自动防泄漏"
      },
      "prompt": {
        "hu": "Melyik allokátort add át a függvényeidnek minden `test` blokkban?",
        "en": "Which allocator should you inject inside every Zig `test` block?",
        "zh": "在每个 Zig `test` 块中应传入哪个分配器？"
      },
      "options": [
        {
          "hu": "`std.testing.allocator`",
          "en": "`std.testing.allocator`",
          "zh": "`std.testing.allocator`"
        },
        {
          "hu": "`std.heap.page_allocator`",
          "en": "`std.heap.page_allocator`",
          "zh": "`std.heap.page_allocator`"
        },
        {
          "hu": "`std.heap.c_allocator`",
          "en": "`std.heap.c_allocator`",
          "zh": "`std.heap.c_allocator`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `std.testing.allocator` minden egyes elfelejtett `free()`-t azonnal bukásként jelez stack trace-szel!",
        "en": "`std.testing.allocator` catches every 1-byte leak with full stack traces.",
        "zh": "`std.testing.allocator` 立即捕获任何 1 字节泄漏并附带完整调用栈。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router — Helyi 50k dokumentum RAG keresés",
        "en": "Agent Router — Local 50k-Doc RAG Search",
        "zh": "智能体路由 — 本地 5 万文档 RAG 检索"
      },
      "scenario": {
        "hu": "Egy offline laptopon futó CLI ágensnek 1 ms alatt kell Top-5 szemantikus találatot adnia külső adatbázis nélkül.",
        "en": "An offline laptop CLI agent needs sub-millisecond Top-5 semantic search with zero DB daemon.",
        "zh": "离线笔记本上的 CLI 智能体需要在无数据库进程前提下 1 毫秒完成 Top-5 语义检索。"
      },
      "options": [
        {
          "hu": "Igazított bináris `.vec` fájl + `@Vector(4, f32)` SIMD koszinusz-hasonlóság",
          "en": "Aligned binary `.vec` file + `@Vector(4, f32)` SIMD cosine search",
          "zh": "字节对齐二进制 `.vec` 文件 + `@Vector(4, f32)` SIMD 余弦检索"
        },
        {
          "hu": "JSON fájl újraparszolása minden kérdésnél",
          "en": "Re-parsing a 200 MB JSON file every query",
          "zh": "每次查询重新解析 200 MB JSON"
        },
        {
          "hu": "Külső felhő SaaS API",
          "en": "External cloud SaaS API",
          "zh": "调用外部云端 SaaS"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A zero-copy `.vec` + `@Vector` SIMD 100%-ban offline és ezredmásodperces.",
        "en": "Aligned `.vec` + `@Vector` SIMD runs 100% offline in under a millisecond.",
        "zh": "零拷贝 `.vec` 叠加 SIMD 100% 离线亚毫秒响应。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP Biztonsági Lab — Stdio keretek tisztasága",
        "en": "MCP Safety Lab — Pure Stdio Framing",
        "zh": "MCP 安全实验 — 保持 Stdio 协议纯净"
      },
      "prompt": {
        "hu": "Az MCP szervered néha érvénytelen JSON hibát dob a kliensben. Megnézed a kódot: valaki `std.io.getStdOut().writer().print(\"debug...\", .{})` sort hagyott benne!",
        "en": "Your MCP host reports broken JSON frames because someone printed debug logs to stdout. How do you fix it?",
        "zh": "MCP 宿主报 JSON 帧损坏，排查发现有人把调试日志打到了 stdout，如何修复？"
      },
      "options": [
        {
          "hu": "Cseréld `std.log.scoped(.mcp).debug(...)`-ra (ami `stderr`-re ír) és `try bw.flush()` a válaszok után",
          "en": "Switch logs to `std.log.scoped(.mcp)` (writes to `stderr`) and `try bw.flush()` after JSON replies",
          "zh": "改用输出至 `stderr` 的 `std.log.scoped(.mcp)`，并在每条 JSON 响应后 `try bw.flush()`"
        },
        {
          "hu": "Kikapcsolod a JSON-RPC-t",
          "en": "Disable JSON-RPC",
          "zh": "关闭 JSON-RPC"
        },
        {
          "hu": "Nem kell flush",
          "en": "Remove flush",
          "zh": "移除 flush"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `stdout` szent a JSON-RPC protokoll számára; minden emberi/debug napló `stderr`-re való.",
        "en": "`stdout` belongs strictly to JSON-RPC; all diagnostics belong on `stderr`.",
        "zh": "`stdout` 专供 JSON-RPC 协议帧，所有日志一律走 `stderr`。"
      }
    }
  ]
};
