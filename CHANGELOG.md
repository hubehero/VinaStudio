# Changelog

面向使用者的变更记录。格式遵循 [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)，
版本号遵循 [Semantic Versioning](https://semver.org/spec/v2.0.0.html)（0.y.z 期间
任何内容都可能变动）。**发布说明由本文件对应小节生成**，请只写面向用户的功能与
影响，不要写内部任务编号或工作流叙述。

User-facing changes. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and [Semantic Versioning](https://semver.org/spec/v2.0.0.html) (during 0.y.z anything
may change). **Release notes are generated from the matching section below**, so keep
entries about the product — no internal task ids or workflow narration.

## [Unreleased]

## [0.7.5] - 2026-11-17

### 新增

- **搜索强度预设**：单任务、批量与筛选页新增“快速（8）/ 标准（16）/ 彻底（32）”，只改变 Vina 的 exhaustiveness，实际数值仍进入 Methods；不表示准确率提升。
- **结果解读卡**：结果页明确说明亲和力是模型分数、跨打分函数不可比、top pose 仍是假设，并区分几何体检与 RMSD 对照。
- **准备失败重试**：Catalog 准备失败时保留对话框，显示后端原因和具名被拒绝残基；仅在确有残基时提供“放宽模板检查并重试”。
- **批量试跑**：显式队列或 Catalog selection 超过 3 个配体时，可先跑前 3 个检查受体/盒子/准备，再运行完整队列；不会修改冻结的 selection。
- **准备决策展示**：Catalog 详情显示原子/残基数、水与 hetero 的删除/保留、组氨酸假设、altloc、忽略残基、警告与假设；结果报告也显示本次运行记录的准备假设。
- **首次使用引导**：1IEP 示例卡提供三步路径，并跳转到 Docking 显示可见提示；不会自动开始对接。

### Added

- **Search-effort presets**: Quick (8), Standard (16) and Thorough (32) on single, batch and screening pages. They change only Vina exhaustiveness, and the actual value is still recorded in Methods; they do not claim better accuracy.
- **Result-reading guide**: the result page states that affinity is a model score, scores are comparable only within the same scoring setup, the top pose remains a hypothesis, and geometry checks/RMSD are separate controls.
- **Preparation retry**: a failed Catalog preparation keeps the dialog open, shows the backend reason and named rejected residues, and offers the relaxed-template retry only when residues were named.
- **Batch pilot**: queues or Catalog selections larger than three can run the first three ligands as a setup check before the full run; the frozen selection is not modified.
- **Preparation decisions**: Catalog details show atom/residue counts, removed/kept waters and hetero groups, histidine assumptions, altloc handling, excluded residues, warnings and assumptions; the result report shows the preparation assumptions recorded for the run.
- **First-use guide**: the 1IEP example card shows a three-step path and carries a visible note into Docking; it never starts the run automatically.

### Out of scope

- No new docking engine, scoring function, benchmark rerun, or accuracy/enrichment claim is included.

## [0.7.4] - 2026-11-16

### 修复

- **源码/容器安装路径**：前端未构建或 static 为空时，wheel 构建会明确失败，不再产出没有界面的空壳；Docker 构建会先生成前端资源。
- **许可文件随包分发**：wheel、deb 与 Windows 安装目录现在包含 `LICENSE`、`THIRD_PARTY_LICENSES.md` 和 `licenses/`；deb 同时安装 `copyright`。
- **本地 API 的 Host 校验**：即使开发服务器未启用 token，也会拒绝非环回 Host，避免 DNS rebinding 读取本地 API。
- **Catalog 复制提示**：修复不存在的 `common.copyFailed` key。
- **Debian 包元数据**：补齐 Maintainer 邮箱、Homepage 与 copyright，deb 以 root-owned 文件构建。

### Fixed

- **Source and container installs**: wheel builds fail clearly when the frontend is missing or empty instead of shipping a UI-less wheel; Docker builds the frontend first.
- **Licence inventory**: wheel, deb and Windows installs now include `LICENSE`, `THIRD_PARTY_LICENSES.md` and `licenses/`; the deb also installs `copyright`.
- **Local API Host check**: the development server rejects non-loopback Host headers even when no token is enabled, closing the DNS-rebinding path.
- **Catalog copy message**: replaced the missing `common.copyFailed` key.
- **Debian metadata**: added the Maintainer address, Homepage and copyright, and built the deb with root-owned files.

### Out of scope

- No PoseBusters, cross-docking or enrichment benchmark was rerun for this release; no new accuracy or enrichment claim is made.

## [0.7.3] - 2026-11-16

### 变更

- **接口契约版本规则**：`result.json` 的 `1.x` reader 接受新增字段；`job.json` / `screen.json` 保持严格 `1.0`，未知字段仍是输入错误；三者明确拒绝 `2.0`。新增 `screen-1.0.schema.json` 与 1.0 契约示例。
- **依赖更新**：更新前端（Vue、Element Plus、Vue I18n、Vue Router、Playwright、Vite、Vitest 等）与 Python 运行时/工具（FastAPI、Pydantic、pytest-asyncio、Ruff）；不改变对接引擎。
- **文档**：CLI 文档补充 schema 版本兼容规则；当前发布文档更新到 0.7.3。

### Changed

- **Contract version rules**: `result.json` readers accept additive `1.x` data; `job.json` and `screen.json` stay strict at `1.0` and still reject unknown fields; all three reject `2.0`. Added `screen-1.0.schema.json` and 1.0 contract examples.
- **Dependency updates**: refreshed the frontend (Vue, Element Plus, Vue I18n, Vue Router, Playwright, Vite, Vitest and related tools) and Python runtime/tooling (FastAPI, Pydantic, pytest-asyncio, Ruff); the docking engine is unchanged.
- **Documentation**: the CLI documentation now states the schema compatibility rules, and the current-release pages point at 0.7.3.

### Out of scope

- No PoseBusters, cross-docking, or enrichment benchmark was rerun for this release; no new accuracy or enrichment claim is made.

## [0.7.2] - 2026-11-15


### 变更

- **按残基定盒**：结合位点页可从受体序列中选择残基来定盒；整受体定盒保留为单独按钮，不再静默使用整个受体。
- **相互作用序列视图**：相互作用分析新增受体序列视图，接触残基高亮；没有可用序列时显示明确空态。
- **盒子来源**：对接任务与 Methods 段落记录搜索盒来源（手动/配体/残基/候选位点/config）。
- **AutoDock4 地图预检**：启动前检查地图前缀下是否存在 `.map` 文件；错误信息明确 AutoGrid4 地图需在 VinaStudio 外生成。
- **官方 PoseBusters（可选）**：安装 `analysis` 额外依赖后，几何体检可同时运行官方套件；命令行使用 `--posebusters`。官方结果独立展示，不改变项目六项检查的通过判定；验证报告 schema 升到 2.2。
- **配体状态枚举（可选）**：安装 `states` 额外依赖后可枚举质子化、互变异构与立体异构状态；每个状态单独准备，Catalog 中可查看并选择用于对接的状态；默认仍使用输入状态。
- **受体缺失重原子报告**：受体准备报告逐残基列出缺失的标准重原子，并注明不重建；Catalog 详情与 Methods 段落均可读。
- **交叉对接验证（manifest 1.2）**：支持多个预对齐受体的逐受体对接与结果表；坐标帧不一致的受体会在对接前被拒绝，并报告 `recovered/evaluable`。
- **验证统计**：验证报告新增 `statistics`（成功率、Wilson 95%、均值/中位数 RMSD、bootstrap 95%），汇总脚本同时按受体与结构类型统计。
- **筛选富集指标**：虚拟筛选完成后可加载 sidecar CSV/JSON 标签（`name` 或 `ligand_index` + `label`），报告 EF1、EF5、ROC-AUC、BEDROC 及其 bootstrap 95% 区间，并单独计数失败/未标记分子；标签也可直接粘贴。
- **标签 sidecar 工具**：`scripts/build_screening_labels.py` 把本地 active/inactive 的 `.smi`/`.sdf` 转成 `name,label` CSV，不下载或再分发任何数据集。
- **无界面 CLI**：新增 `vinastudio-cli`，复用 `core` 做 `prepare`/`dock`/`validate`/`export`；`job.json` 与 `result.json` 1.0 契约及 JSON Schema；`--json` 时 stdout 只放 JSON，退出码固定。
- **桌面依赖可选**：基础包改为 core + CLI + 本地 API，`[desktop]` 额外提供 PySide6；`vinastudio` 无子命令仍启动桌面，`vinastudio-cli` 永远无界面。
- **无界面筛选**：`vinastudio-cli screen` 复用 `screening_worker` 做单进程顺序筛选，输出 `ranking.csv`/`ranking.json`、逐条工件；提供标签时同时输出 `enrichment.json`/`.csv`。
- **打包与无界面服务**：wheel 包含 JSON Schema 契约与 SPA 静态资源；新增 `vinastudio-cli server`（无 Qt 的本地 FastAPI）和 `docker/Dockerfile`；基础包不再包含 PySide6。
- **互操作导出**：`vinastudio-cli export` 可写复合物 PDB、PyMOL `.pml`、ChimeraX `.cxc`，以及带映射说明的 PLIP 形状 JSON；不声称与 PLIP 等价。
- **外部引擎 Adapter SDK**：manifest 描述能力/命令/输出/超时，外部二进制由用户提供；`engines list/doctor` 探测，`ExternalEngine.dock()` 可运行并保留独立分数命名空间；不捆绑 GPL 引擎。

### Changed

- **Residue-based box**: the binding-site page can derive the box from residues selected in the receptor sequence; whole-receptor boxing is a separate, explicitly named action instead of a silent fallback.
- **Interaction sequence view**: interaction analysis can show the receptor sequence with contact residues highlighted, with an explicit empty state when no sequence is available.
- **Box provenance**: docking jobs and the Methods paragraph record how the search box was chosen (manual/ligand/residue/candidate site/config).
- **AutoDock4 map preflight**: the map prefix is checked for `.map` files before a job starts, and the error states that AutoGrid4 maps must be generated outside VinaStudio.
- **Official PoseBusters (optional)**: with the `analysis` extra installed, the geometry check can also run the official suite; the command line uses `--posebusters`. Official results are shown separately and never change the six-check verdict; the validation report schema moves to 2.2.
- **Ligand-state enumeration (optional)**: with the `states` extra installed, protonation, tautomer and stereoisomer states can be enumerated; each state is prepared separately, and the Catalog lets you inspect and choose the state used for docking. The input state remains the default.
- **Receptor missing-atom report**: receptor preparation now lists standard residues with missing heavy atoms and states that they were not rebuilt; the Catalog detail and the Methods paragraph both show it.
- **Cross-docking validation (manifest 1.2)**: multiple pre-aligned receptors are docked and reported per receptor; a receptor outside the reference frame is rejected before docking, and the report includes `recovered/evaluable`.
- **Validation statistics**: the validation report now carries `statistics` (success rate, Wilson 95%, mean/median RMSD, bootstrap 95%); the summary script also aggregates by receptor and structure kind.
- **Screening enrichment**: a finished virtual screen can load a sidecar CSV/JSON label set (`name` or `ligand_index` plus `label`) and reports EF1, EF5, ROC-AUC and BEDROC with bootstrap 95% intervals, plus separate failed/unlabelled counts; labels can also be pasted directly.
- **Label sidecar builder**: `scripts/build_screening_labels.py` converts local active/inactive `.smi`/`.sdf` files into the `name,label` CSV; it downloads and redistributes no dataset.
- **Headless CLI**: `vinastudio-cli` reuses `core` for `prepare`/`dock`/`validate`/`export`; `job.json` and `result.json` 1.0 contracts plus JSON Schemas; `--json` keeps stdout JSON-only and exit codes are fixed.
- **Optional desktop dependency**: the base package is core + CLI + local API, and `[desktop]` adds PySide6; `vinastudio` with no subcommand still starts the desktop, while `vinastudio-cli` is always headless.
- **Headless screening**: `vinastudio-cli screen` reuses the `screening_worker` for one sequential library pass, writing `ranking.csv`/`ranking.json` and per-entry artifacts; with labels it also writes `enrichment.json`/`.csv`.
- **Packaging and headless server**: the wheel includes the JSON Schema contracts and SPA assets; `vinastudio-cli server` runs the local FastAPI app without Qt; `docker/Dockerfile` provides a headless image; PySide6 is no longer a base dependency.
- **Interop exports**: `vinastudio-cli export` writes complex PDB, PyMOL `.pml`, ChimeraX `.cxc`, and a PLIP-shaped JSON with an explicit mapping/disclaimer; it does not claim PLIP equivalence.
- **External engine Adapter SDK**: manifests describe capabilities/command/output/timeout, the binary stays user-supplied, `engines list/doctor` probes it, and `ExternalEngine.dock()` keeps a separate score namespace; no GPL engine is bundled.

### 修复

- **预计算地图残留**：移除未接通的批量预计算地图代码与文档表述；批量/筛选的每个配体独立计算地图。

### Fixed

- **Dead map-precompute path**: removed the unused batch map-precompute code and its documentation claims; batch/screening compute each ligand's maps independently.


## [0.7.1] - 2026-11-14

### 新增

- **发布核验**：GitHub Release 附带 `BUILD-MANIFEST.json`，记录 tag、commit、CI run、构建环境与每个资产的 SHA-256；新增中英文《可复现性与发布核验》，说明发布树与开发树的测试边界。
- **应用内更新**：设置 → 通用 → 检查更新 发现新版本后，桌面版可在后台下载匹配的安装包，显示下载进度，校验 `SHA256SUMS` 后直接打开安装程序；失败或当前平台无包时回退发布页。

### Added

- **In-app updates**: after Settings → General → Check for updates finds a release, the desktop app can download the matching installer in the background, show progress, verify `SHA256SUMS`, and open the installer; unsupported platforms and failures fall back to the release page.
- **Release verification**: GitHub Releases carry `BUILD-MANIFEST.json` with the tag, commit, CI run, build environment and per-asset SHA-256 values; a bilingual Reproducibility and release verification page documents the release-tree/development-tree test boundary.

### 修复
- **依赖安全**：`opentelemetry-api` 从 1.45.1 升级到 1.45.2，修复 traceparent 解析的二次时间 DoS 公告。

- **准备缓存**：复用键加入源文件内容 SHA-256，避免 mtime 和大小相同但内容被替换时误用旧准备结果。
- **准备库**：进入准备库前检查 PDBQT 产物是否仍存在，缺失时自动退回未准备，不再显示失效条目。
- **取消准备**：返回实际释放和保留的缓存字节数；被其他清单或项目引用的缓存会明确保留。

### 变更

- **Windows 发布**：CI 支持通过 `WINDOWS_SIGNING_PFX_BASE64` 与 `WINDOWS_SIGNING_PFX_PASSWORD` 可选签署 bundle 和安装器；未配置证书时仍保持未签名。

### Fixed
- **Dependency security**: bump `opentelemetry-api` from 1.45.1 to 1.45.2 for the quadratic-time `traceparent` parsing denial-of-service advisory.

- **Preparation cache**: the reuse key now includes a SHA-256 of the source content, so a replacement that preserves mtime and size cannot reuse a stale preparation.
- **Prepared library**: preparing to enter it verifies that PDBQT artifacts still exist and moves missing entries back to unprepared.
- **Cancel preparation**: reports the bytes actually released and retained; cache still referenced by a manifest or project is explicitly kept.

### Changed

- **Windows release**: CI can optionally sign the bundle and installer when `WINDOWS_SIGNING_PFX_BASE64` and `WINDOWS_SIGNING_PFX_PASSWORD` are configured; without a certificate the installer remains unsigned.

## [0.7.0] - 2026-11-07

### 新增

- **准备缓存**：相同源文件与准备选项再次准备时直接复用 PDBQT/PDB/SDF 与报告，不再重复运行 Meeko；命中状态通过 `run.cached` 返回。
- **缓存管理**：设置新增「准备缓存」，可配置启动自动清理、保留天数、最大缓存数量，查看占用统计并手动清理；被分子清单、项目、Catalog 或库索引引用的准备结果不会被删除。
- **准备库**：Catalog 新增只读动态「准备库」，只收录已有准备产物的受体/配体；支持取消准备，从动态库移除并释放未引用的准备缓存，源文件保留。

### Added

- **Preparation cache**: preparing the same source with the same options reuses the PDBQT/PDB/SDF and report instead of running Meeko again; hits are reported as `run.cached`.
- **Cache management**: Settings → Preparation cache controls startup cleanup, retention days and the entry cap, shows usage, and offers manual clearing; preparations referenced by molecules, projects, Catalog or libraries are never removed.
- **Prepared library**: Catalog gains a read-only dynamic Prepared library containing only receptors/ligands with prepared artifacts. Cancel preparation removes a molecule from it and releases its unreferenced cache; the source file stays.

## [0.6.9] - 2026-11-06

### 修复

- **安装**：`httpx` 改为运行时依赖，标准方式安装后应用可正常启动；运行时直接依赖增加下一个主版本上界（日历版本以 2027 为界），锁文件仍固定实际版本；发布预检会检查未声明的第三方导入。
- **结果可信度**：没有产生任何构象的对接或筛选行标记为失败，不再显示为 `0.00 kcal/mol` 或排在筛选榜首；历史零姿态任务恢复后同样不显示分数。
- **科学结果**：PDB 元素列缺失时正确识别 Fe/Zn/Cl 等元素（蛋白 `CA` 仍为碳）；`.mol2` 与 `.sdf` 使用同一 InChIKey；多模型 mmCIF 只取首个模型；`.pdbqt` 字符串路径可正常读取；硼酸不再被误报为有机金属；配体带非零形式电荷时，离子/盐桥要求两侧反号（1IEP 的 GLU286 接触由 ionic 修正为氢键），没有形式电荷信息时仍使用候选规则。
- **本地 API 安全**：新增每次启动生成的访问令牌和回环 Host 校验，覆盖 HTTP、产物读取和 WebSocket；请求体在解析前按上限拒绝；交互分析、RMSD 与 CSV 的输入路径只接受支持的格式且错误不回显路径；筛选库导入要求界面请求头。
- **交互式对接**：网格预算同时覆盖 CLI 后端，并发交互评分、优化和随机化会被串行化。
- **边界与提示**：2.0 Å RMSD 成功阈值统一为“≤ 2.0”；空 PDB 报告“文件为空”；网格预算按 Vina 实际格点数计算。
- **稳定性**：任务表按最近使用保留 200 条并释放已落盘的姿态大文本；准备与渲染目录按源文件复用，启动清理只删除未被分子清单、项目、Catalog 或库索引引用的 30 天前目录；缺失的准备产物会被识别并提示重新准备，不再请求已失效的地址；WebSocket 每客户端使用有界队列、限制连接数和单条消息大小；结果与分子索引的 schema 检查按数据库文件缓存。
- **分子目录**：Catalog 中已准备的受体/配体现在会进入结合位点和对接的分子下拉框；在 Catalog 内完成准备后立即可选，无需再通过 Study 中转。
- **对接启动提示**：启动失败会显示后端的具体原因；受体与盒子不匹配时明确提示到「结合位点」重新定盒，不再只显示“启动对接失败”；Ensemble 构象列表会跟随当前受体。
- **任务切换**：切换到另一个任务后，旧任务迟到的轮询、校验、RMSD 或聚类结果会被丢弃，不再覆盖当前任务或写入当前项目。
- **存储统计**：无法读取的任务目录显示“未知大小”，不再静默报告为 0 或部分大小。
- **构建**：Swagger UI 固定到 5.33.0 并校验 SHA-256 与字节数；构建会清理旧的哈希资源。

### Fixed

- **Install**: `httpx` is a runtime dependency again, so a standard install starts; direct runtime dependencies now carry a next-major upper bound (calendar versions are capped at 2027), while the lockfile still pins the tested versions; release preflight now checks undeclared third-party imports.
- **Result trust**: runs or screening rows that produced no pose are marked failed instead of `0.00 kcal/mol` or ranking first; restored zero-pose jobs show no score either.
- **Scientific results**: PDB records with a blank element column resolve Fe/Zn/Cl correctly (a protein `CA` stays carbon); `.mol2` and `.sdf` share one InChIKey; multi-model mmCIF uses the first model; `.pdbqt` string paths read correctly; boronic acids are no longer labelled organometallic; when a ligand carries non-zero formal charges, ionic/salt-bridge contacts require opposite signs (the 1IEP GLU286 contact changes from ionic to a hydrogen bond), while inputs without formal-charge data keep the candidate rule.
- **Local API security**: a per-launch token and loopback Host check cover HTTP, artifacts and WebSocket; oversized request bodies are rejected before parsing; interaction, RMSD and CSV input paths accept only supported formats without echoing the path; project save/load errors no longer echo the caller's path; screening library import requires the UI request header.
- **Interactive docking**: the grid budget also covers the CLI backend, and concurrent interactive scoring, optimisation and randomisation are serialised.
- **Boundaries and messages**: the 2.0 Å RMSD success threshold is consistently “≤ 2.0”; an empty PDB reports that the file is empty; the map budget counts Vina's actual grid points.
- **Stability**: the job table keeps 200 recently used entries and releases pose text already on disk; preparation and render directories are reused by source, and startup cleanup only reclaims 30-day-old directories that no molecule manifest, project, catalog or library index references; missing prepared artifacts are detected and marked for re-preparation instead of requesting a dead URL; WebSocket clients get a bounded queue, a connection cap and a per-message size limit; result and catalog schema checks are cached per database file.
- **Molecule catalog**: prepared Catalog receptors and ligands now appear in the binding-site and docking selectors; a molecule prepared in Catalog is selectable immediately, without routing through a Study.
- **Docking start feedback**: a failed start now shows the backend reason; a receptor/box mismatch explicitly asks for a new box in Binding site instead of only saying "Failed to start docking"; the Ensemble conformer list follows the current receptor.
- **Job switching**: a late poll, validation, RMSD or cluster response from the previous job is discarded instead of overwriting the current job or its project reference.
- **Storage accounting**: a job directory that cannot be measured reports an unknown size instead of silently showing zero or a partial total.
- **Build**: Swagger UI is pinned to 5.33.0 with SHA-256 and size checks; stale hashed assets are pruned.

## [0.6.8] - 2026-11-03

### 修复

- **源码安装顺序**：公开 README/CONTRIBUTING 改为先构建界面再 `uv sync`，并让 Quality 使用同一顺序；干净副本安装已验证。
- **发布可信度**：CITATION 版本与项目版本对齐，RELEASING 补齐四个发布 job，Release 增加 `SHA256SUMS`，并补充公开/开发树边界与历史报告标签。

### Fixed

- **Source install order**: public README/CONTRIBUTING build the interface before `uv sync`; Quality follows the same order and a clean-copy install is verified.
- **Release trust**: CITATION matches the project version, RELEASING lists all four release jobs, releases publish `SHA256SUMS`, and the public/development boundary plus historical report targets are explicit.

## [0.6.7] - 2026-11-03

### 修复

- **任务存储路径边界**：删除终态任务时只从 jobs 根目录枚举并按安全 job id 选择，不再把请求路径拼进文件系统；修复 CodeQL `py/path-injection` 告警。

### 文档与仓库整理

- **文档入口**：新增 `docs/README` 分类索引，区分公开、工程、验证和历史文档；过时文档移入 `docs/archive/`，旧路径保留重定向。
- **根目录收敛**：README、LICENSE、CONTRIBUTING、SECURITY、CITATION、CHANGELOG、第三方许可等入口/法律文件仍保留主目录；开发仓的开发结构、人工走查移入 `docs/development/`、`docs/validation/`。公开 release tree 只发布公开文档与验证摘要。
- **测试结构**：开发树测试按 `unit/core`、`unit/server`、`unit/schemas`、`unit/desktop`、`unit/tools`、`integration/api`、`integration/pipeline` 分类，并保留 `tests/README` 报告规则；公开 release tree 不附带 `tests/`。

### Fixed

- **Job-storage path boundary**: terminal-job cleanup enumerates the jobs root and matches a safe job id instead of joining request data into a filesystem path; resolves the CodeQL `py/path-injection` alerts.

### Documentation and repository organization

- **Documentation entry point**: add a classified `docs/README`; superseded documents move to `docs/archive/` with redirects at old paths.
- **Root cleanup**: README, LICENSE, CONTRIBUTING, SECURITY, CITATION, CHANGELOG and third-party notices remain at the root; the development tree moves its development structure and manual walkthrough under `docs/development/` and `docs/validation/`. The public release tree publishes only public docs and validation summaries.
- **Test layout**: the development tree classifies tests into `unit/core`, `unit/server`, `unit/schemas`, `unit/desktop`, `unit/tools`, `integration/api` and `integration/pipeline`, with `tests/README` documenting report placement; the public release tree does not ship `tests/`.

## [0.6.6] - 2026-11-02

### 已变更

- **开放基准层**：新增许可注册表、1.1 manifest、受限数据策略检查和 PDB/PoseBusters 开放数据工具；4-target pilot v1 为 1/4、v2 为 3/4（5SIS 仍失败）；确认性 12-target × 5 seeds 为 60/60，mean RMSD 0.534 Å；官方 PoseBusters 0.6.5 top pose 60/60、全部 pose 7/60。仅对预注册开放集合，不声明通用准确率。
- **默认可复现**：新对接默认使用 seed 42；显式设为 0 才使用每次随机的种子。完成作业的 `job.json` 记录软件版本、引擎、seed、输入哈希和 roster 标识。
- **任务存储清理**：历史任务页显示有索引任务的体积，终态任务可在确认后删除；运行任务和未索引准备目录不会出现在可删除项中。
- **浏览器冒烟与可访问性**：Playwright 生产构建冒烟接入发布 CI；3D 视口增加 aria 标签/文本说明；迁移提示明确“复制并校验后切换，失败保留原工作区”。
- **Catalog/迁移恢复**：显式重建目录前生成带时间戳的 `catalog.sqlite.bak-*`；工作区迁移在切换前校验源/目标文件清单。
- **公开 CI smoke**：发布树增加后端 API smoke，覆盖健康、工作区、文件识别、配体准备、盒体与只读诊断；不依赖 Qt、网络或完整对接。
- **0.6.5 干净证据**：新增 0.6.5 的 1IEP 重跑记录（−13.286 kcal/mol / 0.353 Å）；历史 0.6.4 记录保持不变。

### Changed

- **Open benchmark layer**: add a licence registry, 1.1 manifest, restricted-data policy gate and PDB/PoseBusters open-data tools; the 4-target pilot v1 is 1/4 and v2 is 3/4 (5SIS still fails); the frozen confirmatory 12-target × 5-seed set is 60/60 with mean RMSD 0.534 Å; official PoseBusters 0.6.5 gives 60/60 top poses and 7/60 all poses. This is limited to the pre-registered open set, not a universal accuracy claim.
- **Reproducible defaults**: new docking runs use seed 42; set 0 explicitly for a random seed. Completed `job.json` records software versions, engine, seed, input hashes and roster identity.
- **Job storage cleanup**: job history shows indexed storage size and allows confirmed deletion of terminal jobs; running jobs and unindexed preparation directories are never offered.
- **Browser smoke and accessibility**: Playwright production-build smoke runs in public CI; the 3D viewport gets ARIA labels and a text description; migration states that it copies, verifies, then switches and keeps the original on failure.
- **Catalog/migration recovery**: explicit catalog rebuild writes a timestamped `catalog.sqlite.bak-*` first; workspace migration verifies source/target inventories before switching.
- **Public CI smoke**: the release tree now checks health, workspace init, file detection, ligand preparation, box arithmetic and read-only diagnostics without Qt, network or a full docking run.
- **Clean 0.6.5 evidence**: add a 0.6.5 1IEP rerun record (−13.286 kcal/mol / 0.353 Å); historical 0.6.4 evidence remains unchanged.

## [0.6.5] - 2026-10-30

### 新增

- **诊断与安全修复**：环境自检新增只读诊断，检查工作空间、目录、目录数据库、任务索引、对接引擎、科学计算依赖、磁盘空间和浏览器渲染器；可安全重建的目录问题可一键修复，其余问题保留原因、证据和修改建议。自动修复不会删除或覆盖分子、构象、工程、任务索引或数据库。

### Added

- **Diagnostics and safe repair**: the environment check now runs read-only checks for the workspace, directories, catalog database, job indexes, docking engine, scientific dependencies, disk space and browser renderer. Safe directory findings can be repaired in one action; other findings retain the reason, evidence and recommended action. Repair never deletes or overwrites molecules, poses, projects, job indexes or databases.

## [0.6.4] - 2026-10-29

### 新增

- **学术验证报告**：新增中英双语 `docs/ACADEMIC_VALIDATION`，包含独立 1IEP PDB 晶体参考、claim–evidence 矩阵、复现命令和 14 条经 DOI 核对的参考文献；验证器记录版本、提交、后端、输入校验和与完整对接参数。报告明确只验证 1IEP 对照，不声明多靶点准确率、富集或 PoseBusters 通过率。

- **Catalog 工作台布局**：标题/主操作/工具带分层，低频操作收进 More，来源/状态/标签筛选进入 Filters 面板；搜索、排序、分页和响应式断点同步整理。
- **Dock 工作台布局**：右栏改为“参数 / 分析 / 结果”Inspector 标签页，结果工具条收敛并把聚类收进可展开面板；切换受体或配体时自动清除上一分子的旧结果、pose 和相互作用。

### Added

- **Academic validation report**: add bilingual `docs/ACADEMIC_VALIDATION`, an independent 1IEP PDB crystal reference, a claim–evidence matrix, reproduction commands and 14 DOI-checked references; the harness records versions, commit, backend, input checksums and full docking parameters. The report is explicitly limited to the 1IEP control and claims no multi-target accuracy, enrichment or PoseBusters pass rate.

- **Catalog workbench layout**: title, primary actions and tool strip are separated; low-frequency actions move into More, source/status/tag facets into Filters, with responsive breakpoints and a calmer table-first layout.
- **Dock workbench layout**: the inspector is now Parameters / Analysis / Results; result actions are compact and clustering is collapsible; switching receptor or ligand clears the previous molecule's poses, results and interactions automatically.

### 修复

- **自定义打分权重**：Python API 后端现在在 affinity map 生成前设置权重；权重长度/有限性在 API schema 校验，权重与预计算 maps 的组合会被明确拒绝；交互 `/score`、`/optimize`、`/randomize` 接受同一组权重。
- **盒体与资源边界**：所有盒体尺寸在 schema 层要求有限正数；spawned 对接作业也受地图网格预算约束，不再只有交互端点拒绝超大盒子。
- **架构边界**：`core.paths` 不再 import FastAPI/server；活动工作区由 server 注入 provider，engine-only 导入保持可用。
- **发布镜像开发入口**：发布树补齐 `web_start.sh`，并移除指向不存在 `tests/` 的 pytest 配置。
- **第三方许可**：新增 `THIRD_PARTY_LICENSES.md` 与 LGPL/Apache/BSD 许可证文本，安装包和 Debian 包引用。

### Fixed

- **Custom scoring weights**: the Python API backend now sets weights before affinity-map generation; length/finite validation is in the API schema, weights plus precomputed maps are rejected, and `/score`, `/optimize`, `/randomize` accept the same weight vector.
- **Box and resource limits**: all box dimensions must be finite and positive at the schema boundary; spawned docking jobs share the map-cell budget instead of only interactive endpoints rejecting oversized boxes.
- **Architecture boundary**: `core.paths` no longer imports FastAPI/server; the server injects the active-workspace provider so engine-only imports remain valid.
- **Release-tree development entry**: `web_start.sh` is present in the release tree and the release pytest config no longer points at a missing `tests/` directory.
- **Third-party licensing**: added `THIRD_PARTY_LICENSES.md` plus LGPL/Apache/BSD texts, referenced by the Windows installer and Debian copyright.

## [0.6.3] - 2026-10-29

### 修复

- **Redocking RMSD**：配体与晶体参考比较时不再做刚体叠加；错位到其他口袋的 pose 不再被报成 0 Å，聚类也不会合并不同结合位点。
- **Catalog 筛选**：QED/TPSA/LogP/HBD/HBA/可旋转键筛选现在真正参与检索和“全选匹配”，不再冻结未过滤的分子集合。
- **对接失败与复现**：对接/批量失败会显示错误；seed、exhaustiveness、权重、地图前缀等参数在页面切换和工程保存/恢复后保留。
- **受体准备**：无 HD1/HE2 的组氨酸明确记录为 HIE 默认假设；批量/虚拟筛选拒绝缺少地图通道的 AD4。
- **Catalog 交互**：切换筛选器会刷新结果；支持编辑分子别名；空结果有明确提示；工程删除需要确认；未连接后端时不再显示首次工作区向导。

- **运行快照失效**：删除选择成员会把批量/筛选选择标记为 stale，运行前拒绝并提示重建；库成员/准备产物变化会失效旧的 legacy 物化目录。
- **交互打分边界**：`/score`、`/optimize`、`/randomize` 共用单飞地图构建并限制盒体网格数，超限返回可解释的 4xx。
- **验证与 API 边界**：参考结构无法匹配或任一人为 pose 几何错误会阻止验证通过；Catalog 常见非法成员/重复入口返回 4xx；上传使用原子独占创建。
- **Redocking 控制台**：结果页显示 top/best pose 的固定坐标系 RMSD、成功率与判定，并提供本次运行协议摘要和复制。
- **内置药物图形**：内置库的 2D 源改用 CoordGen、环模板和规范朝向，并写入立体楔形/虚键；详情预览新增 `/preview3d`，对 2D 源用 ETKDG 生成缓存的 3D 构象，不再只显示平面骨架。旧工作区会一次性刷新仍属于内置库的 2D SDF，不重建已删除的库。

### Fixed

- **Redocking RMSD**: ligand-to-reference comparison no longer rigid-body superposes; a pose moved to another pocket is no longer reported as 0 Å, and clustering does not merge different sites.
- **Catalog filters**: QED/TPSA/LogP/HBD/HBA/rotatable filters now affect both results and “select all matching” instead of freezing an unfiltered set.
- **Failure and reproducibility**: docking/batch failures show their error; seed, exhaustiveness, weights and map prefix survive navigation and project save/load.
- **Receptor preparation**: histidines without HD1/HE2 are explicitly reported as a HIE default; batch/screening reject AD4 without a map channel.
- **Catalog UX**: changing filters refreshes results; aliases are editable; empty results are explained; project deletion confirms; an unreachable backend no longer opens the first-launch wizard.

- **Run snapshot invalidation**: deleting a selection member marks affected batch/screening selections stale and blocks the run with a rebuild prompt; library membership/preparation changes invalidate the old legacy materialisation.
- **Interactive scoring bounds**: `/score`, `/optimize` and `/randomize` share one map-building slot and reject boxes above the grid-cell limit with an explanatory 4xx.
- **Validation/API boundaries**: an unmatched reference or any pose with a geometry error now prevents a validation pass; common malformed Catalog members/duplicate entries return 4xx; uploads use exclusive atomic creation.
- **Redocking console**: the results view shows fixed-frame top/best pose RMSD, success and verdict, plus a copyable run-protocol summary.
- **Built-in depictions**: built-in 2D sources now use CoordGen ring templates and canonical orientation, with wedge/hash stereo bonds, while the detail viewer uses a cached ETKDG `/preview3d` conformer instead of showing only the flat skeleton. Existing workspaces refresh owned built-in SDFs once without recreating a deleted library.

## [0.6.2] - 2026-10-27

### 新增

- **内置本科药物库**：内置 125 个本科药理学/药物化学常用药物，带中文通用名、
  类别与来源信息；首次打开工作区时播种，可编辑或删除。
- **内置本科受体库**：内置 27 个 RCSB PDB 药物靶点结构，按靶点类别放入嵌套
  集合；详情显示 PDB ID、物种、链、共晶配体、方法、分辨率和构建体备注。
- **Catalog 展示**：名称显示英文与中文通用名；表格精简为名称/类型/准备/
  分子量/标签，Study、来源和集合移到右侧详情；受体显示由建模蛋白残基计算
  的蛋白分子量，并标注不包含配体、水和缺失残基。
- **受体准备默认值**：新增“默认允许模板匹配失败的残基”设置，默认开启；
  设置作用于新准备会话与新分子，单个分子仍可在准备对话框中单独开关。
  被模板排除的残基继续写入准备报告。

### Added

- **Built-in undergraduate drug library**: 125 teaching drugs with Chinese
  generic names, classes and provenance, seeded on first workspace access and
  editable or removable.
- **Built-in undergraduate receptor collection**: 27 RCSB PDB drug-target
  structures grouped by target class; details show PDB ID, organism, chains,
  co-crystal ligand, method, resolution and construct note.
- **Catalog presentation**: English and Chinese names are shown together; the
  table keeps name/type/preparation/MW/tags while Study, source and collections
  move to the detail panel. Receptors show the protein mass calculated from
  modelled residues, explicitly excluding ligands, waters and missing residues.
- **Receptor preparation default**: a new “Allow residues that fail template
  matching by default” setting, on by default. It applies to new preparation
  sessions and molecules; each preparation can still override it, and ignored
  residues stay in the report.

### 修复

- **受体详情**：无共晶配体的结构显示“无（apo）”，不再把内部标记 `none`
  直接展示给用户。
- **Catalog 列设置**：旧版保存的 Study/来源/集合列会迁移到新的五列布局，
  避免窄窗口下互相覆盖。

### Fixed

- **Receptor details**: apo structures now show “None (apo)” instead of the raw
  internal `none` marker.
- **Catalog column settings**: saved Study/source/collection columns migrate to
  the five-column layout, avoiding overlap in narrow windows.

## [0.6.1] - 2026-10-26

### 新增

- **本地库选择器**：批量筛选与虚拟筛选共用 Catalog Picker，支持 Study/集合/
  筛选库/未归类 scope、名称与标签检索、MW/QED/Lipinski/TPSA/LogP/可旋转键
  过滤、仅已准备、分页和全选匹配；可把结果保存为筛选库。
- **大规模运行选择**：大结果由服务端冻结为运行选择，批量/虚拟筛选只传
  selection id；源文件按需读取，未准备配体在运行前惰性准备，不再复制整库。
- **Catalog 描述符索引**：导入时保存描述符并建立索引，支持大库筛选；
  选择器在 5k/50k 规模下完成分页与全选验证。

### Added

- **Local library picker**: Batch and Screening share a Catalog picker with
  Study/Collection/Library scopes, name/tag search, MW/QED/Lipinski/TPSA/LogP/
  rotatable-bond filters, prepared-only mode, paging and select-all-matching;
  a result can be saved as a screening library.
- **Large run selections**: the server freezes large results into a run
  selection; Batch/Screening send only its id. Source structures are read
  directly and missing ligands are prepared lazily instead of copying the whole
  library.
- **Catalog descriptor indexes**: descriptors are stored and indexed at import
  for large-library filtering; the picker was exercised at 5k/50k scale.

### 修复

- **依赖安全更新**：setuptools 升级到 84.2.1，修复 Windows legacy wheel
  安装路径可能写出目标目录的问题。

### Fixed

- **Dependency security update**: setuptools is updated to 84.2.1, fixing a
  Windows legacy-wheel install path escape.

## [0.6.0] - 2026-10-25

### 新增

- **分子目录 Catalog**：工作区级 SQLite 分子目录，按 InChIKey/PDB ID 身份去重，
  支持 Study（多受体/配体）、可嵌套集合、标签与筛选库；旧 `molecules.json`
  与 `libraries/` 自动迁移并保留备份。
- **服务端检索与智能建议**：FTS5 文本检索、字段过滤、分页与解释型分类建议
  （Study 配对、角色、重复、准备）；前端不再全量过滤。
- **Catalog 筛选库**：可从选中分子/集合/检索结果创建库，接入现有筛选
  管线；批量筛选与虚拟筛选可复用。
- **Catalog 导入与管理闭环**：文件、SMILES、2D 画板、内置示例、RCSB、
  PubChem、ChEMBL/化合物库统一写入 Catalog；支持保存检索、来源/标签/状态
  facet、排序、页大小、全选筛选结果、批量标签、Study/集合/筛选库管理。
- **大列表浏览**：Catalog 表格改用行虚拟渲染，并支持持久化列显示配置；
  服务器仍按页返回，后续页通过分页访问。
- **筛选结果追溯**：运行和历史显示 Catalog Library 的显示名；排名行可打开
  单配体详情（评分、构象数、QED/Lipinski、SMILES、耗时、输出目录）。

### 修复

- **化合物下载路径显式约束**：在线库下载写入前再次经 `resolve_within` 限定在工作区，
  恶意/异常 provider ID 不能把文件写出目标目录。

### Added

- **Molecule Catalog**: a workspace-level SQLite catalog keyed by InChIKey/PDB
  identity, with Studies (multiple receptors/ligands), nested collections, tags
  and screening libraries; the legacy `molecules.json` and `libraries/` data
  migrate once with a backup.
- **Server-side search and suggestions**: FTS5 search, field filters, paging and
  explainable suggestions for Studies, roles, duplicates and preparation.
- **Catalog screening libraries**: create a library from selected molecules, a
  collection or the current search and run it through the existing screening
  pipeline for batch and virtual screening.
- **One import path for the Catalog**: files, SMILES, the 2D sketcher, bundled
  samples, RCSB, PubChem and ChEMBL/compound libraries all write to the Catalog;
  saved searches, source/tag/status facets, sorting, page size, select-all,
  bulk tags and Study/collection/library management are available.
- **Large-list browsing**: the Catalog table renders rows virtually and
  remembers visible columns; the server still serves bounded pages.
- **Screening traceability**: runs and history show the Catalog library display
  name, and a ranking row opens per-ligand scores, SMILES, elapsed time and the
  output directory.

### Fixed

- **Compound downloads are explicitly contained**: the write target is resolved
  inside the workspace before use, so an abnormal provider id cannot escape the
  ligands directory.

## [0.5.1] - 2026-10-24

### 新增

- **化合物库检索扩展**：分子库新增 PubChem/ChEMBL 化合物检索，支持名称/ID、
  相似性与子结构模式、分页、来源与许可提示；ChEMBL 的 2D 结构会明确提示
  先准备生成 3D；RCSB 结果支持“加载更多”。原有 RCSB 与 PubChem 快捷获取
  入口继续保留。

### 修复

- **盒子与受体不匹配时不再伪造成功结果**：对接前检查盒子是否包含受体原子；
  盒子完全落在受体外（例如用 3htb 受体配 1iep 盒子）会报错并提示核对受体与
  盒子，而不是生成一页 0.0 kcal/mol 的“完成”结果。
- **工程保存更可靠**：`Ctrl+S` 覆盖当前 `.vinaproj`，不再每次生成 `_1`
  副本；另存为使用原生文件对话框选择路径和名称，默认进入工作区
  `projects/`；工程文件采用原子写入，并校验 `.vinaproj` 扩展名。
- **对接进度不再“假动画”**：Vina 1.2.7 不提供可靠实时百分比；单任务运行
  改为阶段/活动条（算地图→搜索→导出），批量/筛选仍显示真实完成计数。
  解析器同时支持一行多个百分比，不再只取第一个 0%。
- **结果表的非负/零亲和力有明确警示**：历史任务与结果汇报不再把
  `0.00` 或正值仅显示为绿色“已完成”；0.00 提示检查受体/盒子与日志，
  正值说明计算完成但没有预测到有利结合。
- **工程加载不再重复分子**：工程保存的是准备后的 PDBQT；加载时按源文件
  或任一产物路径复用，必要时先检查 PDBQT 再接入对接管线，不再多出一份
  “已上传”副本，也不会把 PDBQT 误标成 SDF。
- **浏览器模式“另存为”不再静默失败**：没有原生文件对话框时下载
  `.vinaproj`，并明确提示自定义目录需桌面版。
- **奇数体素盒子可修复**：盒子页新增“强制偶数体素”开关，已知英文告警
  改为中文；开启后写亲和力图检查变为可写。
- **历史检索与历史任务表修正**：有结果时不再同时显示“暂无结果”；批量
  结果使用配体名/批量筛选标签，不再显示空白；窄窗口下配体列不再竖排，
  hover 可看完整名称。

### Added

- **Compound library search**: the molecule library now searches PubChem and
  ChEMBL by name/ID, similarity and substructure, with paging, source/licence
  labels and explicit 2D-to-prepare warnings for ChEMBL. RCSB results gain
  Load more; the existing RCSB and PubChem quick-fetch paths remain available.

### Fixed

- **A box outside the receptor is no longer reported as success**: docking now
  checks that the search box contains receptor atoms. A box entirely outside the
  receptor (for example, a 3htb receptor with a 1iep box) is rejected with an
  actionable error instead of producing a page of 0.0 kcal/mol "completed"
  poses.
- **Project saving is reliable**: Ctrl+S overwrites the current `.vinaproj`
  instead of creating a `_1` copy; Save As uses the native file dialog for path
  and name, starting in the workspace `projects/` folder; project files are
  written atomically and must use the `.vinaproj` extension.
- **Docking progress no longer fakes percentages**: Vina 1.2.7 exposes stages,
  not reliable live percentages. Single jobs now show a stage/activity bar
  (maps → search → export); batch/screening keep real completed counts. The
  parser also expands every percentage on a Vina line instead of only the first
  `0%`.
- **Non-negative affinity is flagged**: history and the result report no longer
  present `0.00` or positive scores as an unqualified green success. `0.00`
  points to the receptor/box and log; a positive score means the calculation
  completed but predicts no favourable binding.
- **Project loading no longer duplicates molecules**: projects store the
  prepared PDBQT path; loading now reuses an existing source or artifact and
  inspects a stored PDBQT before reconnecting it to the pipeline. The ligand
  label also follows the actual format instead of claiming SDF for PDBQT.
- **Browser Save As no longer fails silently**: without a native dialog it
  downloads the `.vinaproj` and says that a custom directory needs the desktop
  app.
- **Odd-voxel boxes are recoverable**: the box panel has a “Force even voxels”
  switch, and the known English warning is localized.
- **History fixes**: results search no longer shows “No results” alongside
  rows; batch runs get a ligand/batch label; the narrow history table no longer
  stacks the ligand header, and a tooltip exposes the full name.
- **Web API docs**: Vite proxies `/docs` and `/swagger`, so the settings link
  reaches Swagger instead of returning the SPA.

## [0.5.0] - 2026-10-23

### 新增

- **设置 → 通用 → 检查更新**：手动检查 GitHub Releases；有新版本时打开官方
  释放页面，不下载、不安装。
- **导入结果包**：报告页可导入 VinaStudio 导出的 zip，作为新的只读结果打开，
  可查看构象、参数与日志；不覆盖当前项目。
- **结果包保存位置**：导出结果包写入工作区 `exports/result-bundles/`，文件名带
  时间与 jobId；每次导出新增文件，成功提示显示绝对路径。
- **出版图形导出**：3D 视口支持 1×/2×/3× PNG；2D 相互作用图可单独导出 SVG。
- **构象叠合**：结果页可叠合前 20 个构象，颜色只区分姿态，不代表能量。
- **可复制图注**：报告页生成含参数/口径的图注，明确预测性质与“未绘制静电势”。
- **结果整理**：历史检索支持收藏、标签、批量打标和保存筛选视图；索引自动升级，
  重建索引不会清掉标签/收藏。检索每页 50 条，可「加载更多」继续查看更早结果。
- **命令面板与撤销**：Ctrl/Cmd+K 打开命令面板，Ctrl/Cmd+Z 撤销上一步危险操作
  （删除分子/清空列表/删除保存视图），`?` 查看快捷键；删除前会确认。
- **帮助知识库**：帮助页可搜索，并支持从准备失败、候选位点、AD4 地图、任务失败
  和软件渲染警告直接跳到对应条目；新增结果包、Windows SmartScreen/抗锯齿、
  更新检查等中英说明。
- **可复现验证基线**：新增 `validation/manifest.json` 与
  `scripts/validate_benchmark.py`，对 1iep/2hyy 执行 redocking 并输出
  JSON/Markdown；缺失数据明确 skip，几何检查是 PoseBusters 风格子集。
- **准备报告 2.0**：可保留指定水/金属；报告逐项列出删除/保留、组氨酸
  HID/HIE/HIP 状态、altloc 策略、模板排除与未建模假设；单次对接的
  job.json/Methods 会写入准备摘要，并明确质子化/电荷来源与缺失原子未重建。
- **相互作用 2.0**：新增卤键（距离候选）、金属配位与水介导；支持按残基
  汇总和 CSV 导出。离子作用标为盐桥候选；卤键未做角度；金属/水需在准备
  时保留；仍不含 π-堆积。
- **Ensemble 多构象对接**：同一配体可分别对多个已准备受体构象对接，逐构象
  列出最佳亲和力并标记 best；共用盒子，不是 induced fit/IFD；单受体路径不变。

### Added

- **Settings → General → Check for updates**: manually checks GitHub Releases
  and opens the official release page when a newer version exists, without
  downloading or installing anything.
- **Import result bundle**: the report page opens a zip exported by VinaStudio
  as a new read-only result with its poses, parameters and log; the current
  project is never overwritten.
- **Result bundle location**: exports are written to the workspace's
  `exports/result-bundles/` folder with a timestamped name; each export adds a
  new file and the success message shows the absolute path.
- **Publication figures**: the 3D viewport exports 1×/2×/3× PNG, and the 2D
  interaction diagram exports as a standalone SVG.
- **Pose overlay**: the result card overlays the first 20 poses; colours identify
  poses only, not affinity.
- **Copyable figure caption**: the report page generates a caption with the run
  parameters and an explicit prediction/no-electrostatic-potential caveat.
- **Result organisation**: results search supports favourites, tags, bulk tagging
  and saved filter views; the index upgrades automatically and re-indexing keeps
  tags and favourites. Results load 50 at a time with a Load more button.
- **Command palette and undo**: Ctrl/Cmd+K opens the command palette, Ctrl/Cmd+Z
  undoes the last destructive action (delete molecule, clear list, delete saved
  view), and `?` shows the shortcut overview; deletions ask for confirmation.
- **Help knowledge base**: help is searchable, and preparation failures, candidate
  sites, AD4 maps, failed jobs and the software-renderer warning link straight to
  the matching entry; new bilingual notes cover result bundles, Windows
  SmartScreen/antialiasing and update checks.
- **Reproducible validation baseline**: `validation/manifest.json` and
  `scripts/validate_benchmark.py` run redocking for the committed 1iep case and
  the optional 2hyy sample, writing JSON/Markdown reports; missing data is
  explicitly skipped and the geometry checks are a PoseBusters-style subset.
- **Preparation report 2.0**: keep selected waters/metals; the report lists
  deleted/kept groups, HID/HIE/HIP histidine states, the altloc policy,
  template-excluded residues and unmodelled assumptions. Single-run job.json and
  Methods carry the preparation summary and state the protonation/charge source
  and that missing atoms were not rebuilt.
- **Interaction analysis 2.0**: adds halogen bonds (distance candidates), metal
  coordination and water-mediated contacts, plus a per-residue summary and CSV
  export. Ionic contacts are labelled salt-bridge candidates; halogen bonds have
  no angle test; metals/waters must be retained during preparation; π-stacking
  remains absent.
- **Ensemble docking**: one ligand can be docked against several prepared
  receptor conformers, with per-conformer best affinity and a best marker. The
  box is shared and this is not induced fit/IFD; the single-receptor path is
  unchanged.

## [0.4.1] - 2026-10-21

依赖安全更新。功能与 0.4.0 相同；建议 0.4.0 用户升级。

### 安全

- 更新 `certifi` 到 2026.10.19，修复其根证书包中的 CA 问题。
- 更新 `Pillow` 到 13.0.0，修复图像解码与编码路径上的多个高危问题
  （堆越界、未初始化内存、递归与拒绝服务等）。
- 更新 `Vite` 到 8.3.4（仅开发与构建期使用），修复 `launch-editor` 的高危问题。

### Security

- Updated `certifi` to 2026.10.19 for the root-certificate bundle advisory.
- Updated `Pillow` to 13.0.0 for multiple high-severity image decoding and
  encoding issues (heap overflows, uninitialised memory, recursion and denial of
  service).
- Updated `Vite` to 8.3.4 (development and build only) for the `launch-editor`
  advisory.

## [0.4.0] - 2026-10-21

自 v0.3.0（2026-10-14）以来的全部交付。质量基线：pytest 711 全绿 / ruff 0 /
`vue-tsc` 0，1iep 金标准全链路回归与 Windows 冻结包内的真对接冒烟均在册。

### 新增

- **在 Windows 上安装项目不再失败**：`vina` 模块没有 Windows 版，此前它是**硬依赖**，
  导致 `pip install` 直接报错；现在它只在该平台存在时才是依赖。应用在 Windows 上通过随包的
  命令行二进制对接（见下一条）。
- **安装包内附带官方 Vina 二进制**：桌面包（deb / tar.gz）把它放在
  `vinastudio/resources/vina/`，因此 `vina` Python 模块缺失或损坏的机器**仍能对接**——这正是
  命令行后端存在的意义。二进制为 Apache-2.0，署名随包同行；它不进 wheel（wheel 面向该平台
  必有模块的 `pip` 用户）。
- **对接后端自动选择**：装不上 `vina` Python 模块的机器（典型是 Windows）会自动改用**官方
  命令行二进制**——同一个 1.2.7 引擎、同一套参数（固定种子下两者结果逐构象一致）。「环境
  自检」页新增一行，显示当前后端**以及为什么**（是模块还是二进制、是否被环境变量指定），
  出问题时能一眼看出谁在跑。
- **Windows 桌面版（0.4.0）**：提供 x64 安装包，内置 Python 运行时、科学栈与
  AutoDock Vina 1.2.7 命令行引擎；已在真实 Windows 机器上完成准备、对接、分析、
  持久化与中文路径走查。支持范围与边界见 `docs/WINDOWS.zh-CN.md`。
- **Windows 构建内真对接冒烟**：每个 Windows 包都会在冻结环境里跑一次 1iep
  （穷举度 1），断言作业完成、至少一个构象、亲和力为负——这类“能导入但不能跑”
  的问题不会再静默出厂。

### 变更

- **抗锯齿默认关闭**：QtWebEngine 6 在 Windows 上的 WebGL 合成器存在无规律闪屏，
  且抗锯齿会把绘制缓冲放大到 2 倍（像素数 4 倍）；默认关闭以保证稳定，设置里可随时
  重新打开。旧设置会自动迁移一次，之后手动选择保留。
- **Windows 运行期不再弹出 `vina.exe` 控制台窗口**：子进程以无窗口方式启动，
  进度仍通过 stdout 管道回传，日志与进度条不受影响。

### 修复

- **Windows 冻结包对接停在 0%**：安装包此前没有把 spawn 子进程交给
  `multiprocessing` 的冻结入口，子进程会重新启动整个 GUI，作业永远停在 0%。
  现在入口先调用 `freeze_support()`，作业正常开始并完成。
- **窗口版没有 stdout 时 worker 启动失败**：改为在无 fd 1 时也能建立进度管道。
- **中文/非 ASCII 路径下配体读取失败**：RDKit 改为按字节流读取，路径不再经过
  窄字符 API。
- **交互式「优化」与「随机化」修好**：这两个操作此前拿不到构象（「优化」更是直接失败），
  根因是调用了写**对接**构象的那个接口。现在两条路径都返回真实构象，「优化」另返回能量。
  随机化的种子输入框已移除：引擎的随机化不接受种子、结果无法复现（两条路径皆然），
  留着输入框等于假承诺，现在改为一句如实说明。
- 加固本机 API 的来源策略：状态变更请求若声明了**外来 `Origin`**（含 `Origin: null`）
  一律拒绝，WebSocket 握手同样检查；上传端点（唯一的非 JSON 请求体，也是浏览器唯一
  会**免预检**发出的请求）额外要求一个自定义头。不带 `Origin` 的请求（curl、脚本、
  测试客户端）照旧放行——功能与命令行用法不变。

### 已知边界

- **Windows**：AutoDock4 仍需外部 AutoGrid4 地图；抗锯齿默认关闭（上游 QtWebEngine
  的 Windows WebGL 合成器存在无规律闪屏）；安装包未签名、无自动更新、安装器界面为
  英文；仅 x64，不支持 ARM64 / Windows 7/8。支持范围与排障见 `docs/WINDOWS.zh-CN.md`。
- **macOS**：仍只有源码运行路径，没有安装包，也未做发布级验证。

### Added

- **Installing the project on Windows no longer fails**: `vina` has no Windows build
  and was a hard dependency, which made `pip install` impossible there. It is now a
  dependency only where it exists; on Windows the application docks through the
  packaged command-line binary instead.
- **The official Vina binary now ships inside the desktop packages**: the deb and the
  tarball carry it at `vinastudio/resources/vina/`, so a machine whose `vina` Python
  module is missing or broken can still dock — the whole reason the command-line
  backend exists. It is Apache-2.0 with its attribution alongside, and it stays out
  of the wheel, which serves `pip` users on platforms where the module exists.
- **Automatic docking backend**: a machine without the `vina` Python module (Windows,
  typically) falls back to the **official command-line binary** — the same 1.2.7 engine
  with the same parameters (with a fixed seed the two agree pose for pose). The
  environment page now names the backend **and why** (module or binary, and whether the
  environment forced it), so a surprising run can be traced to the door it used.
- **Windows desktop build (0.4.0)**: an x64 installer that bundles the Python
  runtime, the scientific stack and the AutoDock Vina 1.2.7 command-line engine;
  preparation, docking, analysis, persistence and non-ASCII paths were walked
  through on real hardware. Scope and boundaries: `docs/WINDOWS.md`.
- **A real docking smoke in the Windows build**: every Windows package now docks
  1iep once (exhaustiveness 1) inside the frozen bundle and asserts completion,
  at least one pose and a negative affinity, so "imports but cannot run" cannot
  ship silently again.

### Changed

- **Antialiasing is off by default**: QtWebEngine 6 on Windows has an
  intermittent WebGL compositor flicker, and AA doubles 3Dmol's draw buffer
  (4× the pixels). Off by default for stability; the switch re-enables it.
  Older settings migrate once, then an explicit choice sticks.
- **No `vina.exe` console window while running**: the child starts windowless;
  its stdout pipe still carries progress, so logs and the progress bar are
  unaffected.

### Fixed

- **Windows frozen builds stuck at 0%**: the packaging entry point never handed
  spawn children to `multiprocessing`'s frozen entry, so a child restarted the
  whole GUI and the job never left 0%. The entry point now calls
  `freeze_support()` before parsing arguments.
- **Workers failed when a windowed build had no stdout**: the progress pipe is
  now established without assuming fd 1 exists.
- **Ligands failed to read from non-ASCII paths**: RDKit now reads through byte
  streams instead of the narrow-character path APIs.
- **Interactive "optimise" and "randomise" work again**: neither could return a
  conformation (optimise failed outright) because both asked the writer that serves
  **docking** poses. Both doors now hand back the real pose, optimise with its energy,
  and the randomise seed field is gone: the engine takes no seed for randomisation and
  no run can be reproduced, so the field was a promise it could not keep.
- Hardened the local API's origin policy: a state-changing request that announces a
  foreign `Origin` (including `Origin: null`) is refused, the WebSocket handshake is
  checked the same way, and the upload endpoint — the only non-JSON body, and therefore
  the only request a browser sends without a preflight — additionally requires a custom
  header. Requests without an `Origin` (curl, scripts, tests) behave exactly as before.

### Known boundaries

- **Windows**: AutoDock4 still needs externally generated AutoGrid4 maps;
  antialiasing is off by default because of the upstream QtWebEngine Windows WebGL
  compositor flicker; the installer is unsigned, has no auto-update, and its
  installer UI is English; x64 only, no ARM64 or Windows 7/8. Scope and
  troubleshooting: `docs/WINDOWS.md`.
- **macOS** remains source-only: no package and no release-level verification.

## [0.3.0] - 2026-10-14

自 v0.2.0（2026-09-27）以来的全部交付。质量基线：pytest 627 全绿 / ruff 0 /
`vue-tsc` 0，1iep 金标准全链路回归在册。

### 新增

- **虚拟筛选工作台**：导入小分子库（SDF / MOL / SMILES）→ 逐分子对接 → 排行榜；
  每行带 QED 与 Lipinski 违规数，导入有大小上限，失败逐行标注，中断后可续跑。
- **批量并行对接**：一个受体对多个配体，可指定并行度；逐配体结果行与 CSV 导出。
- **结果数据库**：跨任务的配体、能量与命中检索，随工作区持久化。
- **相互作用指纹（IFP）与姿态聚类**：残基 × 相互作用类型的矩阵视图，把构象按 RMSD 分簇。
- **序列视图与柔性残基点选**：查看受体序列，勾选柔性残基直接用于对接设置。
- **类药性 / ADMET-lite 面板**：QED、Lipinski、基本描述符汇总，可导出。
- **按名称取 3D 构象（PubChem）**：输入化合物名即可获得可对接的 3D 结构。
- **候选结合位点检测**：只凭受体几何找出候选空腔（按 fpocket 论文的 alpha 球方法），
  每个候选给出可直接使用的对接盒；也支持 mmCIF 受体。
- **位点筛选（逐点对接排序）**：把同一个配体分别对接进每个候选盒，按最佳亲和力
  排序，并对选中位点一键定盒。这是**粗筛**：排序只在本次候选之间成立，数值不可与
  标准参数的正式对接结果直接比较。
- **应用内帮助与术语表**：按「你在做什么」分组的常见问题，术语表解释反复出现、
  容易误解的概念（含已知边界，例如几何方法找不到的位点）。
- **入门导读**：工作台按流水线给出步骤状态与「下一步」，并可一键装载 1iep 示例。
- **Methods 段落生成**：按任务**实际运行**的参数生成方法学段落，可直接粘进论文；
  未记录的旧任务会明示缺参，不编造。

### 变更

- **对接页与结果汇报页职责分离**：对接页负责「运行与检视」，报告页负责「复盘与导出」，
  两页互相可达；重复内容移除。
- **视图比例与信息层级**：对接舞台恒占 ≥62% 宽度，操作面板自适应（380–520 px）；
  结果页重排为「概览 → 构象 → 分析 → 校验 → 导出」。
- **结果分析图表**（手绘 SVG，未引入图表库）：亲和力–构象剖面、亲和力分布、
  能量漏斗、重对接 RMSD 分布；图注写明口径，并明确「预测值不等同实验结合自由能」。
- **构象排名默认折叠**，可展开。
- **分子管理界面**：按类型 / 按来源两种视图（会记住选择）、操作区按用途重排、
  分组可折叠、清空移到底部次要位置。
- **渲染与启动**：滚轮缩放合帧、hover 节流、预览 viewer 复用、抗锯齿与环境光遮蔽
  按硬件自适应（默认画质不变）；服务端启动单遍化、任务日志与构象惰性加载。
- **打包**：Linux 发布包（`.deb` / 便携 tar.gz）由 CI 从 tag 构建，版本号单一来源。

### 修复

- **页面白屏**：切换到某些页面后主内容区永久空白，必须整页重载才能恢复——根因是路由
  视图返回了多个根节点，已修复并写入开发约定。
- **作业崩溃窗口**：进程被强杀的任务不再永久停在「运行中」，历史里缺失的逐配体行可回填。
- 文件名大小写族导致的任务标签错乱；按名称取构象时把 SDF 首行的 CID 当成分子名。
- 未知位点的几何漏检有了明确说法：算法找不到时不假装找到，帮助里给出替代做法
  （用共晶配体或已知残基定盒）。

### 不包含

- Windows 发布（上游 vina 无 Windows 轮子，故仅提供 Linux 包）；MM-GBSA、GNINA
  类替代引擎、Docker 镜像等进阶项。

### Added

- **Virtual screening workbench**: import a small-molecule library (SDF / MOL / SMILES),
  dock every molecule and read a leaderboard with QED and Lipinski columns, per-row failure
  reasons, import size limits and resume after interruption.
- **Parallel batch docking**: one receptor against many ligands, with a selectable
  parallelism level, per-ligand rows and CSV export.
- **Results database**: search ligands, energies and hits across runs, persisted per workspace.
- **Interaction fingerprints (IFP) and pose clustering**: residue × interaction-type matrix
  view, plus RMSD clustering of poses.
- **Sequence view and flexible-residue picking**: inspect the receptor sequence and send
  chosen side chains straight into the docking setup.
- **Drug-likeness / ADMET-lite panel**: QED, Lipinski and descriptor summary, exportable.
- **Fetch a 3D conformer by name (PubChem)**: type a compound name, get a dockable structure.
- **Candidate binding-site detection**: cavity candidates from receptor geometry alone,
  using the alpha-sphere method from the fpocket paper; each candidate comes with a ready-to-use
  box. mmCIF receptors supported.
- **Site screen (rank candidates by docking)**: dock the same ligand into every candidate box
  and rank the boxes by best affinity, with one click to adopt the winner. This is a **coarse
  screen**: the ordering only compares these candidates, and the numbers are not comparable
  with a production docking run.
- **In-app help and glossary**: FAQ grouped by what you are trying to do, plus a glossary of
  easily misread concepts — known limitations included (for example, sites the geometric
  method cannot find).
- **Getting-started guide**: pipeline steps with status and a highlighted next step, plus a
  one-click 1iep example.
- **Methods paragraph generation**: builds a methods section from the parameters a run
  **actually used**; old runs without recorded parameters say so instead of inventing them.

### Changed

- **Docking page vs report page split**: the docking page runs and inspects, the report page
  reviews and exports; the two link to each other and the duplicated content is gone.
- **Layout and hierarchy**: the docking stage always keeps ≥62% of the width (panel 380–520 px);
  the report page is reordered as overview → poses → analysis → validation → export.
- **Analysis charts** (hand-written SVG, no chart library): affinity–pose profile, affinity
  distribution, energy funnel and redocking RMSD distribution, with captions that state the
  conventions and that a predicted value is not an experimental binding free energy.
- **Pose ranking starts collapsed** and can be expanded.
- **Molecule manager**: type/source view modes (remembered), reordered actions, collapsible
  groups, destructive clear moved to a secondary footer action.
- **Rendering and startup**: frame-coalesced zoom, throttled hover, reused preview viewers,
  hardware-adaptive anti-aliasing and ambient occlusion (default quality unchanged); single-pass
  server startup and lazy loading of logs and poses.
- **Packaging**: Linux artifacts (`.deb` and portable tarball) are built by CI from the tag,
  with a single source of truth for the version.

### Fixed

- **Blank main panel**: navigating to some pages left the content area permanently empty until a
  full reload — caused by a route view returning multiple root nodes; fixed and recorded as a
  development convention.
- **Crash window**: forcibly killed jobs no longer stay "running" forever, and missing per-ligand
  rows can be backfilled.
- Case-sensitivity family of bugs in job labels; compound names taken from an SDF whose first
  line is a CID.
- Undetected sites are now stated plainly: the geometric method does not pretend to find what it
  cannot, and the help text gives the alternative (define the box from a co-crystal ligand or known
  residues).

### Out of scope

- Windows release (upstream vina has no Windows wheels, so only Linux packages are provided);
  MM-GBSA, alternative engines such as GNINA, and Docker images.

## Historical releases

Older releases predate this file; their notes live on the release pages:

- **0.2.0** (2026-09-27) — molecule input (SMILES, the in-house 2D sketcher), docking and analysis
  (pose checks, redocking RMSD, clustering, 2D interaction diagrams, report page), persistence and
  export (job history, `.vinaproj`, self-contained HTML export), desktop and rendering work.
  [Release notes](https://github.com/hubehero/VinaStudio/releases/tag/v0.2.0)
- **0.1.0** (2026-09-23) — first public Linux release.
  [Release notes](https://github.com/hubehero/VinaStudio/releases/tag/v0.1.0)

[0.5.1]: https://github.com/hubehero/VinaStudio/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/hubehero/VinaStudio/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/hubehero/VinaStudio/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/hubehero/VinaStudio/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/hubehero/VinaStudio/compare/v0.2.0...v0.3.0
