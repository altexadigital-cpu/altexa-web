import { useEffect, useRef, useState } from 'react'

const CSS = String.raw`@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..600&family=Jost:wght@300;400;500;600&display=swap');

:root{
  --bg:#0d0c0a;--bg2:#14120f;--ink:#efe8da;--mut:rgba(239,232,218,.64);--gold:#c9a96e;--gold-d:#7a6232;
  --line:rgba(239,232,218,.14);--serif:'Bodoni Moda','Didot',Georgia,serif;--sans:'Jost','Segoe UI',Arial,sans-serif;
  --ease:cubic-bezier(.16,1,.3,1);
}
body{font-family:var(--sans);font-weight:300;font-size:17px;line-height:1.6;color:var(--ink);overflow-x:hidden}
a{color:inherit;text-decoration:none}
h1,h2,h3,p,ul{margin:0}
ul{padding:0;list-style:none}
em{font-style:italic;color:var(--gold)}
.shell{width:min(1240px,100% - 56px);margin:0 auto}
.eyebrow{display:inline-block;font-size:12px;font-weight:500;letter-spacing:.3em;color:var(--gold)}
.section{padding:clamp(90px,12vw,170px) 0}
.section--tight{padding-top:0}
:focus-visible{outline:2px solid var(--gold);outline-offset:4px}

/* reveal */
[data-reveal]{opacity:0;transform:translateY(36px);transition:opacity 1s var(--ease),transform 1s var(--ease)}
[data-reveal].is-in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){[data-reveal]{opacity:1;transform:none;transition:none}*{animation:none!important}}

/* buttons */
.btn{display:inline-flex;align-items:center;gap:10px;justify-content:center;padding:16px 28px;border:1px solid transparent;font:500 13px var(--sans);letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:background .35s,color .35s,border-color .35s,box-shadow .35s}
.btn--solid{background:var(--ink);color:var(--bg)}
.btn--solid:hover{background:var(--gold);box-shadow:0 0 40px rgba(201,169,110,.3)}
.btn--ghost{border-color:rgba(239,232,218,.3);background:transparent;color:var(--ink)}
.btn--ghost:hover{border-color:var(--gold);color:var(--gold)}
.btn--dark{background:var(--bg);color:var(--ink)}
.btn--dark:hover{background:var(--gold-d)}
.link{display:inline-flex;align-items:center;gap:10px;font-size:14px;letter-spacing:.06em;color:var(--gold);border-bottom:1px solid transparent;transition:border-color .3s}
.link:hover{border-color:var(--gold)}

/* progress + nav */
.progress{position:fixed;top:0;left:0;right:0;height:2px;z-index:120}
.progress span{display:block;height:100%;background:var(--gold);transform-origin:left;transform:scaleX(var(--p,0))}
.nav{position:fixed;top:0;left:0;right:0;z-index:100;transition:background .4s,border-color .4s;border-bottom:1px solid transparent}
.nav.is-scrolled{background:rgba(13,12,10,.82);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-color:var(--line)}
.nav__in{display:flex;align-items:center;justify-content:space-between;height:78px;gap:24px}
.brand{display:flex;align-items:center;gap:14px;font-weight:500;letter-spacing:.4em;font-size:15px;color:var(--ink);position:relative;z-index:2}
.mark{color:var(--gold)}
.nav__links{display:flex;gap:34px;font-size:13px;letter-spacing:.08em;color:var(--mut)}
.nav__links a{position:relative;padding:6px 0;transition:color .3s}
.nav__links a::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--gold);transform:scaleX(0);transform-origin:left;transition:transform .4s var(--ease)}
.nav__links a:hover,.nav__links a.is-active{color:var(--ink)}
.nav__links a.is-active::after,.nav__links a:hover::after{transform:scaleX(1)}
.nav__cta{padding:11px 22px;font-size:11px}
.burger{display:none;position:relative;z-index:2;width:44px;height:44px;border:0;background:none;cursor:pointer}
.burger i{position:absolute;left:10px;right:10px;height:1.5px;background:var(--ink);transition:transform .4s var(--ease),top .4s var(--ease)}
.burger i:first-child{top:18px}.burger i:last-child{top:26px}
.burger.is-open i:first-child{top:22px;transform:rotate(45deg)}.burger.is-open i:last-child{top:22px;transform:rotate(-45deg)}
@media (max-width:980px){
  .burger{display:block}.nav__cta{display:none}
  .nav__links{position:fixed;inset:0;flex-direction:column;justify-content:center;align-items:flex-start;gap:6px;padding:0 32px;background:var(--bg);font:400 clamp(38px,10vw,64px) var(--serif);letter-spacing:-.01em;color:var(--ink);opacity:0;visibility:hidden;transform:translateY(-12px);transition:opacity .4s,transform .5s var(--ease),visibility .4s}
  .nav__links.is-open{opacity:1;visibility:visible;transform:none}
  .nav__links a::after{display:none}
}

/* intro */
.intro{position:fixed;inset:0;z-index:300;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;transition:transform 1.1s cubic-bezier(.76,0,.24,1)}
.intro.is-out{transform:translateY(-100%)}
.intro__top,.intro__foot{position:absolute;left:32px;right:32px;display:flex;justify-content:space-between;align-items:center;font-size:12px;letter-spacing:.26em;color:var(--mut)}
.intro__top{top:30px}.intro__foot{bottom:30px}
.intro__logo{margin:0;display:flex;font:400 clamp(60px,15vw,190px)/1 var(--serif);letter-spacing:.02em}
.intro__logo span{display:inline-block;opacity:0;transform:translateY(40px);filter:blur(10px);animation:lt 1.2s var(--ease) forwards}
.intro__logo span:last-child{color:var(--gold)}
@keyframes lt{to{opacity:1;transform:none;filter:none}}
.intro__tag{margin-top:26px;color:var(--mut);opacity:0;animation:fd 1s 1s forwards}
@keyframes fd{to{opacity:1}}
.intro__bar{position:absolute;left:32px;right:32px;bottom:86px;height:1px;background:var(--line)}
.intro__bar i{display:block;height:100%;background:var(--gold);transition:width .1s linear}
.intro__foot button{display:inline-flex;gap:10px;align-items:center;background:none;border:1px solid var(--line);padding:14px 26px;letter-spacing:.26em;font-size:11px;font-weight:500;cursor:default;opacity:.35;transition:.4s}
.intro__foot button.is-ready{opacity:1;cursor:pointer;border-color:var(--gold);color:var(--ink)}
.intro__foot button.is-ready:hover{background:var(--gold);color:var(--bg)}

/* hero */
.hero{position:relative;min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;padding:140px 0 36px;overflow:hidden}
.hero::before{content:"";position:absolute;right:-18%;top:-12%;width:1000px;height:1000px;background:radial-gradient(50% 50% at 50% 50%,rgba(201,169,110,.15),transparent)}
.hero__arches i{position:absolute;border:1px solid;border-bottom:0;right:7%}
.hero__arches i:nth-child(1){top:16%;width:360px;height:560px;border-color:rgba(201,169,110,.28);border-radius:180px 180px 0 0}
.hero__arches i:nth-child(2){top:calc(16% + 56px);right:calc(7% + 40px);width:280px;height:504px;border-color:rgba(201,169,110,.5);border-radius:140px 140px 0 0}
.hero__arches i:nth-child(3){top:calc(16% + 112px);right:calc(7% + 80px);width:200px;height:448px;border:0;border-radius:100px 100px 0 0;background:linear-gradient(180deg,rgba(201,169,110,.5),rgba(201,169,110,.03))}
.hero__badge{position:absolute;right:calc(7% + 250px);top:calc(16% + 460px);width:130px;height:130px;animation:spin 22s linear infinite;color:var(--ink)}
.hero__badge text{font:500 8.4px var(--sans);letter-spacing:.2em;fill:currentColor}
@keyframes spin{to{transform:rotate(360deg)}}
.hero__in{position:relative}
.hero__eyebrow{margin-bottom:28px}
.hero__title{font:400 clamp(54px,9.4vw,150px)/.96 var(--serif);letter-spacing:-.03em}
.hero__title span{display:block}
.hero__title .gold{font-style:italic;color:var(--gold)}
.hero__row{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;margin-top:44px;flex-wrap:wrap}
.hero__row p{max-width:430px;color:var(--mut);font-size:18px}
.hero__cta{display:flex;gap:14px;flex-wrap:wrap}
.hero__stats{position:relative;display:flex;align-items:flex-end;gap:clamp(24px,5vw,72px);margin-top:70px;padding-top:26px;border-top:1px solid var(--line)}
.hero__stats strong{display:block;font:400 34px/1 var(--serif);color:var(--gold)}
.hero__stats span{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--mut)}
.hero__scroll{margin-left:auto;display:flex;align-items:center;gap:14px;font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:var(--mut)}
.hero__scroll i{display:block;width:1px;height:44px;background:linear-gradient(var(--gold),transparent);animation:sc 2s ease-in-out infinite}
@keyframes sc{50%{transform:scaleY(.4);transform-origin:top}}
@media (max-width:900px){.hero__arches,.hero__badge{opacity:.28}.hero__badge{right:8%}.hero__scroll{display:none}}

/* marquee */
.marquee{border-block:1px solid var(--line);overflow:hidden;padding:26px 0;background:var(--bg2)}
.marquee__track{display:flex;width:max-content;animation:mq 40s linear infinite}
.marquee ul{display:flex}
.marquee li{white-space:nowrap;font:italic 400 clamp(32px,4.4vw,58px)/1 var(--serif);color:var(--mut)}
.marquee li b{margin:0 34px;font:400 .5em var(--sans);color:var(--gold);vertical-align:middle}
@keyframes mq{to{transform:translateX(-50%)}}

/* heading */
.heading{max-width:880px;margin-bottom:clamp(44px,6vw,80px)}
.heading h2{margin:20px 0 0;font:400 clamp(40px,6vw,88px)/1 var(--serif);letter-spacing:-.025em}
.heading p{margin-top:24px;max-width:520px;color:var(--mut);font-size:18px}

/* services */
.svc-list{border-top:1px solid var(--line)}
.svc{border-bottom:1px solid var(--line)}
.svc__row{width:100%;display:grid;grid-template-columns:70px 1fr auto 44px;align-items:center;gap:24px;padding:36px 0;background:none;border:0;cursor:pointer;text-align:left;transition:padding .5s var(--ease),color .3s}
.svc__row:hover{padding-left:16px}
.svc__n{font:italic 400 24px var(--serif);color:var(--gold)}
.svc__name{font:400 clamp(26px,3.6vw,52px)/1.05 var(--serif);letter-spacing:-.015em}
.svc__tags{font-size:13px;letter-spacing:.08em;color:var(--mut)}
.svc__icon{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--line);border-radius:50%;color:var(--gold);transition:transform .5s var(--ease),background .3s,border-color .3s}
.svc.is-open .svc__icon{transform:rotate(45deg);background:var(--gold);color:var(--bg);border-color:var(--gold)}
.svc__panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .6s var(--ease)}
.svc.is-open .svc__panel{grid-template-rows:1fr}
.svc__panel>div{overflow:hidden;padding-left:94px}
.svc__panel p{max-width:560px;color:var(--mut);font-size:18px;margin-bottom:22px}
.svc__panel .link{margin-bottom:38px}
@media (max-width:760px){.svc__row{grid-template-columns:44px 1fr 40px;gap:14px;padding:26px 0}.svc__tags{display:none}.svc__panel>div{padding-left:58px}}

/* files */
.files{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}
.file{cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:14px;padding:32px 12px 24px;background:none;border:1px solid var(--line);transition:border-color .35s,transform .35s var(--ease),background .35s}
.file:hover{border-color:var(--gold);transform:translateY(-6px);background:rgba(201,169,110,.05)}
.file.is-open{border-color:rgba(239,232,218,.4)}
.file__doc{position:relative;width:54px;height:68px;border:1px solid rgba(201,169,110,.6);clip-path:polygon(0 0,66% 0,100% 28%,100% 100%,0 100%)}
.file__doc b{position:absolute;inset:auto 0 10px;text-align:center;font-size:10px;font-weight:500;letter-spacing:.14em;color:var(--gold);text-transform:uppercase}
.file__name{font-size:13px}.file small{color:var(--mut);font-size:12px}
.win{position:fixed;z-index:500;width:min(430px,calc(100vw - 24px));background:rgba(20,18,14,.985);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border:1px solid rgba(201,169,110,.4);box-shadow:0 40px 100px rgba(0,0,0,.7);animation:wi .45s var(--ease)}
@keyframes wi{from{opacity:0;transform:scale(.9);filter:blur(8px)}}
.win__bar{display:flex;align-items:center;gap:10px;padding:13px 16px;cursor:grab;touch-action:none;user-select:none;border-bottom:1px solid var(--line);font-size:12px;color:var(--mut)}
.win__x{width:12px;height:12px;border-radius:50%;border:0;padding:0;background:var(--gold);cursor:pointer}
.win__body{padding:26px 26px 28px}
.win__body h3{font:400 34px var(--serif);margin-bottom:8px}
.win__body p{margin-bottom:18px;color:var(--mut);font-size:15px}
.win__body ul{margin-bottom:24px}
.win__body li{padding:10px 0;border-top:1px solid var(--line);font-size:15px}
.win__body li::before{content:"— ";color:var(--gold)}
.win .btn{padding:13px 22px;font-size:11px}

/* project */
.project{position:relative;display:block;overflow:hidden;min-height:clamp(420px,56vw,680px);background:linear-gradient(135deg,#071a2c,#0d0c0a);border:1px solid var(--line)}
.project img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.4s var(--ease)}
.project:hover img{transform:scale(1.05)}
.project__veil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,12,10,.55),rgba(13,12,10,.1) 40%,rgba(13,12,10,.78))}
.project__top{position:absolute;top:28px;left:32px;right:32px;display:flex;justify-content:space-between;align-items:center;font-size:12px;letter-spacing:.24em}
.project__top b{font-weight:500;letter-spacing:.36em}.project__top span{color:var(--mut)}
.project__copy{position:absolute;left:32px;bottom:90px;font:400 clamp(44px,7vw,104px)/.98 var(--serif);letter-spacing:-.02em}
.project__btn{position:absolute;left:32px;bottom:32px;display:inline-flex;gap:10px;align-items:center;padding:14px 24px;background:var(--ink);color:var(--bg);font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;transition:background .3s}
.project:hover .project__btn{background:var(--gold)}

/* steps */
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:48px 40px}
.step{border-top:1px solid var(--gold);padding-top:26px}
.step__n{display:block;font:italic 400 clamp(64px,8vw,110px)/1 var(--serif);color:transparent;-webkit-text-stroke:1px var(--gold)}
.step h3{margin:18px 0 10px;font:400 28px/1.15 var(--serif)}
.step p{color:var(--mut);font-size:16px}

/* pricing */
.groups{display:flex;flex-direction:column;gap:80px}
.group__head{display:flex;align-items:baseline;gap:20px;padding-bottom:18px;border-bottom:1px solid var(--line)}
.group__head span{font:italic 400 30px var(--serif);color:var(--gold)}
.group__head h3{font:400 clamp(30px,3.6vw,48px)/1.05 var(--serif);letter-spacing:-.015em}
.group__note{margin-top:16px;font-size:14px;color:var(--mut)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1px;margin-top:28px;background:var(--line);border:1px solid var(--line)}
.card{display:flex;flex-direction:column;align-items:flex-start;gap:22px;padding:38px 34px 34px;background:var(--bg);transition:background .4s}
.card:hover{background:var(--bg2)}
.card--feat{background:linear-gradient(180deg,rgba(201,169,110,.1),var(--bg) 70%);box-shadow:inset 0 2px 0 var(--gold)}
.card__top{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%}
.card__top span{font-size:12px;font-weight:500;letter-spacing:.26em;color:var(--gold)}
.card__top em{font-style:normal;font-size:10px;font-weight:600;letter-spacing:.2em;padding:5px 10px;background:var(--gold);color:var(--bg)}
.card__price{display:flex;align-items:baseline;gap:12px}
.card__price strong{font:400 clamp(48px,5vw,66px)/1 var(--serif);letter-spacing:-.025em}
.card__price span{font-size:12px;letter-spacing:.18em;color:var(--mut)}
.card p{margin-top:-6px;font-size:14px;color:var(--mut)}
.card .btn{margin-top:auto}
.bundle{display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:40px;margin-top:80px;padding:56px;background:var(--ink);color:var(--bg)}
.bundle span{font-size:12px;font-weight:500;letter-spacing:.28em;color:var(--gold-d)}
.bundle h3{margin-top:10px;font:400 clamp(40px,5vw,76px)/1 var(--serif);letter-spacing:-.015em}
.bundle__price{display:flex;align-items:baseline;gap:12px}
.bundle__price strong{font:400 clamp(56px,6vw,92px)/1 var(--serif);letter-spacing:-.025em}
.bundle__price span{font-size:13px;letter-spacing:.18em;color:#4a4538}
.boxes{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;margin-top:24px}
.box{padding:38px 36px;border:1px solid var(--line)}
.box>span{font-size:12px;font-weight:500;letter-spacing:.28em;color:var(--gold)}
.box ul{margin-top:20px}
.box li{padding:13px 0;border-top:1px solid var(--line);font-size:15px;color:rgba(239,232,218,.85)}
.box li::before{content:"— ";color:var(--gold)}
@media (max-width:860px){.bundle{grid-template-columns:1fr;gap:26px;padding:40px 28px}.bundle .btn{justify-self:start}}

/* about */
.about{background:var(--bg2);border-block:1px solid var(--line)}
.about__big{margin:28px 0 56px;max-width:1040px;font:400 clamp(32px,4.8vw,66px)/1.12 var(--serif);letter-spacing:-.02em}
.about__card{max-width:520px;padding:30px 32px;border:1px solid var(--line);border-left:2px solid var(--gold)}
.about__card span{font-size:12px;letter-spacing:.26em;color:var(--gold)}
.about__card p{margin-top:12px;color:var(--mut)}

/* faq */
.faq{display:grid;grid-template-columns:1fr 1.3fr;gap:60px;align-items:start}
.faq .heading{position:sticky;top:120px;margin:0}
.faq__item{border-top:1px solid var(--line)}
.faq__item:last-child{border-bottom:1px solid var(--line)}
.faq__item summary{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:28px 0;cursor:pointer;list-style:none;font:400 clamp(20px,2.2vw,28px)/1.25 var(--serif)}
.faq__item summary::-webkit-details-marker{display:none}
.faq__item summary svg{flex:none;color:var(--gold);transition:transform .4s var(--ease)}
.faq__item[open] summary svg{transform:rotate(45deg)}
.faq__item p{padding:0 40px 30px 0;color:var(--mut)}
@media (max-width:900px){.faq{grid-template-columns:1fr}.faq .heading{position:static}}

/* contact */
.contact{background:var(--ink);color:var(--bg)}
.contact .eyebrow{color:var(--gold-d)}
.contact__in{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(40px,6vw,100px);align-items:start}
.contact h2{margin:20px 0 24px;font:400 clamp(44px,6.4vw,96px)/.98 var(--serif);letter-spacing:-.03em}
.contact h2 em{color:var(--gold-d)}
.contact__in>div>p{max-width:460px;color:#4a4538;font-size:18px}
.channels{display:flex;flex-direction:column;margin-top:40px;border-top:1px solid rgba(13,12,10,.18)}
.channels a{display:flex;align-items:center;gap:18px;padding:20px 0;border-bottom:1px solid rgba(13,12,10,.18);transition:padding .4s var(--ease),color .3s}
.channels a:hover{padding-left:12px;color:var(--gold-d)}
.channels b{display:block;font-weight:500;font-size:16px}.channels small{font-size:14px;color:#4a4538}
.form{display:flex;flex-direction:column;gap:8px;padding:clamp(28px,4vw,48px);background:var(--bg);color:var(--ink)}
.form label{margin-top:14px;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
.form input,.form select,.form textarea{width:100%;padding:14px 0;background:none;border:0;border-bottom:1px solid var(--line);border-radius:0;outline:0;font-size:17px;transition:border-color .3s}
.form select option{background:var(--bg);color:var(--ink)}
.form input:focus,.form select:focus,.form textarea:focus{border-color:var(--gold)}
.form textarea{resize:vertical}
.form .btn{margin-top:26px}
.form__status{min-height:22px;font-size:14px;color:var(--gold)}
.form small{color:var(--mut);font-size:13px}
@media (max-width:900px){.contact__in{grid-template-columns:1fr}}

/* footer */
.footer{padding:80px 0 28px;overflow:hidden}
.footer__row{display:flex;justify-content:space-between;align-items:center;gap:30px;flex-wrap:wrap}
.footer__row p{font:italic 400 clamp(24px,3vw,36px)/1.2 var(--serif)}
.footer__social{display:flex;gap:12px}
.footer__social a{display:grid;place-items:center;width:48px;height:48px;border:1px solid var(--line);border-radius:50%;transition:.3s}
.footer__social a:hover{background:var(--gold);border-color:var(--gold);color:var(--bg)}
.footer__big{margin:60px 0 10px;font:400 clamp(80px,22vw,330px)/.85 var(--serif);letter-spacing:-.04em;text-align:center;color:transparent;-webkit-text-stroke:1px rgba(201,169,110,.45);user-select:none}
.footer__bottom{display:flex;justify-content:space-between;padding-top:22px;border-top:1px solid var(--line);font-size:12px;letter-spacing:.2em;color:var(--mut)}

/* fab */
.fab{position:fixed;right:22px;bottom:22px;z-index:90;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--gold);color:var(--bg);box-shadow:0 10px 40px rgba(0,0,0,.5);transition:transform .35s var(--ease)}
.fab:hover{transform:scale(1.1)}


/* ===== v2: animaciones y ajustes ===== */
.section{padding:clamp(80px,9vw,130px) 0}
.heading{margin-bottom:clamp(36px,5vw,64px)}
.heading[data-reveal],.about__big[data-reveal],.footer__big[data-reveal]{opacity:1;transform:none}
.w{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .08em .16em 0;margin:0 -.08em -.16em 0}
.wi{display:inline-block;transform:translateY(118%);transition:transform 1.2s var(--ease) calc(var(--i,0)*70ms + 100ms)}
.is-in .wi{transform:none}
.heading .eyebrow,.heading p{opacity:0;transform:translateY(18px);transition:opacity 1s var(--ease),transform 1s var(--ease)}
.heading.is-in .eyebrow{opacity:1;transform:none}
.heading.is-in p{opacity:1;transform:none;transition-delay:.5s}

.hero__title{font-size:clamp(52px,8.4vw,132px)}
.hero__title span{display:block}
.ln{display:block;overflow:hidden;padding:0 .12em .14em 0;margin-bottom:-.14em}
.ln>span{display:block;transform:translateY(115%);transition:transform 1.5s var(--ease) calc(var(--i)*130ms + 600ms)}
.hero.is-ready .ln>span{transform:none}
.rise{opacity:0;transform:translateY(26px);transition:opacity 1.3s var(--ease),transform 1.3s var(--ease);transition-delay:calc(var(--d,0)*1ms + 600ms)}
.hero.is-ready .rise{opacity:1;transform:none}
.hero__row{display:block;margin-top:38px}
.hero__row p{margin-bottom:32px}
.hero__arches i{clip-path:inset(100% 0 0 0);transition:clip-path 1.9s var(--ease)}
.hero__arches i:nth-child(1){transition-delay:.6s;translate:calc(var(--mx,0)*-8px) calc(var(--my,0)*-6px + var(--sy,0)*-40px)}
.hero__arches i:nth-child(2){transition-delay:.8s;translate:calc(var(--mx,0)*-16px) calc(var(--my,0)*-12px + var(--sy,0)*-80px)}
.hero__arches i:nth-child(3){transition-delay:1s;translate:calc(var(--mx,0)*-26px) calc(var(--my,0)*-20px + var(--sy,0)*-130px)}
.hero.is-ready .hero__arches i{clip-path:inset(0)}
.hero__badge{right:calc(7% + 292px);top:calc(16% + 400px)}
.hero__badge.rise{transition-property:opacity,transform}
.hero__badge{animation:spin 24s linear infinite}

.btn{position:relative;overflow:hidden;transition:transform .5s var(--ease),background .35s,color .35s,border-color .35s,box-shadow .35s}
.btn--solid::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.55),transparent 70%);transform:translateX(-130%);transition:transform .9s var(--ease)}
.btn--solid:hover::after{transform:translateX(130%)}

.cursor{position:fixed;left:0;top:0;z-index:600;pointer-events:none;opacity:0;transition:opacity .3s}
.cursor i{display:block;width:34px;height:34px;margin:-17px 0 0 -17px;border:1px solid var(--gold);border-radius:50%;transition:transform .4s var(--ease),background .3s}
.cursor.is-on{opacity:1}
.cursor.is-hover i{transform:scale(1.8);background:rgba(201,169,110,.14)}
@media (hover:none){.cursor{display:none}}

.card,.box,.file,.about__card{position:relative;overflow:hidden}
.card::before,.box::before,.file::before,.about__card::before{content:"";position:absolute;inset:0;background:radial-gradient(340px circle at var(--sx,50%) var(--sy2,50%),rgba(201,169,110,.13),transparent 62%);opacity:0;transition:opacity .4s;pointer-events:none}
.card:hover::before,.box:hover::before,.file:hover::before,.about__card:hover::before{opacity:1}
.cards .card{opacity:0;transform:translateY(30px);transition:opacity .9s var(--ease),transform .9s var(--ease),background .4s}
.group.is-in .card{opacity:1;transform:none}
.group.is-in .card:nth-child(2){transition-delay:.12s}.group.is-in .card:nth-child(3){transition-delay:.24s}

.svc{position:relative;isolation:isolate}
.svc__row{position:relative}
.svc__row::before{content:"";position:absolute;inset:0 -12px;z-index:-1;background:rgba(201,169,110,.06);transform:scaleY(0);transform-origin:bottom;transition:transform .5s var(--ease)}
.svc__row:hover::before{transform:none}

.step{border-top:0;position:relative}
.step::before{content:"";position:absolute;top:0;left:0;right:0;height:1px;background:var(--gold);transform:scaleX(0);transform-origin:left;transition:transform 1.5s var(--ease) .15s}
.step.is-in::before{transform:none}
.step__n{transition:color 1.6s ease .5s}
.step.is-in .step__n{color:rgba(201,169,110,.16)}
.group__head{border-bottom:0;position:relative}
.group__head::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:rgba(239,232,218,.22);transform:scaleX(0);transform-origin:left;transition:transform 1.5s var(--ease)}
.group.is-in .group__head::after{transform:none}

.project{clip-path:inset(9% 6% 9% 6%);transition:opacity 1s var(--ease),transform 1s var(--ease),clip-path 1.6s var(--ease)}
.project.is-in{clip-path:inset(0)}
.project img{top:-10%;height:120%;transform:translate3d(0,var(--py,0),0) scale(1.02);transition:transform .9s var(--ease)}
.project:hover img{transform:translate3d(0,var(--py,0),0) scale(1.07)}

.marquee--out{margin-top:0;background:var(--bg);border-bottom:0}
.marquee--out li{color:transparent;-webkit-text-stroke:1px rgba(201,169,110,.5);font-size:clamp(46px,7vw,100px)}
.marquee--rev .marquee__track{animation-direction:reverse;animation-duration:50s}
.footer__big{display:flex;justify-content:center}
.footer__big span{display:inline-block;transform:translateY(45%);opacity:0;transition:transform 1.3s var(--ease) calc(var(--i)*90ms),opacity 1.3s ease calc(var(--i)*90ms)}
.footer__big.is-in span{transform:none;opacity:1}
@media (max-width:900px){.hero__badge{right:6%;top:auto;bottom:230px;width:96px;height:96px}.hero__title{font-size:clamp(46px,13vw,90px)}}
@media (max-width:700px){.hero__badge{display:none}}

:root{color-scheme:dark;font-synthesis:none;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}
*,*::before,*::after{box-sizing:border-box}
html{min-width:320px;scroll-behavior:smooth;scroll-padding-top:90px;background:#0d0c0a}
html.is-locked{overflow:hidden}
body{margin:0;min-width:320px;background:#0d0c0a}
button,input,select,textarea{font:inherit;color:inherit}
a,button{-webkit-tap-highlight-color:transparent}
::selection{background:#c9a96e;color:#0d0c0a}
`

