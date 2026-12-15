import {
  exposeSkinCustomization,
  SKIN_CUSTOMIZATION_PROTOCOL,
  SkinAttributeProjector,
  type SkinCustomizationState,
  type SkinCustomizationDefinition,
} from './skin-customization'
import { identity } from './identity'
import { DomLease } from './dom-changes'

const ATTR_ART = 'data-lpp-art'
const ATTR_COMPOSER_MODE = 'data-lpp-composer-mode'

/** 注册皮肤设置项，并把由此产生的一切 DOM 变更收归皮肤所有（含卸载还原）。 */
export function installLppCustomization(root: HTMLElement = document.documentElement, register: typeof exposeSkinCustomization = exposeSkinCustomization): () => void {
  return register(createCustomization(root))
}

export function createCustomization(root: HTMLElement): SkinCustomizationDefinition {
  const desktop = location.protocol === 'dsh-app:'
  const styles = new DomLease()
  const projector = new SkinAttributeProjector(root)

  const apply = (state: SkinCustomizationState | null): void => {
    if (state === null) {
      styles.release()
      projector.release()
      return
    }
    const brightness = state.values.messageBrightness
    const percent = typeof brightness === 'number' && Number.isFinite(brightness)
      ? Math.min(100, Math.max(60, Math.round(brightness))) : 80
    styles.style(root, '--lpp-message-brightness', percent + '%')
    projector.set('data-lpp-plain-process', state.values.plainProcess === true ? 'on' : 'off')
    projector.set('data-lpp-sidebar-garland', state.values.sidebarGarland === false ? 'hidden' : 'visible')
    const sidebarFont = state.values.sidebarFont
    projector.set('data-lpp-sidebar-font', sidebarFont === 'system' || sidebarFont === 'prose' ? sidebarFont : 'original')
    projector.set('data-lpp-workspace-density', state.values.workspaceDensity === 'compact' ? 'compact' : 'comfortable')
    projector.set('data-lpp-night-reading', state.values.nightReading === false ? 'off' : 'on')
    const artwork = state.values.artwork !== false
    const scheduleVisible = state.visibility.sfwMode !== false
    projector.set(ATTR_ART, artwork && scheduleVisible ? 'visible' : 'hidden')
    projector.set(ATTR_COMPOSER_MODE, typeof state.values.composerMode === 'string' ? state.values.composerMode : 'persistent')
    projector.set('data-lpp-font', state.values.font === 'serif' ? 'serif' : 'system')
    projector.set('data-lpp-background', state.values.background === false ? 'hidden' : 'visible')
    if (!desktop) projector.set('data-lpp-settings-layout', state.values.centerSettings === true ? 'centered' : 'docked')
  }

  return {
    protocol: SKIN_CUSTOMIZATION_PROTOCOL,
    skinId: identity.id,
    title: identity.title,
    titleEn: identity.titleEn,
    settings: [
      {
        key: 'messageBrightness', type: 'range', label: '亮色消息背景亮度', labelEn: 'Light message background brightness',
        defaultValue: 80, min: 60, max: 100, step: 1, unit: '%',
      },
      {
        key: 'plainProcess', type: 'boolean', label: '简洁过程行', labelEn: 'Plain process rows', defaultValue: false,
        description: '在亮色主题下去掉过程行底色。',
      },
      {
        key: 'sidebarGarland', type: 'boolean', label: `显示侧栏${identity.garland}花边`, labelEn: `Show sidebar ${identity.garlandEn} garland`, defaultValue: true,
      },
      {
        key: 'sidebarFont', type: 'select', label: '侧栏列表字体', labelEn: 'Sidebar list font', defaultValue: 'original',
        options: [
          { value: 'original', label: '书斋原样', labelEn: 'Study original' },
          { value: 'system', label: '系统字体', labelEn: 'System font' },
          { value: 'prose', label: '跟随消息正文', labelEn: 'Match message prose' },
        ],
      },
      {
        key: 'workspaceDensity', type: 'select', label: '工作区行密度', labelEn: 'Workspace row density', defaultValue: 'comfortable',
        options: [
          { value: 'comfortable', label: '舒展', labelEn: 'Comfortable' },
          { value: 'compact', label: '紧凑', labelEn: 'Compact' },
        ],
      },
      {
        key: 'nightReading', type: 'boolean', label: '夜间对话淡化背景与人物', labelEn: 'Dim the night scene during conversations', defaultValue: true,
      },
      {
        key: 'font', type: 'select', label: '消息正文字体', labelEn: 'Message prose font', defaultValue: 'system',
        options: [
          { value: 'system', label: '系统默认', labelEn: 'System default' },
          { value: 'serif', label: '宋体正文', labelEn: 'Serif prose' },
        ],
      },
      {
        key: 'background', type: 'boolean', label: '显示书斋背景', labelEn: 'Show the study background', defaultValue: true,
        description: '关闭后使用素色底面；人物显示仍由立绘开关与时段控制。',
      },
      ...(desktop ? [] : [{
        key: 'centerSettings', type: 'boolean' as const, label: '宽屏设置面板居中', labelEn: 'Center settings on wide screens', defaultValue: false,
      }]),
      {
        key: 'artwork',
        type: 'boolean',
        label: '显示双人物立绘',
        labelEn: 'Show the twin character artwork',
        defaultValue: true,
      },
      {
        key: 'sfwMode',
        type: 'visibility-schedule',
        label: '素书模式',
        labelEn: 'Plain-study mode',
        description: '按本机时间控制双人物立绘；可设置工作时段隐藏、其他时间显示，也可反向设置。',
        descriptionEn: 'Control the twin artwork by local time; hide it during work hours and show it otherwise, or the reverse.',
        defaultValue: { enabled: false, outside: 'visible', ranges: [] },
      },
      {
        key: 'composerMode',
        type: 'select',
        label: '输入框显示方式',
        labelEn: 'Composer visibility mode',
        description: '始终显示；空态胶囊在输入框为空且未聚焦时收起为简约胶囊；滚动显隐随滚动方向切换；只在文末显示适合翻看长对话。',
        descriptionEn: 'Always visible; the idle capsule collapses to a slim capsule while the composer is empty and unfocused; scroll mode hides it when scrolling up to review and reveals it when scrolling down. End-only mode keeps it hidden while reading earlier messages.',
        defaultValue: 'persistent',
        options: [
          { value: 'persistent', label: '始终显示', labelEn: 'Always visible' },
          { value: 'capsule', label: '空态胶囊（点击展开）', labelEn: 'Idle capsule (click to expand)' },
          { value: 'bottom', label: '只在文末显示', labelEn: 'Only at the end' },
          { value: 'scroll', label: '上滚隐去 · 下滚渐现', labelEn: 'Hide on scroll up · show on scroll down' },
        ],
      },
    ],
    apply,
  }
}
