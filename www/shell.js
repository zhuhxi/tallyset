// 安卓壳接线：只在 APP 里起作用，用浏览器打开网页时什么都不做。
// 网页每次存档会调 onKeep(S)：这里顺手把休息倒计时交给系统闹钟，再另存一份存档。
(() => {
  const C = window.Capacitor;
  if (!C?.isNativePlatform?.()) return;
  const { RestTimerAlarm: alarm, LocalNotifications: notify, Preferences: prefs, Filesystem: fs, Share: share } = C.Plugins;
  const KEY = 'zhengzi-fit-v1';
  const rev = s => { try { return JSON.parse(s).rev || 0; } catch { return -1; } };

  const good = s => { try { return !!window.okSave(JSON.parse(s)); } catch { return false; } };

  // 存档有两份：网页那份可能被系统清掉，也可能晚几秒才落盘。每次打开比一比 rev，谁新用谁；比完之前不写另存那份
  const had = rev(localStorage.getItem(KEY) || '');
  let ready = false, latest = null, tail = Promise.resolve();
  const mirror = () => { const value = latest; tail = tail.then(() => prefs.set({ key: KEY, value })).catch(console.error); };
  const loaded = new Promise(r => addEventListener('DOMContentLoaded', r));
  const compare = async left => {
    try {
      const { value } = await prefs.get({ key: KEY });
      await loaded;
      if (value && !good(value)) { localStorage.setItem(KEY + '-坏2', value); if (had <= 0) window.badSave(); } // 另存那份坏了：留原文，用网页那份
      else if (value && (rev(value) > had || window.saveBad && !sessionStorage.restored)) { sessionStorage.restored = 1; localStorage.setItem(KEY, value); location.reload(); return; }
      ready = true;
      if (latest) mirror();
    } catch (e) { console.error(e); if (left) setTimeout(compare, 1000, left - 1); }
  };
  compare(5);

  // 休息倒计时 → 系统闹钟。一个接一个地做，免得先取消后设定乱了次序
  let set = null, warned, queue = Promise.resolve();
  const allowed = async () => {
    if ((await notify.requestPermissions()).display === 'granted') return true;
    if (!warned) { warned = true; alert('没有通知权限，锁屏时不会响。可以在手机设置里给“画正字健身”打开通知。'); }
    return false;
  };
  const ring = T => {
    const want = T ? T.end + (T.ring || '') : '';
    if (T?.rang || want === set) return; // 已经响过的别动，不然会把刚弹出的提醒收走
    set = want;
    queue = queue.then(async () => {
      window.nativeRing = false;
      if (!T) return alarm.cancel();
      if (T.end <= Date.now() || !await allowed()) return;
      await alarm.schedule({ at: T.end, title: '歇够了', body: T.ring || '下一组' });
      window.nativeRing = true;
    }).catch(console.error);
  };

  window.onKeep = S => {
    latest = JSON.stringify(S);
    if (ready) mirror();
    ring(S.timer && { ...S.timer });
  };
  window.shareFile = async (path, data) => {
    const { uri } = await fs.writeFile({ path, data, directory: 'CACHE', encoding: 'utf8' });
    await share.share({ title: path, files: [uri] }).catch(() => {}); // 用户点了取消
  };
  window.autoBackup = (name, data) =>
    fs.writeFile({ path: '画正字健身/' + name, data, directory: 'DOCUMENTS', encoding: 'utf8', recursive: true });
  document.querySelector('#file').removeAttribute('accept'); // 老安卓不认 json 类型，文件会是灰的
})();
