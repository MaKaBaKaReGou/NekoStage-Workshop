// NekoStage 创意工坊官方示例插件 v1.1.0：舞台氛围速记卡
(function () {
  const api = window.NekoStagePluginAPI;
  if (!api) return;

  const moodCounter = { neutral: 0, happy: 0, shy: 0, surprised: 0, think: 0 };
  const presets = [
    '（窗外忽然掠过一阵带着微凉海风的夜雾，玻璃窗上泛起淡淡水汽。）',
    '（远处的钟楼轻轻敲响一下，室内台灯的光晕显得柔和了许多。）',
    '（空气里多了一丝温热的红茶香气，周围安静得只剩下轻轻的翻书声。）',
  ];
  let presetIdx = 0;

  api.registerPlugin({
    id: 'stage-mood-diary',
    name: '舞台氛围速记卡',
    onInit() {
      api.registerQuickButton({
        pluginId: 'stage-mood-diary',
        id: 'stage-mood-summary',
        label: '✦ 氛围速记卡',
        title: '查看当前角色、场景、好感数值与情绪分布统计',
        onClick() {
          const snap = api.getStateSnapshot();
          const topMood = Object.entries(moodCounter)
            .sort((a, b) => b[1] - a[1])[0];
          const moodText = topMood && topMood[1] > 0
            ? ` · 高频情绪 ${topMood[0]}(${topMood[1]})`
            : '';
          api.showToast(
            `「${snap.charName || '角色'}」@ ${snap.sceneName || '舞台'} · 好感度 ${snap.bondScore} · 对话 ${snap.messageCount} 条${moodText}`
          );
        },
      });
      api.registerQuickButton({
        pluginId: 'stage-mood-diary',
        id: 'stage-mood-inject',
        label: '✧ 注入舞台气氛',
        title: '向下一轮对话注入一条轻柔的场景氛围事件',
        onClick() {
          const ev = presets[presetIdx % presets.length];
          presetIdx += 1;
          api.emitStageEvent(ev);
          api.showToast(`已排入下一轮舞台事件：${ev}`);
        },
      });
    },
    onAfterReply(ctx) {
      const emo = (ctx && ctx.emotion) ? String(ctx.emotion) : 'neutral';
      moodCounter[emo] = (moodCounter[emo] || 0) + 1;
    },
  });
})();
