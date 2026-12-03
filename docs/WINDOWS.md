# VinaStudio on Windows

**English** · [简体中文](WINDOWS.zh-CN.md) · [Home](../README.en.md)

> **Status (2026-11-17).** Windows is supported from **0.4.0**. The current
> **0.7.5** release is built by CI; the 2026-10-20 real-machine walkthrough
> validated the 0.3.0 development build. No new manual walkthrough was done for
> 0.7.1–0.7.5, so this page separates the hardware walkthrough from the CI
> build.
>
> This page covers what is supported, what works, where the boundaries are, and
> how to diagnose a problem. The scientific conventions (energies are not
> comparable across scoring functions, PDBQT has no bond orders, and so on) are
> the same as on Linux; see the [User Guide](USER_GUIDE.md).

---

## 1. Scope

| Item | Requirement / note |
|---|---|
| Operating system | Windows 10 1809 (build 17763) or newer, or Windows 11 |
| Architecture | x64 (ARM64 is not supported) |
| Installation | Inno Setup installer; per-machine into `C:\Program Files\VinaStudio`; **administrator required** |
| Installer size | about 230 MB |
| Graphics | A Direct3D 11 GPU (Intel, NVIDIA or AMD); WebGL goes through ANGLE onto D3D11 |
| Docking engine | The bundled **AutoDock Vina 1.2.7 command-line binary** (Apache-2.0) |
| Availability | **0.4.0+**; 0.7.5 is the current release, CI-built. The real-machine walkthrough covered the 0.3.0 development build |
| Code signing | **Unsigned by default**, so SmartScreen asks for confirmation on first run; CI can sign when certificate secrets are configured (see §4.3) |

The installer carries the Python runtime, the scientific stack and the Vina
engine. **Users do not need Python, uv, Node.js or pnpm.**

---

## 2. Installing

