// NekoStage 创意工坊示例扩展插件：舞台氛围速记卡
(function () {
  const api = window.NekoStagePluginAPI;
  if (!api) return;

  const moodCounter = { neutral: 0, happy: 0, shy: 0, surprised: 0, think: 0 };

  api.registerPlugin({
    id: 'stage-mood-diary',
    name: '舞台氛围速记卡',
    onInit() {
      api.registerQuickButton({
        pluginId: 'stage-mood-diary',
        id: 'stage-mood-summary',
        label: '📝 氛围速记卡',
        onClick() {
          const snap = api.getStateSnapshot();
          const topMood = Object.entries(moodCounter)
            .sort((a, b) => b[1] - a[1])[0];
          const moodText = topMood && topMood[1] > 0 ? ` · 本次高频情绪 ${topMood[0]}(${topMood[1]})` : '';
          api.showToast(
            `「${snap.charName || '角色'}」@ ${snap.sceneName || '舞台'} · 好感度 ${snap.bondScore} · 对话 ${snap.messageCount} 条${moodText}`
          );
        },
      });
    },
    onAfterReply(ctx) {
      const emo = (ctx && ctx.emotion) ? String(ctx.emotion) : 'neutral';
      moodCounter[emo] = (moodCounter[emo] || 0) + 1;
    },
  });
})();
