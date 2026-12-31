(() => {
  const email = 'hello@mianzhang.org';
  const zh = document.documentElement.lang.startsWith('zh');
  const t = (cn, en) => zh ? cn : en;
  const box = document.createElement('dialog');
  if (!box.showModal) return;
  box.className = 'mz-letter';
  box.setAttribute('aria-labelledby','mz-letter-title');
  box.innerHTML = `
    <style>
    dialog.mz-letter{box-sizing:border-box;width:min(540px,94vw);max-width:none;max-height:92vh;max-height:92dvh;margin:auto;padding:clamp(18px,4vw,32px);background:#f6f1e8;color:#30261c;border:1px solid #ad9369;border-radius:4px;font:16px/1.55 system-ui,sans-serif;text-align:left;box-shadow:0 16px 70px #140c0566;overflow:auto}
    .mz-letter::backdrop{background:#100d0ad1}
    .mz-letter *{box-sizing:border-box}
    .mz-letter h2{font:normal 25px/1.35 Georgia,serif;margin:0 42px 14px 0;color:inherit}
    .mz-letter label{display:block;margin:14px 0;color:inherit;font-size:15px}
    .mz-letter :is(input,textarea){display:block;width:100%;margin-top:4px;padding:9px 10px;border:1px solid #b9ac99;background:#fffdf9;color:#201c17;font:16px/1.5 system-ui,sans-serif;border-radius:2px}
    .mz-letter textarea{resize:vertical;min-height:70px;height:clamp(84px,19vh,180px)}
    .mz-letter div{display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px}
    .mz-letter button,.mz-letter a{font:500 15px/1.4 system-ui,sans-serif;display:inline-flex;align-items:center;justify-content:center;min-height:44px;background:transparent;color:#593f25;cursor:pointer;border:0;padding:4px;text-decoration:underline;text-underline-offset:4px}
    .mz-letter a{background:#342719;color:#fff7ec;padding:10px 16px;text-decoration:none}
    .mz-letter > button{position:absolute;right:12px;top:12px;width:44px;text-decoration:none;font-size:25px}
    .mz-letter p{font:14px/1.6 system-ui,sans-serif;color:#594935;margin:14px 0 0}
    .mz-letter :focus-visible{outline:2px solid #966022;outline-offset:2px}
    @media print{dialog.mz-letter{display:none}}
    </style>
    <button type="button" aria-label="${t('关闭','Close')}">×</button>
    <h2 id="mz-letter-title">${t('给张勉写信','Write to Mian Zhang')}</h2>
    <div><span>${email}</span><button type="button" data-address>${t('复制邮箱','Copy address')}</button></div>
    <label>${t('主题','Subject')}<input type="text" maxlength="180" autofocus></label>
    <label>${t('正文','Message')}<textarea></textarea></label>
    <div><a href="mailto:${email}">${t('打开邮件应用','Open email app')}</a>
    <button type="button" data-draft>${t('复制整封邮件','Copy draft')}</button></div>
    <p role="status"></p>`;
  const subject = box.querySelector('input');
  const body = box.querySelector('textarea');
  const status = box.querySelector('p');
  const launch = box.querySelector('a');
  const hint = t('请在邮件应用中确认发送。若未打开，可复制整封邮件，粘贴到常用邮箱。','Send from your email app. If it does not open, copy the draft into your webmail.');
  box.querySelector('button').onclick = () => box.close();
  const refresh = () => {
    launch.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject.value) + '&body=' + encodeURIComponent(body.value.replace(/\n/g,'\r\n'));
    status.textContent = hint;
  };
  box.oninput = refresh;
  launch.onclick = e => {
    refresh();
    if (launch.href.length > 1900) {
      e.preventDefault();
      status.textContent = t('邮件较长，请复制整封邮件到邮箱，避免内容截断。','Please copy the draft to avoid truncating a long email.');
    }
  };
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const field = document.createElement('textarea');
      field.readOnly = true;
      field.value = text;
      box.append(field);
      field.select();
      if (!document.execCommand('copy')) {
        status.textContent = t('请手动复制下方选中的文字。','Copy the selected text below.');
        field.onblur = () => field.remove();
        return;
      }
      field.remove();
    }
    status.textContent = t('已复制。请在邮箱中粘贴并发送。','Copied. Paste into your email app and send.');
  }
  box.querySelector('[data-address]').onclick = () => copy(email);
  box.querySelector('[data-draft]').onclick = () => copy(t('收件人：','To: ') + email + '\n' + t('主题：','Subject: ') + subject.value + '\n\n' + body.value);
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[data-mz-contact]');
    if (!link) return;
    if (!box.isConnected) document.body.append(box);
    refresh();
    box.showModal();
    event.preventDefault();
  });
})();
