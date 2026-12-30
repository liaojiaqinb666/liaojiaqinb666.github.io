(function () {
  'use strict';

  window.WM_AI_CONFIG = {
    endpoint: 'https://wm-ai-assistant.pages.dev/api/ai',
    endpoints: [
      'https://wm-ai-assistant.pages.dev/api/ai',
      'https://wm-ai-assistant-backup.pages.dev/api/ai',
      'https://wm-ai-assistant.sent-note.workers.dev'
    ],
    dailyLimit: 10,
    requestTimeoutMs: 120000
  };
})();
