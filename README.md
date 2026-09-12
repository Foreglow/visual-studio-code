<p align="center"><img width="320" alt="foreglow-logo" src="https://github.com/user-attachments/assets/a54992d1-a0c2-4ac0-8bfc-f54da8f3e4a1" /></p>

<h3 align="center">Foreglow Theme for <a href="https://code.visualstudio.com/">Visual Studio Code</a></h3>

<p align="center">
  <a href="https://github.com/Foreglow/visual-studio-code/stargazers"><img src="https://img.shields.io/github/stars/Foreglow/visual-studio-code?style=for-the-badge&labelColor=313244&color=CB81E4" alt="Stars" /></a>
  <a href="https://github.com/Foreglow/visual-studio-code/issues"><img src="https://img.shields.io/github/issues/Foreglow/visual-studio-code?style=for-the-badge&labelColor=313244&color=8930A6" alt="Issues" /></a>
  <a href="https://github.com/Foreglow/visual-studio-code/graphs/contributors"><img src="https://img.shields.io/github/contributors/Foreglow/visual-studio-code?style=for-the-badge&labelColor=313244&color=FF6B8A" alt="Contributors" /></a>
  <a href="https://github.com/Foreglow/visual-studio-code/blob/main/LICENSE"><img src="https://img.shields.io/github/license/Foreglow/visual-studio-code?style=for-the-badge&labelColor=313244&color=2EE8C8" alt="License" /></a>
</p>

<p align="center"><img width="640" alt="foreglow-pack" src="https://github.com/user-attachments/assets/3438e79c-0583-4973-9498-2fd4239e20e6" /></p>

## Previews

<details>
  <summary>🌃 Foreglow</summary>
  <img width="615" height="443" alt="foreglow" src="https://github.com/user-attachments/assets/2bccd615-2059-4bf5-a5ff-94844c21b5d8" />
</details>

<details>
  <summary>🌇 Afterglow</summary>
  <img width="615" height="443" alt="afterglow" src="https://github.com/user-attachments/assets/235d298d-0fd2-4913-b0f8-98a10f710d28" />
</details>

<details>
  <summary>🌉 Alpenglow</summary>
  <img width="615" height="443" alt="alpenglow" src="https://github.com/user-attachments/assets/b2d2b45b-d66e-46bc-b313-2153e4222f05" />
</details>

<details>
  <summary>🌌 Airglow</summary>
  <img width="615" height="443" alt="airglow" src="https://github.com/user-attachments/assets/072d45ca-f2a2-4e6a-9f3a-f2b04c957aad" />
</details>

A twilight-inspired theme for Visual Studio Code, with four variants:
**Foreglow** (dark-dawn), **Afterglow** (light-dusk), **Alpenglow**
(rubescent), and **Airglow** (auroral).

## Installation

### From Marketplace

