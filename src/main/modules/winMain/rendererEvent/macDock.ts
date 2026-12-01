import { app } from 'electron'
import { isMac } from '@common/utils'

export default () => {
  const dock = app.dock
  if (!isMac || !dock) return

  global.lx.event_app.on('main_window_created', (win) => {
    let isDockHiddenByTray = false

    // main_window_created 在主窗口的关闭处理器注册后触发，因此这里可以判断关闭是否已被拦截。
    win.on('close', (event) => {
      if (
        !event.defaultPrevented
        || !global.lx.appSetting['tray.enable']
        || global.lx.isSkipTrayQuit
        || !dock.isVisible()
      ) return

      isDockHiddenByTray = true
      dock.hide()
    })

    win.on('show', () => {
      if (!isDockHiddenByTray) return

      isDockHiddenByTray = false
      void dock.show()
    })
  })
}
