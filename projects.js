// projects.js
export const PROJECTS = {
  leaf_geometry: {
    title: '叶片发育中的马鞍面几何学',
    base64Path: './assets/ggb/leaf_main.ggb.base64.txt', // 你的 8 合 1 文件
    audioBasePath: './assets/audio/',
    config: {
      ggbParams: {
        width: 1500, 
        height: 750,
        showMenuBar: false, 
        showToolBar: false, 
        appName: "classic",
        allowStyleBar: false,
      },
      // 对应 n 从 0 到 8 的语音文件
      audioMapping: {
         0: 'step0.mp3', // 目录页音频（可选）
        1: 'step1.mp3', 
        2: 'step2.mp3', 
        3: 'step3.mp3',
        4: 'step4.mp3', 
        5: 'step5.mp3', 
        6: 'step6.mp3', 
        7: 'step7.mp3',
        8: 'step8.mp3', 
      },
    }
  }
};