const fs = require('fs');
const path = require('path');
const tinycolor = require('tinycolor2');

const themeDir = path.join(__dirname, '..', 'theme');

const file = fs.readdirSync(themeDir).find(f => f === 'foreglow.json');
if (!file) {
  console.error('foreglow.json not found');
  process.exit(1);
}

const theme = JSON.parse(fs.readFileSync(path.join(themeDir, file), 'utf8'));

function darken(hex, amount) {
  return tinycolor(hex).darken(amount).toHexString();
}

const soft = JSON.parse(JSON.stringify(theme));
soft.name = 'Foreglow Theme Soft';

if (soft.colors) {
  const bgMap = {
    'editor.background': '#1D182A',
    'sideBar.background': '#1D182A',
    'activityBar.background': '#1D182A',
    'statusBar.background': '#1D182A',
    'statusBar.noFolderBackground': '#1D182A',
    'titleBar.activeBackground': '#1D182A',
    'titleBar.inactiveBackground': '#1D182A',
    'tab.activeBackground': '#1D182A',
    'tab.inactiveBackground': '#1D182A',
    'panel.background': '#1D182A',
    'breadcrumb.background': '#1D182A',
    'notifications.background': '#1D182A',
    'notificationCenterHeader.background': '#1D182A',
    'input.background': '#1D182A',
    'dropdown.background': '#1D182A',
    'editorGutter.background': '#1D182A',
    'peekViewEditor.background': '#1D182A',
    'peekViewResult.background': '#1D182A',
    'terminal.background': '#1D182A',
    'button.foreground': '#1D182A'
  };

  for (const [key, val] of Object.entries(bgMap)) {
    if (soft.colors[key] !== undefined) {
      soft.colors[key] = val;
    }
  }

  const selectionMap = {
    'editor.inactiveSelectionBackground': '#322C44',
    'editor.selectionBackground': '#322C44',
    'list.inactiveSelectionBackground': '#322C44',
    'list.activeSelectionBackground': '#281F3D',
    'editor.findMatchBackground': '#281F3D',
    'editor.findMatchHighlightBackground': '#281F3D',
    'editor.selectionHighlightBackground': '#281F3D',
    'editor.lineHighlightBackground': '#281F3D',
    'merge.currentBackground': '#281F3D',
    'merge.currentHeaderBackground': '#322C44',
    'merge.incomingHeaderBackground': '#322C44',
    'merge.incomingBackground': '#281F3D',
    'peekViewEditor.matchHighlightBackground': '#281F3D',
    'peekViewResult.selectionBackground': '#281F3D'
  };

  for (const [key, val] of Object.entries(selectionMap)) {
    if (soft.colors[key] !== undefined) {
      soft.colors[key] = val;
    }
  }
}

fs.writeFileSync(path.join(themeDir, 'foreglow-soft.json'), JSON.stringify(soft, null, 2));
console.log('Generated foreglow-soft.json');