1. Download `vinastudio-<version>-setup.exe` from the
   [releases page](https://github.com/hubehero/VinaStudio/releases), download
   `SHA256SUMS`, and verify the file before running it.
2. Run it. The installer is not code-signed, so SmartScreen may say “Windows
   protected your PC”; choose **More info → Run anyway**.
3. The installer checks for the VC++ 2015–2022 x64 runtime and points to
   Microsoft's download if it is missing. The bundle also carries a copy of the
   runtime DLLs, but the system runtime is still the recommended setup.
4. Launch from the Start menu or the desktop shortcut. The first launch asks you
   to choose a workspace directory.
5. The installer UI is English only (Inno Setup does not ship a Simplified
   Chinese language file); the application itself is bilingual.

Silent installation, for deployment scripts:

```powershell
vinastudio-<version>-setup.exe /VERYSILENT /SUPPRESSMSGBOXES /NORESTART
```

---

## 3. What works

The Windows build carries the same application as the Linux build:

- receptor and ligand preparation (PDB, mmCIF, MOL, SDF, MOL2, SMILES, the
  built-in 2D sketcher);
- binding-box definition, candidate-site detection and per-site ranking;
- single-ligand docking, batch docking and virtual screening, with live
  progress, streamed logs and real cancellation;
- Vina and Vinardo scoring; AutoDock4 needs external maps (see §4.1);
- pose ranking, geometric validation, redocking RMSD, clustering, interaction
  fingerprints and 2D interaction diagrams;
- job history, project save/restore, CSV, HTML and result-bundle export;
- bilingual UI, light and dark themes, environment self-check and renderer
  diagnostics.

### The docking backend: `vina-cli`

Upstream publishes **no Windows build of the `vina` Python module**: PyPI has
manylinux wheels only, and conda-forge builds it for Linux and macOS. The Windows
application therefore uses the bundled `vina.exe` automatically:

- it is the same AutoDock Vina **1.2.7** engine, with the same parameters as the
  Python API; with a fixed seed the two agree pose for pose on 1iep;
- the environment page names the backend `vina-cli` with the reason
  `module-missing`. The dependency table still says that importing `vina` fails
  (that is a fact), but the capability verdict is “ready to dock”. Failing to
  import and failing to dock are different questions;
- interactive **score / optimise / randomise** use the same binary.

---

## 4. Known boundaries

### 4.1 AutoDock4 (`ad4`) needs external maps

As on Linux: the project does not ship `autogrid4`, so `ad4` can only score with
**maps generated elsewhere**. The interface marks `ad4` as `nativeMaps: false`,
and interactive scoring/optimisation/randomisation refuse it. Vina and Vinardo
are unaffected.

### 4.2 Antialiasing is off by default

QtWebEngine 6 on Windows has a known, intermittent WebGL compositor flicker, and
3Dmol's antialiasing path doubles the draw buffer (four times the pixels), which
makes it worse. **Antialiasing is therefore off by default**:

- to restore smooth edges: Settings → Rendering quality → turn off “Force
  antialiasing off”;
- if the flicker returns, it is the upstream compositor issue, not the docking
  calculation;
- the default applies on every platform; older settings migrate once, and an
  explicit choice sticks afterwards.

### 4.3 Unsigned installer, no auto-update

- SmartScreen prompts on first run because the installer is unsigned by default.
- CI signs both the bundled executable and the installer when
  `WINDOWS_SIGNING_PFX_BASE64` and `WINDOWS_SIGNING_PFX_PASSWORD` are configured as
  repository secrets; no certificate is stored in the repository.
- The application does not check for updates automatically. **Settings → General
  → Check for updates** can download the Windows installer in the background,
  verify its SHA-256, and open it; there is no silent or unattended update.
- The installer is per-machine (`Program Files`) and needs administrator rights;
  uninstall through “Apps & features”.

### 4.4 The installer UI is English

The application is bilingual; only the installer's few screens are English
(Inno Setup does not ship a Simplified Chinese language file).

### 4.5 Platform coverage

- x64 only; Windows ARM64, Windows 7 and Windows 8 are not supported.
- macOS has a source-only path, with no package and no release-level verification.
- The real-machine walkthrough currently covers one Intel UHD (D3D11) machine;
  other GPU and driver combinations have not been checked one by one. The
  environment page shows the actual renderer, so include that string in a bug
  report.

### 4.6 Interactive operations are synchronous

Score, optimise and randomise run through the command-line binary on Windows, so
the request waits for the calculation to finish (the Linux Python API call is
blocking in the same way). Docking jobs themselves still run in a child process,
can be cancelled, and do not block the interface.

### 4.7 Network and files

- The application listens on loopback only and opens no external port. Fetching a
  conformer by name from PubChem needs internet access.
- Uploads are limited to 100 MB by default (`VINASTUDIO_MAX_UPLOAD_MB`).
- Non-ASCII paths work; 0.4.0 fixes the ligand-read failure that affected them.

### 4.8 The science is unchanged

Energies from different scoring functions are **not comparable**; a predicted
affinity is not an experimental binding free energy; PDBQT keeps heavy atoms and
polar hydrogens only, so the atom count legitimately drops. None of this depends
on the operating system.

---

## 5. Troubleshooting

The in-app Help (search it, or follow a failure card's help link) covers
SmartScreen and antialiasing flicker with the same safe advice.

| Symptom | What to do |
|---|---|
| Docking stays at 0% with near-zero CPU | Fixed in 0.4.0 (the frozen-process start-up defect). Confirm you are on 0.4.0+ and check the SHA-256 |
| A black `vina.exe` console window appears during a run | Fixed in 0.4.0; only older packages show it |
| The 3D viewport flickers irregularly | Keep “Force antialiasing off” enabled (the default). If you enabled AA, the flicker is the upstream QtWebEngine compositor issue |
| The viewport is slow | Check Environment → actual renderer. `SwiftShader` or `Basic Render Driver` means software rendering. Try `VINASTUDIO_SOFTWARE_RENDER=1` as a comparison |
| A ligand under a non-ASCII path fails to load | Fixed in 0.4.0; older packages return 500 |
| The installer reports a missing VC++ runtime | Install Microsoft's VC++ 2015–2022 x64 runtime |

**Log:** `%USERPROFILE%\.vinastudio\logs\vinastudio.log`
**Workspace config:** `%USERPROFILE%\.vinastudio\workspace.json`

**Read-only diagnostics** (from the release repository,
`packaging/windows/vinastudio-diagnostics.ps1`): start the application, then run

```powershell
powershell -ExecutionPolicy Bypass -File .\vinastudio-diagnostics.ps1
```

It reports the GPU model, driver version, OS build, installer SHA-256, a copy of
the log, and live `/api/system/info` and `/api/system/selfcheck` JSON. It needs no
administrator rights.

---

## 6. Verification record

- Real-machine walkthrough: 2026-10-20, Windows with an Intel UHD GPU
  (ANGLE / D3D11). Preparation, docking, analysis, persistence, non-ASCII paths
  and renderer diagnostics all behaved as expected.
- Development-tree installer used for the walkthrough: `vinastudio-0.3.0-setup.exe`,
  229,564,630 bytes, SHA-256
  `ec51d3d5e8448b2ab65b4a8a02dc88c25175e86aac80dac1ae81f2c9370bbb66`.
- **0.6.8 release installer (last measured)**: `vinastudio-0.6.8-setup.exe`,
  232,271,727 bytes, SHA-256
  `6adfb3298ee713fcfe79a808497df4c6a998e13ea1a80faa6d9c21ae5ed19413`,
  built from tag `v0.6.8` (`1292125`) by run `41647837199`. This is a CI-built
  installer; the real-machine walkthrough above remains the 0.3.0 evidence.
- **0.6.9 release build (historical)**: produced by the same CI pipeline from
  tag `v0.6.9`; its asset sizes and SHA-256 values are recorded on the release page.
- **0.7.0 release build (historical)**: produced by the same CI pipeline from
  tag `v0.7.0`; its asset sizes and SHA-256 values are recorded on the release page.
- **0.7.5 release build**: produced by the same CI pipeline from tag `v0.7.5`;
  asset sizes and SHA-256 values are recorded on the release page.
- **0.7.4 release build (historical)**: produced by the same CI pipeline from
  tag `v0.7.4`.
- **0.7.3 release build (historical)**: produced by the same CI pipeline from
  tag `v0.7.3`.
- **0.7.2 release build (historical)**: produced by the same CI pipeline from
  tag `v0.7.2`; `vinastudio-0.7.2-setup.exe` is 232,488,219 bytes.
- **0.7.1 release build (historical)**: produced by the same CI pipeline from
  tag `v0.7.1`; its asset sizes and SHA-256 values are recorded on the release
  page.
- **0.6.2 historical installer**: `vinastudio-0.6.2-setup.exe`,
  232,152,460 bytes, SHA-256
  `1147bdaae7e5bf8f6a6dafd2702e424e70dc3127184f3aaa2292d197f764938b`,
  built from tag `v0.6.2` (`3778e97`) by run `40525620815`.
- Every Windows build docks 1iep once inside the frozen bundle (exhaustiveness 1)
  and asserts completion, at least one pose and a negative affinity. The 0.6.2
  historical build measured `-8.593 kcal/mol`, 1 pose, 16.359 s (run
  `40525620815`) and also ran the packaged backend check. The 0.6.8 CI build
  passed the same engine job; its measurement is in the workflow log rather than
  in this hardware record.
- Linux artifacts: 0.6.8 by run `41647837199`: tar.gz 397,184,769 B
  (`e8ad22effd5c24f8a07de444d5c65afc2c322f20f065ff7edbb1a4ecd1a18788`) and deb
  302,004,832 B (`00b0ab0888d884e55a34ea1151018940f2541fd98bb45238c5add613be887092`).
