export function InstallScreen({ onBack }: { onBack: () => void }) {
  return (
    <main className="screen parent">
      <header className="parent-bar"><h1>放到 iPad 主屏幕</h1><button type="button" className="button" onClick={onBack}>返回</button></header>
      <div className="panel">
        <ol className="steps">
          <li>用 <b>Safari</b> 打开本页面，第一次需要联网。</li>
          <li>点工具栏的<b>分享</b>按钮（方框加向上箭头）。</li>
          <li>选<b>添加到主屏幕</b>。没看到时，先向下滑动或点“更多”。</li>
          <li>如果有“作为网页 App 打开”开关，保持打开，再点<b>添加</b>。</li>
          <li>从主屏幕图标打开一次，等家长区显示“离线可用”。之后断网也能玩。</li>
        </ol>
      </div>
      <div className="panel">
        <h2>防止孩子误退出</h2>
        <p>打开 iPad 的“设置 → 辅助功能 → 引导式访问”。进入JOJO乐园后，连按三次顶部按钮（有主屏幕按钮的机型按主屏幕按钮）即可锁定在这个应用里。</p>
      </div>
      <div className="panel">
        <h2>进度存在哪里</h2>
        <p>只存在这台 iPad 上。Safari 和主屏幕图标的进度是分开的；删除图标可能丢失进度，请先在家长区导出备份。</p>
      </div>
    </main>
  )
}