Search for [**Foreglow Theme**](https://marketplace.visualstudio.com/items?itemName=Foreglow.foreglow) in the VS Code Extensions Marketplace.

### Manual Install

```bash
cd ~/.vscode/extensions
git clone https://github.com/Foreglow/visual-studio-code.git
code --install-extension foreglow-theme.theme-foreglow
```

## Usage

Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and select:

- **Foreglow Theme**
- **Afterglow Theme**
- **Alpenglow Theme**
- **Airglow Theme**

Or add to your `settings.json`:

```json
{
  "workbench.colorTheme": "Foreglow Theme"
}
```

## Glow Effect and Starfield Background

VS Code doesn't natively support text effects, and as a result the glow is experimental. It's likely to be buggy and, whilst it looks futuristic, it isn't intended for extended use. To enable the glow, the extension has to modify the internal files of VS Code, so use with caution. Should something go wrong, you can disable the glow or starfield by running **Foreglow: Toggle Glow** or **Foreglow: Toggle Starfield** again from the Command Palette. If for any reason you can't open VS Code, you can fix the issue with a fresh install.

### Enable the Glow

Firstly, if you are a Windows user, you may need to run VS Code with administrator privileges. For Linux and Mac users, Code must not be installed in a read-only location and you must have write permissions.

To activate the glow, open the Command Palette with `Ctrl + Shift + P` or `Shift + ⌘ + P` and choose **Foreglow: Toggle Glow**. It will prompt you to restart, and when you do the lights should be on.

Because enabling the glow modifies core files, VS Code will interpret this as the core being 'corrupted' and you may see an error message on restarting your editor. You can safely dismiss this message, or remove it entirely with the [Fix VSCode Checksums](https://marketplace.visualstudio.com/items?itemName=lehni.vscode-fix-checksums) extension.

Upon installation of 'Fix VSCode Checksums', open the command palette and execute `Fix Checksums: Apply`. You will need to completely restart VS Code after execution; reopening without fully exiting might not be enough.

Every time you update VS Code, you will need to repeat this step to re-enable the glow.

### Disable the Glow

To disable the glow, open the Command Palette with `Ctrl + Shift + P` or `Shift + ⌘ + P` and choose **Foreglow: Toggle Glow**.

### Enable the Starfield

To activate the starfield background, open the Command Palette with `Ctrl + Shift + P` or `Shift + ⌘ + P` and choose **Foreglow: Toggle Starfield**. It will prompt you to restart, and when you do the animated starfield background should be visible.

### Disable the Starfield

To disable the animated starfield background, open the Command Palette with `Ctrl + Shift + P` or `Shift + ⌘ + P` and choose **Foreglow: Toggle Starfield**.

### Settings

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `foreglow.disableGlow` | boolean | `false` | Disable the glow effect entirely |
| `foreglow.brightness` | number | `0.45` | Glow opacity, from `0.0` (transparent) to `1.0` (bright) |

### Notes

- Glow is **theme-aware** and automatically matches the active Foreglow variant. Do not mix glow stylesheets between themes.
- Enabling or disabling glow modifies VS Code's internal workbench files and requires a **restart** to take effect.
- You may see a corruption or unsupported warning after enabling; this is expected and can be dismissed.
- Every VS Code update will require re-enabling glow.

## Color Palettes

### Foreglow (Dark)

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#161221` | Main background |
| Current Line | `#281F3D` | Line highlight |
| Selection | `#3D2556` | Text selection |
| Foreground | `#E8E3F2` | Default text |
| Comment | `#736699` | Comments |
| Keyword | `#CB81E4` | Keywords |
| String | `#ED9F82` | Strings |
| Function | `#EC93BF` | Functions |
| Number | `#EFBF6C` | Numbers |
| Type | `#75C6D7` | Classes, types |
| Variable | `#C7BCE6` | Variables |
| Accent | `#F471C8` | Cursor, accent |

### Afterglow (Light)

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#F4EEE1` | Main background |
| Current Line | `#E6D6C1` | Line highlight |
| Selection | `#DFC2AA` | Text selection |
| Foreground | `#24163B` | Default text |
| Comment | `#7A6F9B` | Comments |
| Keyword | `#8930A6` | Keywords |
| String | `#B64820` | Strings |
| Function | `#AE296B` | Functions |
| Number | `#955F0F` | Numbers |
| Type | `#1D7187` | Classes, types |
| Variable | `#4D3781` | Variables |
| Accent | `#C3228E` | Cursor, accent |

### Alpenglow (Rubescent)

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#1A0505` | Main background |
| Current Line | `#3D1212` | Line highlight |
| Selection | `#5A1E1E` | Text selection |
| Foreground | `#F5E6DC` | Default text |
| Comment | `#8B6B6B` | Comments |
| Keyword | `#FF6B8A` | Keywords |
| String | `#FF9F6C` | Strings |
| Function | `#FFB3C6` | Functions |
| Number | `#FF7E67` | Numbers |
| Type | `#E85D75` | Classes, types |
| Variable | `#FFA07A` | Variables |
| Accent | `#FF6B9D` | Cursor, accent |

### Airglow (Auroral)

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#0A1A1F` | Main background |
| Current Line | `#0F2024` | Line highlight |
| Selection | `#162E34` | Text selection |
| Foreground | `#E0F0F5` | Default text |
| Comment | `#5A8A90` | Comments |
| Keyword | `#2EE8C8` | Keywords |
| String | `#7DD8A8` | Strings |
| Function | `#C8A0E8` | Functions |
| Number | `#D4B870` | Numbers |
| Type | `#4AA8D0` | Classes, types |
| Variable | `#8BC4D4` | Variables |
| Accent | `#2EE8C8` | Cursor, accent |

## License

MIT © [Foreglow](https://github.com/Foreglow)
