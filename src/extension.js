const path = require('path');
const fs = require('fs');
const vscode = require('vscode');

const messages = {
  ACTIVATED: 'Glow enabled. Reload VS Code to apply. You may see a corruption warning; this is normal.',
  DEACTIVATED: 'Glow disabled. Reload VS Code to apply.',
  REACTIVATED: 'Glow is already enabled. Reload to refresh.',
  NOT_RUNNING: 'Glow is not currently enabled.',
  ERROR_ACCESS_DENIED: 'Unable to modify VS Code core files. Try running VS Code as administrator.',
  ERROR_WORKBENCH_NOT_FOUND: 'Could not find VS Code workbench files. This may be due to a VS Code version change.',
  ERROR_GENERIC: 'Something went wrong when toggling glow.'
};

const themeMap = {
  'Foreglow Theme': 'Foreglow',
  'Afterglow Theme': 'Afterglow',
  'Alpenglow Theme': 'Alpenglow',
  'Airglow Theme': 'Airglow'
};

function activate(context) {
  let disposable = vscode.commands.registerCommand('foreglow.toggleGlow', function () {
    const config = vscode.workspace.getConfiguration('foreglow');
    const disableGlow = config.get('disableGlow', false);
    if (disableGlow) {
      vscode.window.showInformationMessage('Glow is disabled in settings. Enable it first.');
      return;
    }
    toggleGlow();
  });

  context.subscriptions.push(disposable);
}

function toggleGlow() {
  const appDir = path.dirname(vscode.env.appRoot);
  const base = path.join(appDir, 'app', 'out', 'vs', 'code');
  const workbenchPaths = resolveWorkbenchPaths(base);

  if (!workbenchPaths) {
    vscode.window.showErrorMessage(messages.ERROR_WORKBENCH_NOT_FOUND);
    return;
  }

  const [electronBase, workBenchFilename] = workbenchPaths;
  const htmlFile = path.join(base, electronBase, 'workbench', workBenchFilename);
  const templateFile = path.join(base, electronBase, 'workbench', 'foreglow-neon.js');

  try {
    const themeConfig = vscode.workspace.getConfiguration('workbench').get('colorTheme', '');
    const themeName = themeMap[themeConfig] || 'Foreglow';

    const jsTemplate = fs.readFileSync(path.join(__dirname, '..', 'js', 'neon_template.js'), 'utf-8');
    const customizedScript = jsTemplate.replace('__FOREGLOW_THEME__', themeName);

    const html = fs.readFileSync(htmlFile, 'utf-8');
    const isEnabled = html.includes('foreglow-neon.js');

    if (isEnabled) {
      let output = html.replace(/^.*<!-- FOREGLOW NEON --><script src="foreglow-neon.js"><\/script><!-- FOREGLOW NEON -->.*\n?/mg, '');
      fs.writeFileSync(htmlFile, output, 'utf-8');

      if (fs.existsSync(templateFile)) {
        fs.unlinkSync(templateFile);
      }

      vscode.window.showInformationMessage(messages.DEACTIVATED, { title: 'Restart editor' })
        .then(function() {
          vscode.commands.executeCommand('workbench.action.reloadWindow');
        });
    } else {
      let output = html.replace(/<\/html>/g, '<!-- FOREGLOW NEON --><script src="foreglow-neon.js"></script><!-- FOREGLOW NEON -->\n');
      output += '</html>';
      fs.writeFileSync(htmlFile, output, 'utf-8');
      fs.writeFileSync(templateFile, customizedScript, 'utf-8');

      vscode.window.showInformationMessage(messages.ACTIVATED, { title: 'Restart editor' })
        .then(function() {
          vscode.commands.executeCommand('workbench.action.reloadWindow');
        });
    }
  } catch (e) {
    if (/ENOENT|EACCES|EPERM/.test(e.code)) {
      vscode.window.showErrorMessage(messages.ERROR_ACCESS_DENIED);
    } else {
      vscode.window.showErrorMessage(messages.ERROR_GENERIC);
    }
  }
}

function resolveWorkbenchPaths(base) {
  const electronBaseCandidates = [
    'electron-browser',
    'electron-sandbox'
  ];

  const htmlCandidates = [
    'workbench.esm.html',
    'workbench.html'
  ];

  for (const electronBase of electronBaseCandidates) {
    for (const htmlFile of htmlCandidates) {
      if (fs.existsSync(path.join(base, electronBase, 'workbench', htmlFile))) {
        return [electronBase, htmlFile];
      }
    }
  }

  return null;
}

function deactivate() {}

module.exports = { activate, deactivate };
