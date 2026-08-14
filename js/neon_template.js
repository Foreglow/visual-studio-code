/* Foreglow Neon Dreams - Injected into VS Code workbench */

(function() {
  'use strict';

  const themeName = '__FOREGLOW_THEME__';

  const glowStyles = {
    'Foreglow': `
      .monaco-editor .view-lines { text-shadow: 0 0 2px rgba(203, 129, 228, 0.3), 0 0 4px rgba(203, 129, 228, 0.2); }
      .monaco-editor .mtk1 { text-shadow: 0 0 2px rgba(203, 129, 228, 0.4), 0 0 6px rgba(203, 129, 228, 0.2); }
      .monaco-editor .mtk2 { text-shadow: 0 0 2px rgba(236, 147, 191, 0.4), 0 0 6px rgba(236, 147, 191, 0.2); }
      .monaco-editor .mtk3 { text-shadow: 0 0 2px rgba(237, 159, 130, 0.4), 0 0 6px rgba(237, 159, 130, 0.2); }
      .monaco-editor .mtk4 { text-shadow: 0 0 2px rgba(239, 191, 108, 0.4), 0 0 6px rgba(239, 191, 108, 0.2); }
      .monaco-editor .mtk5 { text-shadow: 0 0 2px rgba(117, 198, 215, 0.4), 0 0 6px rgba(117, 198, 215, 0.2); }
      .monaco-editor .mtk6 { text-shadow: 0 0 2px rgba(199, 188, 230, 0.4), 0 0 6px rgba(199, 188, 230, 0.2); }
      .monaco-editor .mtk7 { text-shadow: 0 0 2px rgba(160, 133, 173, 0.4), 0 0 6px rgba(160, 133, 173, 0.2); }
      .monaco-editor .mtk8 { text-shadow: 0 0 2px rgba(228, 103, 114, 0.4), 0 0 6px rgba(228, 103, 114, 0.2); }
      .monaco-editor .mtk9 { text-shadow: 0 0 2px rgba(242, 166, 90, 0.4), 0 0 6px rgba(242, 166, 90, 0.2); }
      .monaco-editor .mtk10 { text-shadow: 0 0 2px rgba(107, 199, 168, 0.4), 0 0 6px rgba(107, 199, 168, 0.2); }
      .monaco-editor .mtk11 { text-shadow: 0 0 2px rgba(244, 113, 200, 0.5), 0 0 8px rgba(244, 113, 200, 0.3); }
      .monaco-editor .cursor { text-shadow: 0 0 4px rgba(244, 113, 200, 0.6), 0 0 8px rgba(244, 113, 200, 0.4); }
      .monaco-editor .selection { box-shadow: 0 0 8px rgba(203, 129, 228, 0.3); }
      .monaco-editor .findMatch { box-shadow: 0 0 6px rgba(244, 113, 200, 0.4); }
      .monaco-editor .currentFindMatch { box-shadow: 0 0 8px rgba(244, 113, 200, 0.6); }
    `,
    'Afterglow': `
      .monaco-editor .view-lines { text-shadow: 0 0 2px rgba(137, 48, 166, 0.3), 0 0 4px rgba(137, 48, 166, 0.2); }
      .monaco-editor .mtk1 { text-shadow: 0 0 2px rgba(137, 48, 166, 0.4), 0 0 6px rgba(137, 48, 166, 0.2); }
      .monaco-editor .mtk2 { text-shadow: 0 0 2px rgba(174, 41, 107, 0.4), 0 0 6px rgba(174, 41, 107, 0.2); }
      .monaco-editor .mtk3 { text-shadow: 0 0 2px rgba(182, 72, 32, 0.4), 0 0 6px rgba(182, 72, 32, 0.2); }
      .monaco-editor .mtk4 { text-shadow: 0 0 2px rgba(149, 95, 15, 0.4), 0 0 6px rgba(149, 95, 15, 0.2); }
      .monaco-editor .mtk5 { text-shadow: 0 0 2px rgba(29, 113, 135, 0.4), 0 0 6px rgba(29, 113, 135, 0.2); }
      .monaco-editor .mtk6 { text-shadow: 0 0 2px rgba(77, 55, 129, 0.4), 0 0 6px rgba(77, 55, 129, 0.2); }
      .monaco-editor .mtk7 { text-shadow: 0 0 2px rgba(127, 88, 147, 0.4), 0 0 6px rgba(127, 88, 147, 0.2); }
      .monaco-editor .mtk8 { text-shadow: 0 0 2px rgba(177, 37, 49, 0.4), 0 0 6px rgba(177, 37, 49, 0.2); }
      .monaco-editor .mtk9 { text-shadow: 0 0 2px rgba(162, 84, 16, 0.4), 0 0 6px rgba(162, 84, 16, 0.2); }
      .monaco-editor .mtk10 { text-shadow: 0 0 2px rgba(34, 119, 91, 0.4), 0 0 6px rgba(34, 119, 91, 0.2); }
      .monaco-editor .mtk11 { text-shadow: 0 0 2px rgba(195, 34, 142, 0.5), 0 0 8px rgba(195, 34, 142, 0.3); }
      .monaco-editor .cursor { text-shadow: 0 0 4px rgba(195, 34, 142, 0.6), 0 0 8px rgba(195, 34, 142, 0.4); }
      .monaco-editor .selection { box-shadow: 0 0 8px rgba(137, 48, 166, 0.3); }
      .monaco-editor .findMatch { box-shadow: 0 0 6px rgba(195, 34, 142, 0.4); }
      .monaco-editor .currentFindMatch { box-shadow: 0 0 8px rgba(195, 34, 142, 0.6); }
    `,
    'Alpenglow': `
      .monaco-editor .view-lines { text-shadow: 0 0 2px rgba(255, 107, 138, 0.3), 0 0 4px rgba(255, 107, 138, 0.2); }
      .monaco-editor .mtk1 { text-shadow: 0 0 2px rgba(255, 107, 138, 0.4), 0 0 6px rgba(255, 107, 138, 0.2); }
      .monaco-editor .mtk2 { text-shadow: 0 0 2px rgba(255, 179, 198, 0.4), 0 0 6px rgba(255, 179, 198, 0.2); }
      .monaco-editor .mtk3 { text-shadow: 0 0 2px rgba(255, 159, 108, 0.4), 0 0 6px rgba(255, 159, 108, 0.2); }
      .monaco-editor .mtk4 { text-shadow: 0 0 2px rgba(255, 126, 103, 0.4), 0 0 6px rgba(255, 126, 103, 0.2); }
      .monaco-editor .mtk5 { text-shadow: 0 0 2px rgba(232, 93, 117, 0.4), 0 0 6px rgba(232, 93, 117, 0.2); }
      .monaco-editor .mtk6 { text-shadow: 0 0 2px rgba(255, 160, 122, 0.4), 0 0 6px rgba(255, 160, 122, 0.2); }
      .monaco-editor .mtk7 { text-shadow: 0 0 2px rgba(204, 122, 142, 0.4), 0 0 6px rgba(204, 122, 142, 0.2); }
      .monaco-editor .mtk8 { text-shadow: 0 0 2px rgba(255, 68, 68, 0.4), 0 0 6px rgba(255, 68, 68, 0.2); }
      .monaco-editor .mtk9 { text-shadow: 0 0 2px rgba(255, 136, 68, 0.4), 0 0 6px rgba(255, 136, 68, 0.2); }
      .monaco-editor .mtk10 { text-shadow: 0 0 2px rgba(232, 93, 117, 0.4), 0 0 6px rgba(232, 93, 117, 0.2); }
      .monaco-editor .mtk11 { text-shadow: 0 0 2px rgba(255, 107, 157, 0.5), 0 0 8px rgba(255, 107, 157, 0.3); }
      .monaco-editor .cursor { text-shadow: 0 0 4px rgba(255, 107, 157, 0.6), 0 0 8px rgba(255, 107, 157, 0.4); }
      .monaco-editor .selection { box-shadow: 0 0 8px rgba(255, 107, 138, 0.3); }
      .monaco-editor .findMatch { box-shadow: 0 0 6px rgba(255, 107, 157, 0.4); }
      .monaco-editor .currentFindMatch { box-shadow: 0 0 8px rgba(255, 107, 157, 0.6); }
    `,
    'Airglow': `
      .monaco-editor .view-lines { text-shadow: 0 0 2px rgba(46, 232, 200, 0.3), 0 0 4px rgba(46, 232, 200, 0.2); }
      .monaco-editor .mtk1 { text-shadow: 0 0 2px rgba(46, 232, 200, 0.4), 0 0 6px rgba(46, 232, 200, 0.2); }
      .monaco-editor .mtk2 { text-shadow: 0 0 2px rgba(200, 160, 232, 0.4), 0 0 6px rgba(200, 160, 232, 0.2); }
      .monaco-editor .mtk3 { text-shadow: 0 0 2px rgba(125, 216, 168, 0.4), 0 0 6px rgba(125, 216, 168, 0.2); }
      .monaco-editor .mtk4 { text-shadow: 0 0 2px rgba(212, 184, 112, 0.4), 0 0 6px rgba(212, 184, 112, 0.2); }
      .monaco-editor .mtk5 { text-shadow: 0 0 2px rgba(74, 168, 208, 0.4), 0 0 6px rgba(74, 168, 208, 0.2); }
      .monaco-editor .mtk6 { text-shadow: 0 0 2px rgba(139, 196, 212, 0.4), 0 0 6px rgba(139, 196, 212, 0.2); }
      .monaco-editor .mtk7 { text-shadow: 0 0 2px rgba(106, 154, 160, 0.4), 0 0 6px rgba(106, 154, 160, 0.2); }
      .monaco-editor .mtk8 { text-shadow: 0 0 2px rgba(232, 112, 112, 0.4), 0 0 6px rgba(232, 112, 112, 0.2); }
      .monaco-editor .mtk9 { text-shadow: 0 0 2px rgba(212, 184, 112, 0.4), 0 0 6px rgba(212, 184, 112, 0.2); }
      .monaco-editor .mtk10 { text-shadow: 0 0 2px rgba(74, 200, 120, 0.4), 0 0 6px rgba(74, 200, 120, 0.2); }
      .monaco-editor .mtk11 { text-shadow: 0 0 2px rgba(46, 232, 200, 0.5), 0 0 8px rgba(46, 232, 200, 0.3); }
      .monaco-editor .cursor { text-shadow: 0 0 4px rgba(46, 232, 200, 0.6), 0 0 8px rgba(46, 232, 200, 0.4); }
      .monaco-editor .selection { box-shadow: 0 0 8px rgba(46, 232, 200, 0.3); }
      .monaco-editor .findMatch { box-shadow: 0 0 6px rgba(46, 232, 200, 0.4); }
      .monaco-editor .currentFindMatch { box-shadow: 0 0 8px rgba(46, 232, 200, 0.6); }
    `
  };

  const css = glowStyles[themeName];
  if (!css) return;

  const styleElement = document.createElement('style');
  styleElement.id = 'foreglow-neon-styles';
  styleElement.textContent = css;
  document.head.appendChild(styleElement);
})();
