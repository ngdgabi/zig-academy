window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "28-packed-structs-bits",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`packed struct`: Bitpontos bináris és hardver protokollok",
      "en": "`packed struct`: Bit-Exact Wire & Sensor Frames",
      "zh": "`packed struct`：比特级精确传感器与协议帧"
    },
    "summary": {
      "hu": "Dekódolj 16 bites IoT szenzor-csomagokat bitmaszkok nélkül `packed struct(u16)` és `@bitCast` segítségével.",
      "en": "Decode 16-bit IoT sensor frames cleanly without ugly bit-shifts using `packed struct(u16)` and `@bitCast`.",
      "zh": "用 `packed struct(u16)` 与 `@bitCast` 无位掩码优雅解码 16 位传感器帧。"
    },
    "agenticNote": {
      "hu": "Beágyazott és edge AI ágensek közvetlenül `packed struct`-okkal olvassák a hardver-regisztereket és LoRaWAN telemetriát.",
      "en": "Edge AI agents read hardware telemetry and LoRaWAN frames directly via zero-cost `packed struct`s.",
      "zh": "边缘 AI 智能体直接通过零开销 `packed struct` 解析硬件寄存器与遥测包。"
    },
    "code": "const SensorFrame = packed struct(u16) {\n    offline: bool,\n    temp_c: i15,\n};\n\nconst raw: u16 = 0b0_000000000000000;\nconst f: SensorFrame = @bitCast(raw);\nconst reading: ?i32 = if (f.offline) null else f.temp_c; // => 0°C!",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "size",
            "v": "exactly 16 bits (1 + 15)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fordító ellenőrzi, hogy `bool` (1 bit) + `i15` (15 bit) = pontosan 16 bit — különben fordítási hiba!",
          "en": "The compiler verifies `bool` (1 bit) + `i15` (15 bits) == exact 16 bits at compile time!",
          "zh": "编译器在编译期校验 `bool`（1 位）+ `i15`（15 位）严格等于 16 位！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "reading",
            "v": "?i32 = 0 (online!)"
          }
        ],
        "out": [
          "offline=false -> 0°C"
        ],
        "explain": {
          "hu": "A hardveres offline bit tisztán különválasztja a `0°C` mérést a kikapcsolt szenzortól.",
          "en": "The dedicated offline bit cleanly distinguishes `0°C` from an offline sensor.",
          "zh": "独立离线标志位在比特级将 `0°C` 与离线状态彻底分离。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit garantál a `packed struct(u16)` fejléc Zigben?",
        "en": "What does `packed struct(u16)` guarantee at compile time?",
        "zh": "`packed struct(u16)` 在编译期保证什么？"
      },
      "opts": [
        {
          "hu": "A mezők összege pontosan 16 bit, padding nélkül, `@bitCast`-olható `u16`-tal",
          "en": "Fields total exactly 16 bits with zero padding and safe `@bitCast` with `u16`",
          "zh": "字段总宽严格等于 16 位且零填充，可安全与 `u16` `@bitCast`"
        },
        {
          "hu": "Heap-en foglalódik",
          "en": "Heap allocated",
          "zh": "在堆上分配"
        },
        {
          "hu": "JSON-ná alakul",
          "en": "Becomes JSON",
          "zh": "自动转 JSON"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `packed struct` megszünteti a C bitfield hordozhatatlanságát és hibás biteltolásait.",
        "en": "`packed struct` eliminates error-prone manual bit shifts and non-portable C bitfields.",
        "zh": "`packed struct` 终结手写位移错误与不可移植的 C 位域。"
      }
    }
  },
  {
    "id": "29-std-log-observability",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Strukturált naplózás (`std.log.scoped`) és stderr elválasztás",
      "en": "Scoped Logging (`std.log.scoped`) & Clean Stderr Separation",
      "zh": "作用域日志（`std.log.scoped`）与 stderr 隔离"
    },
    "summary": {
      "hu": "Konfigurálj alrendszer-szintű naplózást (`std.log.scoped(.mcp)`) amely mindig `stderr`-re ír, tisztán tartva a `stdout`-ot.",
      "en": "Use `std.log.scoped(.mcp)` so diagnostics stream to `stderr` without ever corrupting `stdout` JSON-RPC frames.",
      "zh": "使用 `std.log.scoped(.mcp)` 将诊断日志严格输出至 `stderr`，绝不污染 `stdout` JSON-RPC 流。"
    },
    "agenticNote": {
      "hu": "A legtöbb stdio MCP szerver bug abból fakad, hogy egy debug print a `stdout`-ra ír! A `std.log` Zigben alapból `stderr`-re megy.",
      "en": "The #1 stdio MCP bug is stray logs on stdout — Zig's `std.log` routes to `stderr` by default!",
      "zh": "stdio MCP 最常见缺陷是日志误打到 stdout——Zig 的 `std.log` 默认走 `stderr`！"
    },
    "code": "const std = @import(\"std\");\nconst mcp_log = std.log.scoped(.mcp);\n\npub fn handleTool(name: []const u8) void {\n    mcp_log.info(\"dispatching tool={s}\", .{name});\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "scope",
            "v": ".mcp -> stderr"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std.log.scoped(.mcp)` fordítási időben nevesített naplócsatornát hoz létre.",
          "en": "`std.log.scoped(.mcp)` creates a compile-time scoped logger with zero allocation.",
          "zh": "`std.log.scoped(.mcp)` 零分配创建编译期命名日志通道。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "stderr",
            "v": "info(mcp): dispatching tool=weather"
          }
        ],
        "out": [
          "info(mcp): dispatching tool=weather"
        ],
        "explain": {
          "hu": "A `stdout` 100%-ban tiszta marad a JSON-RPC protokoll számára.",
          "en": "`stdout` remains 100% pure for structured JSON-RPC messages.",
          "zh": "`stdout` 保持 100% 纯净，专供结构化 JSON-RPC 通信。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hova ír alapértelmezés szerint a Zig `std.log`?",
        "en": "Where does Zig's `std.log` write by default?",
        "zh": "Zig 的 `std.log` 默认输出到哪里？"
      },
      "opts": [
        {
          "hu": "`stderr`-re (így nem rontja el a `stdout` JSON-RPC vagy pipe kimenetet)",
          "en": "`stderr` (keeping `stdout` pipelines and JSON-RPC streams clean)",
          "zh": "`stderr`（保持 `stdout` 管道与 JSON-RPC 协议纯净）"
        },
        {
          "hu": "`stdout`-ra",
          "en": "`stdout`",
          "zh": "`stdout`"
        },
        {
          "hu": "`/tmp/zig.log`-ba",
          "en": "`/tmp/zig.log`",
          "zh": "`/tmp/zig.log`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A tiszta stdout/stderr elválasztás alapfeltétele minden Unix és MCP CLI eszköznek.",
        "en": "Clean stdout/stderr separation is mandatory for Unix pipes and MCP stdio servers.",
        "zh": "严格的 stdout/stderr 分离是 Unix 工具与 MCP 服务的铁律。"
      }
    }
  },
  {
    "id": "30-crypto-hmac-auth",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Beépített kriptográfia: SHA-256, HMAC és Constant-Time",
      "en": "Built-In Cryptography: SHA-256, HMAC & Constant-Time Compare",
      "zh": "内置密码学：SHA-256、HMAC 与恒定时间比对"
    },
    "summary": {
      "hu": "Hitelesíts webhookokat és API kulcsokat a `std.crypto` csomaggal, `timing_safe.eql` összehasonlítással.",
      "en": "Verify webhooks and bearer tokens using Zig's stdlib `std.crypto` and `timing_safe.eql`.",
      "zh": "用标准库 `std.crypto` 与 `timing_safe.eql` 安全验签 Webhook 与令牌。"
    },
    "agenticNote": {
      "hu": "Zero-dependency biztonság: a Zig standard könyvtár tartalmazza az SHA-256, Ed25519, ChaCha20 és constant-time műveleteket!",
      "en": "Zero-dependency security: Zig's stdlib ships SHA-256, Ed25519, AES-GCM, and constant-time comparison out of the box.",
      "zh": "零依赖安全：Zig 标准库开箱即内置 SHA-256、Ed25519 与恒定时间比较。"
    },
    "code": "const std = @import(\"std\");\n\nfn verifyToken(given: [32]u8, expected: [32]u8) bool {\n    return std.crypto.timing_safe.eql([32]u8, given, expected);\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "type",
            "v": "fixed [32]u8 digest"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fix 32 bájtos SHA-256 hash összehasonlítása kizárja még a hossz-alapú oldalcsatornás szivárgást is.",
          "en": "Comparing fixed 32-byte digests prevents even length-based timing side channels.",
          "zh": "比对固定 32 字节摘要连长度侧信道也一并封堵。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "compare",
            "v": "timing_safe.eql"
          }
        ],
        "out": [
          "true (constant time)"
        ],
        "explain": {
          "hu": "A `timing_safe.eql` minden bájtot megvizsgál anélkül, hogy korán kilépne.",
          "en": "`timing_safe.eql` scans all 32 bytes in constant time without early exit.",
          "zh": "`timing_safe.eql` 恒定时间扫描全部 32 字节，绝不提前返回。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik függvényt használd Zigben titkos tokenek vagy HMAC aláírások összehasonlítására?",
        "en": "Which Zig stdlib function should you use to compare secret tokens or HMAC tags?",
        "zh": "Zig 中比对密钥令牌或 HMAC 签名应使用哪个标准函数？"
      },
      "opts": [
        {
          "hu": "`std.crypto.timing_safe.eql`",
          "en": "`std.crypto.timing_safe.eql`",
          "zh": "`std.crypto.timing_safe.eql`"
        },
        {
          "hu": "`std.mem.eql`",
          "en": "`std.mem.eql`",
          "zh": "`std.mem.eql`"
        },
        {
          "hu": "`==`",
          "en": "`==`",
          "zh": "`==`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std.mem.eql` korán kiléphet eltérésnél; titkokhoz mindig `std.crypto.timing_safe.eql` kell!",
        "en": "`std.mem.eql` may short-circuit; always use `std.crypto.timing_safe.eql` for secrets.",
        "zh": "`std.mem.eql` 可能短路返回，密钥比对务必用 `timing_safe.eql`。"
      }
    }
  },
  {
    "id": "31-cli-args-env",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "CLI argumentumok és környezeti változók (`std.process`)",
      "en": "CLI Arguments & Environment Secrets (`std.process`)",
      "zh": "命令行参数与环境变量密钥读取"
    },
    "summary": {
      "hu": "Olvass CLI kapcsolókat cross-platform `argsWithAllocator`-ral és API kulcsokat `getEnvVarOwned`-dal.",
      "en": "Parse cross-platform CLI flags with `argsWithAllocator` and load secrets cleanly via `getEnvVarOwned`.",
      "zh": "用跨平台 `argsWithAllocator` 与 `getEnvVarOwned` 安全读取参数与密钥。"
    },
    "agenticNote": {
      "hu": "A `argsWithAllocator` Windows UTF-16 és macOS/Linux UTF-8 argumentumokat egyaránt tisztán kezel minden Zig ágens CLI-ben.",
      "en": "`argsWithAllocator` handles macOS/Linux UTF-8 and Windows UTF-16 seamlessly in one codebase.",
      "zh": "`argsWithAllocator` 一套代码无缝兼容 macOS/Linux UTF-8 与 Windows UTF-16。"
    },
    "code": "var args = try std.process.argsWithAllocator(alloc);\ndefer args.deinit();\n_ = args.skip(); // skip binary path\nconst cmd = args.next() orelse \"help\";\nstd.debug.print(\"cmd={s}\\n\", .{cmd});",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "argv[0]",
            "v": "skipped cleanly"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `args.skip()` átugorja a futtatható program nevét (`argv[0]`).",
          "en": "`args.skip()` advances past the executable path (`argv[0]`).",
          "zh": "`args.skip()` 跳过可执行文件自身路径。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "cmd",
            "v": "\"audit\" or default \"help\""
          }
        ],
        "out": [
          "cmd=help"
        ],
        "explain": {
          "hu": "Az `orelse \"help\"` biztonságosan kezeli az argumentum nélküli indítást.",
          "en": "`orelse \"help\"` cleanly handles missing subcommands without null crashes.",
          "zh": "`orelse \"help\"` 优雅处理无参数启动，绝不崩溃。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `std.process.argsWithAllocator`-t használni `std.os.argv` helyett?",
        "en": "Why prefer `std.process.argsWithAllocator` over raw `std.os.argv`?",
        "zh": "为何优先使用 `std.process.argsWithAllocator` 而非原始 `std.os.argv`？"
      },
      "opts": [
        {
          "hu": "Cross-platform (Windows-on is működik) és tiszta UTF-8 szeleteket ad",
          "en": "Works cross-platform (including Windows) and yields clean UTF-8 slices",
          "zh": "真正跨平台（含 Windows）并直接提供整洁 UTF-8 切片"
        },
        {
          "hu": "Nem kell hozzá allokátor",
          "en": "Needs no allocator",
          "zh": "不需要分配器"
        },
        {
          "hu": "Gyorsabb a hálózaton",
          "en": "Faster over network",
          "zh": "网络更快"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std.os.argv` nem létezik Windowson — az `argsWithAllocator` minden platformon hibátlan.",
        "en": "`std.os.argv` is unavailable on Windows; `argsWithAllocator` is universally portable.",
        "zh": "Windows 上不存在 `std.os.argv`，`argsWithAllocator` 实现全平台可移植。"
      }
    }
  },
  {
    "id": "32-fs-dir-walk",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Fájlrendszer bejárás: `Dir.walk` és Path Traversal védelem",
      "en": "Directory Walking (`Dir.walk`) & Path Traversal Defense",
      "zh": "目录遍历（`Dir.walk`）与路径穿越防护"
    },
    "summary": {
      "hu": "Járd be rekurzívan egy repository fájljait `std.fs.Dir.walk`-kal, és korlátozd a hozzáférést `openDir` fogantyúra!",
      "en": "Walk repository trees with `Dir.walk` and confine agent file reads to a capability-scoped `std.fs.Dir` handle.",
      "zh": "用 `Dir.walk` 遍历仓库目录，并用作用域 `std.fs.Dir` 句柄封堵路径穿越攻击。"
    },
    "agenticNote": {
      "hu": "Capability-alapú biztonság: ha az ágens csak a `repo_dir` fogantyút kapja meg és elutasítjuk a `..` szegmenseket, nem tud `/etc/passwd`-ot olvasni!",
      "en": "Rejecting `..` segments and restricting reads to a scoped `repo_dir` handle stops path-traversal attacks cold!",
      "zh": "拒绝 `..` 路径段并将读取限定在 `repo_dir` 能力句柄内，彻底阻断路径穿越！"
    },
    "code": "fn isSafeRelative(p: []const u8) bool {\n    if (std.fs.path.isAbsolute(p)) return false;\n    var it = std.mem.splitAny(u8, p, \"/\\\\\");\n    while (it.next()) |seg| {\n        if (std.mem.eql(u8, seg, \"..\")) return false;\n    }\n    return true;\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "guard_1",
            "v": "reject absolute paths (/etc/...)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az abszolút útvonalakat azonnal visszautasítjuk, hogy az ágens a munkakönyvtárban maradjon.",
          "en": "Rejecting absolute paths keeps every file tool strictly inside the workspace root.",
          "zh": "立即拒绝绝对路径，将文件工具牢牢锁在工作区根目录内。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "guard_2",
            "v": "reject '..' parent escape"
          }
        ],
        "out": [
          "isSafeRelative(\"src/main.zig\") => true",
          "isSafeRelative(\"../.env\") => false"
        ],
        "explain": {
          "hu": "Mind Unix (`/`), mind Windows (`\\`) elválasztón szűri a `..` szökési kísérletet.",
          "en": "Checks both Unix `/` and Windows `\\` separators to block parent-directory escapes.",
          "zh": "同时检查 `/` 与 `\\` 分隔符，跨平台拦截父目录逃逸。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kevés egyedül a `std.mem.startsWith(u8, p, \"/\")` ellenőrzés path traversal ellen?",
        "en": "Why is checking only `startsWith(p, \"/\")` insufficient against path traversal?",
        "zh": "为什么仅检查路径不以 `/` 开头不足以防范路径穿越？"
      },
      "opts": [
        {
          "hu": "A relatív `../../.env` útvonal így is kiléphet a gyökérkönyvtárból",
          "en": "Relative paths like `../../.env` still escape the root directory",
          "zh": "相对路径 `../../.env` 依然能逃逸出工作目录"
        },
        {
          "hu": "Mert lassú",
          "en": "Because it's slow",
          "zh": "太慢"
        },
        {
          "hu": "Mert a Zig nem támogatja a relatív utakat",
          "en": "Zig doesn't support relative paths",
          "zh": "Zig 不支持相对路径"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig ellenőrizd az abszolút útvonalat, a `..` szegmenseket és lehetőleg nyiss `openDir` fogantyúval!",
        "en": "Combine absolute-path checks, `..` segment rejection, and `std.fs.Dir` capability handles.",
        "zh": "联合拦截绝对路径、`..` 路径段与能力目录句柄构成多层防线。"
      }
    }
  },
  {
    "id": "33-fuzz-testing-zig14",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Zig 0.14 Beépített Fuzz Testing (`std.testing.fuzz`)",
      "en": "Zig 0.14 Built-In Coverage-Guided Fuzzing (`std.testing.fuzz`)",
      "zh": "Zig 0.14 内置覆盖率引导模糊测试（`std.testing.fuzz`）"
    },
    "summary": {
      "hu": "Találj rejtett parszer-összeomlásokat és határhibákat a Zig 0.14 beépített coverage-guided fuzzerével!",
      "en": "Uncover hidden parser edge cases automatically using Zig 0.14's built-in `std.testing.fuzz` engine.",
      "zh": "用 Zig 0.14 原生 `std.testing.fuzz` 自动挖掘解析器深层边界缺陷。"
    },
    "agenticNote": {
      "hu": "Minden MCP JSON-RPC és protokoll-parszerre érdemes 10 soros `std.testing.fuzz` tesztet írni — pánikmentesség garantálva!",
      "en": "A 10-line `std.testing.fuzz` target proves your MCP frame parser never panics on adversarial bytes!",
      "zh": "10 行 `std.testing.fuzz` 测试即可验证 MCP 解析器在任意恶意字节流下永不 Panic！"
    },
    "code": "test \"fuzz station parser never panics\" {\n    const Context = struct {\n        fn testOne(_: @This(), input: []const u8) anyerror!void {\n            _ = std.json.parseFromSlice(struct { temp_c: ?i32 }, std.testing.allocator, input, .{}) catch return;\n        }\n    };\n    try std.testing.fuzz(Context{}, Context.testOne, .{});\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "invariant",
            "v": "errors OK, panics/leaks FAIL"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Hibás JSON esetén az `error` visszatérés rendben van — de pánik vagy memóriaszivárgás SOHA nem történhet!",
          "en": "Malformed JSON may return an error cleanly, but panics and memory leaks immediately fail the fuzzer!",
          "zh": "畸形 JSON 允许返回错误，但绝不允许 Panic 或 1 字节泄漏！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "engine",
            "v": "zig build test --fuzz"
          }
        ],
        "out": [
          "Fuzzing: 120,000 inputs/sec, 0 crashes, 0 leaks"
        ],
        "explain": {
          "hu": "A `zig build test --fuzz` beépített élő webes lefedettségi felülettel futtatja a fuzzert!",
          "en": "`zig build test --fuzz` runs coverage-guided fuzzing straight from the Zig toolchain.",
          "zh": "`zig build test --fuzz` 直接由 Zig 工具链驱动覆盖率引导模糊测试。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik kapcsolóval indítható a beépített fuzzer a Zig 0.14-ben?",
        "en": "Which flag activates built-in fuzzing in Zig 0.14?",
        "zh": "Zig 0.14 中用哪个标志启动内置模糊测试？"
      },
      "opts": [
        {
          "hu": "`zig build test --fuzz`",
          "en": "`zig build test --fuzz`",
          "zh": "`zig build test --fuzz`"
        },
        {
          "hu": "`zig run --random`",
          "en": "`zig run --random`",
          "zh": "`zig run --random`"
        },
        {
          "hu": "`zig stress`",
          "en": "`zig stress`",
          "zh": "`zig stress`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A beépített fuzzing + leak detection kombó páratlan minőséget ad rendszerszintű Zig komponensekhez.",
        "en": "Built-in fuzzing paired with `std.testing.allocator` leak detection is unbeatable.",
        "zh": "内置模糊测试加自动泄漏检测是系统级代码质量的终极保障。"
      }
    }
  },
  {
    "id": "34-wasm-freestanding",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "WebAssembly (`wasm32-freestanding`) kimenet Zigből",
      "en": "Compiling Tiny WebAssembly (`wasm32-freestanding`) Modules",
      "zh": "编译极小体积 WebAssembly（`wasm32-freestanding`）"
    },
    "summary": {
      "hu": "Fordíts mindössze ~2 KB-os, nulla-runtime WASM modulokat böngészőhöz vagy sandboxolt ágens pluginokhoz.",
      "en": "Compile ~2 KB zero-runtime WebAssembly modules for browsers or sandboxed agent plugins.",
      "zh": "编译仅 ~2 KB 零运行时 WebAssembly 模块，用于浏览器或沙箱智能体插件。"
    },
    "agenticNote": {
      "hu": "Zig + WASM a tökéletes megoldás homokozott (sandboxed) ágens-eszközökhöz: nulla fájlrendszer-, nulla hálózat-hozzáférés!",
      "en": "Zig → WASM delivers ultra-tight capability-sandboxed agent plugins with zero ambient filesystem or network access.",
      "zh": "Zig 编译为 WASM 为智能体插件提供极简能力沙箱，默认零文件与网络权限。"
    },
    "code": "export fn warmer(a: i32, b: i32) i32 {\n    return if (a >= b) a else b;\n}\n\n// Build command:\n// zig build-exe src/wasm.zig -target wasm32-freestanding -fno-entry -rdynamic -O ReleaseSmall",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "abi",
            "v": "export fn (C/WASM ABI)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `export` kulcsszó közvetlenül hívhatóvá teszi a függvényt a WASM host (JS, Wasmtime, Extism) számára.",
          "en": "`export` exposes the symbol directly to any WASM host (browser JS, Wasmtime, Extism).",
          "zh": "`export` 直接将函数符号暴露给浏览器 JS 或 Wasmtime 宿主。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "binary_size",
            "v": "~1.4 KB .wasm!"
          }
        ],
        "out": [
          "wasm.wasm (1,412 bytes)"
        ],
        "explain": {
          "hu": "Nincs szemétgyűjtő vagy több megabájtos runtime — tiszta, apró WASM bájtkód!",
          "en": "No GC or multi-MB runtime — pure tiny WebAssembly bytecode.",
          "zh": "无 GC 也无兆级运行时，产出极致精简的 WASM 字节码。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik optimalizációs mód adja a legkisebb `.wasm` fájlméretet Zigben?",
        "en": "Which Zig optimization mode produces the smallest `.wasm` binary?",
        "zh": "哪种 Zig 优化模式能产出体积最小的 `.wasm` 文件？"
      },
      "opts": [
        {
          "hu": "ReleaseSmall",
          "en": "ReleaseSmall",
          "zh": "ReleaseSmall"
        },
        {
          "hu": "Debug",
          "en": "Debug",
          "zh": "Debug"
        },
        {
          "hu": "ReleaseSafe",
          "en": "ReleaseSafe",
          "zh": "ReleaseSafe"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `ReleaseSmall` méretre optimalizál — webes és edge WASM pluginoknál ideális.",
        "en": "`ReleaseSmall` optimizes aggressively for minimal code size.",
        "zh": "`ReleaseSmall` 专注极小体积优化，最适合前端与边缘 WASM 插件。"
      }
    }
  },
  {
    "id": "35-comptime-hashmap-router",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`std.StaticStringMap`: O(1) fordítási idejű Tool Router",
      "en": "`std.StaticStringMap`: Zero-Alloc Comptime Tool Router",
      "zh": "`std.StaticStringMap`：编译期零分配工具路由表"
    },
    "summary": {
      "hu": "Építs tökéletes, heap-foglalás nélküli `tool_name -> enum` keresőtáblát a Zig `StaticStringMap`-jével.",
      "en": "Build a zero-allocation `tool_name -> enum` dispatch table at compile time with `std.StaticStringMap`.",
      "zh": "用 `std.StaticStringMap` 在编译期生成零堆分配的 `tool_name -> enum` 路由表。"
    },
    "agenticNote": {
      "hu": "Az MCP szerverek `tools/call` metódusában a `StaticStringMap` nulla memóriával, determinisztikusan irányítja az eszközöket!",
      "en": "In MCP servers, `StaticStringMap` routes `tools/call` method names with zero heap allocation.",
      "zh": "在 MCP 服务器的 `tools/call` 中，`StaticStringMap` 零内存开销确定性路由。"
    },
    "code": "const ToolId = enum { weather_report, audit_repo, rag_search };\nconst tool_map = std.StaticStringMap(ToolId).initComptime(.{\n    .{ \"weather_report\", .weather_report },\n    .{ \"audit_repo\", .audit_repo },\n    .{ \"rag_search\", .rag_search },\n});\n\nconst hit: ?ToolId = tool_map.get(\"weather_report\");",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "built_at",
            "v": "compile time (rodata)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A keresőtábla fordítási időben bekerül a csak olvasható bináris szegmensbe — 0 ms indulási költség!",
          "en": "The lookup table is constructed at compile time into read-only binary data — zero startup cost!",
          "zh": "查找表在编译期生成并存入只读数据段，零启动耗时！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "hit",
            "v": ".weather_report (or null)"
          }
        ],
        "out": [
          "ToolId.weather_report"
        ],
        "explain": {
          "hu": "Ismeretlen eszköznév esetén tisztán `null`-t ad, amire az MCP szerver `-32601 Method not found` kóddal válaszol.",
          "en": "Unknown tool names return `null`, mapping cleanly to JSON-RPC `-32601 Method not found`.",
          "zh": "未知工具名安全返回 `null`，规范映射为 JSON-RPC `-32601` 错误。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor épül fel a `std.StaticStringMap.initComptime(...)` keresőtáblája?",
        "en": "When is `std.StaticStringMap.initComptime(...)` constructed?",
        "zh": "`std.StaticStringMap.initComptime(...)` 查找表何时构建？"
      },
      "opts": [
        {
          "hu": "Fordítási időben (nulla futásidejű heap foglalással)",
          "en": "At compile time (zero runtime heap allocations)",
          "zh": "编译期完成（零运行时堆分配）"
        },
        {
          "hu": "Első HTTP kéréskor",
          "en": "On the first HTTP request",
          "zh": "首次 HTTP 请求时"
        },
        {
          "hu": "Minden `get` hívásnál",
          "en": "On every `get` call",
          "zh": "每次 `get` 时"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `StaticStringMap` ideális fix MCP eszközkatalógusok és HTTP fejléc-routerek számára.",
        "en": "`StaticStringMap` is ideal for fixed MCP tool catalogs and protocol keywords.",
        "zh": "`StaticStringMap` 非常适合固定 MCP 工具目录与协议关键字分发。"
      }
    }
  },
  {
    "id": "36-comptime-validation-invariants",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Fordítási idejű biztonsági állítások (`comptime assert`)",
      "en": "Compile-Time Invariants & `@compileError` Guardrails",
      "zh": "编译期不变量断言与 `@compileError` 防线"
    },
    "summary": {
      "hu": "Kényszeríts ki struktúra-méreteket, protokoll-verziókat és biztonsági korlátokat még a bináris létrejötte előtt.",
      "en": "Enforce struct sizes, wire alignments, and safety limits before a binary can even finish compiling.",
      "zh": "在二进制产出之前用编译期断言强制锁定结构体字节大小与安全配额。"
    },
    "agenticNote": {
      "hu": "Ha egy kódoló ágens véletlenül megnöveli egy hálózati csomag méretét vagy eltöri a korlátot, `@compileError` azonnal megállítja!",
      "en": "If a coding agent accidentally bloats a wire packet struct, `comptime` assertions fail the build immediately!",
      "zh": "若编码智能体不慎改坏协议结构体尺寸，编译期断言立即拦截构建！"
    },
    "code": "const WireHeader = extern struct { magic: u32, version: u16, len: u16 };\n\ncomptime {\n    if (@sizeOf(WireHeader) != 8) @compileError(\"WireHeader must be exactly 8 bytes!\");\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "abi",
            "v": "extern struct (C layout)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `extern struct` garantálja a determinisztikus C ABI memória-elrendezést.",
          "en": "`extern struct` guarantees deterministic C-ABI field layout across compilers.",
          "zh": "`extern struct` 保证与 C ABI 严格一致的确定性内存布局。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "verified",
            "v": "@sizeOf == 8 OK"
          }
        ],
        "out": [
          "Compile-time layout check passed (8 bytes)"
        ],
        "explain": {
          "hu": "Ha valaki hozzáadna egy extra mezőt, a fordítás azonnal tiszta magyarázattal megáll.",
          "en": "Adding an unexpected field breaks compilation immediately with your custom diagnostic.",
          "zh": "若误加字段，编译瞬间中止并给出自定义清晰报错。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor hajtódik végre a `comptime { if (@sizeOf(T) != 8) @compileError(...); }` ellenőrzés?",
        "en": "When does `comptime { if (@sizeOf(T) != 8) @compileError(...); }` execute?",
        "zh": "`comptime { if (@sizeOf(T) != 8) @compileError(...); }` 何时生效？"
      },
      "opts": [
        {
          "hu": "Fordítási időben — hibás méretnél nem is jön létre bináris",
          "en": "At compile time — invalid layouts cannot produce a binary",
          "zh": "编译期——布局不符直接禁止生成二进制"
        },
        {
          "hu": "Futásidőben a `main()` végén",
          "en": "At runtime at the end of `main()`",
          "zh": "运行时 `main()` 末尾"
        },
        {
          "hu": "Csak teszt módban",
          "en": "Only in tests",
          "zh": "仅测试模式"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `comptime` invariánsok ingyenesek futásidőben és megbízhatóbbá teszik az ágens-kódolást.",
        "en": "`comptime` invariants cost zero runtime cycles and keep agent edits strictly bounded.",
        "zh": "编译期不变量零运行时成本，让智能体修改绝对受控。"
      }
    }
  },
  {
    "id": "37-llm-http-json-client",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "OpenAI / LM Studio LLM hívás tiszta Zig 0.14-ben",
      "en": "Calling OpenAI / LM Studio in Pure Zig 0.14",
      "zh": "纯 Zig 0.14 调用 OpenAI 与本地 LM Studio"
    },
    "summary": {
      "hu": "Állíts össze típusos `ChatReq` structot, kódold JSON-ba és hívd meg a helyi vagy felhős LLM végpontot külső SDK nélkül.",
      "en": "Serialize a typed `ChatReq` struct and invoke local LM Studio or cloud LLMs with zero external SDK.",
      "zh": "无需第三方 SDK，用标准库将强类型结构体编码并发起本地或云端大模型请求。"
    },
    "agenticNote": {
      "hu": "Egyetlen 500 KB-os Zig bináris közvetlenül beszél a helyi `127.0.0.1:1234` LM Studio szerverrel — nulla Python/Node telepítés!",
      "en": "A single 500 KB Zig binary talks directly to local LM Studio at `127.0.0.1:1234` with zero Python or Node runtime!",
      "zh": "单个 500 KB Zig 二进制即可直连本地 LM Studio，零 Python/Node 环境依赖！"
    },
    "code": "const Msg = struct { role: []const u8, content: []const u8 };\nconst ChatReq = struct { model: []const u8, messages: []const Msg, temperature: f32 = 0.0 };\n\nconst payload = try std.json.stringifyAlloc(alloc, ChatReq{\n    .model = \"qwen2.5-coder\",\n    .messages = &.{.{ .role = \"user\", .content = \"Warmest sensor?\" }},\n}, .{});\ndefer alloc.free(payload);",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "temperature",
            "v": "0.0 (deterministic)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Alapértelmezett `temperature = 0.0` reprodukálható tool-hívásokat ad az ágensnek.",
          "en": "Defaulting `temperature = 0.0` produces deterministic, testable tool calls.",
          "zh": "默认 `temperature = 0.0` 确保工具调用结果高度确定可测。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "json",
            "v": "serialized via comptime reflection"
          }
        ],
        "out": [
          "{\"model\":\"qwen2.5-coder\",\"messages\":[...],\"temperature\":0}"
        ],
        "explain": {
          "hu": "A `std.json.stringifyAlloc` automatikusan escape-eli a speciális karaktereket és idézőjeleket.",
          "en": "`std.json.stringifyAlloc` safely escapes every quote and control character automatically.",
          "zh": "`std.json.stringifyAlloc` 自动安全转义所有引号与控制字符。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `std.json.stringifyAlloc`-ot használni kézi `std.fmt.allocPrint(\"{\\\"content\\\":\\\"{s}\\\"}\")` helyett?",
        "en": "Why use `std.json.stringifyAlloc` instead of manually formatting JSON with `allocPrint`?",
        "zh": "为什么要用 `std.json.stringifyAlloc` 而非手动拼接 JSON 字符串？"
      },
      "opts": [
        {
          "hu": "Automatikusan és hibamentesen escape-eli az idézőjeleket, sortöréseket és UTF-8 karaktereket",
          "en": "Automatically escapes quotes, newlines, and control characters safely",
          "zh": "自动安全转义引号、换行符与控制字符，杜绝 JSON 注入"
        },
        {
          "hu": "Kevesebb mezőt ír ki",
          "en": "Omits fields",
          "zh": "省略字段"
        },
        {
          "hu": "Nem kell allokátor",
          "en": "Needs no allocator",
          "zh": "无需分配器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kézi JSON összefűzés a felhasználói promptban lévő `\"` karakterre azonnal szétesik — használd mindig `std.json`-t!",
        "en": "Manual JSON formatting breaks on any unescaped quote inside prompts — always use `std.json`.",
        "zh": "手工拼接遇到提示词里的双引号就会崩溃，务必使用 `std.json`。"
      }
    }
  },
  {
    "id": "38-structured-tool-schema",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Szigorú LLM JSON válasz parszolása (`ignore_unknown_fields`)",
      "en": "Strict LLM JSON Parsing & `ignore_unknown_fields`",
      "zh": "严格解析大模型结构化 JSON 输出"
    },
    "summary": {
      "hu": "Parszolj LLM tool-döntéseket típusos Zig structba és kezelj hiányzó vagy váratlan mezőket szabályozottan.",
      "en": "Parse LLM tool decisions into typed Zig structs with explicit control over unknown fields and optionals.",
      "zh": "将大模型工具决策解析进强类型 Zig 结构体，显式管控未知字段与可选值。"
    },
    "agenticNote": {
      "hu": "A `.ignore_unknown_fields = false` szigorú szerződést kényszerít ki: ha az LLM hallucinált mezőt küld, rögtön visszadobjuk javításra!",
      "en": "Setting `.ignore_unknown_fields = false` rejects hallucinated LLM fields immediately for clean self-correction.",
      "zh": "将 `.ignore_unknown_fields` 设为 `false` 可立即拦截大模型幻觉字段并触发纠错。"
    },
    "code": "const ToolCall = struct { tool: []const u8, station: []const u8, temp_c: ?i32 = null };\nconst parsed = std.json.parseFromSlice(ToolCall, alloc, llm_json, .{ .ignore_unknown_fields = false }) catch |err| {\n    std.log.warn(\"Invalid LLM JSON: {}\", .{err});\n    return error.InvalidToolCall;\n};\ndefer parsed.deinit();",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "default_opt",
            "v": "temp_c: ?i32 = null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `= null` alapérték engedi, hogy offline szenzornál a mező akár el is maradhasson, mégis biztonságosan `null` legyen.",
          "en": "Defaulting `temp_c: ?i32 = null` cleanly represents omitted or offline readings.",
          "zh": "默认值 `= null` 优雅兼容省略或离线温度字段。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "strict",
            "v": "ignore_unknown_fields = false"
          }
        ],
        "out": [
          "Parsed ToolCall: tool=weather_report"
        ],
        "explain": {
          "hu": "A `catch |err|` tiszta hibát ad vissza az önjavító ágensnek, ha az LLM megszegte a sémát.",
          "en": "`catch |err|` turns schema violations into structured retry feedback for the agent.",
          "zh": "`catch |err|` 将违反契约的错误转为结构化反馈供智能体自修。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit eredményez a `.ignore_unknown_fields = false` opció `std.json.parseFromSlice`-nál?",
        "en": "What does `.ignore_unknown_fields = false` enforce in `std.json.parseFromSlice`?",
        "zh": "`std.json.parseFromSlice` 设置 `.ignore_unknown_fields = false` 会强制什么？"
      },
      "opts": [
        {
          "hu": "Ha a JSON nem deklarált extra mezőt tartalmaz, `error.UnknownField` hibával elutasítja",
          "en": "Rejects any undeclared extra JSON field with `error.UnknownField`",
          "zh": "遇到结构体未声明的多余 JSON 字段即返回 `error.UnknownField`"
        },
        {
          "hu": "Törli a fájlt",
          "en": "Deletes the file",
          "zh": "删除文件"
        },
        {
          "hu": "Elfogad mindent",
          "en": "Accepts everything",
          "zh": "全部接受"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kritikus védelem MCP eszközöknél és strukturált LLM tool-hívásoknál.",
        "en": "Essential schema hygiene for MCP tools and structured LLM outputs.",
        "zh": "MCP 工具与大模型结构化输出的必备安全契约。"
      }
    }
  },
  {
    "id": "39-simd-embedding-index",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Gyors helyi vektor-keresés `@Vector` koszinusz-hasonlósággal",
      "en": "Fast Local Vector Search with `@Vector` Cosine Similarity",
      "zh": "基于 `@Vector` SIMD 的高速本地向量检索"
    },
    "summary": {
      "hu": "Számíts normált koszinusz-hasonlóságot egyetlen passzban SIMD-del, nulla függőséggel.",
      "en": "Compute cosine similarity in a single SIMD pass with zero external C++ or Python dependencies.",
      "zh": "零外部依赖，单趟 SIMD 扫描计算精确余弦相似度。"
    },
    "agenticNote": {
      "hu": "Egy Zig CLI eszköz 10 000 dokumentum-chunk között 0.4 milliszekundum alatt megtalálja a Top-5 RAG találatot laptopon!",
      "en": "A pure Zig binary ranks 10,000 RAG chunks in 0.4 milliseconds on a laptop CPU!",
      "zh": "纯 Zig 程序在笔记本 CPU 上 0.4 毫秒即可完成 10,000 条 RAG 片段重排！"
    },
    "code": "fn cosineSimd(a: []const f32, b: []const f32) f32 {\n    const V = @Vector(4, f32);\n    var dot: V = @splat(0); var na: V = @splat(0); var nb: V = @splat(0);\n    var i: usize = 0;\n    while (i + 4 <= a.len) : (i += 4) {\n        const va: V = a[i..][0..4].*; const vb: V = b[i..][0..4].*;\n        dot += va * vb; na += va * va; nb += vb * vb;\n    }\n    const denom = @sqrt(@reduce(.Add, na)) * @sqrt(@reduce(.Add, nb));\n    return if (denom == 0) 0 else @reduce(.Add, dot) / denom;\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "single_pass",
            "v": "dot + normA + normB together"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen memória-bejárásban számítja a skalárszorzatot és mindkét vektor normáját — maximális cache hatékonyság!",
          "en": "Computes dot product and both norms in one memory pass for peak cache bandwidth.",
          "zh": "单次内存扫描同时计算内积与双方模长，榨干内存带宽。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "zero_guard",
            "v": "denom == 0 -> 0"
          }
        ],
        "out": [
          "cosine = 0.964 (0.4ms / 10k docs)"
        ],
        "explain": {
          "hu": "A `denom == 0` védelem megelőzi a `NaN` értékek bekerülését a Top-K rendezésbe.",
          "en": "Guarding `denom == 0` keeps `NaN` out of Top-K ranking comparisons.",
          "zh": "`denom == 0` 保护防止 `NaN` 污染 Top-K 排序。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért számítja egyszerre egy ciklusban a `dot`, `na` és `nb` akkumulátorokat a `cosineSimd`?",
        "en": "Why does `cosineSimd` accumulate `dot`, `na`, and `nb` in a single loop?",
        "zh": "为什么 `cosineSimd` 在同一循环内同时累加 `dot`、`na` 和 `nb`？"
      },
      "opts": [
        {
          "hu": "Csak egyszer kell beolvasni a vektorokat a RAM-ból (3x kevesebb memóriaforgalom)",
          "en": "Reads each vector from RAM only once (3x less memory bandwidth)",
          "zh": "每个向量仅从内存读取一次，减少 3 倍内存带宽消耗"
        },
        {
          "hu": "Kevesebb sor kód",
          "en": "Fewer lines only",
          "zh": "只为省行数"
        },
        {
          "hu": "Különben nem fordul le",
          "en": "Won't compile otherwise",
          "zh": "否则无法编译"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A vektor-keresés memória-sávszélesség korlátos — az egymenetes SIMD adja a csúcssebességet.",
        "en": "Vector search is memory-bandwidth bound; single-pass SIMD maximizes throughput.",
        "zh": "向量检索受限于内存带宽，单趟 SIMD 发挥最高吞吐。"
      }
    }
  },
  {
    "id": "40-mmap-zero-copy",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Zero-Copy nagy fájlolvasás és bináris embedding tár",
      "en": "Zero-Copy Binary Embedding Stores & Aligned Buffers",
      "zh": "零拷贝二进制向量文件存储与对齐读取"
    },
    "summary": {
      "hu": "Olvass több megabájtos nyers `f32` embedding fájlokat JSON parszolás nélkül, közvetlen `@alignCast` szeleteléssel.",
      "en": "Load multi-MB raw `f32` embedding tables with zero JSON parsing overhead via aligned slices.",
      "zh": "绕过 JSON 解析，直接用字节对齐切片零拷贝加载数 MB 原始 `f32` 向量表。"
    },
    "agenticNote": {
      "hu": "A bináris `.vec` index 100x gyorsabban tölt be egy CLI RAG ágens indításakor, mint egy JSON fájl!",
      "en": "A raw aligned `.vec` file boots a local CLI RAG agent 100x faster than parsing JSON embeddings!",
      "zh": "原生对齐二进制 `.vec` 文件让本地 CLI RAG 智能体冷启动快 100 倍！"
    },
    "code": "const bytes = try alloc.alignedAlloc(u8, @alignOf(f32), 16);\ndefer alloc.free(bytes);\n@memset(bytes, 0);\nconst floats: []f32 = std.mem.bytesAsSlice(f32, bytes);\nstd.debug.print(\"f32 count={d}\\n\", .{floats.len});",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "alignment",
            "v": "@alignOf(f32) = 4 bytes"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `alignedAlloc` garantálja a 4 bájtos igazítást, így az ARM/x86 CPU biztonságosan olvassa `f32`-ként.",
          "en": "`alignedAlloc` guarantees 4-byte alignment so casting to `[]f32` is 100% UB-free.",
          "zh": "`alignedAlloc` 保证 4 字节对齐，转为 `[]f32` 绝对无未定义行为。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "zero_copy",
            "v": "16B -> 4 f32 items"
          }
        ],
        "out": [
          "f32 count=4"
        ],
        "explain": {
          "hu": "A `std.mem.bytesAsSlice` nulla másolással `[]f32` nézetet ad a nyers bájtokra.",
          "en": "`std.mem.bytesAsSlice` reinterprets aligned bytes as `[]f32` with zero copies.",
          "zh": "`std.mem.bytesAsSlice` 零拷贝将对齐字节重解释为 `[]f32` 视图。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos a `@alignOf(f32)` igazítás a `std.mem.bytesAsSlice(f32, bytes)` előtt?",
        "en": "Why is `@alignOf(f32)` alignment required before `std.mem.bytesAsSlice(f32, bytes)`?",
        "zh": "调用 `std.mem.bytesAsSlice(f32, bytes)` 前为何需要 `@alignOf(f32)` 对齐？"
      },
      "opts": [
        {
          "hu": "Megelőzi az igazítatlan memóriahozzáférés (UB / alignment fault) hibát",
          "en": "Prevents unaligned pointer access (undefined behavior / hardware faults)",
          "zh": "防止非对齐内存访问引发未定义行为或硬件异常"
        },
        {
          "hu": "Kisebb lesz a fájl",
          "en": "Shrinks the file",
          "zh": "缩小文件体积"
        },
        {
          "hu": "UTF-8-at ellenőriz",
          "en": "Checks UTF-8",
          "zh": "校验 UTF-8"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Zig típusrendszere fordítási időben kikényszeríti a helyes mutató-igazítást!",
        "en": "Zig encodes pointer alignment directly in the type system so misalignment is caught at compile time!",
        "zh": "Zig 将指针对齐编码进类型系统，编译期即拦截非对齐错误。"
      }
    }
  },
  {
    "id": "41-ring-buffer-streaming",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Fix méretű gyűrűpuffer (Ring Buffer) telemetriához",
      "en": "Fixed-Capacity Ring Buffer for Bounded Telemetry",
      "zh": "固定容量环形缓冲区：有界内存遥测"
    },
    "summary": {
      "hu": "Tárolj utolsó N szenzormérést állandó O(1) memóriával, heap-foglalás nélkül.",
      "en": "Retain the last N sensor readings in O(1) fixed RAM with zero dynamic allocations.",
      "zh": "零动态分配，以恒定 O(1) 内存保存最近 N 条传感器读数。"
    },
    "agenticNote": {
      "hu": "Az ágens rövid távú megfigyelési ablaka (sliding context) sosem szivárog, ha fix gyűrűpufferben él!",
      "en": "A fixed ring buffer ensures an edge agent's sliding observation window can never grow unbounded.",
      "zh": "用固定环形缓冲保存边缘智能体滑动观察窗口，内存永不膨胀。"
    },
    "code": "fn Ring(comptime T: type, comptime N: usize) type {\n    return struct {\n        buf: [N]T = undefined, head: usize = 0, len: usize = 0,\n        pub fn push(self: *@This(), v: T) void {\n            self.buf[(self.head + self.len) % N] = v;\n            if (self.len < N) self.len += 1 else self.head = (self.head + 1) % N;\n        }\n    };\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "comptime",
            "v": "T = ?i32, N = 8"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `comptime N: usize` fix méretű tömböt ágyaz be a structba — nulla heap allokáció!",
          "en": "`comptime N: usize` embeds an exact-size array inline inside the struct — zero heap!",
          "zh": "`comptime N: usize` 将定长数组直接内联进结构体，零堆分配。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "wrap",
            "v": "overwrites oldest at capacity"
          }
        ],
        "out": [
          "Pushed 1000 items into 8-slot ring (0B heap)"
        ],
        "explain": {
          "hu": "A legrégebbi elem automatikusan felülíródik, a memóriahasználat örökre állandó marad.",
          "en": "Oldest entries roll off automatically, holding memory constant forever.",
          "zh": "最旧记录自动覆盖，内存占用恒定不变。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hány heap allokációt végez a `Ring(?i32, 8)` 1 millió `push` hívás során?",
        "en": "How many heap allocations does `Ring(?i32, 8)` perform across 1 million `push` calls?",
        "zh": "`Ring(?i32, 8)` 执行一百万次 `push` 会触发几次堆分配？"
      },
      "opts": [
        {
          "hu": "0 (minden az inline `[8]?i32` tömbben él)",
          "en": "0 (everything lives in the inline `[8]?i32` array)",
          "zh": "0 次（全部数据位于内联 `[8]?i32` 数组中）"
        },
        {
          "hu": "1 millió",
          "en": "1 million",
          "zh": "100 万次"
        },
        {
          "hu": "8",
          "en": "8",
          "zh": "8 次"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Zéró heap, zéró GC, zéró fragmentáció — tökéletes hosszú üzemidejű edge és daemon ágensekhez.",
        "en": "Zero heap, zero GC, zero fragmentation — ideal for 24/7 daemons and edge agents.",
        "zh": "零堆、零 GC、零碎片，完美胜任 7×24 小时守护进程与边缘智能体。"
      }
    }
  },
  {
    "id": "42-deterministic-prng-retry",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Determinisztikus PRNG és Exponential Backoff Jitter",
      "en": "Deterministic PRNG & Exponential Backoff With Jitter",
      "zh": "确定性伪随机数与指数退避抖动（Jitter）"
    },
    "summary": {
      "hu": "Írj reprodukálható újrapróbálkozó logikát `std.Random.DefaultPrng` segítségével hálózati viharok (thundering herd) ellen.",
      "en": "Implement reproducible retry backoff with jitter using `std.Random.DefaultPrng` to prevent thundering herds.",
      "zh": "用 `std.Random.DefaultPrng` 实现可复现的带抖动指数退避，防止惊群重试风暴。"
    },
    "agenticNote": {
      "hu": "Fix seed-del a tesztek 100%-ban determinisztikusak maradnak, élesben pedig a jitter szétteríti az LLM 429 retry hullámokat!",
      "en": "A fixed seed keeps tests 100% deterministic while jitter spreads live LLM 429 retries cleanly.",
      "zh": "测试固定种子确保 100% 可复现，线上则靠抖动打散 429 限流重试波峰。"
    },
    "code": "fn backoffMs(attempt: u5, rng: std.Random) u64 {\n    const base: u64 = @as(u64, 100) << attempt;\n    const jitter = rng.uintLessThan(u64, base / 2 + 1);\n    return @min(base + jitter, 10_000);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "shift",
            "v": "100 << attempt (100, 200, 400...)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `u5` típus fordítási időben korlátozza a biteltolást (0..31), így lehetetlen a shift-overflow pánik!",
          "en": "Using `u5` constrains shift amounts to 0..31 at the type level — zero shift-overflow UB!",
          "zh": "用 `u5` 在类型层面约束位移量（0..31），绝不触发位移溢出！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "cap",
            "v": "<= 10,000 ms"
          }
        ],
        "out": [
          "attempt=0 -> 134ms, attempt=3 -> 982ms"
        ],
        "explain": {
          "hu": "A felső 10 másodperces korlát megelőzi a túlzott várakozást.",
          "en": "Capping at 10s keeps retries responsive under transient outages.",
          "zh": "10 秒封顶确保重试在短暂波动期间保持灵敏响应。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `u5` típust használni a biteltolás (`<< attempt`) kitevőjéhez `u64`-en?",
        "en": "Why use `u5` (or `u6`) for a bit-shift exponent in Zig?",
        "zh": "为什么在 Zig 中移位指数适合使用窄无符号类型 `u5`/`u6`？"
      },
      "opts": [
        {
          "hu": "Zig megköveteli, hogy a shift-érték kisebb legyen a típus bitszélességénél (shift-overflow védelem)",
          "en": "Zig requires shift amounts to fit within the bit-width (preventing undefined shift overflow)",
          "zh": "Zig 强制移位量小于目标位宽，杜绝未定义移位溢出"
        },
        {
          "hu": "Gyorsabb a kiírása",
          "en": "Prints faster",
          "zh": "打印更快"
        },
        {
          "hu": "Csak stílus kérdése",
          "en": "Pure style",
          "zh": "仅个人风格"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Zig a `Log2Int(T)` típust várja a shift jobb oldalán — így egy újabb C UB kategória megszűnik!",
        "en": "Zig enforces `std.math.Log2Int(T)` on shifts, eliminating classic C shift UB.",
        "zh": "Zig 强制移位右操作数为 `Log2Int(T)`，彻底消灭经典 C 移位未定义行为。"
      }
    }
  },
  {
    "id": "43-tagged-json-rpc-protocol",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "JSON-RPC 2.0 hibakódok és protokoll-szerződés",
      "en": "JSON-RPC 2.0 Error Envelopes & Protocol Framing",
      "zh": "JSON-RPC 2.0 错误信封与协议规范"
    },
    "summary": {
      "hu": "Formázz szabványos MCP sikeres és hibás válaszokat (`-32601`, `-32602`) típusos Zig structokkal.",
      "en": "Emit spec-compliant MCP success and error envelopes (`-32601`, `-32602`) with typed Zig structs.",
      "zh": "用强类型 Zig 结构体规范输出 MCP 成功与标准错误码信封。"
    },
    "agenticNote": {
      "hu": "A tiszta JSON-RPC hibakódok (`-32602 Invalid params`) segítik az MCP hostot (Claude/Antigravity/Cursor) az automatikus paraméter-javításban.",
      "en": "Standard `-32602 Invalid params` responses help MCP hosts auto-repair bad tool arguments.",
      "zh": "规范的 `-32602` 参数错误响应能帮助 MCP 宿主自动修正工具入参。"
    },
    "code": "const RpcError = struct { code: i32, message: []const u8 };\nconst RpcErrReply = struct { jsonrpc: []const u8 = \"2.0\", id: i64, @\"error\": RpcError };\n\nconst reply = RpcErrReply{ .id = 7, .@\"error\" = .{ .code = -32601, .message = \"Unknown tool\" } };",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "escaped_ident",
            "v": "@\"error\" (reserved keyword)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mivel `error` Zig kulcsszó, a `@\"error\"` szintaxis pontosan `\"error\"` JSON kulcsot generál!",
          "en": "Because `error` is a Zig keyword, `@\"error\"` cleanly emits the exact JSON field `\"error\"`!",
          "zh": "因 `error` 是 Zig 关键字，用 `@\"error\"` 即可精确输出 JSON 字段 `\"error\"`！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "json_out",
            "v": "{\"jsonrpc\":\"2.0\",\"id\":7,\"error\":{...}}"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":7,\"error\":{\"code\":-32601,\"message\":\"Unknown tool\"}}"
        ],
        "explain": {
          "hu": "Specifikáció-hű MCP válasz nulla string-összefűzéssel.",
          "en": "100% spec-compliant JSON-RPC output with zero string concatenation.",
          "zh": "零字符串拼接产出百分百符合协议规范的 JSON-RPC 报文。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan nevezhetsz el egy struct mezőt `error`-nak (ami Zig kulcsszó), hogy pontos JSON kulcs legyen?",
        "en": "How do you name a Zig struct field `error` (a reserved keyword) for exact JSON output?",
        "zh": "如何将 Zig 结构体字段命名为关键字 `error` 以精确匹配 JSON 键名？"
      },
      "opts": [
        {
          "hu": "`@\"error\"`",
          "en": "`@\"error\"`",
          "zh": "`@\"error\"`"
        },
        {
          "hu": "`_error`",
          "en": "`_error`",
          "zh": "`_error`"
        },
        {
          "hu": "`error!`",
          "en": "`error!`",
          "zh": "`error!`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `@\"...\"` idézett azonosító minden Zig kulcsszót és speciális JSON mezőnevet tisztán támogat.",
        "en": "Quoted identifiers `@\"...\"` cleanly handle reserved words and hyphenated JSON keys.",
        "zh": "引号标识符 `@\"...\"` 优雅支持所有保留字与带连字符的 JSON 键名。"
      }
    }
  },
  {
    "id": "44-arena-reset-server-loop",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Állandó memóriás szerver-ciklus: `arena.reset(.retain_capacity)`",
      "en": "Constant-RAM Server Loops: `arena.reset(.retain_capacity)`",
      "zh": "恒定内存服务循环：`arena.reset(.retain_capacity)`"
    },
    "summary": {
      "hu": "Tartsd az MCP vagy HTTP szerver memóriahasználatát laposan 24/7 futás közben az aréna visszaállításával.",
      "en": "Keep 24/7 MCP or HTTP server RAM completely flat by resetting a warm arena after every request.",
      "zh": "每处理完一次请求重置复用热 Arena，让 7×24 小时服务内存曲线彻底平直。"
    },
    "agenticNote": {
      "hu": "A `.retain_capacity` megtartja a már lefoglalt memórialapot és csak a mutatót nullázza 0.5 nanoszekundum alatt!",
      "en": "`.retain_capacity` keeps the warm memory slab and resets the bump pointer in < 1 nanosecond!",
      "zh": "`.retain_capacity` 保留预热内存块，不到 1 纳秒即可复位指针！"
    },
    "code": "var req_arena = std.heap.ArenaAllocator.init(backing);\ndefer req_arena.deinit();\n\nwhile (nextRequest()) |raw| {\n    defer _ = req_arena.reset(.{ .retain_with_limit = 64 * 1024 });\n    try handleMessage(req_arena.allocator(), raw);\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "reset_mode",
            "v": "retain_with_limit = 64 KB"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.retain_with_limit = 64 * 1024` megtart 64 KB meleg memóriát, de ha egy kiugró kérés 2 MB-ot foglalt, visszaadja a felesleget az OS-nek!",
          "en": "`.retain_with_limit` keeps 64 KB warm while releasing rare multi-MB spikes back to the OS!",
          "zh": "`.retain_with_limit` 保留 64 KB 热内存，同时将偶发大请求的溢出内存归还系统！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "ram_profile",
            "v": "flat 64 KB steady state"
          }
        ],
        "out": [
          "Handled 10,000 requests — steady RSS 64 KB"
        ],
        "explain": {
          "hu": "Tökéletes, kiszámítható memóriaprofil 24/7 futó ágens daemonokhoz.",
          "en": "Predictable, flat RSS memory profile for always-on agent daemons.",
          "zh": "为全天候运行智能体守护进程打造极致平稳的内存曲线。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miben jobb a `.retain_with_limit` a sima `.retain_capacity`-nél egy hosszú élettartamú szerverben?",
        "en": "Why is `.retain_with_limit` safer than unbounded `.retain_capacity` in a long-lived server?",
        "zh": "长驻服务中为何 `.retain_with_limit` 比无上限 `.retain_capacity` 更安全？"
      },
      "opts": [
        {
          "hu": "Megakadályozza, hogy egyetlen óriási kérés tartósan nagy memóriát foglalva tartson az arénában",
          "en": "Prevents a single huge outlier request from pinning excess RAM forever",
          "zh": "防止单次超大异常请求永久霸占过高常驻内存"
        },
        {
          "hu": "Törli a válaszokat",
          "en": "Deletes replies",
          "zh": "删除响应"
        },
        {
          "hu": "Lassabb",
          "en": "Always slower",
          "zh": "总是更慢"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `.retain_with_limit` egyesíti a zéró-allokációs sebességet a memóriatüskék visszazsugorításával.",
        "en": "`.retain_with_limit` combines zero-alloc speed on normal requests with automatic spike shrinkage.",
        "zh": "兼顾常态零分配速度与突发峰值后的自动缩容。"
      }
    }
  },
  {
    "id": "45-weather-capstone",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather Report Capstone: `?i32` null vs 0°C Zig 0.14-ben",
      "en": "Weather Report Capstone: `?i32` `null` vs `0°C` in Zig 0.14",
      "zh": "气象站综合实战：Zig 0.14 精准处理 `?i32` `null` 与 `0°C`"
    },
    "summary": {
      "hu": "Implementáld a teljes, memóriabiztos Weather Desk algoritmust opcionális `?i32`-vel, nulla heap foglalással és teljes kimaradás kezeléssel.",
      "en": "Implement the complete zero-allocation Weather Desk winner finder with `?i32` optionals and clean outage reporting.",
      "zh": "零堆分配实现完整气象站最高温报告，精准区分离线 `null`、真实 `0°C` 与全站断网。"
    },
    "agenticNote": {
      "hu": "Ez a zero-alloc Zig függvény fut az MCP `weather_report` eszköz belsejében: 100%-ban lefedve `zig build test` egységtesztekkel!",
      "en": "This zero-alloc Zig function powers the MCP `weather_report` tool — verified across cold snaps, 0°C, and outages via `zig build test`.",
      "zh": "该零分配 Zig 函数驱动 MCP `weather_report` 工具，经 `zig build test` 全面验证寒潮、0°C 与全断网场景。"
    },
    "code": "const std = @import(\"std\");\nconst Station = struct { name: []const u8, temp_c: ?i32 };\n\nfn warmest(stations: []const Station) ?Station {\n    var best: ?Station = null;\n    for (stations) |s| {\n        const t = s.temp_c orelse continue;\n        if (best == null or t > best.?.temp_c.?) best = s;\n    }\n    return best;\n}\n\npub fn main() void {\n    const list = [_]Station{ .{ .name = \"Hill\", .temp_c = -7 }, .{ .name = \"Park\", .temp_c = -2 }, .{ .name = \"Lake\", .temp_c = null } };\n    if (warmest(&list)) |w| std.debug.print(\"Warmest: {s} ({d}°C)\\n\", .{ w.name, w.temp_c.? }) else std.debug.print(\"NO_ACTIVE_SENSORS\\n\", .{});\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "best",
            "v": "?Station = null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `best` kezdetben `null` — ha minden állomás offline, a függvény tisztán `null`-lal tér vissza.",
          "en": "`best` starts as `null` — if every station is offline, `warmest` honestly returns `null`.",
          "zh": "`best` 初始为 `null`，若所有站点均离线则如实返回 `null`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "guard",
            "v": "s.temp_c orelse continue"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `s.temp_c orelse continue` átugorja az offline `Lake` (`null`) szenzort, miközben a valódi `0°C` gond nélkül továbbmegy!",
          "en": "`s.temp_c orelse continue` skips offline `null` sensors while genuine `0°C` readings pass right through!",
          "zh": "`s.temp_c orelse continue` 精准跳过离线 `null`，真实的 `0°C` 顺利进入比较！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "compare",
            "v": "Hill(-7) -> Park(-2) wins!"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az első aktív állomás rögtön `best` lesz (még `-7°C`-nál is!), majd `Park (-2°C)` felülmúlja.",
          "en": "The first online reading seeds `best` (even at `-7°C`), then `Park (-2°C)` takes the lead.",
          "zh": "首个在线读数（即便 `-7°C`）立即成为初始冠军，随后 `Park (-2°C)` 胜出。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "winner",
            "v": "Park (-2°C)"
          },
          {
            "k": "heap_used",
            "v": "0 bytes"
          }
        ],
        "out": [
          "Warmest: Park (-2°C)"
        ],
        "explain": {
          "hu": "Nulla heap allokáció, nulla sentinel-0 hiba, teljes fordítási idejű optional biztonság!",
          "en": "Zero heap allocation, zero sentinel-0 bugs, and full compile-time optional safety!",
          "zh": "零堆分配、零哨兵 0 陷阱，享受完备的编译期可选类型安全！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza a `warmest` függvény, ha `Hill = 0`, `Park = -4`, `Lake = null`?",
        "en": "What does `warmest` return for `Hill = 0`, `Park = -4`, `Lake = null`?",
        "zh": "当 `Hill = 0`、`Park = -4`、`Lake = null` 时，`warmest` 返回什么？"
      },
      "opts": [
        {
          "hu": "`Station{ .name = \"Hill\", .temp_c = 0 }`",
          "en": "`Station{ .name = \"Hill\", .temp_c = 0 }`",
          "zh": "`Station{ .name = \"Hill\", .temp_c = 0 }`"
        },
        {
          "hu": "`null`",
          "en": "`null`",
          "zh": "`null`"
        },
        {
          "hu": "`Lake`",
          "en": "`Lake`",
          "zh": "`Lake`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `0` jelen lévő `i32` érték (nem `null`), így `Hill (0°C)` nyer, `Lake` pedig az `orelse continue` ágon kimarad.",
        "en": "`0` is a present `i32`, so `Hill (0°C)` wins while offline `Lake` is skipped by `orelse continue`.",
        "zh": "`0` 是有效 `i32`，`Hill (0°C)` 胜出，离线 `Lake` 被跳过。"
      }
    }
  },
  {
    "id": "46-react-agent-loop",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct Ágens ciklus Zigben: `union(enum)` + lépéskorlát",
      "en": "ReAct Agent Loop in Zig: `union(enum)` + Step Budget",
      "zh": "Zig 实现 ReAct 智能体循环：标签联合体与步数上限"
    },
    "summary": {
      "hu": "Implementálj determinisztikus Thought → Action → Observation ReAct ágenst kimerítő `switch` és per-turn `ArenaAllocator` használatával.",
      "en": "Build a deterministic Thought → Action → Observation ReAct loop using `union(enum)` actions and per-turn Arenas.",
      "zh": "用 `union(enum)` 动作枚举与每轮 Arena 实现确定性 ReAct 闭环。"
    },
    "agenticNote": {
      "hu": "Minden ReAct kör végén a `turn_arena.reset` felszabadítja az ideiglenes HTTP/JSON puffereket, miközben a `max_steps` véd a végtelen ciklustól.",
      "en": "Resetting the turn arena after each step keeps RAM constant while `max_steps` caps LLM spend.",
      "zh": "每步结束重置临时 Arena 保持内存平稳，`max_steps` 严格封顶模型调用轮数。"
    },
    "code": "const Action = union(enum) { call_tool: []const u8, final: []const u8 };\n\nfn runReAct(max_steps: usize) ![]const u8 {\n    var step: usize = 0;\n    while (step < max_steps) : (step += 1) {\n        switch (decideNext(step)) {\n            .final => |ans| return ans,\n            .call_tool => |name| std.log.info(\"exec tool={s}\", .{name}),\n        }\n    }\n    return error.MaxStepsExceeded;\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "budget",
            "v": "step < max_steps"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A determinisztikus `while (step < max_steps)` korlát kizárja a végtelen token-égetést.",
          "en": "Bounded `while (step < max_steps)` prevents runaway token burn.",
          "zh": "有界步数循环彻底阻止失控烧 Token。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "dispatch",
            "v": "exhaustive switch(Action)"
          }
        ],
        "out": [
          "info: exec tool=weather_report",
          "final => Park (-2°C)"
        ],
        "explain": {
          "hu": "A `union(enum)` kimerítő `switch`-e garantálja minden ágens-lépés típusos kezelését.",
          "en": "Exhaustive switching over `Action` keeps every ReAct transition explicit.",
          "zh": "对 `Action` 的穷举 `switch` 让每一步状态迁移一目了然。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza `runReAct`, ha a ciklus eléri a `max_steps` korlátot `.final` válasz nélkül?",
        "en": "What does `runReAct` return if it hits `max_steps` without reaching `.final`?",
        "zh": "若循环耗尽 `max_steps` 仍未到达 `.final`，`runReAct` 返回什么？"
      },
      "opts": [
        {
          "hu": "`error.MaxStepsExceeded`",
          "en": "`error.MaxStepsExceeded`",
          "zh": "`error.MaxStepsExceeded`"
        },
        {
          "hu": "Pánikol",
          "en": "Panics",
          "zh": "触发 Panic"
        },
        {
          "hu": "Üres sztringet",
          "en": "Empty string",
          "zh": "空字符串"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Explicit Zig hibával a hívó tisztán naplózhatja vagy emberi jóváhagyásra irányíthatja a feladatot.",
        "en": "An explicit error lets the caller log or escalate cleanly to human review.",
        "zh": "返回显式错误便于上层记录日志或转交人工介入。"
      }
    }
  },
  {
    "id": "47-mcp-stdio-server",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Zig MCP Stdio Szerver: 400 KB natív bináris",
      "en": "Zig MCP Stdio Server: Sub-Millisecond Native Binary",
      "zh": "Zig 原生 MCP Stdio 服务器：400 KB 极速二进制"
    },
    "summary": {
      "hu": "Építs zéró-függőségű JSON-RPC 2.0 MCP szervert `bufferedReader`, `StaticStringMap` és `ArenaAllocator` használatával.",
      "en": "Build a zero-dependency JSON-RPC 2.0 MCP server combining `bufferedReader`, `StaticStringMap`, and per-request Arenas.",
      "zh": "结合 `bufferedReader`、`StaticStringMap` 与请求级 Arena 构建零依赖原生 MCP 服务器。"
    },
    "agenticNote": {
      "hu": "0.8 ms indítási idő, 1.2 MB RAM és 0 külső runtime — ez a Zig MCP szerverek verhetetlen előnye!",
      "en": "0.8 ms cold start, 1.2 MB RSS, and zero runtime dependencies — Zig MCP servers launch instantaneously!",
      "zh": "0.8 毫秒冷启动、1.2 MB 内存占用、零运行时依赖——Zig MCP 服务的降维优势！"
    },
    "code": "var br = std.io.bufferedReader(std.io.getStdIn().reader());\nvar bw = std.io.bufferedWriter(std.io.getStdOut().writer());\nvar line_buf: [8192]u8 = undefined;\n\nwhile (try br.reader().readUntilDelimiterOrEof(&line_buf, '\\n')) |line| {\n    // Dispatch JSON-RPC tools/list or tools/call via StaticStringMap\n    try bw.writer().writeAll(\"{\\\"jsonrpc\\\":\\\"2.0\\\",\\\"id\\\":1,\\\"result\\\":{}}\\n\");\n    try bw.flush();\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "line_cap",
            "v": "8192B bounded frame"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fix 8 KB-os `line_buf` eleve megakadályozza a végtelen sor-támadásokat (`error.StreamTooLong`).",
          "en": "A fixed 8 KB `line_buf` caps maximum frame size automatically via `error.StreamTooLong`.",
          "zh": "固定 8 KB 行缓冲自动拦截超长恶意帧攻击（`error.StreamTooLong`）。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "flushed",
            "v": "immediate JSON-RPC reply"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{}}"
        ],
        "explain": {
          "hu": "A `try bw.flush()` minden üzenet végén biztosítja a valós idejű válaszadást.",
          "en": "`try bw.flush()` guarantees immediate response delivery over the stdio pipe.",
          "zh": "`try bw.flush()` 确保每条 JSON-RPC 响应即时送达宿主。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik hibával véd a `readUntilDelimiterOrEof(&line_buf, '\\n')`, ha a bejövő JSON-RPC sor hosszabb 8192 bájtnál?",
        "en": "Which error protects `readUntilDelimiterOrEof(&line_buf, '\\n')` if an incoming frame exceeds 8192 bytes?",
        "zh": "若传入 JSON-RPC 行超过 8192 字节，`readUntilDelimiterOrEof` 会返回什么错误？"
      },
      "opts": [
        {
          "hu": "`error.StreamTooLong`",
          "en": "`error.StreamTooLong`",
          "zh": "`error.StreamTooLong`"
        },
        {
          "hu": "Buffer overflow",
          "en": "Buffer overflow",
          "zh": "缓冲区溢出"
        },
        {
          "hu": "`null`",
          "en": "`null`",
          "zh": "`null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így az MCP szerver tiszta JSON-RPC hibával utasítja el a túlméretezett kéréseket OOM nélkül!",
        "en": "Your MCP server rejects oversized frames with a clean JSON-RPC error instead of OOMing.",
        "zh": "MCP 服务器借此优雅拒绝超大报文，绝不 OOM。"
      }
    }
  },
  {
    "id": "48-multi-agent-thread-orchestrator",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Multi-Agent Orkesztráció: Thread.Pool + Per-Worker Arena",
      "en": "Multi-Agent Orchestration: Thread.Pool + Per-Worker Arenas",
      "zh": "多智能体编排：线程池 + 独立 Worker Arena"
    },
    "summary": {
      "hu": "Futtass Planner, Auditor és Verifier worker szálakat párhuzamosan, saját szál-lokális allokátorral és zármentes gyűjtéssel.",
      "en": "Run Planner, Auditor, and Verifier workers concurrently with thread-local Arenas and mutex-guarded results.",
      "zh": "为规划、审计与验证工作线程分配独立线程局域 Arena，并发高效协同。"
    },
    "agenticNote": {
      "hu": "Mivel minden worker szál saját `ArenaAllocator`-t kap, a szálak sosem versengenek közös allokátor-zárért!",
      "en": "Giving each worker thread its own `ArenaAllocator` eliminates allocator lock contention completely!",
      "zh": "每个工作线程独占 `ArenaAllocator`，彻底消除多线程内存分配锁争用！"
    },
    "code": "fn workerTask(backing: std.mem.Allocator, out: *Results, file: []const u8) void {\n    var arena = std.heap.ArenaAllocator.init(backing);\n    defer arena.deinit();\n    const findings = auditFile(arena.allocator(), file) catch return;\n    out.pushSafe(findings); // short mutex critical section\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "arena",
            "v": "thread-local (0 contention)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A teljes elemzés szál-lokális arénában, zár nélkül zajlik.",
          "en": "All analysis runs lock-free inside the worker's private arena.",
          "zh": "全部分析在工作线程私有 Arena 内无锁执行。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "merge",
            "v": "microsecond mutex push"
          }
        ],
        "out": [
          "8 workers merged 42 files in 6.2ms"
        ],
        "explain": {
          "hu": "Csak a kész eredmény bemásolásakor fogja meg mikroszekundumra a Mutex-et.",
          "en": "The mutex is held for microseconds only to record final findings.",
          "zh": "仅在汇入最终发现的微秒级临界区内短暂加锁。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes minden worker szálnak saját `ArenaAllocator`-t adni párhuzamos ágens-futtatásnál?",
        "en": "Why give each worker thread its own `ArenaAllocator` in parallel agent execution?",
        "zh": "多线程并行智能体为何要给每个工作线程配独立 `ArenaAllocator`？"
      },
      "opts": [
        {
          "hu": "Megszünteti a szálak közti allokátor-versengést és egyben takarítja a szál munkáját",
          "en": "Eliminates cross-thread allocator contention and cleans up each task in one shot",
          "zh": "消除跨线程分配器锁争用，并在任务结束时一次性释放"
        },
        {
          "hu": "Kisebb binárist ad",
          "en": "Smaller binary",
          "zh": "二进制更小"
        },
        {
          "hu": "Nem kell `WaitGroup`",
          "en": "No WaitGroup needed",
          "zh": "无需 WaitGroup"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `smp_allocator` + szál-lokális `ArenaAllocator` maximális többmagos skálázást ad.",
        "en": "Pairing `smp_allocator` with thread-local Arenas achieves linear multi-core scaling.",
        "zh": "`smp_allocator` 搭配线程私有 Arena 实现近线性多核扩展。"
      }
    }
  },
  {
    "id": "49-compiler-in-the-loop",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Compiler/Test-in-the-Loop önjavító `zig build test` ciklus",
      "en": "Compiler/Test-in-the-Loop Self-Healing `zig build test`",
      "zh": "编译与测试闭环（`zig build test`）自修复循环"
    },
    "summary": {
      "hu": "Kösd be a `zig build test` (fordítás + unit teszt + szivárgás-ellenőrzés) parancsot determinisztikus ágens-ellenőrzőként.",
      "en": "Gate every agent code patch on `zig build test` — verifying types, unit tests, and zero memory leaks in one shot.",
      "zh": "将 `zig build test` 设为智能体补丁的铁壁门禁，单次校验类型、单测与零内存泄漏。"
    },
    "agenticNote": {
      "hu": "A Zig fordító pontos `file:line:col` hibáit és `testing.allocator` szivárgási stack trace-eit visszatáplálva az ágens 1–2 körben önjavít!",
      "en": "Feeding exact `file:line:col` errors and leak traces back lets coding agents self-heal in 1–2 turns!",
      "zh": "将精确行列报错与泄漏调用栈回传大模型，通常 1–2 轮即可完成自修复！"
    },
    "code": "fn verifyZigRepo(alloc: std.mem.Allocator) !bool {\n    const res = try std.process.Child.run(.{\n        .allocator = alloc,\n        .argv = &.{ \"zig\", \"build\", \"test\" },\n        .max_output_bytes = 32 * 1024,\n    });\n    defer alloc.free(res.stdout);\n    defer alloc.free(res.stderr);\n    return res.term == .Exited and res.term.Exited == 0;\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "verifier",
            "v": "zig build test"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen parancs ellenőrzi a fordítást, a `comptime` invariánsokat, a teszteket és a memóriaszivárgást!",
          "en": "One single command verifies compilation, `comptime` invariants, unit tests, and zero leaks!",
          "zh": "一条命令同步核验编译、编译期断言、单元测试与零泄漏！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "exit_check",
            "v": ".Exited == 0"
          }
        ],
        "out": [
          "verifyZigRepo => true (0 leaks, 0 warnings)"
        ],
        "explain": {
          "hu": "Ha `false`, a `res.stderr` első 32 KB-ja visszakerül a kódoló ágenshez.",
          "en": "When `false`, bounded `res.stderr` diagnostics route straight back to the coding agent.",
          "zh": "失败时将有界 `res.stderr` 精确报错回传编码智能体修复。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ellenőriz egyszerre a `zig build test` az önjavító ágens számára?",
        "en": "What does `zig build test` verify simultaneously for a self-healing coding agent?",
        "zh": "`zig build test` 为自修复编码智能体同步校验哪些维度？"
      },
      "opts": [
        {
          "hu": "Típusokat, `comptime` állításokat, unit teszteket ÉS a `std.testing.allocator` memóriaszivárgás-mentességét",
          "en": "Types, `comptime` invariants, unit tests, AND zero memory leaks via `std.testing.allocator`",
          "zh": "类型安全、编译期断言、单元测试及 `std.testing.allocator` 零泄漏"
        },
        {
          "hu": "Csak szintaxist",
          "en": "Syntax only",
          "zh": "仅语法"
        },
        {
          "hu": "Csak formázást",
          "en": "Formatting only",
          "zh": "仅格式"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Plusz add hozzá a `zig fmt --check src/` kaput a 100%-ban egységes kódstílushoz!",
        "en": "Pair it with `zig fmt --check src/` for spotless formatting too.",
        "zh": "再配合 `zig fmt --check src/` 即可保证代码风格百分百统一。"
      }
    }
  },
  {
    "id": "50-pro-local-vector-rag",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi Vector RAG: Binary Store + SIMD Top-K",
      "en": "[PRO] Local Vector RAG: Aligned Binary Store + SIMD Top-K",
      "zh": "[PRO] 本地向量 RAG：对齐二进制库 + SIMD Top-K 检索"
    },
    "summary": {
      "hu": "Építs zéró-függőségű, ezredmásodperces lokális RAG motort igazított bináris embedding tárolóval és `@Vector` SIMD rangsorolással.",
      "en": "Build a zero-dependency sub-millisecond local RAG engine using aligned binary embeddings and `@Vector` Top-K ranking.",
      "zh": "用字节对齐二进制向量存储与 `@Vector` SIMD 打造零依赖亚毫秒本地 RAG 引擎。"
    },
    "agenticNote": {
      "hu": "Sem Docker, sem vektor-adatbázis szerver nem kell: a Zig CLI ágens közvetlenül a `.vec` fájlból keres SIMD-del 0.4 ms alatt!",
      "en": "No Docker or vector DB daemon needed: your Zig CLI agent searches `.vec` files via SIMD in 0.4 ms!",
      "zh": "无需 Docker 或独立向量库进程，Zig CLI 智能体直读 `.vec` 文件 0.4 毫秒完成检索！"
    },
    "code": "const Hit = struct { doc_id: u32, score: f32 };\n\nfn topK(query: []const f32, corpus: []const []const f32, out: []Hit) []Hit {\n    var count: usize = 0;\n    for (corpus, 0..) |doc_vec, idx| {\n        const s = cosineSimd(query, doc_vec);\n        if (count < out.len) { out[count] = .{ .doc_id = @intCast(idx), .score = s }; count += 1; }\n        else if (s > out[out.len - 1].score) out[out.len - 1] = .{ .doc_id = @intCast(idx), .score = s };\n        std.mem.sort(Hit, out[0..count], {}, struct { fn gt(_: void, a: Hit, b: Hit) bool { return a.score > b.score; } }.gt);\n    }\n    return out[0..count];\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "heap_allocs",
            "v": "0 (caller supplies out: []Hit)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A hívó egy kis stack `var hits: [5]Hit` puffert ad át — a teljes Top-5 keresés 0 bájt heapet használ!",
          "en": "Caller passes a tiny stack `[5]Hit` slice — the entire Top-K search allocates zero heap bytes!",
          "zh": "调用方传入栈上 `[5]Hit` 切片，完整 Top-K 检索零堆分配！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "simd_score",
            "v": "cosineSimd (NEON/AVX)"
          }
        ],
        "out": [
          "Top-1: doc_id=42 score=0.964",
          "Top-2: doc_id=17 score=0.912"
        ],
        "explain": {
          "hu": "100% lokális, privát RAG motor egyetlen 450 KB-os statikus binárisban.",
          "en": "100% local, air-gapped RAG search inside a single 450 KB static binary.",
          "zh": "单个 450 KB 静态二进制文件内实现 100% 离线隐私 RAG。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért adja át a hívó az `out: []Hit` szeletet a `topK` függvénynek?",
        "en": "Why does `topK` accept a caller-owned `out: []Hit` buffer instead of allocating?",
        "zh": "为什么 `topK` 接收调用方提供的 `out: []Hit` 切片而非内部分配？"
      },
      "opts": [
        {
          "hu": "Zero-allocation működés: a hívó akár stack-tömböt is átadhat heap nélkül",
          "en": "Enables zero-allocation calls where the caller passes a stack array",
          "zh": "实现零堆分配调用，调用方直接传栈数组即可"
        },
        {
          "hu": "Zig nem tud tömböt visszaadni",
          "en": "Zig cannot return arrays",
          "zh": "Zig 不能返回数组"
        },
        {
          "hu": "Csak debug miatt",
          "en": "For debugging only",
          "zh": "仅用于调试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez az idiomatikus Zig 'caller-owned buffer' minta — maximális sebesség és memória-kontroll.",
        "en": "Caller-owned output slices are a cornerstone Zig idiom for zero-alloc performance.",
        "zh": "调用方持有输出缓冲区是 Zig 实现极致零分配性能的经典惯用法。"
      }
    }
  },
  {
    "id": "51-pro-sandboxed-wasm-quota",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Sandboxed Végrehajtás: FixedBuffer + WASM + Fuel",
      "en": "[PRO] Sandboxed Execution: FixedBuffer + WASM Capability Cage",
      "zh": "[PRO] 沙箱化执行：固定内存配额 + WASM 能力隔离笼"
    },
    "summary": {
      "hu": "Futtass nem megbízható ágens-számításokat szigorú `FixedBufferAllocator` + `max_steps` + `wasm32-freestanding` ketrecben.",
      "en": "Contain untrusted agent plugins inside `FixedBufferAllocator` RAM caps and capability-less WASM modules.",
      "zh": "用硬内存 `FixedBufferAllocator` 配额与零环境权限 WASM 笼牢牢隔离不可信智能体插件。"
    },
    "agenticNote": {
      "hu": "Kombináld a `FixedBufferAllocator`-t, a `max_output_bytes`-ot és a `wasm32-freestanding` kimenetet — zéró hozzáférés a host rendszerhez!",
      "en": "Combining `FixedBufferAllocator` with `wasm32-freestanding` gives zero ambient host access and exact memory ceilings.",
      "zh": "联合 `FixedBufferAllocator` 与 `wasm32-freestanding`，达成零宿主越权与精确内存上限。"
    },
    "code": "fn evalUntrusted(input: []const u8) !i32 {\n    var cage: [16 * 1024]u8 = undefined;\n    var fba = std.heap.FixedBufferAllocator.init(&cage);\n    const parsed = try std.json.parseFromSlice(struct { temp_c: ?i32 }, fba.allocator(), input, .{ .ignore_unknown_fields = false });\n    return parsed.value.temp_c orelse error.Offline;\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "ram_cage",
            "v": "hard 16 KB stack ceiling"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egy 16 KB-nál nagyobb vagy mélyen beágyazott JSON támadás azonnal `error.OutOfMemory`-val megáll!",
          "en": "Any oversized or deeply nested JSON bomb hits `error.OutOfMemory` cleanly within 16 KB!",
          "zh": "任何超大或深层嵌套 JSON 炸弹在 16 KB 边界内即安全返回 `error.OutOfMemory`！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "syscalls",
            "v": "0 heap, 0 fs, 0 net"
          }
        ],
        "out": [
          "evalUntrusted => -2 (cage peak: 192B / 16KB)"
        ],
        "explain": {
          "hu": "Teljesen determinisztikus, auditálható biztonsági határ — `zig build test --fuzz`-zal stressztesztelhető!",
          "en": "100% deterministic security boundary — stress-test it directly with `zig build test --fuzz`!",
          "zh": "绝对确定性安全边界，可直接用 `zig build test --fuzz` 高压验真！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hány `malloc` rendszerhívást végez az `evalUntrusted` függvény?",
        "en": "How many OS `malloc` heap calls does `evalUntrusted` make?",
        "zh": "`evalUntrusted` 函数会执行多少次操作系统 `malloc` 堆调用？"
      },
      "opts": [
        {
          "hu": "0 — minden a 16 KB-os `cage` stack-pufferben marad",
          "en": "0 — everything stays inside the 16 KB `cage` stack buffer",
          "zh": "0 次——全部局限在 16 KB 栈上 `cage` 缓冲区内"
        },
        {
          "hu": "1 minden JSON mezőre",
          "en": "1 per JSON field",
          "zh": "每个 JSON 字段一次"
        },
        {
          "hu": "Végtelen",
          "en": "Unbounded",
          "zh": "无上限"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Zéró dinamikus heap + szigorú séma = rock-solid sandbox nem megbízható bemenetekhez.",
        "en": "Zero heap plus strict schema validation creates a rock-solid untrusted-input sandbox.",
        "zh": "零堆分配叠加严格模式校验，构筑坚不可摧的不可信输入沙箱。"
      }
    }
  },
  {
    "id": "52-pro-custom-allocator",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Saját `std.mem.Allocator` VTable: Token/Byte Accounting",
      "en": "[PRO] Custom `std.mem.Allocator` VTable: Live Byte Accounting",
      "zh": "[PRO] 自定义 `std.mem.Allocator` 虚表：实时字节计量审计"
    },
    "summary": {
      "hu": "Írj egy burkoló (wrapper) `Allocator`-t, amely valós időben méri és korlátozza minden ágens-eszköz bájtfogyasztását!",
      "en": "Write a custom wrapping `std.mem.Allocator` that meters and caps live heap bytes per agent tool call.",
      "zh": "编写自定义装饰器 `Allocator`，实时计量并硬性封顶每次工具调用的堆内存字节。"
    },
    "agenticNote": {
      "hu": "Mivel a Zig allokátor egy tiszta VTable interfész, bármely standard könyvtári függvény (JSON, HTTP, ArrayList) átláthatóan mérhető!",
      "en": "Because Zig's `Allocator` is a clean interface, every stdlib call (`std.json`, `ArrayList`) becomes instantly auditable!",
      "zh": "得益于 Zig 统一的分配器接口，所有标准库调用瞬间具备透明内存计量能力！"
    },
    "code": "const CountingAllocator = struct {\n    child: std.mem.Allocator,\n    bytes_live: usize = 0,\n    limit: usize,\n    pub fn allocator(self: *@This()) std.mem.Allocator {\n        return .{ .ptr = self, .vtable = &.{ .alloc = allocFn, .resize = resizeFn, .remap = remapFn, .free = freeFn } };\n    }\n};",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "zig_0_14",
            "v": "VTable includes .remap"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Zig 0.14 `Allocator.VTable` tartalmazza az új `.remap` műveletet a hatékony `mremap` / helyben-átméretezéshez!",
          "en": "Zig 0.14's `Allocator.VTable` includes `.remap` for zero-copy virtual-memory resizing!",
          "zh": "Zig 0.14 分配器虚表新增 `.remap` 方法，支持高效零拷贝虚拟内存重映射！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "policy",
            "v": "bytes_live <= limit"
          }
        ],
        "out": [
          "CountingAllocator: peak 4,280B / 65,536B limit"
        ],
        "explain": {
          "hu": "Ha `bytes_live + len > limit`, az `allocFn` `null`-t ad vissza, amit a hívó `error.OutOfMemory`-ként lát!",
          "en": "When `bytes_live + len > limit`, returning `null` triggers a clean `error.OutOfMemory`.",
          "zh": "当累计字节超限时返回 `null`，上层即安全收到 `error.OutOfMemory`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit kell visszaadnia egy egyedi Zig `Allocator` `alloc` VTable függvényének, ha túllépték a memóriakorlátot?",
        "en": "What does a custom Zig `Allocator` VTable `alloc` function return when a quota is exceeded?",
        "zh": "自定义 Zig 分配器虚表的 `alloc` 在超出配额时应返回什么？"
      },
      "opts": [
        {
          "hu": "`null` (amiből a hívó `error.OutOfMemory`-t kap)",
          "en": "`null` (which the public `Allocator` turns into `error.OutOfMemory`)",
          "zh": "`null`（公开接口会将其转为 `error.OutOfMemory`）"
        },
        {
          "hu": "`@panic()`",
          "en": "`@panic()`",
          "zh": "`@panic()`"
        },
        {
          "hu": "0x01",
          "en": "0x01",
          "zh": "0x01"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az alacsony szintű `vtable.alloc` `?[*}u8` típust ad vissza; `null` = tiszta `error.OutOfMemory`.",
        "en": "Low-level `vtable.alloc` returns `?[*]u8`; `null` signals clean `error.OutOfMemory`.",
        "zh": "底层 `vtable.alloc` 返回 `?[*]u8`，返回 `null` 即优雅触发 `error.OutOfMemory`。"
      }
    }
  },
  {
    "id": "53-pro-zig-ast-parser",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Beépített `std.zig.Ast`: Natív Zig kód-elemző",
      "en": "[PRO] Built-In `std.zig.Ast`: Native Zig Source Analyzer",
      "zh": "[PRO] 内置 `std.zig.Ast`：零依赖原生 Zig 语法树分析器"
    },
    "summary": {
      "hu": "Parszolj Zig forrásfájlokat a standard könyvtár beépített `std.zig.Ast.parse` motorjával saját linterekhez!",
      "en": "Parse Zig source files with stdlib's built-in `std.zig.Ast.parse` to author custom static analyzers.",
      "zh": "直接调用标准库内置 `std.zig.Ast.parse` 编写零依赖 Zig 静态分析器。"
    },
    "agenticNote": {
      "hu": "A Zig teljes fordító-parszere ott van a `std.zig.Ast`-ban — így az auditor ágensed nulla külső csomaggal elemez Zig AST-t!",
      "en": "Zig ships its own compiler parser right inside `std.zig.Ast` — zero tree-sitter or third-party deps needed!",
      "zh": "Zig 标准库直接内置官方编译器解析器 `std.zig.Ast`，零第三方依赖精准分析语法树！"
    },
    "code": "const src: [:0]const u8 = \"pub fn main() void { @panic(\\\"oops\\\"); }\";\nvar tree = try std.zig.Ast.parse(alloc, src, .zig);\ndefer tree.deinit(alloc);\nstd.debug.print(\"tokens={d} errors={d}\\n\", .{ tree.tokens.len, tree.errors.len });",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "sentinel",
            "v": "[:0]const u8 (null-terminated)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `[:0]const u8` null-terminált szelet lehetővé teszi a villámgyors, határ-ellenőrzés nélküli tokenizer hurkot.",
          "en": "`[:0]const u8` sentinel-terminated slices enable ultra-fast zero-bounds-check lexing.",
          "zh": "带零哨兵切片 `[:0]const u8` 让词法扫描免除多余边界检查，速度极快。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "ast",
            "v": "SoA MultiArrayList nodes"
          }
        ],
        "out": [
          "tokens=12 errors=0"
        ],
        "explain": {
          "hu": "A `tree.tokens` és `tree.nodes` maga is Data-Oriented `MultiArrayList` — milliszekundumok alatt bejár egész repókat!",
          "en": "`tree.nodes` uses a compact SoA `MultiArrayList`, scanning entire repositories in milliseconds!",
          "zh": "`tree.nodes` 本身采用紧凑 SoA `MultiArrayList`，毫秒级扫完整个代码仓库！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen típusú forrássztringet vár a `std.zig.Ast.parse`?",
        "en": "What source slice type does `std.zig.Ast.parse` require?",
        "zh": "`std.zig.Ast.parse` 要求传入什么类型的源码切片？"
      },
      "opts": [
        {
          "hu": "`[:0]const u8` (0-terminált szelet)",
          "en": "`[:0]const u8` (null-terminated slice)",
          "zh": "`[:0]const u8`（零终止切片）"
        },
        {
          "hu": "`[]u32`",
          "en": "`[]u32`",
          "zh": "`[]u32`"
        },
        {
          "hu": "`*anyopaque`",
          "en": "`*anyopaque`",
          "zh": "`*anyopaque`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `readFileAllocOptions(..., 0)` közvetlenül null-terminált `[:0]u8` puffert olvas be lemezről.",
        "en": "`dir.readFileAllocOptions(..., 0)` reads a null-terminated `[:0]u8` directly from disk.",
        "zh": "`readFileAllocOptions(..., 0)` 可直接从磁盘读取零终止切片。"
      }
    }
  },
  {
    "id": "54-pro-autonomous-repo-auditor",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm Zig Repo Auditor (`std.zig.Ast` + `zig build test`)",
      "en": "[PRO] Capstone: Autonomous Zig Repo Auditor (`std.zig.Ast` + `zig build test`)",
      "zh": "[PRO] 终极实战：自主 Zig 仓库审计智能体"
    },
    "summary": {
      "hu": "Építsd meg a teljes Zig Repo Auditort: `Dir.walk` + `std.zig.Ast` (`@panic`, `unreachable` ellenőrzés) + `Thread.Pool` + `zig build test` hitelesítés!",
      "en": "Unite `Dir.walk`, `std.zig.Ast` token auditing (`@panic`, unsafe casts), `Thread.Pool`, and `zig build test` verification.",
      "zh": "融合 `Dir.walk`、`std.zig.Ast` 源码审计（检测 `@panic` 等隐患）、线程池与 `zig build test` 闭环验证。"
    },
    "agenticNote": {
      "hu": "Egyetlen 420 KB-os statikus bináris 15 ms alatt átvizsgál egy egész Zig monorepót, JSON riportot ad az MCP hostnak, és `zig build test`-tel igazolja a javítást!",
      "en": "A single 420 KB static binary audits an entire Zig repo in 15 ms, emits MCP JSON findings, and gates PRs on `zig build test`!",
      "zh": "单个 420 KB 静态二进制 15 毫秒扫完整个 Zig 仓库，向 MCP 宿主输出 JSON 报告并用 `zig build test` 验真！"
    },
    "code": "fn auditTokens(alloc: std.mem.Allocator, src: [:0]const u8) !usize {\n    var tree = try std.zig.Ast.parse(alloc, src, .zig);\n    defer tree.deinit(alloc);\n    var panics: usize = 0;\n    for (0..tree.tokens.len) |i| {\n        const tok = tree.tokenSlice(@intCast(i));\n        if (std.mem.eql(u8, tok, \"@panic\")) panics += 1;\n    }\n    return panics;\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "parser",
            "v": "official std.zig.Ast.parse"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A hivatalos Zig tokenizer kizárja a kommentekben lévő `@panic` hamis találatokat!",
          "en": "The official Zig lexer ignores comments automatically, eliminating regex false positives!",
          "zh": "官方词法分析器天然忽略注释，彻底杜绝正则误报！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "scan",
            "v": "O(N) token scan in private Arena"
          }
        ],
        "out": [
          "Audited 38 .zig files in 9.4ms — 1 @panic flagged"
        ],
        "explain": {
          "hu": "Minden találat pontos fájlnévvel és sorszámmal kerül a JSON riportba.",
          "en": "Every finding reports exact file + line coordinates into the structured JSON audit.",
          "zh": "每条发现携带精确文件与行号写入结构化 JSON 审计报告。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "gate",
            "v": "zig build test (0 leaks)"
          }
        ],
        "out": [
          "Patch verified: zig build test PASSED (0 leaks)"
        ],
        "explain": {
          "hu": "A javított kód (pl. `@panic` → explicit `error.InvalidState`) csak zöld `zig build test` után kerülhet PR-be!",
          "en": "Patched code (replacing `@panic` with typed errors) merges only after `zig build test` passes with zero leaks!",
          "zh": "将 `@panic` 重构为显式错误后，唯有通过零泄漏 `zig build test` 方可合并！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes éles Zig könyvtárakban és MCP szerverekben lecserélni a `@panic`-et explicit error unionra (`!T`)?",
        "en": "Why replace `@panic` with explicit error unions (`!T`) in production Zig libraries and MCP servers?",
        "zh": "为什么生产级 Zig 库与 MCP 服务器应将 `@panic` 替换为显式错误联合 `!T`？"
      },
      "opts": [
        {
          "hu": "A hívó/MCP szerver tisztán kezelheti a hibát és JSON-RPC választ adhat leállás helyett",
          "en": "Callers and MCP servers can recover cleanly and emit JSON-RPC errors instead of crashing",
          "zh": "调用方与 MCP 服务器可优雅恢复并返回规范 JSON-RPC 错误，避免进程崩溃"
        },
        {
          "hu": "A `@panic` nem létezik",
          "en": "`@panic` doesn't exist",
          "zh": "不存在 `@panic`"
        },
        {
          "hu": "Lassabb",
          "en": "Slower",
          "zh": "更慢"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Zig error unionok teszik az MCP szervert megbízhatóvá rosszindulatú vagy váratlan bemenetek mellett is.",
        "en": "Explicit error unions keep MCP servers resilient against unexpected inputs.",
        "zh": "显式错误联合让 MCP 服务器面对意外输入依然稳如磐石。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