const WA_NUMBER = '527228028393'
const WA_LABEL = '722 802 8393'
const IG_URL = 'https://instagram.com/altexa.digital'
const TT_URL = 'https://www.tiktok.com/@ALTEXA.DIGITAL'
const PROJECT_URL = 'https://mar-azul-pagina-de-demostracion.vercel.app/'
const waUrl = (text = 'Hola, quiero información sobre los servicios de ALTEXA.') =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`

const NAV = [
  ['servicios', 'Servicios'],
  ['archivos', 'Archivos'],
  ['proyectos', 'Proyecto'],
  ['proceso', 'Proceso'],
  ['paquetes', 'Paquetes'],
  ['contacto', 'Contacto'],
]

const services = [
  { n: '01', name: 'Desarrollo web', text: 'Presenta tus servicios con claridad en un sitio fácil de recorrer desde computadora, tablet o celular.', tags: ['Diseño adaptable', 'Contenido organizado'] },
  { n: '02', name: 'Gestión de redes sociales', text: 'Comunica qué ofrece tu negocio con una línea visual coherente y contenido planeado para tus redes.', tags: ['Planeación de contenido', 'Gestión de redes'] },
  { n: '03', name: 'Publicidad y diseño', text: 'Explica una oferta o presenta un producto con piezas gráficas claras, cuidadas y listas para compartir.', tags: ['Diseño para plataformas', 'Comunicación visual'] },
  { n: '04', name: 'Branding e identidad', text: 'Define una identidad reconocible para que tu negocio comunique con una voz visual consistente.', tags: ['Sistema visual', 'Identidad corporativa'] },
  { n: '05', name: 'Catálogos digitales', text: 'Ordena tus productos o servicios en un catálogo digital claro, práctico de consultar y sencillo de compartir.', tags: ['Presentación de productos', 'Formato digital'] },
]

const files = [
  { name: 'servicios', ext: 'pdf', title: 'Servicios', text: 'Todo lo que ALTEXA puede hacer por tu negocio.', items: ['Desarrollo web', 'Gestión de redes sociales', 'Publicidad y diseño', 'Branding e identidad corporativa', 'Catálogos digitales'] },
  { name: 'paginas-web', ext: 'html', title: 'Páginas web', text: 'Un sitio claro y profesional para presentar tu negocio.', items: ['Diseño adaptable a celular, tablet y computadora', 'Contenido organizado', 'Botón directo a tu WhatsApp'] },
  { name: 'branding', ext: 'fig', title: 'Branding', text: 'Una identidad visual que hace que tu negocio se recuerde.', items: ['Logotipo e identidad visual', 'Paleta de colores y tipografías', 'Piezas coherentes para tus redes'] },
  { name: 'redes', ext: 'psd', title: 'Redes sociales', text: 'Contenido para que tu perfil se vea profesional y constante.', items: ['Planeación de contenido', 'Diseño de publicaciones', 'Estilo visual consistente'] },
  { name: 'publicidad', ext: 'ai', title: 'Publicidad', text: 'Piezas gráficas claras, cuidadas y listas para compartir.', items: ['Diseño para plataformas', 'Piezas para campañas', 'Comunicación visual'] },
  { name: 'contacto', ext: 'txt', title: 'Contacto', text: 'Cuéntanos de tu negocio y te decimos cómo ayudarte.', items: [`WhatsApp: ${WA_LABEL}`, 'Instagram: @altexa.digital', 'TikTok: @ALTEXA.DIGITAL'] },
]

const steps = [
  { n: '01', t: 'Análisis de necesidades', d: 'Conocemos tu negocio, tus objetivos y las necesidades de tu audiencia.' },
  { n: '02', t: 'Planeación estratégica', d: 'Acordamos alcance, prioridades y propuesta antes de comenzar.' },
  { n: '03', t: 'Desarrollo y diseño', d: 'Construimos la solución acordada y revisamos cada detalle contigo.' },
  { n: '04', t: 'Entrega del proyecto', d: 'Te entregamos el proyecto listo para usar y los recursos definidos.' },
]

const catalog = [
  { title: 'Desarrollo web', note: 'Entrega de archivos del proyecto. No incluye publicación, dominio ni hosting.', items: [
    { name: 'WEB STARTER', price: '$3,500' },
    { name: 'WEB BUSINESS', price: '$7,000', featured: true },
    { name: 'WEB PREMIUM', price: '$11,000' },
  ] },
  { title: 'Gestión de redes sociales', items: [
    { name: 'SOCIAL STARTER', price: '$1,500', unit: 'MXN / mes' },
    { name: 'SOCIAL GROWTH', price: '$2,500', unit: 'MXN / mes', featured: true },
    { name: 'SOCIAL PREMIUM', price: '$3,500', unit: 'MXN / mes' },
  ] },
  { title: 'Publicidad y diseño', items: [{ name: 'AD STARTER', price: '$1,000', detail: '8 publicaciones' }] },
]
const extras = ['Branding e identidad corporativa', 'Catálogos digitales', 'Diseños gráficos adicionales', 'SEO básico (sin garantías de posicionamiento)']
const conditions = [
  'Desarrollo web: entrega de archivos del proyecto; no incluye publicación, dominio ni hosting.',
  'No ofrecemos automatización de mensajes por ahora.',
  'No ofrecemos producción ni edición de video por ahora.',
]

const faqs = [
  { q: '¿Qué servicios ofrece ALTEXA?', a: 'Desarrollo web, gestión de redes sociales, publicidad y diseño, branding e identidad corporativa, catálogos digitales, diseños gráficos adicionales y SEO básico (sin garantías de posicionamiento). Puedes elegir uno o combinar varios.' },
  { q: '¿Cuánto cuesta?', a: 'Los precios están en pesos mexicanos: desarrollo web desde $3,500, gestión de redes desde $1,500 al mes, AD STARTER $1,000 y el paquete TODO INCLUIDO $14,500. En desarrollo web se entregan los archivos del proyecto; no incluye publicación, dominio ni hosting.' },
  { q: '¿Ofrecen automatización de mensajes o edición de video?', a: 'Por ahora no ofrecemos automatización de mensajes ni producción o edición de video.' },
  { q: '¿Cómo empezamos?', a: 'Escríbenos por WhatsApp o llena el formulario. Primero conocemos tu negocio, después acordamos alcance y propuesta, y solo entonces comenzamos.' },
  { q: '¿Trabajan con negocios que aún no tienen página web?', a: 'Sí. ALTEXA está pensada para pequeñas y medianas empresas de México que quieren construir su presencia digital, incluso desde cero.' },
  { q: '¿Puedo ver un ejemplo de su trabajo?', a: 'En la sección de proyecto puedes visitar MAR AZUL, una demostración conceptual de un restaurante ficticio. No es un cliente real ni representa resultados.' },
]

function Icon({ name, size = 18 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const d = {
    arrow: <><path d="M4.75 12h14.5" /><path d="m13 5.75 6.25 6.25L13 18.25" /></>,
    up: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    whatsapp: <><path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z" /><path d="M9.2 8.6c.3 2.2 1.9 3.9 4.2 4.4" /></>,
    instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.5" /><path d="M17.5 6.75h.01" /></>,
    tiktok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.2 4 5 4.2" />,
  }
  return <svg {...p}>{d[name]}</svg>
}

function Mark({ size = 40 }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="21.25" stroke="currentColor" strokeOpacity=".7" strokeWidth="1.1" />
      <path d="m15.4 32.1 8.6-17.2 8.6 17.2M19.3 25.8h9.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
    </svg>
  )
}

function Intro({ onEnter }) {
  const [count, setCount] = useState(0)
  const [out, setOut] = useState(false)
  const [gone, setGone] = useState(false)
  const ready = count >= 100

  useEffect(() => {
    document.documentElement.classList.add('is-locked')
    const id = setInterval(() => setCount((c) => Math.min(100, c + 2)), 45)
    return () => clearInterval(id)
  }, [])

  const enter = () => {
    if (!ready || out) return
    setOut(true)
    onEnter?.()
    document.documentElement.classList.remove('is-locked')
    setTimeout(() => setGone(true), 1200)
  }

  useEffect(() => {
    const k = (e) => { if (e.key === 'Enter' || e.key === ' ') enter() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  if (gone) return null
  return (
    <div className={`intro${out ? ' is-out' : ''}`} role="dialog" aria-label="Bienvenida a ALTEXA">
      <div className="intro__top"><span>AGENCIA DIGITAL</span><span>{new Date().getFullYear()}</span></div>
      <h1 className="intro__logo" aria-label="ALTEXA">{'ALTEXA'.split('').map((c, i) => <span key={i} style={{ animationDelay: `${0.15 + i * 0.09}s` }}>{c}</span>)}</h1>
      <p className="intro__tag">Elevamos tu negocio al siguiente nivel.</p>
      <div className="intro__bar"><i style={{ width: `${count}%` }} /></div>
      <div className="intro__foot">
        <span>{String(count).padStart(3, '0')}</span>
        <button type="button" className={ready ? 'is-ready' : ''} onClick={enter} disabled={!ready}>ENTRAR AL SITIO <Icon name="arrow" size={14} /></button>
      </div>
    </div>
  )
}

function Heading({ eyebrow, children, sub }) {
  return (
    <div className="heading" data-reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h2><Words>{children}</Words></h2>
      {sub && <p>{sub}</p>}
    </div>
  )
}

function Services() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="svc-list">
      {services.map((s, i) => (
        <li key={s.n} className={`svc${open === i ? ' is-open' : ''}`} data-reveal>
          <button type="button" className="svc__row" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span className="svc__n">{s.n}</span>
            <span className="svc__name">{s.name}</span>
            <span className="svc__tags">{s.tags.join(' · ')}</span>
            <span className="svc__icon"><Icon name="plus" size={22} /></span>
          </button>
          <div className="svc__panel"><div><p>{s.text}</p><a className="link" href="#contacto">Cotizar este servicio <Icon name="arrow" size={15} /></a></div></div>
        </li>
      ))}
    </ul>
  )
}

function Win({ file, slot, z, onFront, onClose }) {
  const [pos, setPos] = useState(() => {
    const w = Math.min(430, window.innerWidth - 24)
    return { x: Math.max(12, window.innerWidth / 2 - w / 2 + (slot - 2.5) * 34), y: Math.max(90, window.innerHeight / 2 - 190 + (slot - 2.5) * 30) }
  })
  const drag = (e) => {
    if (e.target.closest('.win__x')) return
    const bar = e.currentTarget
    const dx = e.clientX - pos.x
    const dy = e.clientY - pos.y
    bar.setPointerCapture(e.pointerId)
    const move = (ev) => setPos({ x: Math.min(window.innerWidth - 60, ev.clientX - dx), y: Math.max(0, ev.clientY - dy) })
    const up = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up) }
    bar.addEventListener('pointermove', move)
    bar.addEventListener('pointerup', up)
  }
  return (
    <div className="win" style={{ left: pos.x, top: pos.y, zIndex: z }} onPointerDown={onFront}>
      <div className="win__bar" onPointerDown={drag}>
        <button type="button" className="win__x" aria-label="Cerrar archivo" onClick={onClose} />
        <span>{file.name}.{file.ext}</span>
      </div>
      <div className="win__body">
        <h3>{file.title}</h3>
        <p>{file.text}</p>
        <ul>{file.items.map((t) => <li key={t}>{t}</li>)}</ul>
        <a className="btn btn--solid" href={waUrl()} target="_blank" rel="noopener noreferrer">Cotizar por WhatsApp</a>
      </div>
    </div>
  )
}

function Files() {
  const [wins, setWins] = useState([])
  const z = useRef(500)
  const id = useRef(0)
  const open = (i) => setWins((w) => {
    const ex = w.find((x) => x.i === i)
    if (ex) return w.map((x) => (x.i === i ? { ...x, z: ++z.current } : x))
    return [...w, { i, id: id.current++, z: ++z.current, slot: w.length % 6 }]
  })
  useEffect(() => {
    const k = (e) => {
      if (e.key !== 'Escape') return
      setWins((w) => (w.length ? w.filter((x) => x.i !== w.reduce((a, b) => (a.z > b.z ? a : b)).i) : w))
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  return (
    <>
      <div className="files" data-reveal>
        {files.map((f, i) => (
          <button key={f.name} type="button" className={`file${wins.some((w) => w.i === i) ? ' is-open' : ''}`} onClick={() => open(i)}>
            <span className="file__doc"><b>{f.ext}</b></span>
            <span className="file__name">{f.name}.{f.ext}</span>
            <small>{f.title}</small>
          </button>
        ))}
      </div>
      {wins.map((w) => (
        <Win key={w.id} file={files[w.i]} slot={w.slot} z={w.z} onFront={() => setWins((l) => l.map((x) => (x.i === w.i ? { ...x, z: ++z.current } : x)))} onClose={() => setWins((l) => l.filter((x) => x.i !== w.i))} />
      ))}
    </>
  )
}


function Words({ children }) {
  let k = 0
  const wrap = (node) => {
    if (typeof node === 'string') {
      return node.split(/(\s+)/).map((t) => (t === '' || /^\s+$/.test(t) ? t : <span className="w" key={k}><span className="wi" style={{ '--i': k++ }}>{t}</span></span>))
    }
    if (node && node.type === 'em') return <em key={`e${k}`}>{wrap(node.props.children)}</em>
    return node
  }
  return <>{[].concat(children).map((c, i) => <span key={i} style={{ display: 'contents' }}>{wrap(c)}</span>)}</>
}

function Count({ to, ready }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!ready) return
    let raf
    let t0
    const step = (t) => {
      if (t0 === undefined) t0 = t
      const p = Math.min(1, (t - t0) / 1800)
      setV(Math.round((1 - Math.pow(1 - p, 3)) * to))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [ready, to])
  return String(v).padStart(2, '0')
}

function Cursor() {
  const ring = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return
    let x = 0
    let y = 0
    let tx = 0
    let ty = 0
    let raf
    const mv = (e) => {
      tx = e.clientX
      ty = e.clientY
      const el = ring.current
      if (!el) return
      el.classList.add('is-on')
      el.classList.toggle('is-hover', !!e.target.closest?.('a,button,summary,input,select,textarea'))
    }
    const loop = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      if (ring.current) ring.current.style.transform = `translate3d(${x}px,${y}px,0)`
      raf = requestAnimationFrame(loop)
    }
    const lv = () => ring.current?.classList.remove('is-on')
    window.addEventListener('pointermove', mv)
    document.addEventListener('mouseleave', lv)
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', mv); document.removeEventListener('mouseleave', lv) }
  }, [])
  return <div className="cursor" ref={ring} aria-hidden="true"><i /></div>
}

export default function App() {
  const [active, setActive] = useState('')
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [status, setStatus] = useState('')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) so.observe(el) })
    const onScroll = () => {
      const h = document.documentElement
      h.style.setProperty('--p', String(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)))
      setScrolled(h.scrollTop > 40)
      h.style.setProperty('--sy', String(Math.min(1, h.scrollTop / window.innerHeight)))
      const pr = document.querySelector('.project')
      if (pr) { const r = pr.getBoundingClientRect(); pr.style.setProperty('--py', `${((r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight) * -70}px`) }
    }
    const move = (e) => {
      const h = document.documentElement
      h.style.setProperty('--mx', String((e.clientX / window.innerWidth - 0.5) * 2))
      h.style.setProperty('--my', String((e.clientY / window.innerHeight - 0.5) * 2))
      const t = e.target.closest?.('.card,.box,.file,.about__card')
      if (t) { const r = t.getBoundingClientRect(); t.style.setProperty('--sx', `${e.clientX - r.left}px`); t.style.setProperty('--sy2', `${e.clientY - r.top}px`) }
      const b = e.target.closest?.('.btn')
      if (b && !b.disabled) { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.16}px,${(e.clientY - r.top - r.height / 2) * 0.26}px)` }
    }
    const out = (e) => { const b = e.target.closest?.('.btn'); if (b) b.style.transform = '' }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', out)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); so.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('pointermove', move); window.removeEventListener('pointerout', out) }
  }, [])

  useEffect(() => { document.documentElement.classList.toggle('is-locked', menu) }, [menu])

  const submit = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const text = ['Hola, quiero solicitar una propuesta a ALTEXA.', `Nombre: ${d.get('name')}`, `Correo: ${d.get('email')}`, `Servicio: ${d.get('service')}`, `Proyecto: ${d.get('message')}`].join('\n')
    window.open(waUrl(text), '_blank', 'noopener')
    setStatus('Se abrió WhatsApp con tu solicitud. Envía el mensaje para completarla.')
    e.currentTarget.reset()
  }

  return (
    <>
      <style>{CSS}</style>
      <Intro onEnter={() => setReady(true)} />
      <Cursor />
      <div className="progress" aria-hidden="true"><span /></div>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="shell nav__in">
          <a className="brand" href="#inicio" onClick={() => setMenu(false)}><Mark size={34} /><span>ALTEXA</span></a>
          <nav className={`nav__links${menu ? ' is-open' : ''}`} aria-label="Principal">
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} onClick={() => setMenu(false)}>{label}</a>)}
          </nav>
          <a className="btn btn--ghost nav__cta" href="#contacto">Cotizar</a>
          <button type="button" className={`burger${menu ? ' is-open' : ''}`} aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} onClick={() => setMenu((m) => !m)}><i /><i /></button>
        </div>
      </header>

      <main>
        <section className={`hero${ready ? ' is-ready' : ''}`} id="inicio">
          <div className="hero__arches" aria-hidden="true"><i /><i /><i /></div>
          <svg className="hero__badge rise" style={{ '--d': 900 }} viewBox="0 0 120 120" aria-hidden="true">
            <defs><path id="circ" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
            <text><textPath href="#circ" textLength="288" lengthAdjust="spacing">ALTEXA · AGENCIA DIGITAL · MÉXICO · </textPath></text>
          </svg>
          <div className="shell hero__in">
            <span className="eyebrow hero__eyebrow rise">PARA PYMES DE MÉXICO</span>
            <h1 className="hero__title">
              <span className="ln"><span style={{ '--i': 0 }}>Elevamos tu</span></span>
              <span className="ln"><span style={{ '--i': 1 }}>negocio al</span></span>
              <span className="ln"><span className="gold" style={{ '--i': 2 }}>siguiente nivel.</span></span>
            </h1>
            <div className="hero__row">
              <p className="rise" style={{ '--d': 500 }}>Sitios web, identidad visual y contenido para que tu empresa se presente con claridad y coherencia.</p>
              <div className="hero__cta rise" style={{ '--d': 650 }}>
                <a className="btn btn--solid" href="#contacto">Solicitar una propuesta <Icon name="arrow" size={16} /></a>
                <a className="btn btn--ghost" href="#paquetes">Ver paquetes</a>
              </div>
            </div>
          </div>
          <div className="shell hero__stats rise" style={{ '--d': 800 }}>
            <div><strong><Count to={5} ready={ready} /></strong><span>Áreas digitales</span></div>
            <div><strong><Count to={4} ready={ready} /></strong><span>Etapas de trabajo</span></div>
            <div><strong>MX</strong><span>Para pymes de México</span></div>
            <a href="#servicios" className="hero__scroll">Desliza <i /></a>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map((k) => (
              <ul key={k}>{['Desarrollo web', 'Redes sociales', 'Publicidad y diseño', 'Branding', 'Catálogos digitales'].map((t) => <li key={t}>{t}<b>✦</b></li>)}</ul>
            ))}
          </div>
        </div>

        <section className="section" id="servicios">
          <div className="shell">
            <Heading eyebrow="SERVICIOS" sub="Elige un servicio o combínalos. Abre cada uno para ver de qué trata.">Todo lo que tu negocio <em>necesita.</em></Heading>
            <Services />
          </div>
        </section>

        <section className="section section--tight" id="archivos">
          <div className="shell">
            <Heading eyebrow="EXPLORA ALTEXA" sub="Haz clic en cada archivo y descubre qué podemos hacer por tu negocio.">Abre nuestros <em>archivos.</em></Heading>
            <Files />
          </div>
        </section>

        <section className="section" id="proyectos">
          <div className="shell">
            <Heading eyebrow="PROYECTO DE DEMOSTRACIÓN" sub="MAR AZUL es una demostración conceptual de un restaurante ficticio. No es un cliente real ni representa resultados.">Así se ve <em>una web ALTEXA.</em></Heading>
            <a className="project" href={PROJECT_URL} target="_blank" rel="noopener noreferrer" data-reveal aria-label="Abrir la demostración de MAR AZUL">
              <img src="/images/mar-azul-portada.jpg" alt="Portada de MAR AZUL con langostas frescas y el título El sabor del océano" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              <span className="project__veil" />
              <span className="project__top"><b>MAR AZUL</b><span>DEMOSTRACIÓN CONCEPTUAL</span></span>
              <span className="project__copy">El sabor<br />del océano</span>
              <span className="project__btn">Visitar demostración <Icon name="up" size={16} /></span>
            </a>
          </div>
        </section>

        <section className="section" id="proceso">
          <div className="shell">
            <Heading eyebrow="PROCESO">Así trabajamos, <em>paso a paso.</em></Heading>
            <div className="steps">
              {steps.map((s) => (
                <div className="step" key={s.n} data-reveal>
                  <span className="step__n">{s.n}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="paquetes">
          <div className="shell">
            <Heading eyebrow="CATÁLOGO DE SERVICIOS" sub="Elige un servicio o el paquete integral. Todos los precios están en pesos mexicanos (MXN).">Invierte en lo que <em>necesita tu negocio.</em></Heading>
            <div className="groups">
              {catalog.map((g, gi) => (
                <div className="group" key={g.title} data-reveal>
                  <div className="group__head"><span>0{gi + 1}</span><h3>{g.title}</h3></div>
                  {g.note && <p className="group__note">{g.note}</p>}
                  <div className="cards">
                    {g.items.map((it) => (
                      <article key={it.name} className={`card${it.featured ? ' card--feat' : ''}`}>
                        <div className="card__top"><span>{it.name}</span>{it.featured && <em>DESTACADO</em>}</div>
                        <div className="card__price"><strong>{it.price}</strong><span>{it.unit || 'MXN'}</span></div>
                        {it.detail && <p>{it.detail}</p>}
                        <a className={`btn ${it.featured ? 'btn--solid' : 'btn--ghost'}`} href="#contacto">Cotizar <Icon name="arrow" size={15} /></a>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="bundle" data-reveal>
              <div><span>PAQUETE INTEGRAL</span><h3>TODO INCLUIDO</h3></div>
              <div className="bundle__price"><strong>$14,500</strong><span>MXN</span></div>
              <a className="btn btn--dark" href="#contacto">Cotizar paquete <Icon name="arrow" size={15} /></a>
            </div>
            <div className="boxes">
              <div className="box" data-reveal><span>SERVICIOS ADICIONALES</span><ul>{extras.map((t) => <li key={t}>{t}</li>)}</ul></div>
              <div className="box" data-reveal><span>CONDICIONES</span><ul>{conditions.map((t) => <li key={t}>{t}</li>)}</ul></div>
            </div>
          </div>
        </section>

        <section className="section about" id="nosotros">
          <div className="shell about__in">
            <span className="eyebrow" data-reveal>SOMOS ALTEXA</span>
            <p className="about__big" data-reveal><Words>Diseño con intención. <em>Comunicación clara.</em> Ayudamos a pequeñas y medianas empresas de México a construir una presencia digital profesional.</Words></p>
            <div className="about__card" data-reveal><span>01 / NUESTRO ENFOQUE</span><p>Escuchar primero, definir un alcance claro y crear herramientas digitales alineadas con lo que tu negocio necesita comunicar.</p></div>
          </div>
        </section>

        <section className="section" id="preguntas">
          <div className="shell faq">
            <Heading eyebrow="PREGUNTAS FRECUENTES">Lo que más nos <em>preguntan.</em></Heading>
            <div className="faq__list">
              {faqs.map((f) => (
                <details className="faq__item" key={f.q} data-reveal><summary>{f.q}<Icon name="plus" size={20} /></summary><p>{f.a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contacto">
          <div className="shell contact__in">
            <div data-reveal>
              <span className="eyebrow">HABLEMOS DE TU PROYECTO</span>
              <h2><Words>Cuéntanos qué necesita tu <em>negocio.</em></Words></h2>
              <p>Comparte tu prioridad y el servicio que te interesa. Con esa información podremos conversar sobre un alcance adecuado.</p>
              <div className="channels">
                <a href={waUrl()} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={20} /><span><b>WhatsApp</b><small>{WA_LABEL}</small></span></a>
                <a href={IG_URL} target="_blank" rel="noopener noreferrer"><Icon name="instagram" size={20} /><span><b>Instagram</b><small>@altexa.digital</small></span></a>
                <a href={TT_URL} target="_blank" rel="noopener noreferrer"><Icon name="tiktok" size={20} /><span><b>TikTok</b><small>@ALTEXA.DIGITAL</small></span></a>
              </div>
            </div>
            <form className="form" onSubmit={submit} data-reveal>
              <label htmlFor="c-name">Tu nombre</label>
              <input id="c-name" name="name" type="text" placeholder="¿Cómo te llamas?" autoComplete="name" required />
              <label htmlFor="c-email">Correo electrónico</label>
              <input id="c-email" name="email" type="email" placeholder="nombre@empresa.com" autoComplete="email" required />
              <label htmlFor="c-service">¿Qué servicio te interesa?</label>
              <select id="c-service" name="service" defaultValue="" required>
                <option value="" disabled>Selecciona una opción</option>
                <option>Desarrollo web</option><option>Gestión de redes sociales</option><option>Publicidad y diseño</option><option>Branding e identidad</option><option>Catálogos digitales</option><option>Paquete integral</option><option>Aún no lo sé</option>
              </select>
              <label htmlFor="c-msg">Cuéntanos sobre tu proyecto</label>
              <textarea id="c-msg" name="message" rows="3" placeholder="¿Qué te gustaría construir?" required />
              <button className="btn btn--solid" type="submit">Solicitar propuesta <Icon name="arrow" size={16} /></button>
              <p className="form__status" role="status" aria-live="polite">{status}</p>
              <small>Al enviar, se abre WhatsApp con tu solicitud lista para mandar.</small>
            </form>
          </div>
        </section>
      </main>

      <div className="marquee marquee--out marquee--rev" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <ul key={k}>{['Hablemos', 'WhatsApp', 'Instagram', 'TikTok', 'ALTEXA'].map((t) => <li key={t}>{t}<b>✦</b></li>)}</ul>
          ))}
        </div>
      </div>

      <footer className="footer">
        <div className="shell">
          <div className="footer__row">
            <p>Construimos tu presencia.<br />Impulsamos tu crecimiento.</p>
            <div className="footer__social">
              <a href={waUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp de ALTEXA"><Icon name="whatsapp" /></a>
              <a href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram de ALTEXA"><Icon name="instagram" /></a>
              <a href={TT_URL} target="_blank" rel="noopener noreferrer" aria-label="TikTok de ALTEXA"><Icon name="tiktok" /></a>
            </div>
            <a className="link" href="#inicio">Volver arriba ↑</a>
          </div>
          <div className="footer__big" data-reveal aria-hidden="true">{'ALTEXA'.split('').map((c, i) => <span key={i} style={{ '--i': i }}>{c}</span>)}</div>
          <div className="footer__bottom"><span>© {new Date().getFullYear()} ALTEXA DIGITAL AGENCY</span><span>MÉXICO</span></div>
        </div>
      </footer>

      <a className="fab" href={waUrl()} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp"><Icon name="whatsapp" size={24} /></a>
    </>
  )
}
