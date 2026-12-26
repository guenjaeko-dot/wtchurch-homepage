// 휴대전화 기능(저장, 알림, 공유, 앱 안 브라우저). 웹에서 열면 가능한 방식으로 대신합니다.
window.Native=(()=>{
  const C=window.Capacitor,on=!!C?.isNativePlatform?.(),P=on?Object.fromEntries(['Preferences','LocalNotifications','Share','Browser','App'].map(n=>[n,capacitorExports.registerPlugin(n)])):{},KEY='qt2027';
  let mem=null;
  const local=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}};
  // 안드로이드 뒤로 가기: 큐티 중이면 앞 화면으로, 첫 화면이면 앱을 닫습니다.
  if(on)P.App.addListener('backButton',()=>/^#(d-|calendar|notes|settings)/.test(location.hash)&&history.length>1?history.back():P.App.exitApp());
  return{on,
    async load(){if(on){try{const{value}=await P.Preferences.get({key:KEY});if(value)return JSON.parse(value)}catch{}}return local()||mem},
    save(o){mem=o;const v=JSON.stringify(o);let ok=on;try{localStorage.setItem(KEY,v);ok=true}catch{}if(on)P.Preferences.set({key:KEY,value:v});return ok},
    async open(url){if(on){await P.Browser.open({url});return true}return false},
    async share(title,text){
      if(on){try{await P.Share.share({title,text})}catch{}return'shared'}
      if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{await navigator.share({title,text});return'shared'}catch(e){if(e.name=='AbortError')return'shared'}
      try{await navigator.clipboard.writeText(text);return'copied'}catch{return'fail'}},
    // 아이폰은 예약 알림이 64개까지라 앞으로 60일치를 걸어 두고, 앱을 열 때마다 새로 채웁니다.
    async schedule(list){
      if(!on)return false;const L=P.LocalNotifications;
      const old=(await L.getPending()).notifications;if(old.length)await L.cancel({notifications:old.map(n=>({id:n.id}))});
      if(!list.length)return true;
      if((await L.requestPermissions()).display!='granted')return false;
      await L.schedule({notifications:list.slice(0,60).map(n=>({id:n.id,title:n.title,body:n.body,schedule:{at:n.at,allowWhileIdle:true},extra:{day:n.day}}))});return true},
    onNotify(f){if(on)P.LocalNotifications.addListener('localNotificationActionPerformed',e=>f(e.notification.extra?.day))},
    onResume(f){document.addEventListener('visibilitychange',()=>{if(!document.hidden)f()})}
  }})();
