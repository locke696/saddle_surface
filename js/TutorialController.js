// js/TutorialController.js
import { GeoGebraManager } from './GeoGebraManager.js';
import { AudioManager } from './AudioManager.js';

export class TutorialController {
  constructor(projectData) {
    this.projectData = projectData;
    this.ggbManager = new GeoGebraManager('ggbApplet');
    this.audioManager = new AudioManager('tutorial_audio');
    this.currentStep = -1; // 记录当前步数，防止重复触发
  }

  async init() {
    const base64 = await this.ggbManager.loadBase64(this.projectData.base64Path);
    await this.ggbManager.init(base64, this.projectData.config.ggbParams);

    // 关键：监听 GGB 内部变量 n 的变化
    this.ggbManager.onUpdate((objName) => {
      if (objName === "n") {
        this.handleStepChange();
      }
    });

    // 初始执行一次
    this.handleStepChange();
  }

  handleStepChange() {
    const n = this.ggbManager.getValue('n');
    
    // 如果 n 没变（或者是由于脚本微小波动触发），则不处理
    if (n === this.currentStep) return;
    
    this.currentStep = n;
    console.log(`正在进入第 ${n} 章节`);

    // 切换章节时停止之前的声音
    this.audioManager.pause();

    // 播放对应章节的音频
    const audioFile = this.projectData.config.audioMapping[n];
    if (audioFile) {
      const audioSrc = `${this.projectData.audioBasePath}${audioFile}`;
      this.audioManager.play(audioSrc);
    }
  }
}