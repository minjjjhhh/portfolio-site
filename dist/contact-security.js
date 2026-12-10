'use strict';

// This is the public widget key. The secret key belongs only in Formspree.
const ContactSecurity=(()=>{
  const sitekey='0x4AAAAAAGpTZdSOEkEDVmm8';
  let loading=null,dispose=null;
  function load(){
    if(window.turnstile)return Promise.resolve(window.turnstile);
    if(loading)return loading;
    loading=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      const fail=()=>{clearTimeout(timer);script.remove();loading=null;reject(new Error('Turnstile unavailable'));};
      const timer=setTimeout(fail,15000);
      script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async=true;
      script.onload=()=>{clearTimeout(timer);if(window.turnstile)resolve(window.turnstile);else fail();};
      script.onerror=fail;
      document.head.append(script);
    });
    return loading;
  }
  function bind(form){
    dispose?.();
    const container=form.querySelector('.contact-captcha');
    const message=form.querySelector('.captcha-status');
    let widget=null,token='',destroyed=false,mounting=false,observer=null;
    const show=text=>{if(!destroyed&&form.isConnected)message.textContent=text;};
    async function mount(){
      if(destroyed||mounting||widget!==null||!form.isConnected)return;
      mounting=true;show('스팸 방지 확인을 불러오는 중입니다.');
      try{
        const api=await load();
        if(destroyed||!form.isConnected)return;
        // The script is ready; verification has its own widget and error states.
        show('');
        widget=api.render(container,{
          sitekey,theme:'light',size:container.clientWidth<300?'compact':'flexible',language:'ko',action:'contact',
          callback:value=>{if(!destroyed&&form.isConnected){token=value;show('');}},
          'expired-callback':()=>{token='';show('확인이 만료되었습니다. 다시 확인해 주세요.');},
          'timeout-callback':()=>{token='';show('확인 시간이 지났습니다. 다시 확인해 주세요.');},
          'error-callback':()=>{token='';show('스팸 방지 확인을 완료하지 못했습니다. 잠시 후 다시 시도하거나 페이지를 새로고침해 주세요.');return true;}
        });
      }catch(error){show('스팸 방지 기능을 불러오지 못했습니다. 인터넷 연결이나 차단 설정을 확인한 뒤 다시 시도해 주세요.');}
      finally{mounting=false;}
    }
    function reset(){
      token='';
      if(!destroyed&&widget!==null){
        try{window.turnstile.reset(widget);}catch(error){show('페이지를 새로고침한 뒤 다시 확인해 주세요.');}
      }
    }
    function destroy(){
      destroyed=true;token='';observer?.disconnect();
      if(widget!==null&&window.turnstile){try{window.turnstile.remove(widget);}catch(error){/* Already removed with the route. */}}
    }
    dispose=destroy;
    if('IntersectionObserver'in window){
      observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();mount();}},{rootMargin:'200px'});
      observer.observe(container);
    }else mount();
    return {getToken:()=>{if(!token)mount();return token;},reset,destroy};
  }
  return {bind};
})();
