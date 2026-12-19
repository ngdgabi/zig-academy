window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "01-hello-zig",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Hello, Zig 0.14 és zéró rejtett vezérlés",
      "en": "Hello, Zig 0.14 & No Hidden Control Flow",
      "zh": "你好 Zig 0.14：零隐藏控制流"
    },
    "summary": {
      "hu": "Írd meg első Zig programodat explicit `std.io.getStdOut()` kiírással és hibakezeléssel (`try`).",
      "en": "Write your first Zig 0.14 program with explicit stdout writing and `try` error propagation.",
      "zh": "编写你的第一个 Zig 0.14 程序，体验显式标准输出与 `try` 错误传播。"
    },
    "agenticNote": {
      "hu": "A Zig egyetlen statikus, néhány száz KB-os natív binárisba fordul — villámgyors, hidegindítás nélküli MCP szerverekhez!",
      "en": "Zig compiles to a tiny static native binary with sub-millisecond startup — ideal for CLI agents and MCP servers.",
      "zh": "Zig 直接编译为数百 KB 静态原生二进制文件，亚毫秒冷启动，极适合 CLI 智能体与 MCP 服务。"
    },
    "code": "const std = @import(\"std\");\n\npub fn main() !void {\n    const stdout = std.io.getStdOut().writer();\n    try stdout.print(\"Hello, Zig 0.14!\\n\", .{});\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "import",
            "v": "std (compile-time struct)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `@import(\"std\")` beépített fordítási idejű függvény betölti a Zig standard könyvtárat.",
          "en": "`@import(\"std\")` is a compile-time builtin returning the standard library namespace.",
          "zh": "`@import(\"std\")` 是编译期内置函数，返回标准库命名空间。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "return",
            "v": "!void (error union)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `!void` visszatérési típus azt jelzi: a `main` hibával is visszatérhet — nincs rejtett kivétel!",
          "en": "`!void` means `main` may return an error — Zig has no hidden exceptions.",
          "zh": "`!void` 表示 `main` 可能返回错误，Zig 没有任何隐藏异常。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "format",
            "v": "comptime-checked args"
          }
        ],
        "out": [
          "Hello, Zig 0.14!"
        ],
        "explain": {
          "hu": "A `print` formátumsztringjét a fordító fordítási időben ellenőrzi, a `try` pedig továbbadja az I/O hibát.",
          "en": "Format strings are validated at comptime and `try` propagates any write error explicitly.",
          "zh": "格式化字符串在编译期校验，`try` 显式传播 I/O 错误。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a `!void` visszatérési típus a `pub fn main() !void` fejlécben?",
        "en": "What does the `!void` return type mean on `pub fn main() !void`?",
        "zh": "`pub fn main() !void` 中的 `!void` 返回类型表示什么？"
      },
      "opts": [
        {
          "hu": "Error union: sikeresen `void`-dal vagy egy explicit hibával tér vissza",
          "en": "An error union: returns either `void` or an explicit error value",
          "zh": "错误联合类型：要么正常返回 `void`，要么返回显式错误值"
        },
        {
          "hu": "Tagadja a void-ot",
          "en": "Logical negation of void",
          "zh": "对 void 取反"
        },
        {
          "hu": "Csak unsafe módban fut",
          "en": "Runs in unsafe mode only",
          "zh": "仅在 unsafe 模式运行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Zigben minden lehetséges hiba látszik a függvény szignatúrájában (`!T`), és `try`/`catch` kötelezően kezeli.",
        "en": "Every fallible function declares `!T` in its signature and forces explicit `try` or `catch` handling.",
        "zh": "所有可失败函数都在签名中声明 `!T`，强制调用方显式处理。"
      }
    }
  },
  {
    "id": "02-const-var-integers",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "const vs var és tetszőleges bitszélességű egészek",
      "en": "const vs var & Arbitrary Bit-Width Integers",
      "zh": "const 与 var 及任意位宽整数"
    },
    "summary": {
      "hu": "Használj alapból `const`-ot, explicit bitszélességű típusokat (`i32`, `u8`, `u15`) és túlcsordulás-biztos aritmetikát.",
      "en": "Default to `const`, leverage exact bit-width integers (`i32`, `u8`, `u15`), and understand checked overflow.",
      "zh": "默认使用 `const`、精确位宽整数与安全溢出检查。"
    },
    "agenticNote": {
      "hu": "A Zig Debug és ReleaseSafe módban azonnal elkapja az integer túlcsordulást — megvédve az ágens-költségvetés számításait!",
      "en": "Zig traps signed/unsigned integer overflow in Debug and ReleaseSafe builds, protecting agent budget math.",
      "zh": "Zig 在 Debug 与 ReleaseSafe 模式自动捕获整数溢出，保护智能体预算统计。"
    },
    "code": "const std = @import(\"std\");\n\npub fn main() void {\n    const hill_temp: i32 = -7;\n    var readings_count: u32 = 1;\n    readings_count += 1;\n    std.debug.print(\"Hill={d}°C count={d}\\n\", .{ hill_temp, readings_count });\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "hill_temp",
            "v": "-7 (immutable i32)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Zig fordítási hibát ad, ha egy `var` változót sosem módosítasz — kényszerítve a tiszta `const` használatot!",
          "en": "Zig refuses to compile a `var` that is never mutated, enforcing immutability by default!",
          "zh": "Zig 会拒绝编译从未修改的 `var` 变量，强制默认不可变！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "readings_count",
            "v": "2 (u32)"
          }
        ],
        "out": [
          "Hill=-7°C count=2"
        ],
        "explain": {
          "hu": "A fel nem használt változók is fordítási hibát okoznak (`_ = x;` jelöli a szándékos eldobást).",
          "en": "Unused locals are also compile errors unless explicitly discarded with `_ = x;`.",
          "zh": "未使用的局部变量同样触发编译错误，防止遗漏逻辑。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit tesz a Zig fordító, ha `var x: i32 = 5;` változót sosem változtatsz meg?",
        "en": "What does the Zig compiler do if `var x: i32 = 5;` is never mutated?",
        "zh": "如果声明了 `var x: i32 = 5;` 却从未修改，Zig 编译器会怎样？"
      },
      "opts": [
        {
          "hu": "Fordítási hibát ad és `const`-ra cserélteti",
          "en": "Emits a compile error requiring you to change it to `const`",
          "zh": "报错并要求你将其改为 `const`"
        },
        {
          "hu": "Csendben lefordítja",
          "en": "Compiles silently",
          "zh": "静默编译通过"
        },
        {
          "hu": "Törli a változót",
          "en": "Deletes the variable",
          "zh": "自动删除变量"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a szigorú fordítói fegyelem kiváló visszacsatolást ad az AI kódoló ágenseknek is.",
        "en": "Strict compiler hygiene immediately cleans up sloppy agent-generated variables.",
        "zh": "严格的编译器纪律能即时清理智能体生成的冗余变量。"
      }
    }
  },
  {
    "id": "03-optionals-null-safety",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Opcionális típusok (?T): null vs 0°C fordítási biztonsággal",
      "en": "Optionals (`?T`): Compile-Time `null` vs `0°C` Safety",
      "zh": "可选类型（`?T`）：编译期安全区分 `null` 与 `0°C`"
    },
    "summary": {
      "hu": "Használd a `?i32` opcionális típust, `if (opt) |val|` kicsomagolást és `orelse` ágat null pointer hibák nélkül.",
      "en": "Use `?i32` optionals with `if (opt) |val|` payload capture and `orelse` — zero accidental null dereference.",
      "zh": "使用 `?i32` 可选类型、`if (opt) |val|` 解包与 `orelse`，彻底杜绝空指针解引用。"
    },
    "agenticNote": {
      "hu": "Zigben az `i32` SOHA nem lehet `null`; csak a `?i32` lehet `null` — így a fordító kikényszeríti a hiányzó szenzor és a `0°C` szétválasztását!",
      "en": "In Zig, `i32` can NEVER be `null`; only `?i32` can — forcing agents to separate offline sensors from `0°C`!",
      "zh": "Zig 中普通 `i32` 绝不可为 `null`，只有 `?i32` 可以——编译器强制智能体区分离线传感器与 `0°C`！"
    },
    "code": "const std = @import(\"std\");\n\npub fn main() void {\n    const hill: ?i32 = 0;\n    const lake: ?i32 = null;\n    if (hill) |t| std.debug.print(\"Hill online: {d}°C\\n\", .{t});\n    const status = if (lake) |_| \"ONLINE\" else \"OFFLINE\";\n    std.debug.print(\"Lake: {s}\\n\", .{status});\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "hill",
            "v": "?i32 = 0 (present!)"
          },
          {
            "k": "lake",
            "v": "?i32 = null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `hill` értéke `0` (jelenlévő mérés), a `lake` értéke `null` (offline). Nem tudod őket közvetlenül összeadni kicsomagolás nélkül!",
          "en": "`hill` holds present `0`, while `lake` holds `null`. Zig forbids arithmetic until you unwrap them!",
          "zh": "`hill` 为有效值 `0`，`lake` 为 `null`，未解包前禁止直接参与运算！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "unwrapped",
            "v": "t: i32 = 0"
          }
        ],
        "out": [
          "Hill online: 0°C",
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "Az `if (hill) |t|` biztonságosan `i32` típusra bontja ki a `0`-t; a `lake` az `else` ágra esik.",
          "en": "`if (hill) |t|` safely unwraps `0` as `i32`, while `lake` takes the `else` branch cleanly.",
          "zh": "`if (hill) |t|` 安全解包出 `i32` 类型的 `0`，`lake` 则优雅落入 `else` 分支。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan csomagolsz ki biztonságosan egy `temp: ?i32` opcionális értéket Zigben?",
        "en": "How do you safely unwrap an optional `temp: ?i32` in Zig?",
        "zh": "Zig 中如何安全解包 `temp: ?i32` 可选值？"
      },
      "opts": [
        {
          "hu": "`if (temp) |t| { ... }` vagy `temp orelse fallback`",
          "en": "`if (temp) |t| { ... }` or `temp orelse fallback`",
          "zh": "`if (temp) |t| { ... }` 或 `temp orelse fallback`"
        },
        {
          "hu": "`temp != 0`",
          "en": "`temp != 0`",
          "zh": "`temp != 0`"
        },
        {
          "hu": "`(int)temp`",
          "en": "`(int)temp`",
          "zh": "`(int)temp`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A payload capture `|t|` garantálja, hogy a blokkon belül `t` garantáltan nem-null `i32`.",
        "en": "Payload capture `|t|` proves to the compiler that `t` is a non-null `i32` inside the block.",
        "zh": "载荷捕获 `|t|` 向编译器证明块内 `t` 必为非空 `i32`。"
      }
    }
  },
  {
    "id": "04-slices-arrays",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Tömbök, szeletek ([]const T) és határ-ellenőrzés",
      "en": "Arrays, Slices (`[]const T`) & Bounds Checking",
      "zh": "数组、切片（`[]const T`）与安全越界检查"
    },
    "summary": {
      "hu": "Dolgozz pointer+hossz szeletekkel (`[]const u8`) a veszélyes C-stílusú nyers mutatók helyett.",
      "en": "Pass fat-pointer slices (`[]const u8`) with built-in length and runtime bounds checks.",
      "zh": "使用自带长度和越界检查的胖指针切片 `[]const u8`，告别危险的 C 裸指针。"
    },
    "agenticNote": {
      "hu": "A Zig szeletek (`[]const u8`) megszüntetik a C buffer-overread hibákat JSON és MCP protokoll-parszolásnál!",
      "en": "Zig slices eliminate C-style buffer overreads when parsing untrusted MCP JSON frames.",
      "zh": "Zig 切片在解析不可信 MCP JSON 帧时彻底消除 C 式缓冲区越界读。"
    },
    "code": "const std = @import(\"std\");\n\npub fn main() void {\n    const temps = [_]i32{ -7, -2, 0, 5 };\n    const window: []const i32 = temps[0..2];\n    std.debug.print(\"len={d} first={d}\\n\", .{ window.len, window[0] });\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "temps",
            "v": "[4]i32 (stack array)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `[_]i32{ ... }` automatikusan kiszámítja a fordítási idejű tömbhosszt (`4`).",
          "en": "`[_]i32{ ... }` infers the fixed compile-time array length (`4`) automatically.",
          "zh": "`[_]i32{ ... }` 在编译期自动推导固定长度 `4`。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "window",
            "v": "{ ptr, len: 2 }"
          }
        ],
        "out": [
          "len=2 first=-7"
        ],
        "explain": {
          "hu": "A szelet (`[]const i32`) együtt hordozza a mutatót és a `.len` hosszt — nulla másolással!",
          "en": "A slice carries both pointer and `.len` with zero heap allocation or copying.",
          "zh": "切片同时携带指针与 `.len` 长度，零堆分配零拷贝。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit tartalmaz egy Zig szelet (`[]const u8`) a memóriában?",
        "en": "What two fields make up a Zig slice (`[]const u8`) in memory?",
        "zh": "Zig 切片 `[]const u8` 在内存中由哪两部分组成？"
      },
      "opts": [
        {
          "hu": "Egy mutatót (`.ptr`) és a hosszt (`.len`)",
          "en": "A pointer (`.ptr`) and a length (`.len`)",
          "zh": "一个指针（`.ptr`）与长度（`.len`）"
        },
        {
          "hu": "Csak null-terminátort",
          "en": "Only a null terminator",
          "zh": "仅一个空终止符"
        },
        {
          "hu": "Referencia-számlálót",
          "en": "A reference count",
          "zh": "引用计数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `.len` mindig kéznél van, és a Zig automatikusan ellenőrzi az indexhatárokat.",
        "en": "Having `.len` baked into the type enables automatic bounds safety.",
        "zh": "内置 `.len` 让运行时边界安全检查成为默认保障。"
      }
    }
  },
  {
    "id": "05-structs-enums-tagged-unions",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Structok, Enumok és Tagged Unionok (union(enum))",
      "en": "Structs, Enums & Tagged Unions (`union(enum)`)",
      "zh": "结构体、枚举与标签联合体（`union(enum)`）"
    },
    "summary": {
      "hu": "Modellezz típusos állapotgépeket és ágens-akciókat kimerítő `switch`-csel ellenőrzött `union(enum)` segítségével.",
      "en": "Model state machines and agent actions with `union(enum)` and exhaustive `switch` expressions.",
      "zh": "用 `union(enum)` 搭配穷举 `switch` 建模强类型状态机与智能体动作。"
    },
    "agenticNote": {
      "hu": "Ha új MCP eszközt adsz a `union(enum)`-hoz, a Zig fordító minden olyan `switch`-nél hibát dob, ahol elfelejtetted kezelni!",
      "en": "Adding a new variant to a `union(enum)` makes the Zig compiler flag every unhandled `switch` site.",
      "zh": "向 `union(enum)` 新增工具变体时，Zig 编译器会标出每一处未处理的 `switch`。"
    },
    "code": "const Reading = union(enum) {\n    online: i32,\n    offline: void,\n};\n\nfn label(r: Reading) []const u8 {\n    return switch (r) {\n        .online => |t| if (t == 0) \"ZERO\" else \"ACTIVE\",\n        .offline => \"OFFLINE\",\n    };\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "type",
            "v": "tagged union (size = 8B)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `union(enum)` egyesíti az állapot címkéjét és az adatot egyetlen kompakt, nulla heap-költségű típusban.",
          "en": "`union(enum)` packs a discriminant tag and payload into one zero-allocation value type.",
          "zh": "`union(enum)` 将判别标签与数据载荷紧凑打包，零堆分配。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "exhaustive",
            "v": "all variants checked"
          }
        ],
        "out": [
          "ACTIVE / ZERO / OFFLINE"
        ],
        "explain": {
          "hu": "A `switch` kifejezés értéket ad vissza és fordítási időben ellenőrzi az összes ágat.",
          "en": "Zig's `switch` is an expression and verifies exhaustiveness at compile time.",
          "zh": "`switch` 本身是表达式，且在编译期保证穷举完备。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy `union(enum)`-hoz új tagot adsz, de a `switch`-ből kifelejted?",
        "en": "What happens if you add a variant to a `union(enum)` and forget to handle it in a `switch`?",
        "zh": "向 `union(enum)` 新增变体却忘了在 `switch` 中处理会怎样？"
      },
      "opts": [
        {
          "hu": "Fordítási hiba (a `switch` kimerítő Zigben)",
          "en": "Compile error (`switch` must be exhaustive in Zig)",
          "zh": "编译错误（Zig 要求 `switch` 穷举所有分支）"
        },
        {
          "hu": "Futásidőben null-t ad",
          "en": "Returns null at runtime",
          "zh": "运行时返回 null"
        },
        {
          "hu": "Csendben kihagyja",
          "en": "Silently skips it",
          "zh": "静默忽略"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kimerítő `switch` tökéletes garancia, amikor egy ágens vagy fejlesztő bővíti a domain típust.",
        "en": "Exhaustive switches make refactoring domain enums fearless for humans and agents alike.",
        "zh": "穷举 `switch` 让人类与智能体重构领域枚举时毫无后顾之忧。"
      }
    }
  },
  {
    "id": "06-error-sets-try-catch",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Error Setek, try, catch és errdefer",
      "en": "Error Sets, `try`, `catch` & `errdefer`",
      "zh": "错误集、`try`、`catch` 与 `errdefer` 回滚"
    },
    "summary": {
      "hu": "Kezelj hibákat nulla rejtett kivétel-költséggel és automatikus takarítással (`defer` / `errdefer`).",
      "en": "Handle failures explicitly with zero exception-table overhead and automatic rollback via `errdefer`.",
      "zh": "零异常表开销显式处理错误，并用 `errdefer` 实现失败自动资源回滚。"
    },
    "agenticNote": {
      "hu": "Az `errdefer` biztosítja, hogy ha egy ágens inicializálás közben hibát dob, minden félig lefoglalt erőforrás felszabaduljon szivárgás nélkül!",
      "en": "`errdefer` guarantees zero resource leaks when multi-step agent setup fails midway.",
      "zh": "`errdefer` 确保多步初始化中途失败时，已分配资源全部自动释放零泄漏。"
    },
    "code": "const ParseError = error{ OutOfRange, Offline };\n\nfn validate(temp: ?i32) ParseError!i32 {\n    const t = temp orelse return error.Offline;\n    if (t < -90 or t > 65) return error.OutOfRange;\n    return t;\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "orelse",
            "v": "null -> error.Offline"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `orelse return error.Offline` egyetlen tiszta sorban vált át opcionálisból hibára.",
          "en": "`orelse return error.Offline` bridges optionals to typed errors in one readable line.",
          "zh": "`orelse return error.Offline` 一行清晰衔接可选值与强类型错误。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "bounds",
            "v": "[-90, 65]"
          }
        ],
        "out": [
          "validate(0) => 0",
          "validate(null) => error.Offline"
        ],
        "explain": {
          "hu": "A `0°C` átmegy a tartomány-ellenőrzésen, a `null` pedig `error.Offline` hibával tér vissza.",
          "en": "`0°C` passes validation cleanly while `null` yields `error.Offline`.",
          "zh": "`0°C` 正常通过校验，`null` 返回 `error.Offline`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor fut le az `errdefer cleanup();` utasítás Zigben?",
        "en": "When does `errdefer cleanup();` execute in Zig?",
        "zh": "Zig 中的 `errdefer cleanup();` 何时执行？"
      },
      "opts": [
        {
          "hu": "Csak akkor, ha az aktuális blokk hibával tér vissza",
          "en": "Only when the enclosing scope exits via an error",
          "zh": "仅当当前作用域通过返回错误退出时"
        },
        {
          "hu": "Mindig, siker esetén is",
          "en": "Always, even on success",
          "zh": "无论成败总是执行"
        },
        {
          "hu": "Soha",
          "en": "Never",
          "zh": "永不执行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `defer` mindig lefut kilépéskor; az `errdefer` kizárólag hibaágon — tökéletes konstruktorokhoz!",
        "en": "`defer` always runs on scope exit; `errdefer` runs only on error — ideal for fallible constructors.",
        "zh": "`defer` 退出必执行，`errdefer` 仅出错回滚执行，最适合构造函数。"
      }
    }
  },
  {
    "id": "07-defer-raii",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "defer: Determinisztikus erőforrás-felszabadítás",
      "en": "`defer`: Deterministic Resource Cleanup (LIFO)",
      "zh": "`defer`：确定性逆序资源清理"
    },
    "summary": {
      "hu": "Párosítsd minden `alloc`/`open` hívást közvetlenül alatta `defer free/close`-szal LIFO sorrendben.",
      "en": "Pair every allocation or file handle with an immediately adjacent `defer` executed in LIFO order.",
      "zh": "在每次分配或打开句柄后紧跟 `defer` 释放，按后进先出顺序确定性清理。"
    },
    "agenticNote": {
      "hu": "Az egymás melletti `open` + `defer close` mintát az AI kódoló ágensek is könnyen auditálják — nincs rejtett C++ destruktor!",
      "en": "Adjacent `open` + `defer close` pairs are trivial for coding agents to audit with zero hidden destructors.",
      "zh": "紧邻的分配与 `defer` 释放对智能体极易审计，不存在隐藏析构函数。"
    },
    "code": "const std = @import(\"std\");\n\nfn readHeader(path: []const u8) !usize {\n    const file = try std.fs.cwd().openFile(path, .{});\n    defer file.close();\n    var buf: [64]u8 = undefined;\n    return try file.read(&buf);\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "defer_stack",
            "v": "[file.close()]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `defer file.close()` azonnal a megnyitás alá kerül, és minden return vagy `try` hiba esetén garantáltan lefut.",
          "en": "`defer file.close()` sits right under `openFile` and runs on every normal or error return.",
          "zh": "`defer file.close()` 紧贴打开语句，无论正常返回还是出错都会执行。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "cleanup",
            "v": "file closed cleanly"
          }
        ],
        "out": [
          "Read 64 bytes, fd closed"
        ],
        "explain": {
          "hu": "Nincs szemétgyűjtő és nincs elfelejtett fájl-leíró szivárgás.",
          "en": "Zero garbage collector overhead and zero leaked file descriptors.",
          "zh": "无 GC 停顿，也绝不泄漏文件描述符。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen sorrendben fut le két `defer` utasítás ugyanabban a blokkban?",
        "en": "In what order do two `defer` statements execute inside the same block?",
        "zh": "同一代码块内的两条 `defer` 语句按什么顺序执行？"
      },
      "opts": [
        {
          "hu": "Fordított (LIFO) sorrendben: a második fut le előbb",
          "en": "Reverse (LIFO) order: the last `defer` runs first",
          "zh": "逆序（LIFO）：后声明的先执行"
        },
        {
          "hu": "Elsőnek deklarált először",
          "en": "FIFO order",
          "zh": "先进先出"
        },
        {
          "hu": "Párhuzamosan",
          "en": "In parallel",
          "zh": "并行执行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A LIFO sorrend biztonságosan bontja le az egymásra épülő erőforrásokat (előbb a belső, majd a külső).",
        "en": "LIFO cleanly tears down nested resources in reverse acquisition order.",
        "zh": "后进先出确保嵌套依赖的资源按安全逆序释放。"
      }
    }
  },
  {
    "id": "08-loops-while-for",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Ciklusok: for több szeleten és while optional kicsomagolással",
      "en": "Loops: Multi-Object `for` & Optional `while` Capture",
      "zh": "循环：多切片 `for` 与可选解包 `while`"
    },
    "summary": {
      "hu": "Iterálj szinkronban több tömbön (`for (names, temps) |n, t|`) és fogyassz iterátorokat `while (it.next()) |item|`-mel.",
      "en": "Zip arrays cleanly with `for (names, temps) |n, t|` and drain iterators with `while (it.next()) |item|`.",
      "zh": "用多对象 `for` 同步遍历多数组，并用 `while (it.next()) |item|` 优雅消费迭代器。"
    },
    "agenticNote": {
      "hu": "A Zig `for (a, b)` automatikusan ellenőrzi, hogy a két szelet azonos hosszúságú-e — nulla index-eltolódási hiba!",
      "en": "Zig's multi-slice `for (a, b)` asserts equal lengths automatically — zero off-by-one bugs.",
      "zh": "多切片 `for` 自动断言等长，彻底消除下标错位缺陷。"
    },
    "code": "const names = [_][]const u8{ \"Hill\", \"Park\", \"Lake\" };\nconst temps = [_]?i32{ -7, -2, null };\n\nfor (names, temps) |name, maybe_t| {\n    if (maybe_t) |t| std.debug.print(\"{s}: {d}°C\\n\", .{ name, t });\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "zip",
            "v": "names.len == temps.len (3)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Zig beépített multi-object `for` ciklusa segéd-index nélkül párosítja a párhuzamos tömböket (SoA barát!).",
          "en": "Built-in multi-object `for` zips Struct-of-Arrays cleanly with zero manual index variable.",
          "zh": "原生多对象 `for` 无需手动索引，天然契合高性能 SoA（数组结构体）布局。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "skip",
            "v": "Lake (null) skipped"
          }
        ],
        "out": [
          "Hill: -7°C",
          "Park: -2°C"
        ],
        "explain": {
          "hu": "A `maybe_t` kicsomagolása kizárja a `Lake` offline állomást.",
          "en": "Unwrapping `maybe_t` skips offline `Lake` while printing active stations.",
          "zh": "解包 `maybe_t` 精准跳过离线 `Lake`，仅输出在线站点。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit garantál a Zig `for (a, b) |x, y|` ciklus futásidőben?",
        "en": "What does Zig's multi-slice `for (a, b) |x, y|` assert automatically?",
        "zh": "Zig 多切片 `for (a, b) |x, y|` 会自动断言什么？"
      },
      "opts": [
        {
          "hu": "Hogy `a.len == b.len`",
          "en": "That `a.len == b.len`",
          "zh": "`a.len == b.len` 长度严格相等"
        },
        {
          "hu": "Hogy `a` rendezett",
          "en": "That `a` is sorted",
          "zh": "`a` 已有序"
        },
        {
          "hu": "Hogy nincs benne 0",
          "en": "No zeros exist",
          "zh": "不含 0"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a tökéletes minta adatorientált (Data-Oriented Design / SoA) Zig kódhoz.",
        "en": "This is the idiomatic Data-Oriented Design loop for SoA layouts in Zig.",
        "zh": "这是 Zig 面向数据设计（DOD）的经典惯用循环。"
      }
    }
  },
  {
    "id": "09-pointers-const-many",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Mutatók: `*T`, `[*]T`, `[]T` és explicit szándék",
      "en": "Pointer Types: `*T`, `[*]T` vs Slices `[]T`",
      "zh": "指针家族：`*T`、`[*]T` 与切片 `[]T` 的明确语义"
    },
    "summary": {
      "hu": "Különböztesd meg az egyetlen elemre mutató `*T`-t, a szeletet (`[]T`) és a C FFI-hez használt több-elemes `[*]T`-t.",
      "en": "Distinguish single-item `*T`, bounded slices `[]T`, and C-interop many-item pointers `[*]T`.",
      "zh": "清晰区分单元素指针 `*T`、带长度切片 `[]T` 与 C 互操作多元素指针 `[*]T`。"
    },
    "agenticNote": {
      "hu": "A Zig külön típussal választja szét az egyetlen objektumot (`*T`) a puffertől (`[]T`), így a típusrendszer elkapja a mutató-aritmetikai hibákat.",
      "en": "Separating single-item `*T` from slice `[]T` eliminates C's ambiguous `T*` pointer-arithmetic bugs.",
      "zh": "将单对象 `*T` 与切片 `[]T` 彻底拆分，消除 C 语言 `T*` 的指针算术歧义。"
    },
    "code": "fn bump(counter: *u32) void {\n    counter.* += 1;\n}\n\npub fn main() void {\n    var hits: u32 = 0;\n    bump(&hits);\n    std.debug.print(\"hits={d}\\n\", .{hits});\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "param",
            "v": "*u32 (single non-null item)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `*u32` garantáltan nem-null, egyetlen `u32` értékre mutat (nem lehet rajta mutató-aritmetikát végezni!).",
          "en": "`*u32` is non-null and points to exactly one `u32` (pointer arithmetic is disallowed on `*T`).",
          "zh": "`*u32` 保证非空且只指向单个 `u32`，禁止随意做指针加减。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "deref",
            "v": "counter.* += 1"
          }
        ],
        "out": [
          "hits=1"
        ],
        "explain": {
          "hu": "A postfix `.*` dereferencia olvasható láncolást ad (`ptr.*.field` vagy közvetlen `ptr.field`).",
          "en": "Postfix `.*` dereferencing reads cleanly left-to-right.",
          "zh": "后缀 `.*` 解引用从左到右阅读极度清晰。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Lehet-e egy sima `*i32` mutató `null` Zigben?",
        "en": "Can a plain `*i32` pointer ever be `null` in Zig?",
        "zh": "Zig 中普通 `*i32` 指针能否为 `null`？"
      },
      "opts": [
        {
          "hu": "Nem — nullable mutatóhoz explicit `?*i32` kell",
          "en": "No — nullable pointers must be explicitly typed `?*i32`",
          "zh": "不能——可空指针必须显式声明为 `?*i32`"
        },
        {
          "hu": "Igen, mint C-ben",
          "en": "Yes, just like C",
          "zh": "可以，和 C 一样"
        },
        {
          "hu": "Csak Release módban",
          "en": "Only in Release mode",
          "zh": "仅在 Release 模式"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A nem-null alapértelmezés drasztikusan csökkenti a null-pointer összeomlásokat rendszerszintű kódban.",
        "en": "Non-null pointers by default eliminate an entire class of systems crashes.",
        "zh": "默认非空指针从类型系统层面消灭了大量系统级崩溃。"
      }
    }
  },
  {
    "id": "10-builtin-testing",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Beépített `test` blokkok és `std.testing.allocator`",
      "en": "Built-In `test` Blocks & Leak-Detecting `std.testing.allocator`",
      "zh": "内置 `test` 测试块与内存泄漏检测分配器"
    },
    "summary": {
      "hu": "Írj unit teszteket közvetlenül a forrásfájlok mellé és kapj el minden egyes bájt memóriaszivárgást automatikusan!",
      "en": "Write first-class `test` blocks right beside code and catch 1-byte memory leaks automatically with `std.testing.allocator`.",
      "zh": "在源码旁编写一等公民 `test` 块，并用 `std.testing.allocator` 自动抓捕 1 字节级内存泄漏！"
    },
    "agenticNote": {
      "hu": "A `zig build test` a világ egyik legjobb önjavító ágens-kapuja: egyszerre ellenőrzi a típusokat, logikát ÉS a memóriaszivárgást!",
      "en": "`zig build test` is an unmatched verifier gate for coding agents: checking types, assertions, AND memory leaks in one command!",
      "zh": "`zig build test` 是编码智能体的终极门禁：单条命令同步校验类型、断言与零内存泄漏！"
    },
    "code": "const std = @import(\"std\");\n\ntest \"testing allocator catches leaks automatically\" {\n    const alloc = std.testing.allocator;\n    const buf = try alloc.alloc(u8, 16);\n    defer alloc.free(buf);\n    try std.testing.expectEqual(@as(usize, 16), buf.len);\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "allocator",
            "v": "std.testing.allocator (leak tracker)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std.testing.allocator` nyilvántart minden foglalást és felszabadítást — ha elfelejted a `defer alloc.free(buf)`-ot, a teszt azonnal elbukik!",
          "en": "`std.testing.allocator` tracks every allocation — omit `defer alloc.free(buf)` and the test fails with a stack trace!",
          "zh": "`std.testing.allocator` 追踪每次分配，只要漏写释放测试立即报错并给出调用栈！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "result",
            "v": "1/1 passed, 0 bytes leaked"
          }
        ],
        "out": [
          "All 1 tests passed."
        ],
        "explain": {
          "hu": "Azonnali, zéró-beállítású memória-audit minden `zig build test` futásnál.",
          "en": "Instant zero-config leak auditing on every `zig build test` run.",
          "zh": "每次 `zig build test` 自动附带零配置内存泄漏审计。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy Zig `test` blokkban lefoglalsz memóriát `std.testing.allocator`-rel, de elfelejted felszabadítani?",
        "en": "What happens if a Zig `test` allocates with `std.testing.allocator` and forgets to free it?",
        "zh": "在 Zig `test` 中用 `std.testing.allocator` 分配内存却忘释放会怎样？"
      },
      "opts": [
        {
          "hu": "A `zig build test` automatikusan elbukik és kiírja a szivárgás stack trace-ét",
          "en": "`zig build test` automatically fails and prints the exact leak stack trace",
          "zh": "`zig build test` 自动失败并打印泄漏位置的完整调用栈"
        },
        {
          "hu": "A GC feltakarítja",
          "en": "GC cleans it up",
          "zh": "GC 会回收"
        },
        {
          "hu": "Nem veszi észre",
          "en": "Goes unnoticed",
          "zh": "无法察觉"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez teszi a Ziget álom-nyelvvé önjavító rendszerszintű AI ágensek számára!",
        "en": "Automatic leak detection turns `zig build test` into an ironclad guardrail for AI agents.",
        "zh": "自动泄漏检测让 `zig build test` 成为 AI 智能体的钢铁防线。"
      }
    }
  },
  {
    "id": "11-explicit-allocators",
    "num": 11,
    "track": "memory_allocators",
    "tier": "free",
    "title": {
      "hu": "Nincs rejtett heap: Az explicit `std.mem.Allocator` interfész",
      "en": "No Hidden Allocations: The Explicit `std.mem.Allocator` Interface",
      "zh": "零隐藏堆分配：显式传入 `std.mem.Allocator`"
    },
    "summary": {
      "hu": "Értsd meg, miért kap minden memóriát foglaló Zig függvény explicit `allocator: std.mem.Allocator` paramétert.",
      "en": "Learn why every heap-allocating Zig function accepts an explicit `std.mem.Allocator` parameter.",
      "zh": "理解为何每个涉及堆分配的 Zig 函数都必须显式接收 `std.mem.Allocator`。"
    },
    "agenticNote": {
      "hu": "Explicit allokátorral ugyanazt az MCP JSON parszert futtathatod tesztben szivárgás-ellenőrzővel, élesben arénával, beágyazva pedig stack bufferrel!",
      "en": "Explicit allocators let one MCP parser run with leak-tracking in tests, Arenas in prod, and fixed stack buffers in sandboxes!",
      "zh": "显式分配器让同一套 MCP 解析器在测试用泄漏检测、生产用 Arena、沙箱用固定栈缓冲！"
    },
    "code": "const std = @import(\"std\");\n\nfn formatStation(alloc: std.mem.Allocator, name: []const u8, temp: i32) ![]u8 {\n    return std.fmt.allocPrint(alloc, \"{s}: {d}°C\", .{ name, temp });\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "contract",
            "v": "caller owns returned []u8"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha egy függvény `allocator`-t kér, a hívó azonnal tudja, hogy heap-foglalás történik és övé a felszabadítás joga.",
          "en": "Taking an `allocator` parameter makes allocation cost and ownership crystal clear at the call site.",
          "zh": "签名接收 `allocator` 让调用方一眼看清堆分配开销与释放责任。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "oom_safe",
            "v": "returns error.OutOfMemory"
          }
        ],
        "out": [
          "\"Park: -2°C\""
        ],
        "explain": {
          "hu": "Memóriahiánynál a Zig nem összeomlik, hanem tiszta `error.OutOfMemory` hibát ad vissza!",
          "en": "Out-of-memory returns a recoverable `error.OutOfMemory` instead of crashing the process.",
          "zh": "内存不足时返回可恢复的 `error.OutOfMemory`，绝不直接崩溃。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért nincs globális rejtett allokátor a Zig standard könyvtárban?",
        "en": "Why does Zig's standard library avoid hidden global allocators?",
        "zh": "为什么 Zig 标准库避免使用隐藏的全局分配器？"
      },
      "opts": [
        {
          "hu": "A hívó választja meg a stratégiát (Arena, FixedBuffer, Testing) és kezelheti az OOM-ot",
          "en": "Callers control memory strategy (Arena, FixedBuffer, Testing) and handle OOM cleanly",
          "zh": "让调用方自由掌控内存策略（Arena/固定缓冲/测试）并显式处理 OOM"
        },
        {
          "hu": "Mert Zig nem támogatja a heap-et",
          "en": "Zig has no heap",
          "zh": "Zig 不支持堆内存"
        },
        {
          "hu": "Csak Windows miatt",
          "en": "Only for Windows",
          "zh": "只为兼容 Windows"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az explicit allokátor-injektálás a Zig egyik legmeghatározóbb mérnöki alapelve.",
        "en": "Explicit allocator injection is one of Zig's defining engineering superpowers.",
        "zh": "显式分配器注入是 Zig 最核心的工程设计哲学。"
      }
    }
  },
  {
    "id": "12-arena-allocator",
    "num": 12,
    "track": "memory_allocators",
    "tier": "free",
    "title": {
      "hu": "ArenaAllocator: Egykattintásos takarítás kérésenként",
      "en": "ArenaAllocator: O(1) Bulk Cleanup Per Request or Turn",
      "zh": "ArenaAllocator：单次请求/回合的 O(1) 批量释放"
    },
    "summary": {
      "hu": "Csoportosítsd egy teljes MCP kérés vagy ReAct kör foglalásait egy `ArenaAllocator`-ba és szabadítsd fel egyetlen `arena.deinit()`-tel!",
      "en": "Group every temporary allocation of an MCP request or ReAct turn into one `ArenaAllocator` and free it all in one shot.",
      "zh": "把单次 MCP 请求或 ReAct 回合的全部临时分配收入 `ArenaAllocator`，末尾一次 `deinit()` 清空。"
    },
    "agenticNote": {
      "hu": "MCP szervereknél az kérés-szintű `ArenaAllocator` villámgyors (nincs fragmentáció) és lehetetlenné teszi a kérésen belüli szivárgást!",
      "en": "Per-request Arenas make MCP servers blazing fast with zero fragmentation and zero intra-request leaks.",
      "zh": "按请求分配 Arena 让 MCP 服务器极速无碎片，杜绝单次请求内部泄漏。"
    },
    "code": "var arena = std.heap.ArenaAllocator.init(backing_alloc);\ndefer arena.deinit();\nconst a = arena.allocator();\n\nconst msg1 = try std.fmt.allocPrint(a, \"Hill={d}\", .{-7});\nconst msg2 = try std.fmt.allocPrint(a, \"Park={d}\", .{-2});\n_ = .{ msg1, msg2 }; // Both freed in one shot by arena.deinit()!",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "arena",
            "v": "wraps backing_alloc"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `ArenaAllocator` nagy blokkokat kér a háttér-allokátortól és bump-pointerrel szeleteli őket ki.",
          "en": "`ArenaAllocator` grabs slabs from the backing allocator and bump-allocates in nanoseconds.",
          "zh": "`ArenaAllocator` 批量向底层申请大块并用指针递增纳秒级分配。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "cleanup",
            "v": "1 call frees N allocations"
          }
        ],
        "out": [
          "Freed msg1 + msg2 in O(1) slabs"
        ],
        "explain": {
          "hu": "A `defer arena.deinit()` a függvény végén egyszerre dobja el az összes köztes sztringet és JSON fát.",
          "en": "`defer arena.deinit()` reclaims every temporary string and parsed JSON tree at once.",
          "zh": "`defer arena.deinit()` 一次性回收所有临时字符串与解析树。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik munkaterheléshez ideális az `ArenaAllocator`?",
        "en": "Which workload is `ArenaAllocator` ideal for?",
        "zh": "`ArenaAllocator` 最适合哪类工作负载？"
      },
      "opts": [
        {
          "hu": "Rövid élettartamú fázisok (HTTP/MCP kérés, egy ReAct kör, játék képkocka), ahol együtt szabadul fel minden",
          "en": "Scoped phases (HTTP/MCP request, one ReAct turn, game frame) freed together at the end",
          "zh": "生命周期一致的阶段性任务（HTTP/MCP 请求、单轮 ReAct、游戏帧），结束时整体释放"
        },
        {
          "hu": "Végtelenül élő globális cache",
          "en": "Forever-lived global caches",
          "zh": "永不释放的全局缓存"
        },
        {
          "hu": "Lemezre írás",
          "en": "Disk I/O",
          "zh": "磁盘写入"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Hosszú távú ciklusban használd az `arena.reset(.retain_capacity)` hívást, hogy a memóriát újrahasznosítsd!",
        "en": "In a server loop, call `arena.reset(.retain_capacity)` between requests to reuse the warm slabs!",
        "zh": "在服务循环中调用 `arena.reset(.retain_capacity)` 复用已预热内存块！"
      }
    }
  },
  {
    "id": "13-fixed-buffer-allocator",
    "num": 13,
    "track": "memory_allocators",
    "tier": "free",
    "title": {
      "hu": "FixedBufferAllocator: Kemény memóriakorlát heap nélkül",
      "en": "FixedBufferAllocator: Hard Memory Quotas With Zero Heap",
      "zh": "FixedBufferAllocator：零堆硬内存配额沙箱"
    },
    "summary": {
      "hu": "Adj pontos 4 KB stack-puffert egy parszernak — ha túllépi, garantáltan `error.OutOfMemory`-val megáll!",
      "en": "Hand a parser a strict 4 KB stack buffer — any oversized input hits `error.OutOfMemory` deterministically.",
      "zh": "向解析器提供严格的 4 KB 栈缓冲，任何超限输入确定性触发 `error.OutOfMemory`。"
    },
    "agenticNote": {
      "hu": "Ez a tökéletes Zero-Trust memóriaketrec nem megbízható MCP payloadokhoz: egy 100 MB-os JSON bomba 10 mikroszekundum alatt elutasításra kerül!",
      "en": "The ultimate zero-trust memory cage for untrusted MCP payloads: a 100 MB JSON bomb fails cleanly in microseconds!",
      "zh": "抵御恶意 JSON 炸弹的终极零信任内存笼，超限载荷微秒级安全拒止！"
    },
    "code": "var stack_buf: [4096]u8 = undefined;\nvar fba = std.heap.FixedBufferAllocator.init(&stack_buf);\nconst alloc = fba.allocator();\n\nconst slice = try alloc.alloc(u8, 128);\nstd.debug.print(\"Used {d}/4096 bytes on stack\\n\", .{fba.end_index});",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "heap_calls",
            "v": "0 syscalls"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen `malloc` vagy operációs rendszer rendszerhívás sem történik!",
          "en": "Zero OS syscalls and zero heap fragmentation — everything lives in `stack_buf`.",
          "zh": "零操作系统堆调用、零碎片，全部数据位于栈上 `stack_buf`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "quota",
            "v": "128 / 4096 bytes"
          }
        ],
        "out": [
          "Used 128/4096 bytes on stack"
        ],
        "explain": {
          "hu": "Ha a kérés 4097 bájtot próbál foglalni, `error.OutOfMemory` visszatéréssel biztonságosan megáll.",
          "en": "Trying to allocate byte 4097 returns `error.OutOfMemory` cleanly without crashing.",
          "zh": "一旦尝试申请第 4097 字节即安全返回 `error.OutOfMemory`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy `FixedBufferAllocator` elfogyasztja a neki adott 4 KB puffert?",
        "en": "What happens when a `FixedBufferAllocator` exhausts its 4 KB backing buffer?",
        "zh": "当 `FixedBufferAllocator` 耗尽预设 4 KB 缓冲区时会发生什么？"
      },
      "opts": [
        {
          "hu": "`error.OutOfMemory` hibát ad vissza biztonságosan",
          "en": "Cleanly returns `error.OutOfMemory`",
          "zh": "安全返回 `error.OutOfMemory` 错误"
        },
        {
          "hu": "Automatikusan lefoglal RAM-ot a heapből",
          "en": "Falls back to heap automatically",
          "zh": "自动转去堆上分配"
        },
        {
          "hu": "Buffer overflow-t okoz",
          "en": "Causes buffer overflow",
          "zh": "导致缓冲区溢出"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kiváló determinisztikus memóriakorlát beágyazott rendszerekhez és biztonsági sandboxokhoz.",
        "en": "Deterministic memory capping for embedded firmware and agentic security sandboxes.",
        "zh": "为嵌入式固件与智能体安全沙箱提供绝对确定的内存天花板。"
      }
    }
  },
  {
    "id": "14-arraylist-hashmap",
    "num": 14,
    "track": "memory_allocators",
    "tier": "free",
    "title": {
      "hu": "std.ArrayList és std.StringHashMap",
      "en": "`std.ArrayList` & `std.StringHashMap` Collections",
      "zh": "`std.ArrayList` 动态数组与 `std.StringHashMap` 哈希表"
    },
    "summary": {
      "hu": "Használd a Zig dinamikus gyűjteményeit `Unmanaged` és standard változatban, determinisztikus `deinit()`-tel.",
      "en": "Work with Zig's dynamic `ArrayList` and `StringHashMap` collections cleanly with `defer list.deinit()`.",
      "zh": "熟练运用 Zig 动态集合类型，并配合 `defer deinit()` 保证零泄漏。"
    },
    "agenticNote": {
      "hu": "A `std.StringHashMap` gyors, nulla-GC eszköztáblát ad MCP `tool_name -> handler` lookuphoz.",
      "en": "`std.StringHashMap` powers zero-GC O(1) dispatch tables for MCP `tool_name -> handler` routing.",
      "zh": "`std.StringHashMap` 为 MCP 工具路由表提供零 GC 的 O(1) 极速分发。"
    },
    "code": "var list = std.ArrayList(i32).init(alloc);\ndefer list.deinit();\ntry list.append(-7);\ntry list.append(-2);\nstd.debug.print(\"items={d} top={d}\\n\", .{ list.items.len, list.items[1] });",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "ownership",
            "v": "defer list.deinit()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `ArrayList` `.items` mezője közvetlen `[]i32` szelet — átadható bármely szeletet váró függvénynek!",
          "en": "`list.items` is a plain `[]i32` slice you can pass directly to any slice-accepting function.",
          "zh": "`list.items` 直接就是标准 `[]i32` 切片，可零转换传给任意函数。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "items",
            "v": "[-7, -2]"
          }
        ],
        "out": [
          "items=2 top=-2"
        ],
        "explain": {
          "hu": "Az `ArrayListUnmanaged` még kisebb (nem tárolja maga mellett az allokátor-mutatót), ideális nagy adatstruktúrákba.",
          "en": "`ArrayListUnmanaged` omits the stored allocator pointer for ultra-compact structs.",
          "zh": "`ArrayListUnmanaged` 不内嵌分配器指针，结构体更加紧凑。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen típusú a `list.items` mező egy `std.ArrayList(i32)`-ben?",
        "en": "What type is the `.items` field of `std.ArrayList(i32)`?",
        "zh": "`std.ArrayList(i32)` 的 `.items` 字段是什么类型？"
      },
      "opts": [
        {
          "hu": "`[]i32` (szelet)",
          "en": "`[]i32` (a slice)",
          "zh": "`[]i32`（标准切片）"
        },
        {
          "hu": "`*anyopaque`",
          "en": "`*anyopaque`",
          "zh": "`*anyopaque`"
        },
        {
          "hu": "Láncolt lista",
          "en": "Linked list",
          "zh": "链表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mivel `.items` közönséges szelet, `std.mem.sort` és minden standard algoritmus közvetlenül működik rajta.",
        "en": "Because `.items` is a regular slice, `std.mem.sort` and all std algorithms work on it directly.",
        "zh": "因为 `.items` 就是标准切片，`std.mem.sort` 等标准库算法均可直接使用。"
      }
    }
  },
  {
    "id": "15-multi-array-list-dod",
    "num": 15,
    "track": "memory_allocators",
    "tier": "free",
    "title": {
      "hu": "Data-Oriented Design: std.MultiArrayList (SoA)",
      "en": "Data-Oriented Design with `std.MultiArrayList` (SoA)",
      "zh": "面向数据设计：`std.MultiArrayList`（SoA 内存布局）"
    },
    "summary": {
      "hu": "Tárolj mezőket külön, CPU-cache-barát összefüggő tömbökben egyetlen `MultiArrayList` segítségével.",
      "en": "Store struct fields in separate cache-friendly contiguous arrays automatically via `std.MultiArrayList`.",
      "zh": "通过 `std.MultiArrayList` 自动将结构体字段拆分为 CPU 缓存友好的连续数组。"
    },
    "agenticNote": {
      "hu": "Milliós vektor- vagy szenzor-adatbázis szkennelésénél a `MultiArrayList.items(.temp_c)` 4x kevesebb cache-sort tölt be!",
      "en": "Scanning `MultiArrayList.items(.temp_c)` touches only temperatures, slashing CPU cache misses by 4x!",
      "zh": "扫描 `MultiArrayList.items(.temp_c)` 仅加载温度列，大幅降低 CPU 缓存未命中！"
    },
    "code": "const Station = struct { name: []const u8, temp_c: ?i32 };\nvar list = std.MultiArrayList(Station){};\ndefer list.deinit(alloc);\ntry list.append(alloc, .{ .name = \"Hill\", .temp_c = -7 });\nconst temps = list.items(.temp_c); // contiguous []?i32!",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "layout",
            "v": "Struct-of-Arrays (SoA)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `MultiArrayList` fordítási időben (`comptime`) automatikusan szétbontja a `Station` mezőit külön tömbökké.",
          "en": "`MultiArrayList` splits `Station` fields into separate packed arrays at `comptime` automatically.",
          "zh": "`MultiArrayList` 在编译期自动把结构体各字段拆成独立紧凑数组。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "hot_slice",
            "v": "temps: []?i32"
          }
        ],
        "out": [
          "Hot scan touches ONLY temp_c bytes"
        ],
        "explain": {
          "hu": "A hőmérséklet-keresés közben a nevek (`.name`) egyáltalán nem szennyezik a CPU L1 gyorsítótárat.",
          "en": "Temperature scans never pull unused `.name` strings into L1 cache.",
          "zh": "遍历温度时完全不把无关的站点名称拉入 L1 缓存。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gyorsabb sokszor a `MultiArrayList` a sima `ArrayList`-nél nagy táblázatos adatokon?",
        "en": "Why does `MultiArrayList` often outperform `ArrayList` on large tabular scans?",
        "zh": "为什么大批量表格式扫描时 `MultiArrayList` 常快于普通 `ArrayList`？"
      },
      "opts": [
        {
          "hu": "Mert SoA elrendezésben csak a ténylegesen olvasott mezőt tölti be a CPU cache-be",
          "en": "Its SoA layout loads only the accessed field into CPU cache lines",
          "zh": "SoA 布局仅将实际访问的字段加载进 CPU 缓存行"
        },
        {
          "hu": "Mert GPU-n fut",
          "en": "It runs on GPU",
          "zh": "它在 GPU 运行"
        },
        {
          "hu": "Mert kikapcsolja a típusokat",
          "en": "Disables types",
          "zh": "禁用类型检查"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Zig `comptime` reflexiója 0 makróval, típusbiztosan adja a Data-Oriented Design teljesítményét.",
        "en": "Zig `comptime` reflection delivers Data-Oriented Design cleanly with zero codegen.",
        "zh": "Zig 编译期反射零代码生成即可赋予极致的面向数据性能。"
      }
    }
  },
  {
    "id": "16-debug-allocator-safety",
    "num": 16,
    "track": "memory_allocators",
    "tier": "free",
    "title": {
      "hu": "DebugAllocator (0.14): Use-After-Free és Double-Free védelem",
      "en": "Zig 0.14 `DebugAllocator`: Catching Use-After-Free & Leaks",
      "zh": "Zig 0.14 `DebugAllocator`：捕获释放后使用与泄漏"
    },
    "summary": {
      "hu": "Használd a Zig 0.14 megújult `std.heap.DebugAllocator(.{})` allokátorát fejlesztés közben minden memória-hiba elkapására.",
      "en": "Use Zig 0.14's `std.heap.DebugAllocator(.{})` during development to trap leaks and double-frees immediately.",
      "zh": "在开发期使用 Zig 0.14 `DebugAllocator` 实时揪出双重释放与内存泄漏。"
    },
    "agenticNote": {
      "hu": "Fejlesztési és CI futtatásokban `DebugAllocator`, éles binárisban pedig `std.heap.smp_allocator` (0.14 többmagos allokátor) adja a csúcssebességet!",
      "en": "Pair `DebugAllocator` in dev/CI with Zig 0.14's fast `std.heap.smp_allocator` in ReleaseFast production!",
      "zh": "开发用 `DebugAllocator` 严抓缺陷，生产切 Zig 0.14 `smp_allocator` 飙出极限吞吐！"
    },
    "code": "var gpa: std.heap.DebugAllocator(.{}) = .init;\ndefer _ = gpa.deinit(); // reports leaks on exit\nconst alloc = gpa.allocator();\nconst item = try alloc.create(i32);\ndefer alloc.destroy(item);\nitem.* = -2;",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "zig_0_14",
            "v": "DebugAllocator(.{}).init"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Zig 0.14-ben a `DebugAllocator` váltotta a korábbi `GeneralPurposeAllocator` nevet, `.init` szintaxissal.",
          "en": "Zig 0.14 introduces `DebugAllocator(.{}).init` with clean diagnostics for leaks and double frees.",
          "zh": "Zig 0.14 推出全新 `DebugAllocator(.{}).init`，清晰诊断内存泄漏与双重释放。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "check",
            "v": ".ok (0 leaks)"
          }
        ],
        "out": [
          "gpa.deinit() == .ok"
        ],
        "explain": {
          "hu": "A `gpa.deinit()` `.leak` értéket ad vissza és stack trace-t ír stderr-re, ha bármi felszabadítatlan maradt.",
          "en": "`gpa.deinit()` returns `.leak` and prints stack traces if anything was left unfreed.",
          "zh": "若有未释放内存，`gpa.deinit()` 返回 `.leak` 并打印分配调用栈。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik új többmagos produkciós allokátort vezette be a Zig 0.14?",
        "en": "Which new multi-core production allocator was introduced in Zig 0.14?",
        "zh": "Zig 0.14 新引入的高性能多核生产分配器叫什么？"
      },
      "opts": [
        {
          "hu": "`std.heap.smp_allocator`",
          "en": "`std.heap.smp_allocator`",
          "zh": "`std.heap.smp_allocator`"
        },
        {
          "hu": "`std.heap.gc_allocator`",
          "en": "`std.heap.gc_allocator`",
          "zh": "`std.heap.gc_allocator`"
        },
        {
          "hu": "`std.heap.malloc_only`",
          "en": "`std.heap.malloc_only`",
          "zh": "`std.heap.malloc_only`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az `smp_allocator` szál-helyi (per-thread) gyorsítótárral skálázódik többmagos szervereken!",
        "en": "`std.heap.smp_allocator` delivers fast multi-threaded scaling for ReleaseFast services.",
        "zh": "`std.heap.smp_allocator` 为多线程 ReleaseFast 服务提供强劲的并发扩展性能。"
      }
    }
  },
  {
    "id": "17-strings-utf8-fmt",
    "num": 17,
    "track": "memory_allocators",
    "tier": "free",
    "title": {
      "hu": "UTF-8 szövegek, `std.mem` és zero-alloc formázás",
      "en": "UTF-8 Slices, `std.mem` & Zero-Alloc Buffer Formatting",
      "zh": "UTF-8 字符串切片与零分配缓冲区格式化"
    },
    "summary": {
      "hu": "Formázz szöveget heap nélkül `std.fmt.bufPrint`-tel és bonts sorokat `std.mem.splitScalar`-ral.",
      "en": "Format strings into stack buffers via `std.fmt.bufPrint` and split lines with zero-copy `std.mem.splitScalar`.",
      "zh": "用 `std.fmt.bufPrint` 零堆格式化，并用零拷贝 `std.mem.splitScalar` 切分文本。"
    },
    "agenticNote": {
      "hu": "A `std.mem.splitScalar` nem másol egyetlen bájtot sem — villámgyors log- és NDJSON MCP-stream feldolgozás!",
      "en": "`std.mem.splitScalar` copies zero bytes — ideal for ultra-fast NDJSON MCP stream framing.",
      "zh": "`std.mem.splitScalar` 零字节拷贝，极适合高速解析 NDJSON MCP 流。"
    },
    "code": "var buf: [64]u8 = undefined;\nconst line = try std.fmt.bufPrint(&buf, \"{s}={d}°C\", .{ \"Park\", -2 });\nvar it = std.mem.splitScalar(u8, line, '=');\nconst key = it.first();\nconst val = it.rest();",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "line",
            "v": "\"Park=-2°C\" (on stack)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `bufPrint` a meglévő 64 bájtos stack pufferbe ír és a tényleges hosszúságú szeletet adja vissza.",
          "en": "`bufPrint` writes directly into the 64-byte stack buffer and returns the exact slice.",
          "zh": "`bufPrint` 直接写入栈缓冲并返回精确长度切片。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "key",
            "v": "\"Park\""
          },
          {
            "k": "val",
            "v": "\"-2°C\""
          }
        ],
        "out": [
          "key=Park val=-2°C"
        ],
        "explain": {
          "hu": "A `key` és `val` ugyanarra a pufferre mutató nulla-költségű szeletek.",
          "en": "`key` and `val` are zero-copy sub-slices into the original buffer.",
          "zh": "`key` 与 `val` 均为指向原缓冲区的零拷贝子切片。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha `std.fmt.bufPrint(&buf, ...)` kimenete nem fér bele `buf`-ba?",
        "en": "What happens if `std.fmt.bufPrint(&buf, ...)` output exceeds `buf.len`?",
        "zh": "`std.fmt.bufPrint(&buf, ...)` 输出超出缓冲区长度时会怎样？"
      },
      "opts": [
        {
          "hu": "`error.NoSpaceLeft` hibát ad vissza puffer-túlírás nélkül",
          "en": "Returns `error.NoSpaceLeft` safely with zero buffer overflow",
          "zh": "安全返回 `error.NoSpaceLeft`，绝不发生缓冲区溢出"
        },
        {
          "hu": "Túlírja a stacket",
          "en": "Overflows the stack",
          "zh": "溢出栈内存"
        },
        {
          "hu": "Csendben csonkolja",
          "en": "Silently truncates",
          "zh": "静默截断"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Nincs C `sprintf` buffer overflow: a Zig explicit `error.NoSpaceLeft` hibával véd.",
        "en": "No C `sprintf` buffer overflows — Zig always guards writes with explicit `error.NoSpaceLeft`.",
        "zh": "彻底告别 C `sprintf` 溢出漏洞，显式返回 `error.NoSpaceLeft`。"
      }
    }
  },
  {
    "id": "18-std-json-parsing",
    "num": 18,
    "track": "memory_allocators",
    "tier": "free",
    "title": {
      "hu": "Típusos JSON parszolás és kiírás (`std.json`)",
      "en": "Typed JSON Parsing & Serialization with `std.json`",
      "zh": "强类型 `std.json` 解析与序列化"
    },
    "summary": {
      "hu": "Parszolj JSON-RPC üzeneteket közvetlenül Zig structokba (`parseFromSlice`) `comptime` reflexióval, külső könyvtár nélkül!",
      "en": "Deserialize JSON-RPC payloads straight into Zig structs using built-in `std.json.parseFromSlice` with zero third-party deps.",
      "zh": "借助内置 `std.json.parseFromSlice` 与编译期反射，零第三方依赖直接反序列化为 Zig 结构体。"
    },
    "agenticNote": {
      "hu": "A Zig `std.json` alapból kezeli a `?i32` mezőket: a JSON `null` Zig `null`-ra, a `0` pedig `0`-ra fordul!",
      "en": "Zig's `std.json` maps JSON `null` straight to `?i32 = null` and `0` to `0` automatically!",
      "zh": "Zig `std.json` 原生将 JSON `null` 映射为 `?i32 = null`，`0` 映射为 `0`！"
    },
    "code": "const SensorMsg = struct { station: []const u8, temp_c: ?i32 };\nconst raw = \"{\\\"station\\\":\\\"Lake\\\",\\\"temp_c\\\":null}\";\nconst parsed = try std.json.parseFromSlice(SensorMsg, alloc, raw, .{});\ndefer parsed.deinit();\nstd.debug.print(\"{s} online={}\\n\", .{ parsed.value.station, parsed.value.temp_c != null });",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "parsed",
            "v": "Parsed(SensorMsg) with own Arena"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `parseFromSlice` saját belső arénát hoz létre, amit a `defer parsed.deinit()` egyetlen hívással felszabadít!",
          "en": "`parseFromSlice` manages its own internal arena freed cleanly in one `defer parsed.deinit()` call.",
          "zh": "`parseFromSlice` 内置独立 Arena，结尾一行 `defer parsed.deinit()` 全部回收。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "temp_c",
            "v": "null (online=false)"
          }
        ],
        "out": [
          "Lake online=false"
        ],
        "explain": {
          "hu": "Ha a bemenetben `\"temp_c\": 0` érkezik, `parsed.value.temp_c` értéke `0` és `online=true`!",
          "en": "When `\"temp_c\": 0` arrives, `parsed.value.temp_c` is `0` and `online=true`!",
          "zh": "当输入 `\"temp_c\": 0` 时，`temp_c` 准确为 `0` 且 `online=true`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kell `defer parsed.deinit()`-et hívni `std.json.parseFromSlice` után?",
        "en": "Why must you call `defer parsed.deinit()` after `std.json.parseFromSlice`?",
        "zh": "调用 `std.json.parseFromSlice` 后为何必须执行 `defer parsed.deinit()`？"
      },
      "opts": [
        {
          "hu": "Felszabadítja a JSON parszoláshoz használt belső arénát és minden lefoglalt sztringet",
          "en": "Frees the internal arena holding parsed slices and unescaped strings",
          "zh": "释放解析过程内部 Arena 占用的所有切片与反转义字符串"
        },
        {
          "hu": "Elmenti fájlba",
          "en": "Saves to disk",
          "zh": "保存到磁盘"
        },
        {
          "hu": "Nem szükséges",
          "en": "Not needed",
          "zh": "不需要"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `std.testing.allocator` azonnal jelezné, ha lemaradna a `parsed.deinit()`!",
        "en": "`std.testing.allocator` immediately flags any forgotten `parsed.deinit()`.",
        "zh": "漏写 `parsed.deinit()` 会被 `std.testing.allocator` 立即捕获。"
      }
    }
  },
  {
    "id": "19-comptime-generics",
    "num": 19,
    "track": "comptime_systems",
    "tier": "free",
    "title": {
      "hu": "`comptime`: Generikus típusok ugyanazzal a nyelvvel",
      "en": "`comptime`: First-Class Generics Without Macros or Templates",
      "zh": "`comptime`：零宏零模板的一等编译期泛型"
    },
    "summary": {
      "hu": "Írj típus-generáló függvényeket (`fn RingBuffer(comptime T: type) type`) sima Zig kóddal!",
      "en": "Write generic data structures by taking `comptime T: type` parameters in ordinary Zig functions.",
      "zh": "用普通 Zig 函数接收 `comptime T: type` 直接编写泛型数据结构。"
    },
    "agenticNote": {
      "hu": "A Zigben nincs külön makrónyelv vagy C++ template rémálom — a `comptime` fordítási időben futtatja ugyanazt a tiszta Zig kódot!",
      "en": "Zero separate macro language: `comptime` runs normal Zig code at compile time, making agent code generation ultra-clean.",
      "zh": "无需另学宏语言：`comptime` 在编译期直接运行普通 Zig 代码，极大降低智能体生成复杂度。"
    },
    "code": "fn maxOptional(comptime T: type, a: ?T, b: ?T) ?T {\n    if (a == null) return b;\n    if (b == null) return a;\n    return @max(a.?, b.?);\n}\n\n// Monomorphized at compile time for i32 and f64!\nconst res = maxOptional(i32, -7, -2); // => -2",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "comptime_param",
            "v": "T = i32"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `comptime T: type` paraméter fordítási időben specializálja a függvényt nulla futásidejű költséggel.",
          "en": "`comptime T: type` specializes the function at compile time with zero runtime overhead.",
          "zh": "`comptime T: type` 在编译期单态化特化，零运行时开销。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "res",
            "v": "?i32 = -2"
          }
        ],
        "out": [
          "-2"
        ],
        "explain": {
          "hu": "Ugyanez a tiszta függvény hibátlanul működik `i32`, `i64` vagy `f64` opcionális értékeken is!",
          "en": "One concise function works seamlessly on `?i32`, `?i64`, or `?f64`.",
          "zh": "一套简洁代码无缝适用于 `?i32`、`?i64` 与 `?f64`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan működnek a generikusok Zigben?",
        "en": "How are generics expressed in Zig?",
        "zh": "Zig 中如何实现泛型？"
      },
      "opts": [
        {
          "hu": "Függvényekkel, amelyek `comptime T: type` paramétert vesznek át",
          "en": "Ordinary functions taking `comptime T: type` parameters",
          "zh": "接收 `comptime T: type` 参数的普通函数"
        },
        {
          "hu": "C++ `template<typename T>` szintaxissal",
          "en": "C++ `template<typename T>` syntax",
          "zh": "C++ 模板语法"
        },
        {
          "hu": "Futásidejű reflexióval",
          "en": "Runtime reflection only",
          "zh": "仅靠运行时反射"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A típusok elsőrendű értékek `comptime`-ban — ez teszi a Zig metaprogramozást olyan elegánssá.",
        "en": "Types are first-class values at `comptime` — zero separate template mini-language.",
        "zh": "类型在编译期即一等公民值，彻底告别割裂的模板子语言。"
      }
    }
  },
  {
    "id": "20-comptime-reflection",
    "num": 20,
    "track": "comptime_systems",
    "tier": "free",
    "title": {
      "hu": "`@typeInfo` és `inline for`: Fordítási idejű reflexió",
      "en": "`@typeInfo` & `inline for`: Compile-Time Schema Generation",
      "zh": "`@typeInfo` 与 `inline for`：编译期自省生成 JSON Schema"
    },
    "summary": {
      "hu": "Járd be egy struct mezőit fordítási időben és generálj automatikus MCP JSON Schema-t vagy CLI súgót!",
      "en": "Walk struct fields at compile time with `@typeInfo` and `inline for` to auto-generate MCP tool schemas.",
      "zh": "用 `@typeInfo` 与 `inline for` 在编译期遍历结构体字段，自动生成 MCP 工具 Schema。"
    },
    "agenticNote": {
      "hu": "Sosem csúszik szét a Zig struct és az MCP JSON Schema — a fordító közvetlenül a struct mezőiből állítja elő!",
      "en": "Your Zig struct and MCP JSON Schema never drift when `comptime` derives the schema straight from `@typeInfo`!",
      "zh": "由 `@typeInfo` 在编译期直接推导 MCP Schema，结构定义与工具契约永不漂移！"
    },
    "code": "fn printFields(comptime T: type) void {\n    inline for (@typeInfo(T).@\"struct\".fields) |f| {\n        std.debug.print(\"field={s} type={s}\\n\", .{ f.name, @typeName(f.type) });\n    }\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "zig_0_14",
            "v": "@typeInfo(T).@\"struct\".fields"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Zig 0.14 kisbetűs tagneveket használ (`@\"struct\"`), az `inline for` pedig fordítási időben kibontja a ciklust!",
          "en": "Zig 0.14 uses lowercase `@typeInfo` tags (`.@\"struct\"`), and `inline for` unrolls the loop at compile time!",
          "zh": "Zig 0.14 采用小写 `@typeInfo` 标签，配合 `inline for` 在编译期完全展开循环！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "runtime_cost",
            "v": "0 reflection overhead"
          }
        ],
        "out": [
          "field=station type=[]const u8",
          "field=temp_c type=?i32"
        ],
        "explain": {
          "hu": "Futásidőben nincs reflexiós tábla — tiszta, beágyazott gépi kód marad.",
          "en": "Zero runtime reflection metadata — pure specialized machine code.",
          "zh": "零运行时反射元数据开销，全部展开为极致机器码。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miben különbözik az `inline for` a hagyományos `for`-tól Zigben?",
        "en": "How does `inline for` differ from a regular `for` loop in Zig?",
        "zh": "Zig 中 `inline for` 与普通 `for` 有何区别？"
      },
      "opts": [
        {
          "hu": "Fordítási időben bontódik ki, így eltérő típusú mezőkön is végig tud menni",
          "en": "Unrolls at compile time so each iteration can operate on a different type",
          "zh": "在编译期完全展开，每次迭代都能处理不同字段类型"
        },
        {
          "hu": "Párhuzamosan fut CPU szálakon",
          "en": "Runs across OS threads",
          "zh": "多线程并行运行"
        },
        {
          "hu": "Csak számokra jó",
          "en": "Numbers only",
          "zh": "只支持数字"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez teszi lehetővé a `std.json`, `std.fmt` és saját MCP séma-generátorok tiszta Zig implementációját.",
        "en": "This powers `std.json`, `std.fmt`, and zero-overhead MCP schema generators.",
        "zh": "这正是 `std.json`、`std.fmt` 与零开销 Schema 生成器的底层引擎。"
      }
    }
  },
  {
    "id": "21-simd-vectors",
    "num": 21,
    "track": "comptime_systems",
    "tier": "free",
    "title": {
      "hu": "Hordozható SIMD (`@Vector`) vektor-matematikához",
      "en": "Portable SIMD (`@Vector`) for Blazing Vector Math",
      "zh": "可移植 SIMD（`@Vector`）：极速向量运算"
    },
    "summary": {
      "hu": "Gyorsíts fel 4x–8x vektor-szorzást és koszinusz-hasonlóságot egyetlen `@Vector(8, f32)` típussal x86-on és ARM-on egyaránt.",
      "en": "Accelerate dot products and cosine similarity 4x–8x across x86 AVX and Apple Silicon NEON using `@Vector(8, f32)`.",
      "zh": "用原生 `@Vector(8, f32)` 在 x86 AVX 与 Apple Silicon NEON 上获得 4–8 倍向量加速。"
    },
    "agenticNote": {
      "hu": "Helyi Vector RAG keresésnél 100 000 dokumentum koszinusz-hasonlósága ezredmásodpercek alatt lefut Zig `@Vector`-ral Python/C++ nélkül!",
      "en": "Local RAG cosine scoring over 100k vectors runs in milliseconds with Zig `@Vector` — zero C++ intrinsics needed!",
      "zh": "用 Zig `@Vector` 本地计算十万条向量余弦相似度仅需毫秒级，无需手写 C++ 内联汇编！"
    },
    "code": "fn dotSimd(a: []const f32, b: []const f32) f32 {\n    const V = @Vector(4, f32);\n    var acc: V = @splat(0.0);\n    var i: usize = 0;\n    while (i + 4 <= a.len) : (i += 4) {\n        const va: V = a[i..][0..4].*;\n        const vb: V = b[i..][0..4].*;\n        acc += va * vb;\n    }\n    return @reduce(.Add, acc);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "simd",
            "v": "@Vector(4, f32) -> NEON / SSE"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `@Vector(4, f32)` automatikusan ARM NEON vagy x86 SSE/AVX regiszter-utasításokra fordul!",
          "en": "`@Vector(4, f32)` compiles natively to ARM NEON or x86 SSE/AVX hardware vector instructions!",
          "zh": "`@Vector(4, f32)` 自动编译为 ARM NEON 或 x86 SSE/AVX 硬件向量指令！"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "reduce",
            "v": "@reduce(.Add, acc)"
          }
        ],
        "out": [
          "Dot product = 0.942 in 12ns"
        ],
        "explain": {
          "hu": "A `@reduce(.Add, acc)` összeadja a 4 sávot egyetlen skalár `f32`-be.",
          "en": "`@reduce(.Add, acc)` horizontally sums all 4 vector lanes into a single `f32`.",
          "zh": "`@reduce(.Add, acc)` 将 4 条 SIMD 通道水平归约为单个标量 `f32`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `@splat(0.0)` beépített függvény egy `@Vector(4, f32)` típuson?",
        "en": "What does `@splat(0.0)` do for a `@Vector(4, f32)`?",
        "zh": "`@splat(0.0)` 对 `@Vector(4, f32)` 做什么？"
      },
      "opts": [
        {
          "hu": "Minden vektor-sávot `0.0` értékkel tölt fel: `{0.0, 0.0, 0.0, 0.0}`",
          "en": "Fills every vector lane with `0.0`: `{0.0, 0.0, 0.0, 0.0}`",
          "zh": "将向量所有通道广播填充为 `0.0`"
        },
        {
          "hu": "Törli a vektort",
          "en": "Deallocates the vector",
          "zh": "释放向量"
        },
        {
          "hu": "Csak az első elemet állítja be",
          "en": "Sets lane 0 only",
          "zh": "仅设置第 0 位"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `@splat` és `@reduce` hordozhatóvá teszi a nagy teljesítményű SIMD kódot minden CPU architektúrán.",
        "en": "`@splat` and `@reduce` keep SIMD math clean and portable across every CPU target.",
        "zh": "`@splat` 与 `@reduce` 让高性能 SIMD 代码在各架构间无缝可移植。"
      }
    }
  },
  {
    "id": "22-threads-pool-mutex",
    "num": 22,
    "track": "comptime_systems",
    "tier": "free",
    "title": {
      "hu": "Többszálúság: `std.Thread.Pool`, Mutex és Atomics",
      "en": "Concurrency: `std.Thread.Pool`, Mutex & Atomics",
      "zh": "系统并发：`std.Thread.Pool`、互斥锁与原子操作"
    },
    "summary": {
      "hu": "Futtass párhuzamos repo-audit és vektor-kereső feladatokat szál-poolon `std.Thread.WaitGroup`-pal.",
      "en": "Fan out parallel repo-audit and vector tasks across CPU cores with `std.Thread.Pool` and `WaitGroup`.",
      "zh": "用 `std.Thread.Pool` 与 `WaitGroup` 在多核 CPU 上并发扇出仓库审计与向量任务。"
    },
    "agenticNote": {
      "hu": "Az atomi számláló (`std.atomic.Value(usize)`) zármentesen gyűjti a talált problémák számát párhuzamos szálakról.",
      "en": "`std.atomic.Value(usize)` aggregates finding counts lock-free across worker threads.",
      "zh": "`std.atomic.Value(usize)` 无锁汇总多线程并发扫描出的问题计数。"
    },
    "code": "var pool: std.Thread.Pool = undefined;\ntry pool.init(.{ .allocator = alloc, .n_jobs = 4 });\ndefer pool.deinit();\n\nvar wg: std.Thread.WaitGroup = .{};\nvar found = std.atomic.Value(usize).init(0);\npool.spawnWg(&wg, scanShard, .{ &found });\nwg.wait();",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "pool",
            "v": "4 OS worker threads"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std.Thread.Pool` újrahasznosítja a munkaszálakat, elkerülve a folyamatos szál-létrehozás költségét.",
          "en": "`std.Thread.Pool` reuses OS threads cleanly without per-task spawn overhead.",
          "zh": "`std.Thread.Pool` 复用系统线程池，免除频繁建销毁线程开销。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "sync",
            "v": "WaitGroup + atomic counter"
          }
        ],
        "out": [
          "4 shards scanned cleanly, found=2"
        ],
        "explain": {
          "hu": "A `spawnWg` + `wg.wait()` megvárja minden párhuzamos feladat befejezését adatverseny nélkül.",
          "en": "`spawnWg` + `wg.wait()` joins every worker deterministically with zero data races.",
          "zh": "`spawnWg` 配合 `wg.wait()` 安全等待全部并发任务收口。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `std.atomic.Value(usize)`-t használni egy egyszerű `var count: usize` helyett több szálból történő növeléshez?",
        "en": "Why use `std.atomic.Value(usize)` instead of a plain `var count: usize` when multiple threads increment it?",
        "zh": "多线程同时递增计数器时为何必须用 `std.atomic.Value(usize)` 而非普通 `var`？"
      },
      "opts": [
        {
          "hu": "Megelőzi az adatversenyt (data race) és az elveszett növeléseket zár nélkül",
          "en": "Prevents data races and lost increments without taking a mutex",
          "zh": "无需加锁即可消除数据竞争与计数丢失"
        },
        {
          "hu": "Kisebb a memóriája",
          "en": "Uses less memory",
          "zh": "占用更少内存"
        },
        {
          "hu": "Automatikusan kiírja stdout-ra",
          "en": "Auto-prints to stdout",
          "zh": "自动打印"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `found.fetchAdd(1, .monotonic)` hardveres atomi utasítást használ, villámgyors és 100%-ban biztonságos.",
        "en": "`found.fetchAdd(1, .monotonic)` compiles to one atomic hardware instruction.",
        "zh": "`fetchAdd(1, .monotonic)` 编译为单条硬件原子指令，既快又绝对安全。"
      }
    }
  },
  {
    "id": "23-c-interop-zig-cc",
    "num": 23,
    "track": "comptime_systems",
    "tier": "free",
    "title": {
      "hu": "C Interop (`@cImport`) és `zig cc` cross-compilation",
      "en": "Zero-Friction C Interop (`@cImport`) & Cross-Compilation",
      "zh": "无缝 C 互操作（`@cImport`）与一键交叉编译"
    },
    "summary": {
      "hu": "Hívj közvetlenül SQLite vagy libpq C könyvtárakat wrapper nélkül, és fordíts Linux/macOS/Windows/WASM binárisokat egyetlen gépről!",
      "en": "Import C headers like SQLite directly with `@cImport` and cross-compile to Linux, macOS, Windows, or WASM out of the box.",
      "zh": "用 `@cImport` 直接调用 SQLite 等 C 库头文件，并开箱一键交叉编译至 Linux/macOS/Windows/WASM。"
    },
    "agenticNote": {
      "hu": "A Zig beépített `cross-compilation` motorja lehetővé teszi, hogy egy macOS gépen építs statikus musl Linux MCP binárist Docker nélkül!",
      "en": "Cross-compile a static Linux `x86_64-linux-musl` MCP binary straight from macOS with zero Docker build container!",
      "zh": "在 macOS 上无需 Docker 即可直接交叉编译静态 `x86_64-linux-musl` MCP 二进制文件！"
    },
    "code": "const c = @cImport({\n    @cInclude(\"sqlite3.h\");\n});\n\n// Cross-compile from any OS:\n// zig build -Dtarget=x86_64-linux-musl -Doptimize=ReleaseSafe",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "c_interop",
            "v": "direct clang header import"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Zig közvetlenül lefordítja a C fejlécet (`sqlite3.h`) natív Zig deklarációkká — nincs kézi FFI bindgen!",
          "en": "Zig translates C headers directly into Zig bindings — zero manual bindgen boilerplate.",
          "zh": "Zig 内置翻译器直接将 C 头文件转为 Zig 声明，零手工 FFI 胶水代码。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "target",
            "v": "x86_64-linux-musl (static)"
          }
        ],
        "out": [
          "zig-out/bin/mcp_server (380 KB static ELF)"
        ],
        "explain": {
          "hu": "A `ReleaseSafe` optimalizál, miközben megtartja a határ- és túlcsordulás-ellenőrzést!",
          "en": "`ReleaseSafe` delivers full optimization while keeping bounds and overflow safety checks active!",
          "zh": "`ReleaseSafe` 在开启高性能优化的同时保留越界与溢出安全检查！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik Zig optimalizációs mód egyesíti a nagy sebességet a futásidejű határ- és túlcsordulás-ellenőrzéssel?",
        "en": "Which Zig build mode combines high optimization with runtime bounds and overflow checks?",
        "zh": "哪种 Zig 编译模式兼顾高性能优化与运行时越界/溢出安全检查？"
      },
      "opts": [
        {
          "hu": "ReleaseSafe",
          "en": "ReleaseSafe",
          "zh": "ReleaseSafe"
        },
        {
          "hu": "ReleaseFast",
          "en": "ReleaseFast",
          "zh": "ReleaseFast"
        },
        {
          "hu": "Debug",
          "en": "Debug",
          "zh": "Debug"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Hálózati szerverekhez és MCP eszközökhöz a `ReleaseSafe` az ajánlott alapértelmezett éles build mód!",
        "en": "`ReleaseSafe` is the recommended production mode for network servers and MCP binaries.",
        "zh": "网络服务与 MCP 二进制程序在生产环境首选 `ReleaseSafe`！"
      }
    }
  },
  {
    "id": "24-build-zig-system",
    "num": 24,
    "track": "comptime_systems",
    "tier": "free",
    "title": {
      "hu": "A `build.zig` és `build.zig.zon` csomagkezelő",
      "en": "The `build.zig` Build System & `build.zig.zon` Packages",
      "zh": "`build.zig` 构建系统与 `build.zig.zon` 包管理"
    },
    "summary": {
      "hu": "Konfiguráld a teljes projektet (binárisok, unit tesztek, C-függőségek) tiszta Zig nyelven Makefile/CMake nélkül.",
      "en": "Configure executables, unit tests, and hash-verified packages in pure Zig — zero CMake or Make.",
      "zh": "用纯 Zig 配置可执行文件、单元测试与哈希校验依赖包，彻底告别 CMake。"
    },
    "agenticNote": {
      "hu": "A `build.zig.zon` SHA-256 tartalom-hash-sel rögzít minden külső függőséget — 100%-os supply-chain védelem ágens projektekhez!",
      "en": "`build.zig.zon` pins every package by cryptographic content hash for tamper-proof supply-chain security.",
      "zh": "`build.zig.zon` 通过密码学哈希锁定每个依赖包，杜绝供应链投毒。"
    },
    "code": "const std = @import(\"std\");\n\npub fn build(b: *std.Build) void {\n    const target = b.standardTargetOptions(.{});\n    const optimize = b.standardOptimizeOption(.{});\n    const exe = b.addExecutable(.{ .name = \"weather\", .root_source_file = b.path(\"src/main.zig\"), .target = target, .optimize = optimize });\n    b.installArtifact(exe);\n    const tests = b.addTest(.{ .root_source_file = b.path(\"src/main.zig\"), .target = target, .optimize = optimize });\n    b.step(\"test\", \"Run unit tests\").dependOn(&b.addRunArtifact(tests).step);\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "artifact",
            "v": "zig-out/bin/weather"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `build.zig` maga is típusos Zig program — az IDE és az ágensek ugyanazt a nyelvet írják buildhez is.",
          "en": "`build.zig` is ordinary typed Zig code — no brittle YAML or CMake DSLs.",
          "zh": "`build.zig` 本身就是强类型 Zig 代码，无需脆弱的 CMake 或 YAML 脚本。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "step",
            "v": "zig build test"
          }
        ],
        "out": [
          "All 14 tests passed."
        ],
        "explain": {
          "hu": "A `zig build test` gyorsítótárazza a változatlan modulokat, így ezredmásodpercek alatt visszajelez!",
          "en": "`zig build test` caches unchanged builds so agent feedback loops complete in milliseconds.",
          "zh": "`zig build test` 具备内容哈希增量缓存，毫秒级反馈测试结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik fájl tárolja a Zig projekt deklaratív függőségeit és kriptográfiai hash-eit?",
        "en": "Which file stores a Zig project's declarative dependencies and content hashes?",
        "zh": "Zig 项目的声明式依赖与内容哈希记录在哪个文件？"
      },
      "opts": [
        {
          "hu": "build.zig.zon",
          "en": "build.zig.zon",
          "zh": "build.zig.zon"
        },
        {
          "hu": "CMakeLists.txt",
          "en": "CMakeLists.txt",
          "zh": "CMakeLists.txt"
        },
        {
          "hu": "zig.json",
          "en": "zig.json",
          "zh": "zig.json"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A ZON (Zig Object Notation) egyszerű, ember és gép által is könnyen olvasható csomagleíró formátum.",
        "en": "ZON (Zig Object Notation) is Zig's clean, hash-pinned package manifest format.",
        "zh": "ZON（Zig 对象表示法）是简洁且自带哈希锁定的包清单格式。"
      }
    }
  },
  {
    "id": "25-http-client-stdio",
    "num": 25,
    "track": "comptime_systems",
    "tier": "free",
    "title": {
      "hu": "Beépített `std.http.Client` és pufferelt Stdio I/O",
      "en": "Built-In `std.http.Client` & Buffered Stdio Streams",
      "zh": "标准库 `std.http.Client` 与缓冲标准流 I/O"
    },
    "summary": {
      "hu": "Küldj HTTPS/TLS 1.3 kéréseket LLM végpontokra külső curl/OpenSSL függőség nélkül, pusztán a Zig standard könyvtárral!",
      "en": "Make TLS 1.3 HTTPS calls to LLM APIs using Zig's built-in `std.http.Client` with zero OpenSSL or libcurl.",
      "zh": "无需 OpenSSL 或 libcurl，直接用 Zig 标准库 `std.http.Client` 发起 TLS 1.3 HTTPS 大模型请求！"
    },
    "agenticNote": {
      "hu": "A beépített TLS + HTTP kliens azt jelenti, hogy egyetlen 100% önálló Zig bináris képes OpenAI/Anthropic/Gemini/LM Studio hívásokra!",
      "en": "Built-in TLS 1.3 lets a single standalone Zig binary talk directly to OpenAI, Anthropic, Gemini, or local LM Studio!",
      "zh": "内置纯 Zig TLS 1.3 让单一独立二进制文件即可直连各大云端或本地 LM Studio 模型！"
    },
    "code": "var client = std.http.Client{ .allocator = alloc };\ndefer client.deinit();\nvar body = std.ArrayList(u8).init(alloc);\ndefer body.deinit();\nconst res = try client.fetch(.{\n    .location = .{ .url = \"http://127.0.0.1:1234/v1/models\" },\n    .response_storage = .{ .dynamic = &body },\n});\nstd.debug.print(\"HTTP {d}\\n\", .{@intFromEnum(res.status)});",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "tls",
            "v": "pure-Zig std.crypto.tls"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `std.http.Client` saját pure-Zig TLS implementációval rendelkezik — nincs libcurl/OpenSSL verzió-ütközés!",
          "en": "`std.http.Client` ships with pure-Zig TLS 1.3 — zero OpenSSL dynamic-linking headaches.",
          "zh": "`std.http.Client` 内置纯 Zig TLS 1.3 实现，彻底告别 OpenSSL 动态库地狱。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "status",
            "v": "200 OK"
          }
        ],
        "out": [
          "HTTP 200"
        ],
        "explain": {
          "hu": "A `.response_storage = .{ .dynamic = &body }` biztonságosan az `ArrayList`-be gyűjti a választ.",
          "en": "`.response_storage` collects the response cleanly into your bounded or dynamic buffer.",
          "zh": "`.response_storage` 将响应安全收入你掌控的缓冲区。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Szükséges-e külső OpenSSL vagy libcurl telepítés a `std.http.Client` HTTPS hívásaihoz Zigben?",
        "en": "Does `std.http.Client` require external OpenSSL or libcurl for HTTPS in Zig?",
        "zh": "Zig 的 `std.http.Client` 发起 HTTPS 请求需要安装外部 OpenSSL 或 libcurl 吗？"
      },
      "opts": [
        {
          "hu": "Nem — a Zig standard könyvtár tartalmazza a teljes TLS kliens implementációt",
          "en": "No — Zig's stdlib includes a complete pure-Zig TLS client",
          "zh": "不需要——Zig 标准库内置完整纯 Zig TLS 客户端"
        },
        {
          "hu": "Igen, mindig",
          "en": "Yes, always",
          "zh": "总是需要"
        },
        {
          "hu": "Csak macOS-en nem",
          "en": "Only on macOS",
          "zh": "仅 macOS 免安装"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez teszi a Zig ágens-binárisokat tökéletesen hordozhatóvá scratch Docker konténerekben is!",
        "en": "This makes Zig agent binaries run effortlessly even inside `FROM scratch` containers!",
        "zh": "这让 Zig 智能体二进制文件甚至能直接跑在 `FROM scratch` 空镜像中！"
      }
    }
  },
  {
    "id": "26-buffered-io-perf",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Pufferelt I/O (`bufferedReader` / `bufferedWriter`)",
      "en": "Buffered I/O (`bufferedReader` & `bufferedWriter`)",
      "zh": "缓冲 I/O（`bufferedReader` 与 `bufferedWriter`）"
    },
    "summary": {
      "hu": "Csökkentsd 1000x a rendszerhívások számát soronkénti JSON-RPC / log feldolgozásnál.",
      "en": "Cut OS syscalls by 1000x when streaming JSON-RPC lines or large logs.",
      "zh": "流式处理 JSON-RPC 行与大日志时将系统调用次数削减千倍。"
    },
    "agenticNote": {
      "hu": "Mindig hívj `try bw.flush()`-t minden MCP JSON-RPC válasz után, különben a kliens örökké vár a pufferelt válaszra!",
      "en": "Always call `try bw.flush()` after every MCP JSON-RPC reply or the host client will deadlock waiting on buffered bytes!",
      "zh": "每发完一条 MCP JSON-RPC 响应务必调用 `try bw.flush()`，否则宿主客户端会死等缓冲数据！"
    },
    "code": "var bw = std.io.bufferedWriter(std.io.getStdOut().writer());\nconst out = bw.writer();\ntry out.writeAll(\"{\\\"jsonrpc\\\":\\\"2.0\\\",\\\"id\\\":1}\\n\");\ntry bw.flush();",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "buffer",
            "v": "4096B stack buffer"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `bufferedWriter` a stacken foglal 4 KB puffert és összevonja az apró `writeAll` hívásokat.",
          "en": "`bufferedWriter` coalesces tiny writes into a 4 KB stack buffer automatically.",
          "zh": "`bufferedWriter` 在栈上聚合细碎写入，极大降低系统调用开销。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "flushed",
            "v": "sent immediately to host"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1}"
        ],
        "explain": {
          "hu": "A `bw.flush()` azonnal kiküldi a kész JSON-RPC keretet a csövön (pipe) keresztül.",
          "en": "`bw.flush()` pushes the complete JSON-RPC frame down the pipe immediately.",
          "zh": "`bw.flush()` 立即将完整 JSON-RPC 帧推入管道。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik egy stdio MCP szerverben, ha elfelejted a `try bw.flush()` hívást a válasz után?",
        "en": "What happens in a stdio MCP server if you forget `try bw.flush()` after writing a reply?",
        "zh": "stdio MCP 服务器写完响应后忘写 `try bw.flush()` 会导致什么？"
      },
      "opts": [
        {
          "hu": "A válasz a pufferben marad és az MCP kliens időtúllépésig várakozik",
          "en": "The reply sits trapped in the buffer and the MCP client hangs waiting",
          "zh": "响应滞留在缓冲区中，MCP 客户端陷入挂起等待"
        },
        {
          "hu": "Automatikusan kiíródik",
          "en": "Auto-flushes immediately",
          "zh": "自动立刻刷新"
        },
        {
          "hu": "Fordítási hiba",
          "en": "Compile error",
          "zh": "编译错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Interaktív stdio protokolloknál minden teljes üzenet végén kötelező a `flush()`!",
        "en": "Always flush after every interactive protocol message over stdio.",
        "zh": "交互式 stdio 协议每条消息发送完必调 `flush()`。"
      }
    }
  },
  {
    "id": "27-child-process-safe",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Alfolyamatok (`std.process.Child`) shell-injekció nélkül",
      "en": "Subprocesses (`std.process.Child`) With Zero Shell Injection",
      "zh": "安全子进程（`std.process.Child`）：杜绝 Shell 注入"
    },
    "summary": {
      "hu": "Indíts külső eszközöket (`git`, `rg`, `zig`) explicit `argv` tömbbel és maximális kimeneti bájt-korláttal.",
      "en": "Run external tools (`git`, `rg`, `zig`) with explicit `argv` slices and hard `max_output_bytes` caps.",
      "zh": "用显式 `argv` 数组与硬性输出字节上限安全执行外部 CLI 工具。"
    },
    "agenticNote": {
      "hu": "A `Child.run(.{ .argv = &.{ \"rg\", \"--\", pat }, .max_output_bytes = 64 * 1024 })` egyszerre véd parancsinjekció és OOM ellen!",
      "en": "`Child.run` with explicit `argv` and `max_output_bytes` blocks both shell injection and output-bomb OOMs.",
      "zh": "显式 `argv` 加 `max_output_bytes` 同时封堵命令注入与海量输出 OOM 炸弹。"
    },
    "code": "const res = try std.process.Child.run(.{\n    .allocator = alloc,\n    .argv = &.{ \"zig\", \"build\", \"test\" },\n    .max_output_bytes = 64 * 1024,\n});\ndefer alloc.free(res.stdout);\ndefer alloc.free(res.stderr);",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "argv",
            "v": "direct execve (no /bin/sh)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Child.run` közvetlenül az operációs rendszernek adja át az argumentum-tömböt shell nélkül.",
          "en": "`Child.run` passes the argv array straight to the OS without spawning `/bin/sh`.",
          "zh": "`Child.run` 直接传参给操作系统，不经过 `/bin/sh` 解析。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "cap",
            "v": "64 KB hard output limit"
          }
        ],
        "out": [
          "exit_code=0, stderr=0B"
        ],
        "explain": {
          "hu": "A `max_output_bytes` megakadályozza, hogy egy elszabadult parancs gigabájtnyi kimenettel megtöltse a RAM-ot.",
          "en": "`max_output_bytes` caps captured stdout/stderr so runaway tools can never OOM your agent.",
          "zh": "`max_output_bytes` 严格限制捕获体积，防止失控命令撑爆内存。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik `Child.run` mező védi az ágens memóriáját a túl nagy parancs-kimenettől?",
        "en": "Which `Child.run` option protects agent RAM from huge command outputs?",
        "zh": "`Child.run` 的哪个选项能防止外部命令海量输出撑爆内存？"
      },
      "opts": [
        {
          "hu": "`.max_output_bytes`",
          "en": "`.max_output_bytes`",
          "zh": "`.max_output_bytes`"
        },
        {
          "hu": "`.shell_mode`",
          "en": "`.shell_mode`",
          "zh": "`.shell_mode`"
        },
        {
          "hu": "`.no_limit`",
          "en": "`.no_limit`",
          "zh": "`.no_limit`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden ágens CLI eszköz-hívásnál állíts be ésszerű `.max_output_bytes` felső korlátot!",
        "en": "Always configure `.max_output_bytes` on every agent subprocess call.",
        "zh": "每次智能体调用外部进程都应配置合理的 `.max_output_bytes`。"
      }
    }
  }
];
