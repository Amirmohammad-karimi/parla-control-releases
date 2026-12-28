var Le,w,Bt,_e,Kt,Tt,er,xe={},jt=[],tr=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;function G(e,t){for(var n in t)e[n]=t[n];return e}function Wt(e){var t=e.parentNode;t&&t.removeChild(e)}function Gt(e,t,n){var s,r,o,a={};for(o in t)o=="key"?s=t[o]:o=="ref"?r=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?Le.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return Ce(e,a,s,r,null)}function Ce(e,t,n,s,r){var o={type:e,props:t,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:r??++Bt};return w.vnode!=null&&w.vnode(o),o}function Te(e){return e.children}function Ee(e,t){this.props=e,this.context=t}function se(e,t){if(t==null)return e.__?se(e.__,e.__.__k.indexOf(e)+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?se(e):null}function Qt(e){var t,n;if((e=e.__)!=null&&e.__c!=null){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null){e.__e=e.__c.base=n.__e;break}return Qt(e)}}function Dt(e){(!e.__d&&(e.__d=!0)&&_e.push(e)&&!Re.__r++||Tt!==w.debounceRendering)&&((Tt=w.debounceRendering)||Kt)(Re)}function Re(){for(var e;Re.__r=_e.length;)e=_e.sort(function(t,n){return t.__v.__b-n.__v.__b}),_e=[],e.some(function(t){var n,s,r,o,a,c;t.__d&&(a=(o=(n=t).__v).__e,(c=n.__P)&&(s=[],(r=G({},o)).__v=o.__v+1,rt(c,o,r,n.__n,c.ownerSVGElement!==void 0,o.__h!=null?[a]:null,s,a??se(o),o.__h),en(s,o),o.__e!=a&&Qt(o)))})}function Zt(e,t,n,s,r,o,a,c,d,p){var l,f,_,m,h,y,$,v=s&&s.__k||jt,g=v.length;for(n.__k=[],l=0;l<t.length;l++)if((m=n.__k[l]=(m=t[l])==null||typeof m=="boolean"?null:typeof m=="string"||typeof m=="number"||typeof m=="bigint"?Ce(null,m,null,null,m):Array.isArray(m)?Ce(Te,{children:m},null,null,null):m.__b>0?Ce(m.type,m.props,m.key,null,m.__v):m)!=null){if(m.__=n,m.__b=n.__b+1,(_=v[l])===null||_&&m.key==_.key&&m.type===_.type)v[l]=void 0;else for(f=0;f<g;f++){if((_=v[f])&&m.key==_.key&&m.type===_.type){v[f]=void 0;break}_=null}rt(e,m,_=_||xe,r,o,a,c,d,p),h=m.__e,(f=m.ref)&&_.ref!=f&&($||($=[]),_.ref&&$.push(_.ref,null,m),$.push(f,m.__c||h,m)),h!=null?(y==null&&(y=h),typeof m.type=="function"&&m.__k!=null&&m.__k===_.__k?m.__d=d=Xt(m,d,e):d=Jt(e,m,_,v,h,d),p||n.type!=="option"?typeof n.type=="function"&&(n.__d=d):e.value=""):d&&_.__e==d&&d.parentNode!=e&&(d=se(_))}for(n.__e=y,l=g;l--;)v[l]!=null&&(typeof n.type=="function"&&v[l].__e!=null&&v[l].__e==n.__d&&(n.__d=se(s,l+1)),nn(v[l],v[l]));if($)for(l=0;l<$.length;l++)tn($[l],$[++l],$[++l])}function Xt(e,t,n){var s,r;for(s=0;s<e.__k.length;s++)(r=e.__k[s])&&(r.__=e,t=typeof r.type=="function"?Xt(r,t,n):Jt(n,r,r,e.__k,r.__e,t));return t}function Jt(e,t,n,s,r,o){var a,c,d;if(t.__d!==void 0)a=t.__d,t.__d=void 0;else if(n==null||r!=o||r.parentNode==null)e:if(o==null||o.parentNode!==e)e.appendChild(r),a=null;else{for(c=o,d=0;(c=c.nextSibling)&&d<s.length;d+=2)if(c==r)break e;e.insertBefore(r,o),a=o}return a!==void 0?a:r.nextSibling}function Ot(e,t,n){t[0]==="-"?e.setProperty(t,n):e[t]=n==null?"":typeof n!="number"||tr.test(t)?n:n+"px"}function we(e,t,n,s,r){var o;e:if(t==="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof s=="string"&&(e.style.cssText=s=""),s)for(t in s)n&&t in n||Ot(e.style,t,"");if(n)for(t in n)s&&n[t]===s[t]||Ot(e.style,t,n[t])}else if(t[0]==="o"&&t[1]==="n")o=t!==(t=t.replace(/Capture$/,"")),t=t.toLowerCase()in e?t.toLowerCase().slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?s||e.addEventListener(t,o?It:Nt,o):e.removeEventListener(t,o?It:Nt,o);else if(t!=="dangerouslySetInnerHTML"){if(r)t=t.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(t!=="href"&&t!=="list"&&t!=="form"&&t!=="tabIndex"&&t!=="download"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n!=null&&(n!==!1||t[0]==="a"&&t[1]==="r")?e.setAttribute(t,n):e.removeAttribute(t))}}function Nt(e){this.l[e.type+!1](w.event?w.event(e):e)}function It(e){this.l[e.type+!0](w.event?w.event(e):e)}function rt(e,t,n,s,r,o,a,c,d){var p,l,f,_,m,h,y,$,v,g,k,b=t.type;if(t.constructor!==void 0)return null;n.__h!=null&&(d=n.__h,c=t.__e=n.__e,t.__h=null,o=[c]),(p=w.__b)&&p(t);try{e:if(typeof b=="function"){if($=t.props,v=(p=b.contextType)&&s[p.__c],g=p?v?v.props.value:p.__:s,n.__c?y=(l=t.__c=n.__c).__=l.__E:("prototype"in b&&b.prototype.render?t.__c=l=new b($,g):(t.__c=l=new Ee($,g),l.constructor=b,l.render=sr),v&&v.sub(l),l.props=$,l.state||(l.state={}),l.context=g,l.__n=s,f=l.__d=!0,l.__h=[]),l.__s==null&&(l.__s=l.state),b.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=G({},l.__s)),G(l.__s,b.getDerivedStateFromProps($,l.__s))),_=l.props,m=l.state,f)b.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(b.getDerivedStateFromProps==null&&$!==_&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps($,g),!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate($,l.__s,g)===!1||t.__v===n.__v){l.props=$,l.state=l.__s,t.__v!==n.__v&&(l.__d=!1),l.__v=t,t.__e=n.__e,t.__k=n.__k,t.__k.forEach(function(x){x&&(x.__=t)}),l.__h.length&&a.push(l);break e}l.componentWillUpdate!=null&&l.componentWillUpdate($,l.__s,g),l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(_,m,h)})}l.context=g,l.props=$,l.state=l.__s,(p=w.__r)&&p(t),l.__d=!1,l.__v=t,l.__P=e,p=l.render(l.props,l.state,l.context),l.state=l.__s,l.getChildContext!=null&&(s=G(G({},s),l.getChildContext())),f||l.getSnapshotBeforeUpdate==null||(h=l.getSnapshotBeforeUpdate(_,m)),k=p!=null&&p.type===Te&&p.key==null?p.props.children:p,Zt(e,Array.isArray(k)?k:[k],t,n,s,r,o,a,c,d),l.base=t.__e,t.__h=null,l.__h.length&&a.push(l),y&&(l.__E=l.__=null),l.__e=!1}else o==null&&t.__v===n.__v?(t.__k=n.__k,t.__e=n.__e):t.__e=nr(n.__e,t,n,s,r,o,a,d);(p=w.diffed)&&p(t)}catch(x){t.__v=null,(d||o!=null)&&(t.__e=c,t.__h=!!d,o[o.indexOf(c)]=null),w.__e(x,t,n)}}function en(e,t){w.__c&&w.__c(t,e),e.some(function(n){try{e=n.__h,n.__h=[],e.some(function(s){s.call(n)})}catch(s){w.__e(s,n.__v)}})}function nr(e,t,n,s,r,o,a,c){var d,p,l,f=n.props,_=t.props,m=t.type,h=0;if(m==="svg"&&(r=!0),o!=null){for(;h<o.length;h++)if((d=o[h])&&(d===e||(m?d.localName==m:d.nodeType==3))){e=d,o[h]=null;break}}if(e==null){if(m===null)return document.createTextNode(_);e=r?document.createElementNS("http://www.w3.org/2000/svg",m):document.createElement(m,_.is&&_),o=null,c=!1}if(m===null)f===_||c&&e.data===_||(e.data=_);else{if(o=o&&Le.call(e.childNodes),p=(f=n.props||xe).dangerouslySetInnerHTML,l=_.dangerouslySetInnerHTML,!c){if(o!=null)for(f={},h=0;h<e.attributes.length;h++)f[e.attributes[h].name]=e.attributes[h].value;(l||p)&&(l&&(p&&l.__html==p.__html||l.__html===e.innerHTML)||(e.innerHTML=l&&l.__html||""))}if((function(y,$,v,g,k){var b;for(b in v)b==="children"||b==="key"||b in $||we(y,b,null,v[b],g);for(b in $)k&&typeof $[b]!="function"||b==="children"||b==="key"||b==="value"||b==="checked"||v[b]===$[b]||we(y,b,$[b],v[b],g)})(e,_,f,r,c),l)t.__k=[];else if(h=t.props.children,Zt(e,Array.isArray(h)?h:[h],t,n,s,r&&m!=="foreignObject",o,a,o?o[0]:n.__k&&se(n,0),c),o!=null)for(h=o.length;h--;)o[h]!=null&&Wt(o[h]);c||("value"in _&&(h=_.value)!==void 0&&(h!==e.value||m==="progress"&&!h)&&we(e,"value",h,f.value,!1),"checked"in _&&(h=_.checked)!==void 0&&h!==e.checked&&we(e,"checked",h,f.checked,!1))}return e}function tn(e,t,n){try{typeof e=="function"?e(t):e.current=t}catch(s){w.__e(s,n)}}function nn(e,t,n){var s,r;if(w.unmount&&w.unmount(e),(s=e.ref)&&(s.current&&s.current!==e.__e||tn(s,null,t)),(s=e.__c)!=null){if(s.componentWillUnmount)try{s.componentWillUnmount()}catch(o){w.__e(o,t)}s.base=s.__P=null}if(s=e.__k)for(r=0;r<s.length;r++)s[r]&&nn(s[r],t,typeof e.type!="function");n||e.__e==null||Wt(e.__e),e.__e=e.__d=void 0}function sr(e,t,n){return this.constructor(e,n)}function sn(e,t,n){var s,r,o;w.__&&w.__(e,t),r=(s=typeof n=="function")?null:n&&n.__k||t.__k,o=[],rt(t,e=(!s&&n||t).__k=Gt(Te,null,[e]),r||xe,xe,t.ownerSVGElement!==void 0,!s&&n?[n]:r?null:t.firstChild?Le.call(t.childNodes):null,o,!s&&n?n:r?r.__e:t.firstChild,s),en(o,e)}Le=jt.slice,w={__e:function(e,t){for(var n,s,r;t=t.__;)if((n=t.__c)&&!n.__)try{if((s=n.constructor)&&s.getDerivedStateFromError!=null&&(n.setState(s.getDerivedStateFromError(e)),r=n.__d),n.componentDidCatch!=null&&(n.componentDidCatch(e),r=n.__d),r)return n.__E=n}catch(o){e=o}throw e}},Bt=0,Ee.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=G({},this.state),typeof e=="function"&&(e=e(G({},n),this.props)),e&&G(n,e),e!=null&&this.__v&&(t&&this.__h.push(t),Dt(this))},Ee.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Dt(this))},Ee.prototype.render=Te,_e=[],Kt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Re.__r=0,er=0;var re,O,Pt,Me=0,nt=[],zt=w.__b,Ut=w.__r,Ht=w.diffed,Ft=w.__c,qt=w.unmount;function pe(e,t){w.__h&&w.__h(O,e,Me||t),Me=0;var n=O.__H||(O.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function S(e){return Me=1,rr(an,e)}function rr(e,t,n){var s=pe(re++,2);return s.t=e,s.__c||(s.__=[n?n(t):an(void 0,t),function(r){var o=s.t(s.__[0],r);s.__[0]!==o&&(s.__=[o,s.__[1]],s.__c.setState({}))}],s.__c=O),s.__}function R(e,t){var n=pe(re++,3);!w.__s&&it(n.__H,t)&&(n.__=e,n.__H=t,O.__H.__h.push(n))}function rn(e,t){var n=pe(re++,4);!w.__s&&it(n.__H,t)&&(n.__=e,n.__H=t,O.__h.push(n))}function B(e){return Me=5,ot(function(){return{current:e}},[])}function ot(e,t){var n=pe(re++,7);return it(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function on(e){var t=pe(re++,10),n=S();return t.__=e,O.componentDidCatch||(O.componentDidCatch=function(s){t.__&&t.__(s),n[1](s)}),[n[0],function(){n[1](void 0)}]}function or(){nt.forEach(function(e){if(e.__P)try{e.__H.__h.forEach(Ae),e.__H.__h.forEach(st),e.__H.__h=[]}catch(t){e.__H.__h=[],w.__e(t,e.__v)}}),nt=[]}w.__b=function(e){O=null,zt&&zt(e)},w.__r=function(e){Ut&&Ut(e),re=0;var t=(O=e.__c).__H;t&&(t.__h.forEach(Ae),t.__h.forEach(st),t.__h=[])},w.diffed=function(e){Ht&&Ht(e);var t=e.__c;t&&t.__H&&t.__H.__h.length&&(nt.push(t)!==1&&Pt===w.requestAnimationFrame||((Pt=w.requestAnimationFrame)||function(n){var s,r=function(){clearTimeout(o),Vt&&cancelAnimationFrame(s),setTimeout(n)},o=setTimeout(r,100);Vt&&(s=requestAnimationFrame(r))})(or)),O=void 0},w.__c=function(e,t){t.some(function(n){try{n.__h.forEach(Ae),n.__h=n.__h.filter(function(s){return!s.__||st(s)})}catch(s){t.some(function(r){r.__h&&(r.__h=[])}),t=[],w.__e(s,n.__v)}}),Ft&&Ft(e,t)},w.unmount=function(e){qt&&qt(e);var t=e.__c;if(t&&t.__H)try{t.__H.__.forEach(Ae)}catch(n){w.__e(n,t.__v)}};var Vt=typeof requestAnimationFrame=="function";function Ae(e){var t=O;typeof e.__c=="function"&&e.__c(),O=t}function st(e){var t=O;e.__c=e.__(),O=t}function it(e,t){return!e||e.length!==t.length||t.some(function(n,s){return n!==e[s]})}function an(e,t){return typeof t=="function"?t(e):t}var ln=function(e,t,n,s){var r;t[0]=0;for(var o=1;o<t.length;o++){var a=t[o++],c=t[o]?(t[0]|=a?1:2,n[t[o++]]):t[++o];a===3?s[0]=c:a===4?s[1]=Object.assign(s[1]||{},c):a===5?(s[1]=s[1]||{})[t[++o]]=c:a===6?s[1][t[++o]]+=c+"":a?(r=e.apply(c,ln(e,c,n,["",null])),s.push(r),c[0]?t[0]|=2:(t[o-2]=0,t[o]=r)):s.push(c)}return s},Yt=new Map,u=(function(e){var t=Yt.get(this);return t||(t=new Map,Yt.set(this,t)),(t=ln(this,t.get(e)||(t.set(e,t=(function(n){for(var s,r,o=1,a="",c="",d=[0],p=function(_){o===1&&(_||(a=a.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?d.push(0,_,a):o===3&&(_||a)?(d.push(3,_,a),o=2):o===2&&a==="..."&&_?d.push(4,_,0):o===2&&a&&!_?d.push(5,0,!0,a):o>=5&&((a||!_&&o===5)&&(d.push(o,0,a,r),o=6),_&&(d.push(o,_,0,r),o=6)),a=""},l=0;l<n.length;l++){l&&(o===1&&p(),p(l));for(var f=0;f<n[l].length;f++)s=n[l][f],o===1?s==="<"?(p(),d=[d],o=3):a+=s:o===4?a==="--"&&s===">"?(o=1,a=""):a=s+a[0]:c?s===c?c="":a+=s:s==='"'||s==="'"?c=s:s===">"?(p(),o=1):o&&(s==="="?(o=5,r=a,a=""):s==="/"&&(o<5||n[l][f+1]===">")?(p(),o===3&&(d=d[0]),o=d,(d=d[0]).push(2,0,o),o=0):s===" "||s==="	"||s===`
`||s==="\r"?(p(),o=2):a+=s),o===3&&a==="!--"&&(o=4,d=d[0])}return p(),d})(e)),t),arguments,[])).length>1?t:t[0]}).bind(Gt);var cn={add:'<path d="M18 13h-5v5c0 .55-.45 1-1 1s-1-.45-1-1v-5H6c-.55 0-1-.45-1-1s.45-1 1-1h5V6c0-.55.45-1 1-1s1 .45 1 1v5h5c.55 0 1 .45 1 1s-.45 1-1 1z"/>',add_to_home_screen:'<path d="M18 1.01 8 1c-1.1 0-2 .9-2 2v3c0 .55.45 1 1 1s1-.45 1-1V5h10v14H8v-1c0-.55-.45-1-1-1s-1 .45-1 1v3c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM11 15c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1H6c-.55 0-1 .45-1 1s.45 1 1 1h2.59L3.7 14.89a.996.996 0 1 0 1.41 1.41L10 11.41V14c0 .55.45 1 1 1z"/>',arrow_back:'<path d="M19 11H7.83l4.88-4.88c.39-.39.39-1.03 0-1.42a.996.996 0 0 0-1.41 0l-6.59 6.59a.996.996 0 0 0 0 1.41l6.59 6.59a.996.996 0 1 0 1.41-1.41L7.83 13H19c.55 0 1-.45 1-1s-.45-1-1-1z"/>',backspace:'<path d="M22 3H7c-.69 0-1.23.35-1.59.88L.37 11.45c-.22.34-.22.77 0 1.11l5.04 7.56c.36.52.9.88 1.59.88h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3.7 13.3a.996.996 0 0 1-1.41 0L14 13.41l-2.89 2.89a.996.996 0 1 1-1.41-1.41L12.59 12 9.7 9.11a.996.996 0 1 1 1.41-1.41L14 10.59l2.89-2.89a.996.996 0 1 1 1.41 1.41L15.41 12l2.89 2.89c.38.38.38 1.02 0 1.41z"/>',bolt:'<path d="M10.67 21c-.35 0-.62-.31-.57-.66L11 14H7.5c-.88 0-.33-.75-.31-.78 1.26-2.23 3.15-5.53 5.65-9.93a.577.577 0 0 1 1.07.37l-.9 6.34h3.51c.4 0 .62.19.4.66-3.29 5.74-5.2 9.09-5.75 10.05-.1.18-.29.29-.5.29z"/>',call_received:'<path d="M19.3 4.71a.996.996 0 0 0-1.41 0L7 15.59V10c0-.55-.45-1-1-1s-1 .45-1 1v8c0 .55.45 1 1 1h8c.55 0 1-.45 1-1s-.45-1-1-1H8.41L19.3 6.11c.38-.38.38-1.02 0-1.4z"/>',check:'<path d="M9 16.17 5.53 12.7a.996.996 0 1 0-1.41 1.41l4.18 4.18c.39.39 1.02.39 1.41 0L20.29 7.71a.996.996 0 1 0-1.41-1.41L9 16.17z"/>',check_circle:'<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9.29 16.29 5.7 12.7a.996.996 0 1 1 1.41-1.41L10 14.17l6.88-6.88a.996.996 0 1 1 1.41 1.41l-7.59 7.59a.996.996 0 0 1-1.41 0z"/>',close:'<path d="M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59 7.11 5.7A.996.996 0 1 0 5.7 7.11L10.59 12 5.7 16.89a.996.996 0 1 0 1.41 1.41L12 13.41l4.89 4.89a.996.996 0 1 0 1.41-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z"/>',content_copy:'<path d="M15 20H5V7c0-.55-.45-1-1-1s-1 .45-1 1v13c0 1.1.9 2 2 2h10c.55 0 1-.45 1-1s-.45-1-1-1zm5-4V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h9c1.1 0 2-.9 2-2zm-2 0H9V4h9v12z"/>',content_paste:'<path d="M19 2h-4.18C14.4.84 13.3 0 12 0S9.6.84 9.18 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm6 18H6c-.55 0-1-.45-1-1V5c0-.55.45-1 1-1h1v1c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2V4h1c.55 0 1 .45 1 1v14c0 .55-.45 1-1 1z"/>',delete:'<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v10zM18 4h-2.5l-.71-.71c-.18-.18-.44-.29-.7-.29H9.91c-.26 0-.52.11-.7.29L8.5 4H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1z"/>',delete_outline:'<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v10zM9 9h6c.55 0 1 .45 1 1v8c0 .55-.45 1-1 1H9c-.55 0-1-.45-1-1v-8c0-.55.45-1 1-1zm6.5-5-.71-.71c-.18-.18-.44-.29-.7-.29H9.91c-.26 0-.52.11-.7.29L8.5 4H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1h-2.5z"/>',developer_board:'<path d="M22 8c0-.55-.45-1-1-1h-1V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-2h1c.55 0 1-.45 1-1s-.45-1-1-1h-1v-2h1c.55 0 1-.45 1-1s-.45-1-1-1h-1V9h1c.55 0 1-.45 1-1zm-5 11H5c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v12c0 .55-.45 1-1 1zM6.5 13h4c.28 0 .5.22.5.5v3c0 .28-.22.5-.5.5h-4c-.28 0-.5-.22-.5-.5v-3c0-.28.22-.5.5-.5zm6-6h3c.28 0 .5.22.5.5v2c0 .28-.22.5-.5.5h-3c-.28 0-.5-.22-.5-.5v-2c0-.28.22-.5.5-.5zm-6 0h4c.28 0 .5.22.5.5v4c0 .28-.22.5-.5.5h-4c-.28 0-.5-.22-.5-.5v-4c0-.28.22-.5.5-.5zm6 4h3c.28 0 .5.22.5.5v5c0 .28-.22.5-.5.5h-3c-.28 0-.5-.22-.5-.5v-5c0-.28.22-.5.5-.5z"/>',developer_board_outlined:'<path d="M22 9V7h-2V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-2h2v-2h-2v-2h2v-2h-2V9h2zm-4 10H4V5h14v14zM6 13h5v4H6v-4zm6-6h4v3h-4V7zM6 7h5v5H6V7zm6 4h4v6h-4v-6z"/>',error_outline:'<path d="M12 7c.55 0 1 .45 1 1v4c0 .55-.45 1-1 1s-1-.45-1-1V8c0-.55.45-1 1-1zm-.01-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm1-3h-2v-2h2v2z"/>',help_outline:'<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-4h2v2h-2zm1.61-9.96c-2.06-.3-3.88.97-4.43 2.79-.18.58.26 1.17.87 1.17h.2c.41 0 .74-.29.88-.67.32-.89 1.27-1.5 2.3-1.28.95.2 1.65 1.13 1.57 2.1-.1 1.34-1.62 1.63-2.45 2.88 0 .01-.01.01-.01.02-.01.02-.02.03-.03.05-.09.15-.18.32-.25.5-.01.03-.03.05-.04.08-.01.02-.01.04-.02.07-.12.34-.2.75-.2 1.25h2c0-.42.11-.77.28-1.07.02-.03.03-.06.05-.09.08-.14.18-.27.28-.39.01-.01.02-.03.03-.04.1-.12.21-.23.33-.34.96-.91 2.26-1.65 1.99-3.56-.24-1.74-1.61-3.21-3.35-3.47z"/>',info:'<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-.55 0-1-.45-1-1v-4c0-.55.45-1 1-1s1 .45 1 1v4c0 .55-.45 1-1 1zm1-8h-2V7h2v2z"/>',ios_share:'<path d="M18 8h-2c-.55 0-1 .45-1 1s.45 1 1 1h2v11H6V10h2c.55 0 1-.45 1-1s-.45-1-1-1H6c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z"/><path d="M12 16c.55 0 1-.45 1-1V5h1.79c.45 0 .67-.54.35-.85l-2.79-2.79c-.2-.2-.51-.2-.71 0L8.85 4.15a.5.5 0 0 0 .36.85H11v10c0 .55.45 1 1 1z"/>',keyboard_arrow_right:'<path d="M9.29 15.88 13.17 12 9.29 8.12a.996.996 0 1 1 1.41-1.41l4.59 4.59c.39.39.39 1.02 0 1.41L10.7 17.3a.996.996 0 0 1-1.41 0c-.38-.39-.39-1.03 0-1.42z"/>',keyboard_double_arrow_left:'<path d="M18.29 17.29a.996.996 0 0 0 0-1.41L14.42 12l3.88-3.88a.996.996 0 1 0-1.41-1.41L12.3 11.3a.996.996 0 0 0 0 1.41l4.59 4.59c.38.38 1.01.38 1.4-.01z"/><path d="M11.7 17.29a.996.996 0 0 0 0-1.41L7.83 12l3.88-3.88a.996.996 0 1 0-1.41-1.41L5.71 11.3a.996.996 0 0 0 0 1.41l4.59 4.59c.38.38 1.01.38 1.4-.01z"/>',keyboard_double_arrow_right:'<path d="M5.7 6.71a.996.996 0 0 0 0 1.41L9.58 12 5.7 15.88a.996.996 0 1 0 1.41 1.41l4.59-4.59a.996.996 0 0 0 0-1.41L7.12 6.71c-.39-.39-1.03-.39-1.42 0z"/><path d="M12.29 6.71a.996.996 0 0 0 0 1.41L16.17 12l-3.88 3.88a.996.996 0 1 0 1.41 1.41l4.59-4.59a.996.996 0 0 0 0-1.41L13.7 6.7c-.38-.38-1.02-.38-1.41.01z"/>',language:'<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 0 1 5.08 16zm2.95-8H5.08a7.987 7.987 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>',lock:'<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z"/>',open_in_new:'<path d="M18 19H6c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h5c.55 0 1-.45 1-1s-.45-1-1-1H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6c0-.55-.45-1-1-1s-1 .45-1 1v5c0 .55-.45 1-1 1zM14 4c0 .55.45 1 1 1h2.59l-9.13 9.13a.996.996 0 1 0 1.41 1.41L19 6.41V9c0 .55.45 1 1 1s1-.45 1-1V4c0-.55-.45-1-1-1h-5c-.55 0-1 .45-1 1z"/>',password:'<path d="M3 17h18c.55 0 1 .45 1 1s-.45 1-1 1H3c-.55 0-1-.45-1-1s.45-1 1-1zm-.5-4.43c.36.21.82.08 1.03-.28l.47-.82.48.83c.21.36.67.48 1.03.28.36-.21.48-.66.28-1.02l-.49-.84h.95c.41 0 .75-.34.75-.75s-.34-.75-.75-.75H5.3l.47-.82c.21-.36.09-.82-.27-1.03a.764.764 0 0 0-1.03.28L4 8.47l-.47-.82a.764.764 0 0 0-1.03-.28c-.36.21-.48.67-.27 1.03l.47.82h-.95c-.41 0-.75.34-.75.75s.34.75.75.75h.95l-.48.83c-.2.36-.08.82.28 1.02zm8 0c.36.21.82.08 1.03-.28l.47-.82.48.83c.21.36.67.48 1.03.28.36-.21.48-.66.28-1.02l-.48-.83h.95c.41 0 .75-.34.75-.75s-.34-.75-.75-.75h-.96l.47-.82a.76.76 0 0 0-.27-1.03.746.746 0 0 0-1.02.27l-.48.82-.47-.82a.742.742 0 0 0-1.02-.27c-.36.21-.48.67-.27 1.03l.47.82h-.96a.74.74 0 0 0-.75.74c0 .41.34.75.75.75h.95l-.48.83c-.2.36-.08.82.28 1.02zM23 9.97c0-.41-.34-.75-.75-.75h-.95l.47-.82a.76.76 0 0 0-.27-1.03.746.746 0 0 0-1.02.27l-.48.83-.47-.82a.742.742 0 0 0-1.02-.27c-.36.21-.48.67-.27 1.03l.47.82h-.95a.743.743 0 0 0-.76.74c0 .41.34.75.75.75h.95l-.48.83a.74.74 0 0 0 .28 1.02c.36.21.82.08 1.03-.28l.47-.82.48.83c.21.36.67.48 1.03.28.36-.21.48-.66.28-1.02l-.48-.83h.95c.4-.01.74-.35.74-.76z"/>',people_alt:'<path fill-rule="evenodd" d="M16.67 13.13C18.04 14.06 19 15.32 19 17v3h3c.55 0 1-.45 1-1v-2c0-2.18-3.57-3.47-6.33-3.87z"/><circle cx="9" cy="8" r="4" fill-rule="evenodd"/><path fill-rule="evenodd" d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4c-.47 0-.91.1-1.33.24a5.98 5.98 0 0 1 0 7.52c.42.14.86.24 1.33.24zm-6 1c-2.67 0-8 1.34-8 4v2c0 .55.45 1 1 1h14c.55 0 1-.45 1-1v-2c0-2.66-5.33-4-8-4z"/>',people_alt_outlined:'<path d="M16.67 13.13C18.04 14.06 19 15.32 19 17v3h4v-3c0-2.18-3.57-3.47-6.33-3.87zM15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4c-.47 0-.91.1-1.33.24a5.98 5.98 0 0 1 0 7.52c.42.14.86.24 1.33.24zm-6 0c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 7c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4zm6 5H3v-.99C3.2 16.29 6.3 15 9 15s5.8 1.29 6 2v1z"/>',person_add:'<path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V8c0-.55-.45-1-1-1s-1 .45-1 1v2H2c-.55 0-1 .45-1 1s.45 1 1 1h2v2c0 .55.45 1 1 1s1-.45 1-1v-2h2c.55 0 1-.45 1-1s-.45-1-1-1H6zm9 4c-2.67 0-8 1.34-8 4v1c0 .55.45 1 1 1h14c.55 0 1-.45 1-1v-1c0-2.66-5.33-4-8-4z"/>',power_settings_new:'<path d="M12 3c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1s1-.45 1-1V4c0-.55-.45-1-1-1zm5.14 2.86a.99.99 0 0 0-.01 1.39c1.13 1.2 1.83 2.8 1.87 4.57.09 3.83-3.08 7.13-6.91 7.17A6.981 6.981 0 0 1 5 12c0-1.84.71-3.51 1.87-4.76.37-.39.37-1-.01-1.38a.993.993 0 0 0-1.43.02A8.92 8.92 0 0 0 3 11.74c-.14 4.88 3.83 9.1 8.71 9.25 5.1.16 9.29-3.93 9.29-9 0-2.37-.92-4.51-2.42-6.11-.38-.41-1.04-.42-1.44-.02z"/>',power_settings_new_off:'<path d="M12 3C11.45 3 11 3.45 11 4L11 8.172L13 10.172L13 4C13 3.45 12.55 3 12 3ZM19.617 16.788C20.493 15.399 21 13.754 21 11.99C21 9.62 20.08 7.48 18.58 5.88C18.2 5.47 17.54 5.46 17.14 5.86A.99 .99 0 0 0 17.13 7.25C18.26 8.45 18.96 10.05 19 11.82C19.029 13.071 18.711 14.265 18.136 15.307ZM16.166 17.58C15.018 18.448 13.606 18.974 12.09 18.99A6.981 6.981 0 0 1 5 12C5 10.427 5.519 8.978 6.395 7.809L4.98 6.394A8.92 8.92 0 0 0 3 11.74C2.86 16.62 6.83 20.84 11.71 20.99C13.945 21.06 16.004 20.314 17.614 19.028ZM3.517 3.513A1 1 0 0 0 2.103 4.927L19.073 21.897A1 1 0 0 0 20.487 20.483Z"/>',power_settings_new_outlined:'<path d="M13 3h-2v10h2V3zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7A6.995 6.995 0 0 1 7.58 6.58L6.17 5.17A8.932 8.932 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83z"/>',push_pin:'<path fill-rule="evenodd" d="M19 12.87c0-.47-.34-.85-.8-.98A2.997 2.997 0 0 1 16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.38-.93 2.54-2.2 2.89-.46.13-.8.51-.8.98V13c0 .55.45 1 1 1h4.98l.02 7c0 .55.45 1 1 1s1-.45 1-1l-.02-7H18c.55 0 1-.45 1-1v-.13z"/>',receipt_long:'<path d="M14 9h-4c-.55 0-1-.45-1-1s.45-1 1-1h4c.55 0 1 .45 1 1s-.45 1-1 1zm0 3h-4c-.55 0-1-.45-1-1s.45-1 1-1h4c.55 0 1 .45 1 1s-.45 1-1 1z"/><path d="M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H4c-.55 0-1 .45-1 1v2c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM15 20H6c-.55 0-1-.45-1-1v-1h10v2zm4-1c0 .55-.45 1-1 1s-1-.45-1-1v-2c0-.55-.45-1-1-1H8V5h11v14z"/><circle cx="17" cy="8" r="1"/><circle cx="17" cy="11" r="1"/>',receipt_long_outlined:'<path d="M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM15 20H6c-.55 0-1-.45-1-1v-1h10v2zm4-1c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14z"/><path d="M9 7h6v2H9zm7 0h2v2h-2zm-7 3h6v2H9zm7 0h2v2h-2z"/>',refresh:'<path d="M17.65 6.35a7.95 7.95 0 0 0-6.48-2.31c-3.67.37-6.69 3.35-7.1 7.02C3.52 15.91 7.27 20 12 20a7.98 7.98 0 0 0 7.21-4.56c.32-.67-.16-1.44-.9-1.44-.37 0-.72.2-.88.53a5.994 5.994 0 0 1-6.8 3.31c-2.22-.49-4.01-2.3-4.48-4.52A6.002 6.002 0 0 1 12 6c1.66 0 3.14.69 4.22 1.78l-1.51 1.51c-.63.63-.19 1.71.7 1.71H19c.55 0 1-.45 1-1V6.41c0-.89-1.08-1.34-1.71-.71l-.64.65z"/>',remove:'<path d="M18 13H6c-.55 0-1-.45-1-1s.45-1 1-1h12c.55 0 1 .45 1 1s-.45 1-1 1z"/>',restart_alt:'<path d="M12 5V3.21c0-.45-.54-.67-.85-.35l-2.8 2.79c-.2.2-.2.51 0 .71l2.79 2.79c.32.31.86.09.86-.36V7c3.31 0 6 2.69 6 6 0 2.72-1.83 5.02-4.31 5.75-.42.12-.69.52-.69.95 0 .65.62 1.16 1.25.97A7.991 7.991 0 0 0 20 13c0-4.42-3.58-8-8-8zm-6 8c0-1.34.44-2.58 1.19-3.59.3-.4.26-.95-.09-1.31-.42-.42-1.14-.38-1.5.1a7.991 7.991 0 0 0 4.15 12.47c.63.19 1.25-.32 1.25-.97 0-.43-.27-.83-.69-.95C7.83 18.02 6 15.72 6 13z"/>',schedule:'<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-.22-13h-.06c-.4 0-.72.32-.72.72v4.72c0 .35.18.68.49.86l4.15 2.49c.34.2.78.1.98-.24a.71.71 0 0 0-.25-.99l-3.87-2.3V7.72c0-.4-.32-.72-.72-.72z"/>',send:'<path d="m3.4 20.4 17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"/>',settings:'<path d="M19.5 12c0-.23-.01-.45-.03-.68l1.86-1.41c.4-.3.51-.86.26-1.3l-1.87-3.23a.987.987 0 0 0-1.25-.42l-2.15.91c-.37-.26-.76-.49-1.17-.68l-.29-2.31c-.06-.5-.49-.88-.99-.88h-3.73c-.51 0-.94.38-1 .88l-.29 2.31c-.41.19-.8.42-1.17.68l-2.15-.91c-.46-.2-1-.02-1.25.42L2.41 8.62c-.25.44-.14.99.26 1.3l1.86 1.41a7.343 7.343 0 0 0 0 1.35l-1.86 1.41c-.4.3-.51.86-.26 1.3l1.87 3.23c.25.44.79.62 1.25.42l2.15-.91c.37.26.76.49 1.17.68l.29 2.31c.06.5.49.88.99.88h3.73c.5 0 .93-.38.99-.88l.29-2.31c.41-.19.8-.42 1.17-.68l2.15.91c.46.2 1 .02 1.25-.42l1.87-3.23c.25-.44.14-.99-.26-1.3l-1.86-1.41c.03-.23.04-.45.04-.68zm-7.46 3.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/>',sim_card:'<path d="M19.99 4c0-1.1-.89-2-1.99-2h-7.17c-.53 0-1.04.21-1.42.59L4.59 7.41C4.21 7.79 4 8.3 4 8.83V20c0 1.1.9 2 2 2h12.01c1.1 0 1.99-.9 1.99-2l-.01-16zM8 19c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm8 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-8-4c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1zm4 4c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1zm0-6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm4 2c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1z"/>',sms:'<path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 11H7V9h2v2zm4 0h-2V9h2v2zm4 0h-2V9h2v2z"/>',swap_horiz:'<path d="m6.14 11.86-2.78 2.79c-.19.2-.19.51 0 .71l2.78 2.79c.31.32.85.09.85-.35V16H13c.55 0 1-.45 1-1s-.45-1-1-1H6.99v-1.79c0-.45-.54-.67-.85-.35zm14.51-3.21-2.78-2.79c-.31-.32-.85-.09-.85.35V8H11c-.55 0-1 .45-1 1s.45 1 1 1h6.01v1.79c0 .45.54.67.85.35l2.78-2.79c.2-.19.2-.51.01-.7z"/>',sync:'<path d="M12 4V2.21c0-.45-.54-.67-.85-.35l-2.8 2.79c-.2.2-.2.51 0 .71l2.79 2.79c.32.31.86.09.86-.36V6c3.31 0 6 2.69 6 6 0 .79-.15 1.56-.44 2.25-.15.36-.04.77.23 1.04.51.51 1.37.33 1.64-.34.37-.91.57-1.91.57-2.95 0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-.79.15-1.56.44-2.25.15-.36.04-.77-.23-1.04-.51-.51-1.37-.33-1.64.34C4.2 9.96 4 10.96 4 12c0 4.42 3.58 8 8 8v1.79c0 .45.54.67.85.35l2.79-2.79c.2-.2.2-.51 0-.71l-2.79-2.79a.5.5 0 0 0-.85.36V18z"/>',toggle_on:'<path d="M17 7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h10c2.76 0 5-2.24 5-5s-2.24-5-5-5zm0 8c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>',undo:'<path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L3.71 8.71C3.08 8.08 2 8.52 2 9.41V15c0 .55.45 1 1 1h5.59c.89 0 1.34-1.08.71-1.71l-1.91-1.91c1.39-1.16 3.16-1.88 5.12-1.88 3.16 0 5.89 1.84 7.19 4.5.27.56.91.84 1.5.64.71-.23 1.07-1.04.75-1.72C20.23 10.42 16.65 8 12.5 8z"/>',warning_amber:'<path d="M12 5.99 19.53 19H4.47L12 5.99M2.74 18c-.77 1.33.19 3 1.73 3h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18zM11 11v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zm0 5h2v2h-2z"/>'};var ir=new Set(["help_outline","receipt_long","receipt_long_outlined","arrow_back","send","call_received","backspace","keyboard_arrow_right"]);function C({name:e,size:t=24,color:n,className:s="",label:r}){let o=["icon",ir.has(e)?"mirror":"",s].filter(Boolean).join(" ");return u`<svg
        class=${o}
        width=${t}
        height=${t}
        viewBox="0 0 24 24"
        style=${n?`color:${n}`:void 0}
        role=${r?"img":void 0}
        aria-label=${r}
        aria-hidden=${r?void 0:"true"}
        dangerouslySetInnerHTML=${{__html:cn[e]??""}}
    ></svg>`}function oe(e=1e3){let[t,n]=S(Date.now());return R(()=>{let s=()=>n(Date.now()),r=setInterval(s,e);return document.addEventListener("visibilitychange",s),()=>{clearInterval(r),document.removeEventListener("visibilitychange",s)}},[e]),t}function V({name:e,size:t=40}){return u`<img class="tile" src=${`img/tiles/${e}.svg`} width=${t} height=${t} alt="" />`}function Y({size:e=22,stroke:t=2.5,color:n="var(--primary)"}){let s=20-t;return u`<svg class="spinner" width=${e} height=${e} viewBox="0 0 40 40" style=${`color:${n}`} aria-hidden="true">
        <circle cx="20" cy="20" r=${s} stroke-width=${t*40/e} />
    </svg>`}function E({variant:e="filled",className:t="",icon:n,children:s,...r}){return u`<button type="button" class=${`btn btn--${e} ${t}`} ...${r}>
        ${n&&u`<${C} name=${n} size=${18} />`}
        ${s}
    </button>`}function T({icon:e,label:t,size:n=24,color:s,...r}){return u`<button type="button" class="icon-button" aria-label=${t} title=${t} style=${s?`color:${s}`:void 0} ...${r}>
        <${C} name=${e} size=${n} />
    </button>`}function N({label:e,value:t,onInput:n,placeholder:s,icon:r,error:o,ltr:a=!1,rounded:c=!1,type:d="text",inputMode:p,autoComplete:l="off",multiline:f=!1,autoFocus:_=!1,maxLength:m,onEnter:h}){let y=B(null);R(()=>{!_||!y.current||(y.current.focus(),y.current.select?.())},[]);let $=["field",c?"field--rounded":"",r?"field--with-icon":"",o?"field--error":"",t?"field--floating":"",e?"":"field--no-label"].join(" "),v={class:`field__input ${a?"ltr":""}`,value:t,placeholder:s??"",autocomplete:l,autocorrect:"off",autocapitalize:"off",spellcheck:!1,inputmode:p,maxLength:m,ref:y,dir:a?"ltr":"auto",onInput:g=>n(g.currentTarget.value),onKeyDown:h&&!f?g=>g.key==="Enter"&&h():void 0};return u`<label class=${$}>
        <div class="field__box">
            ${r&&u`<${C} name=${r} className="field__icon" />`}
            ${f?u`<textarea ...${v} rows="4"></textarea>`:u`<input type=${d} ...${v} />`}
            ${e&&u`<span class="field__label">${e}</span>`}
        </div>
        ${o&&u`<p class="field__support">${o}</p>`}
    </label>`}function un({checked:e,onChange:t,disabled:n=!1,label:s}){return u`<button
        type="button"
        role="switch"
        aria-checked=${e?"true":"false"}
        aria-label=${s}
        class=${`switch ${e?"switch--on":""}`}
        disabled=${n}
        onClick=${()=>t(!e)}
    ></button>`}function dn({checked:e}){return u`<span class=${`radio ${e?"radio--on":""}`} aria-hidden="true"></span>`}function K({title:e,icon:t,onDismiss:n,actions:s,children:r,centerTitle:o=!1}){let a=B(null);return fn(n),pn(a),u`<div class="scrim" onClick=${c=>c.target===c.currentTarget&&n?.()}>
        <div class="dialog" ref=${a} tabindex="-1" role="dialog" aria-modal="true" aria-label=${e}>
            ${t&&u`<div class="dialog__icon"><${C} name=${t} /></div>`}
            ${e&&u`<h2 class=${`dialog__title ${o||t?"dialog__title--center":""}`}>${e}</h2>`}
            <div class="dialog__body">${r}</div>
            ${s&&u`<div class="dialog__actions">${s}</div>`}
        </div>
    </div>`}function _n({onDismiss:e,children:t,label:n}){let s=B(null);return fn(e),pn(s),u`<div class="scrim sheet-scrim" onClick=${r=>r.target===r.currentTarget&&e()}>
        <div class="sheet" ref=${s} tabindex="-1" role="dialog" aria-modal="true" aria-label=${n}>
            <div class="sheet__handle"></div>
            <div class="sheet__body">${t}</div>
        </div>
    </div>`}var ar='button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function pn(e){R(()=>{let t=e.current,n=document.activeElement;t&&!t.contains(document.activeElement)&&t.focus({preventScroll:!0});let s=r=>{if(r.key!=="Tab"||!t)return;let o=[...t.querySelectorAll(ar)];if(o.length===0){r.preventDefault();return}let a=o[0],c=o[o.length-1];r.shiftKey&&(document.activeElement===a||document.activeElement===t)?(r.preventDefault(),c.focus()):!r.shiftKey&&document.activeElement===c&&(r.preventDefault(),a.focus())};return document.addEventListener("keydown",s),()=>{document.removeEventListener("keydown",s),n?.focus&&document.contains(n)&&n.focus({preventScroll:!0})}},[])}function fn(e){R(()=>{if(!e)return;let t=n=>n.key==="Escape"&&e();return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[e])}function at({store:e,low:t=!1}){let[n,s]=S([]);R(()=>e.onMessage(o=>s(a=>[...a,{...o,id:Math.random()}])),[e]);let r=n[0];return R(()=>{if(!r)return;let o=setTimeout(()=>s(a=>a.slice(1)),r.action?8e3:4e3);return()=>clearTimeout(o)},[r]),r?u`<div class=${`snackbar-host ${t?"snackbar-host--low":""}`} role="status" aria-live="polite">
        <div class="snackbar">
            <span class="snackbar__text">${r.text}</span>
            ${r.action&&u`<button
                type="button"
                class="snackbar__action"
                onClick=${()=>{r.action.run(),s(o=>o.slice(1))}}
            >
                ${r.action.label}
            </button>`}
        </div>
    </div>`:null}function fe(){let e=navigator.userAgent||"";return/iPhone|iPad|iPod/.test(e)||e.includes("Macintosh")&&navigator.maxTouchPoints>1}function De(){return window.matchMedia?.("(display-mode: standalone)").matches===!0||navigator.standalone===!0}function hn(e,t){let n=fe()?"&":"?";return`sms:${e}${n}body=${encodeURIComponent(t)}`}function mn(e){let t=new CustomEvent("parla:sms",{cancelable:!0,detail:{uri:e}});window.dispatchEvent(t)&&(window.location.href=e)}async function $n(){try{return navigator.clipboard?.readText?await navigator.clipboard.readText():null}catch{return null}}async function Oe(e){try{return await navigator.clipboard.writeText(e),!0}catch{return!1}}function vn(e=20){try{navigator.vibrate?.(e)}catch{}}var lt=72,lr=8,cr=.82;function gn({onLabel:e,offLabel:t,onSubLabel:n,a11yLabel:s,enabled:r,pendingSide:o,showCenterSpinner:a,onTurnOn:c,onTurnOff:d}){let p=B(null),l=B(null),f=B(null),_=B(o),[m,h]=S(320),[y,$]=S(0),[v,g]=S(null),[k,b]=S(!1);_.current=o,rn(()=>{let L=()=>p.current&&h(p.current.clientWidth);return L(),window.addEventListener("resize",L),()=>window.removeEventListener("resize",L)},[]);let x=Math.max(1,(m-lt)/2-lr),z=x*cr;R(()=>{l.current||$(o==="ON"?x:o==="OFF"?-x:0)},[o,x]);let Se=L=>{if(l.current=null,f.current=null,g(null),b(!1),L==="ON")$(x),c();else if(L==="OFF")$(-x),d();else{$(0);return}setTimeout(()=>{!_.current&&!l.current&&$(0)},1500)},Ws=L=>{!r||L.button>0||(L.currentTarget.setPointerCapture?.(L.pointerId),l.current={startX:L.clientX,startOffset:y,pointerId:L.pointerId},b(!0))},Gs=L=>{let ee=l.current;if(!ee||ee.pointerId!==L.pointerId)return;let tt=Math.max(-x,Math.min(x,ee.startOffset+L.clientX-ee.startX));$(tt);let ke=tt>=z?"ON":tt<=-z?"OFF":null;ke&&ke!==f.current&&vn(25),f.current=ke,g(ke)},Qs=L=>{let ee=l.current;!ee||ee.pointerId!==L.pointerId||Se(f.current)},xt=()=>{l.current&&Se(null)},ne=Math.min(1,Math.abs(y)/x),Rt=y>0,Zs=r||o!==null||a,et=m/2,Mt=et+y,Lt=Math.min(et,Mt)-lt/2,Xs=Math.max(et,Mt)+lt/2,Js=Rt?`rgba(18, 184, 134, ${.1+.22*ne})`:`rgba(75, 75, 94, ${.1+.22*ne})`,de;return o!==null||a?de=u`<${Y} size=${28} stroke=${3} color="var(--warn-deep)" />`:v==="ON"||Rt&&ne>.05?de=u`<${C} name="keyboard_double_arrow_right" color="var(--on-deep)" />`:ne>.05?de=u`<${C} name="keyboard_double_arrow_left" color="var(--off)" />`:de=u`<${C} name="swap_horiz" />`,u`<div
        ref=${p}
        class=${`swipe ${Zs?"":"swipe--disabled"}`}
        role="group"
        aria-label=${s}
    >
        ${ne>.02&&u`<div class="swipe__trail" style=${`left:${Lt}px;width:${Xs-Lt}px;background:${Js}`}></div>`}
        <div class=${`swipe__end swipe__end--off ${v==="OFF"||o==="OFF"?"swipe__end--hot":""}`}>
            <${C} name="power_settings_new_off" size=${22} />
            <span class="swipe__label">${t}</span>
        </div>
        <div class=${`swipe__end swipe__end--on ${v==="ON"||o==="ON"?"swipe__end--hot":""}`}>
            <${C} name="power_settings_new" size=${22} />
            <span class="swipe__label">${e}</span>
            ${n&&u`<span class="swipe__sublabel">${n}</span>`}
        </div>
        ${r&&o===null&&!a&&ne<.05&&u`<div class="swipe__chevrons" aria-hidden="true">
            <${C} name="keyboard_double_arrow_left" />
            <${C} name="keyboard_double_arrow_right" />
        </div>`}
        <div
            class=${`swipe__knob ${k?"":"swipe__knob--animate"}`}
            style=${`transform:translateX(${y}px)`}
            onPointerDown=${Ws}
            onPointerMove=${Gs}
            onPointerUp=${Qs}
            onPointerCancel=${xt}
            onLostPointerCapture=${xt}
        >
            ${de}
        </div>
        ${r&&u`<button type="button" class="sr-only" onClick=${c}>${e}</button>
            <button type="button" class="sr-only" onClick=${d}>${t}</button>`}
    </div>`}function yn(e){if(e.length<2)return!1;let t=new Set;for(let s=1;s<e.length;s+=1)t.add(e.charCodeAt(s)-e.charCodeAt(s-1));if(t.size!==1)return!1;let[n]=t;return n===0||n===1||n===-1}function bn(e){if(e<5)return 0;let t=Math.min(e-5,16);return Math.min(3e4*2**t,18e5)}function Sn(e){return Math.max(5-e,0)}function ur(e){return e>=3e4}function kn(e,t,n){return ur(e)&&t>n}function En(){return!!globalThis.crypto?.subtle&&globalThis.isSecureContext!==!1}function wn(e){let t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function Cn(e){try{let t=atob(e);return Uint8Array.from(t,n=>n.charCodeAt(0))}catch{return null}}async function An(e,t,n){let s=await crypto.subtle.importKey("raw",new TextEncoder().encode(e),"PBKDF2",!1,["deriveBits"]),r=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:t,iterations:n},s,256);return new Uint8Array(r)}async function xn(e,t=6e4){let n=crypto.getRandomValues(new Uint8Array(16));return{salt:wn(n),hash:wn(await An(e,n,t)),iterations:t}}async function Rn(e,t){if(!t||!(t.iterations>0))return!1;let n=Cn(t.salt),s=Cn(t.hash);if(!n?.length||!s?.length)return!1;let r=await An(e,n,t.iterations);if(r.length!==s.length)return!1;let o=0;for(let a=0;a<r.length;a+=1)o|=r[a]^s[a];return o===0}var he=Object.freeze(["RELAY_1","RELAY_2"]);function Mn(e){return e==="RELAY_1"?1:2}function Q(e){return e==="RELAY_1"?"REL1":"REL2"}function Ln(e){switch(e){case"REL1":return["RELAY_1"];case"REL2":return["RELAY_2"];case"RELX":return["RELAY_1","RELAY_2"];default:throw new Error(`Unknown relay target ${e}`)}}var A=Object.freeze({LATCH:"LATCH",PULSE:"PULSE"}),F=Object.freeze({STATUS:"STATUS",NETWORK:"NETWORK",CLOCK:"CLOCK",DATE:"DATE",REBOOT:"REBOOT"}),I=Object.freeze({USER:"USER",ADMIN:"ADMIN"}),Ne=Object.freeze(["MCI","IRANCELL","RIGHTEL","SHATEL"]),me=Object.freeze({MCI:{balanceSupported:!0,website:"https://my.mci.ir/"},IRANCELL:{balanceSupported:!0,website:"https://my.irancell.ir/"},RIGHTEL:{balanceSupported:!0,website:"https://my.rightel.ir/"},SHATEL:{balanceSupported:!1,website:null}});function U(e,t={}){return{id:e,isActive:!1,mode:A.LATCH,pulseSeconds:5,isPending:!1,pendingSinceMs:null,lastReplyAtMs:null,lastReplyError:null,modeSavedAtMs:null,...t}}function Ie(){return{RELAY_1:U("RELAY_1"),RELAY_2:U("RELAY_2")}}function Pe(){return{storage:null,statusRelay1On:null,statusRelay2On:null,statusAtMs:null,network:null,rssi:null,networkAtMs:null,clock:null,clockAtMs:null,date:null,dateAtMs:null,pending:null,pendingSinceMs:null,lastError:null,lastErrorQuery:null,lastErrorAtMs:null}}function Tn(){return{devicePhoneNumber:"",securityPin:"",relay1CustomName:"",relay2CustomName:"",relay1Mode:null,relay1PulseSeconds:0,relay2Mode:null,relay2PulseSeconds:0,setupCompleted:!1,appRole:I.USER,operator:null}}function Dn(e,t){return t==="RELAY_1"?e.relay1Mode:e.relay2Mode}function On(e,t){return t==="RELAY_1"?e.relay1PulseSeconds:e.relay2PulseSeconds}function ae(e,t,n){let s=t==="RELAY_1"?e.relay1CustomName:e.relay2CustomName;return s&&s.trim()?s:n}var M=Object.freeze({turnOn:e=>({type:"TurnOn",target:e}),turnOff:e=>({type:"TurnOff",target:e}),queryStatus:(e="RELX")=>({type:"QueryStatus",target:e}),configureLatch:e=>({type:"ConfigureLatch",target:e}),configurePulse:(e,t)=>({type:"ConfigurePulse",target:e,seconds:t}),setDeviceClock(e,t,n){if(!ie(e,0,23))throw new RangeError("Hour must be 00..23");if(!ie(t,0,59))throw new RangeError("Minute must be 00..59");if(!ie(n,0,59))throw new RangeError("Second must be 00..59");return{type:"SetDeviceClock",hour:e,minute:t,second:n}},queryDeviceClock:()=>({type:"QueryDeviceClock"}),setDeviceDate(e,t,n){let s=e>=2e3?e-2e3:e;if(!ie(s,0,99))throw new RangeError("Year must be 0..99 or 2000..2099");if(!ie(t,1,12))throw new RangeError("Month must be 01..12");let r=2e3+s,a=[31,r%4===0&&r%100!==0||r%400===0?29:28,31,30,31,30,31,31,30,31,30,31][t-1];if(!ie(n,1,a))throw new RangeError(`Day must be valid for ${r}-${t}`);return{type:"SetDeviceDate",year:e,month:t,day:n,twoDigitYear:s}},queryDeviceDate:()=>({type:"QueryDeviceDate"}),queryAntennaStatus:()=>({type:"QueryAntennaStatus"}),queryDeviceStatus:()=>({type:"QueryDeviceStatus"}),deviceReboot:(e=null)=>({type:"DeviceReboot",pin:e}),deviceFactoryReset:(e=null)=>({type:"DeviceFactoryReset",pin:e}),armOtp:()=>({type:"ArmOtp"}),addUser:e=>({type:"AddUser",phone:ct(e)}),removeUser:e=>({type:"RemoveUser",phone:ct(e)}),listUsers:()=>({type:"ListUsers"}),clearUsers:()=>({type:"ClearUsers"}),setSecondAdmin:e=>({type:"SetSecondAdmin",phone:ct(e)}),changePin:(e,t)=>({type:"ChangePin",currentPin:e,newPin:t})});function ie(e,t,n){return Number.isInteger(e)&&e>=t&&e<=n}function ct(e){if(typeof e!="string"||e.trim()==="")throw new RangeError("Phone number cannot be blank");return e}var dr=/^\+989\d{9}$/;function Nn(e){let t=e.charCodeAt(0);return t>=48&&t<=57?e:t>=1776&&t<=1785?String.fromCharCode(48+t-1776):t>=1632&&t<=1641?String.fromCharCode(48+t-1632):null}function P(e){let t="";for(let s of String(e??"")){let r=Nn(s);r!==null?t+=r:s==="+"&&(t+=s)}let n;return t.startsWith("+98")?n=t:t.startsWith("0098")?n="+"+t.slice(2):t.startsWith("98")&&t.length===12?n="+"+t:t.startsWith("09")?n="+98"+t.slice(1):t.startsWith("9")&&t.length===10?n="+98"+t:n=t,dr.test(n)?n:null}function D(e,t=!1){let n="";for(let r of String(e??"").trim()){let o=Nn(r);if(o===null)return null;n+=o}return(t?n.length<=4:n.length===4)?n:null}function In(e,t){let n=P(e),s=P(t);if(n!==null&&s!==null)return n===s;let r=String(e??"").replace(/\D/g,""),o=String(t??"").replace(/\D/g,"");if(!r||!o)return!1;if(r===o)return!0;let a=10;return r.length>=a&&o.length>=a?r.slice(-a)===o.slice(-a):Math.min(r.length,o.length)>=7&&(r.endsWith(o)||o.endsWith(r))}var _r=4,pr="؜‎‏‪‫‬‭‮⁦⁧⁨⁩",fr=new RegExp("^\\p{Zs}$","u"),Z=class extends Error{constructor(t,n){super(n),this.name="EncoderRejection",this.kind=t}},H=e=>String(e).padStart(2,"0");function _t(e,t){switch(e.type){case"TurnOn":return`CMD ${e.target} ON`;case"TurnOff":return`CMD ${e.target} OFF`;case"QueryStatus":return`CMD ${e.target} STATUS`;case"ConfigureLatch":return`SET ${e.target} LCH`;case"ConfigurePulse":return`SET ${e.target} PLS ${ze(e.seconds)}S`;case"SetDeviceClock":return`DEV CLK ${H(e.hour)} ${H(e.minute)} ${H(e.second)}`;case"QueryDeviceClock":return"DEV CLK STATUS";case"SetDeviceDate":return`DEV DAT ${H(e.twoDigitYear)} ${H(e.month)} ${H(e.day)}`;case"QueryDeviceDate":return"DEV DAT STATUS";case"QueryAntennaStatus":return"DEV ANT STATUS";case"QueryDeviceStatus":return"DEV STATUS";case"DeviceReboot":return`DEV REB ${Pn(e.pin??t.securityPin)}`;case"DeviceFactoryReset":return dt("SMS factory reset");case"ArmOtp":return"DEV OTP";case"AddUser":return`SET USR ADD ${ut(e.phone)}`;case"RemoveUser":return`SET USR DEL ${ut(e.phone)}`;case"ListUsers":return"SET USR LIST";case"ClearUsers":return dt("Clearing all users");case"SetSecondAdmin":{let n=ut(e.phone),s=Pn(t.securityPin);return`SET ADM2 ${n} PIN=${s}`}case"ChangePin":return dt("Changing the PIN");default:throw new Error(`Unknown command ${e.type}`)}}function zn(e){switch(e.type){case"TurnOn":return`CMD ${e.target} ON`;case"TurnOff":return`CMD ${e.target} OFF`;case"QueryStatus":return`CMD ${e.target} STATUS`;case"ConfigurePulse":return`SET ${e.target} PLS ${ze(e.seconds)}S`;case"ConfigureLatch":return`SET ${e.target} LCH`;case"SetDeviceClock":return`DEV CLK ${H(e.hour)} ${H(e.minute)} ${H(e.second)}`;case"QueryDeviceClock":return"DEV CLK STATUS";case"SetDeviceDate":return`DEV DAT ${H(e.twoDigitYear)} ${H(e.month)} ${H(e.day)}`;case"QueryDeviceDate":return"DEV DAT STATUS";case"QueryAntennaStatus":return"DEV ANT STATUS";case"QueryDeviceStatus":return"DEV STATUS";case"DeviceReboot":return"DEV REB";case"DeviceFactoryReset":return"DEV RST";case"ArmOtp":return"DEV OTP";case"AddUser":return`SET USR ADD ${e.phone.trim()}`;case"RemoveUser":return`SET USR DEL ${e.phone.trim()}`;case"ListUsers":return"SET USR LIST";case"ClearUsers":return"Clear Users";case"SetSecondAdmin":return`SET ADM2 ${e.phone.trim()}`;case"ChangePin":return"Change PIN";default:return e.type}}function ze(e){return Math.min(60,Math.max(1,Math.trunc(e)))}function Pn(e){let t=String(e??"").trim();if(t.length!==_r||!/^[0-9]+$/.test(t))throw new Z("argument","The admin PIN must be exactly four digits (0-9)");return t}function ut(e){let t=String(e??""),n=[...t].every(hr)?P(t):null;if(n===null)throw new Z("argument","The phone number must be an Iranian mobile number");return n}function hr(e){let t=e.charCodeAt(0);return t>=48&&t<=57||t>=1776&&t<=1785||t>=1632&&t<=1641||e==="+"||e===" "||e==="-"||e==="("||e===")"||fr.test(e)?!0:pr.includes(e)}function dt(e){throw new Z("unsupported",`${e} is not supported by this controller firmware`)}var W=12e4;function ft(e){switch(e.type){case"TurnOn":return{kind:"actuation",target:e.target,action:"ON"};case"TurnOff":return{kind:"actuation",target:e.target,action:"OFF"};case"QueryStatus":return{kind:"actuation",target:e.target,action:"STATUS"};case"ConfigureLatch":return{kind:"mode",target:e.target,mode:A.LATCH,pulseSeconds:0};case"ConfigurePulse":return{kind:"mode",target:e.target,mode:A.PULSE,pulseSeconds:ze(e.seconds)};case"QueryDeviceStatus":return{kind:"device",query:F.STATUS};case"QueryAntennaStatus":return{kind:"device",query:F.NETWORK};case"QueryDeviceClock":case"SetDeviceClock":return{kind:"device",query:F.CLOCK};case"QueryDeviceDate":case"SetDeviceDate":return{kind:"device",query:F.DATE};case"DeviceReboot":return{kind:"device",query:F.REBOOT};case"AddUser":return{kind:"other",confirmation:"USER_ADDED"};case"RemoveUser":return{kind:"other",confirmation:"USER_DELETED"};case"ListUsers":return{kind:"other",confirmation:"USER_LIST"};case"SetSecondAdmin":return{kind:"other",confirmation:"SECOND_ADMIN_SET"};case"ArmOtp":return{kind:"other",confirmation:"OTP_ARMED"};default:return null}}function j(e){switch(e.kind){case"actuation":return`A:${e.target}:${e.action}`;case"mode":return`M:${e.target}:${e.mode}:${e.pulseSeconds}`;case"device":return`D:${e.query}`;default:return`O:${e.confirmation}`}}function X(e){return e.kind==="actuation"||e.kind==="mode"?Ln(e.target):[]}var Ue=Object.freeze({settled:[],releasedRelays:[],releasesDevice:!1,rejection:null}),J=class e{constructor(){this.outstanding=[],this.relayClaims={RELAY_1:[],RELAY_2:[]},this.deviceClaims=[],this.nextId=1}track(t,n){let s=ft(t);if(!s)return null;let r={id:this.nextId++,expectation:s,sinceMs:n,timedOut:!1};this.outstanding.push(r);for(let o of this.claimsOf(s))o.push(r);return this.expire(n),r}expire(t){for(let n of this.outstanding)t-n.sinceMs>=W&&(n.timedOut=!0);for(let n of this.markers()){let s=n[n.length-1];s&&te(n,r=>r.timedOut&&r!==s)}te(this.outstanding,n=>n.timedOut&&!this.holdsAMarker(n))}withdraw(t){te(this.outstanding,n=>n===t);for(let n of this.claimsOf(t.expectation))te(n,s=>s===t)}onReply(t,n=!1){let s=mr(t),r,o=null;if(s.kind==="unrelated")return Ue;if(s.kind==="error"){if(n)return te(this.outstanding,f=>j(f.expectation)==="O:OTP_ARMED"),Ue;let l=this.inWindow();if(l.length!==1)return Ue;r=l,o=s.code}else{let l=this.awaited().filter(h=>yr(h,s)),f=new Set(this.inWindow().map(j)),_=l.filter(h=>f.has(j(h)));_.length===0&&(_=l);let m=_.filter(h=>h.kind==="actuation"&&h.action==="STATUS");if(r=m.length>0?m:_,r.length===0)return Ue}let a=new Set(r.map(j)),c=this.outstanding.filter(l=>a.has(j(l.expectation)));te(this.outstanding,l=>c.includes(l));let d=he.filter(l=>pt(this.relayClaims[l],c)),p=pt(this.deviceClaims,c);for(let l of this.markers())pt(l,c)?l.length=0:te(l,f=>c.includes(f));return{settled:r,releasedRelays:d,releasesDevice:p,rejection:o}}isAwaiting(t){return this.relayClaims[t].length>0}isAwaitingDevice(){return this.deviceClaims.length>0}pendingSince(t){let n=this.relayClaims[t];return n.length>0?n[n.length-1].sinceMs:null}pendingDevice(){let t=this.deviceClaims[this.deviceClaims.length-1];return!t||t.expectation.kind!=="device"?null:{query:t.expectation.query,sinceMs:t.sinceMs}}awaited(){return Un(this.outstanding.map(t=>t.expectation))}inWindow(){return Un(this.outstanding.filter(t=>!t.timedOut).map(t=>t.expectation))}requestById(t){return this.allRequests().find(n=>n.id===t)??null}markers(){return[this.relayClaims.RELAY_1,this.relayClaims.RELAY_2,this.deviceClaims]}holdsAMarker(t){return this.markers().some(n=>n[n.length-1]===t)}claimsOf(t){return t.kind==="device"?[this.deviceClaims]:X(t).map(n=>this.relayClaims[n])}allRequests(){let t=[...this.outstanding];for(let n of this.markers())for(let s of n)t.includes(s)||t.push(s);return t}toJSON(){let t=n=>n.map(s=>s.id);return{nextId:this.nextId,requests:this.allRequests().map(n=>({...n})),outstanding:t(this.outstanding),relayClaims:{RELAY_1:t(this.relayClaims.RELAY_1),RELAY_2:t(this.relayClaims.RELAY_2)},deviceClaims:t(this.deviceClaims)}}static fromJSON(t){let n=new e;if(!t||!Array.isArray(t.requests))return n;let s=new Map(t.requests.map(o=>[o.id,{...o}])),r=o=>Array.isArray(o)?o.map(a=>s.get(a)).filter(Boolean):[];return n.nextId=Number.isInteger(t.nextId)?t.nextId:t.requests.length+1,n.outstanding=r(t.outstanding),n.relayClaims={RELAY_1:r(t.relayClaims?.RELAY_1),RELAY_2:r(t.relayClaims?.RELAY_2)},n.deviceClaims=r(t.deviceClaims),n}};function te(e,t){for(let n=e.length-1;n>=0;n-=1)t(e[n])&&e.splice(n,1)}function pt(e,t){return e.length>0&&t.includes(e[e.length-1])}function Un(e){let t=new Map;for(let n of e){let s=j(n);t.has(s)||t.set(s,n)}return[...t.values()]}var qn=/[ \t\n\u000B\u000C\r]+/;function mr(e){let t=e.split(qn).filter(n=>n!=="").map(n=>n.toUpperCase());switch(t[0]){case"OK":return $r(t)??vr(t);case"ERR":return gr(t);default:return{kind:"unrelated"}}}function $r(e){let t=new Map,n=new Map,s=1;for(;s<e.length;){let r=e[s++],o;if(r.startsWith("REL1="))o="RELAY_1";else if(r.startsWith("REL2="))o="RELAY_2";else return null;if(t.has(o)||n.has(o))return null;switch(r.slice(5)){case"ON":t.set(o,"ON");break;case"OFF":t.set(o,"OFF");break;case"LCH":n.set(o,{mode:A.LATCH,pulseSeconds:0});break;case"PULSE":if(Hn(e[s++])===null)return null;t.set(o,"PULSE");break;case"PLS":{let a=Hn(e[s++]);if(a===null)return null;n.set(o,{mode:A.PULSE,pulseSeconds:a});break}default:return null}}return t.size>0&&n.size===0?{kind:"states",values:t}:n.size>0&&t.size===0?{kind:"modes",values:n}:null}function Hn(e){if(e===void 0||e.length<2||!e.endsWith("S"))return null;let t=e.slice(0,-1);if(t.length>2||!/^[0-9]+$/.test(t))return null;let n=Number.parseInt(t,10);return n>=1&&n<=60?n:null}function vr(e){let t=e[1];if(t===void 0)return{kind:"unrelated"};let n=(s,r)=>s.length>r.length&&s.startsWith(r);return n(t,"STORE=")?{kind:"device",query:F.STATUS}:n(t,"NET=")?{kind:"device",query:F.NETWORK}:n(t,"CLK=")?{kind:"device",query:F.CLOCK}:n(t,"DAT=")?{kind:"device",query:F.DATE}:t==="REB=ACCEPTED"?{kind:"device",query:F.REBOOT}:t==="USR=ADDED"?{kind:"other",confirmation:"USER_ADDED"}:t==="USR=DELETED"?{kind:"other",confirmation:"USER_DELETED"}:t==="USR"&&e[2]!==void 0&&n(e[2],"P=")?{kind:"other",confirmation:"USER_LIST"}:t==="ADM2=SET"?{kind:"other",confirmation:"SECOND_ADMIN_SET"}:t==="OTP=ARMED"?{kind:"other",confirmation:"OTP_ARMED"}:{kind:"unrelated"}}function gr(e){let t=e[1];return e.length===2&&t!==void 0&&/^[A-Z_]+$/.test(t)?{kind:"error",code:t}:{kind:"unrelated"}}function Fn(e,t){return e.size===t.length&&t.every(n=>e.has(n))}function yr(e,t){switch(e.kind){case"actuation":return t.kind==="states"&&Fn(t.values,X(e))&&[...t.values.values()].every(n=>e.action==="ON"?n==="ON"||n==="PULSE":e.action==="OFF"?n==="OFF":n==="ON"||n==="OFF");case"mode":return t.kind==="modes"&&Fn(t.values,X(e))&&[...t.values.values()].every(n=>n.mode===e.mode&&n.pulseSeconds===e.pulseSeconds);case"device":return t.kind==="device"&&t.query===e.query;default:return t.kind==="other"&&t.confirmation===e.confirmation}}function Vn(e){let t=e.trim().split(qn)[0]?.toUpperCase();return t==="OK"||t==="ERR"||t==="OTP"}var mt="parla.web.state.v1",$t="parla.web.lock.v1",Fe=500;function Yn(e=Date.now()){return{settings:Tn(),relayStates:Ie(),deviceInfo:Pe(),users:[],matcher:new J,logs:[],nextLogId:1,historySeenAtMs:e,handoff:null,sequence:null,tab:"control",installHintDismissed:!1}}function br(e){let{handoff:t}=e;return JSON.stringify({...e,matcher:e.matcher.toJSON(),handoff:t?{...t,body:void 0}:null})}function ht(e,t){return t===null?e===null||["string","number","boolean"].includes(typeof e)?e:null:typeof t=="number"?Number.isFinite(e)?e:t:typeof e==typeof t?e:t}function He(e,t){let n={...e};if(!t||typeof t!="object")return n;for(let s of Object.keys(e))s in t&&(n[s]=ht(t[s],e[s]));return n}function $e(e,t,n){return t.includes(e)?e:n}function Sr(e,t){let n=Yn(t),s;try{s=JSON.parse(e)}catch{return n}if(!s||typeof s!="object")return n;let r=He(n.settings,s.settings);r.relay1Mode=$e(r.relay1Mode,[null,"LATCH","PULSE"],null),r.relay2Mode=$e(r.relay2Mode,[null,"LATCH","PULSE"],null),r.appRole=$e(r.appRole,["USER","ADMIN"],"USER"),r.operator=$e(r.operator,[null,...Ne],null);let o=Array.isArray(s.logs)?s.logs.filter(c=>c&&Number.isFinite(c.id)&&Number.isFinite(c.timestamp)&&typeof c.isOutgoing=="boolean"&&typeof c.rawText=="string"&&typeof c.summary=="string"):[],a=Array.isArray(s.users)?s.users.filter(c=>c&&typeof c.phone=="string"&&typeof c.role=="string"):[];return{...n,settings:r,relayStates:{RELAY_1:He(n.relayStates.RELAY_1,s.relayStates?.RELAY_1),RELAY_2:He(n.relayStates.RELAY_2,s.relayStates?.RELAY_2)},deviceInfo:He(n.deviceInfo,s.deviceInfo),users:a,matcher:kr(s.matcher),logs:o,nextLogId:Math.max(ht(s.nextLogId,1),...o.map(c=>c.id+1)),historySeenAtMs:ht(s.historySeenAtMs,t),handoff:s.handoff&&typeof s.handoff=="object"&&Number.isFinite(s.handoff.atMs)?s.handoff:null,sequence:s.sequence&&typeof s.sequence=="object"&&Number.isFinite(s.sequence.stepStartedAtMs)?s.sequence:null,tab:$e(s.tab,["control","device","admin","history"],"control"),installHintDismissed:s.installHintDismissed===!0}}function kr(e){try{return J.fromJSON(e)}catch{return new J}}function Bn(e=globalThis.localStorage,t=Date.now()){let n=e?.getItem(mt);return n?Sr(n,t):Yn(t)}function wr(e,t=globalThis.localStorage){try{t?.setItem(mt,br(e))}catch{}}function Kn(e=globalThis.localStorage){try{return{verifier:null,failedAttempts:0,pausedUntilMs:0,...JSON.parse(e?.getItem($t)??"null")}}catch{return{verifier:null,failedAttempts:0,pausedUntilMs:0}}}function jn(e,t=globalThis.localStorage){try{t?.setItem($t,JSON.stringify(e))}catch{}}function qe(e=globalThis.localStorage){e?.removeItem(mt),e?.removeItem($t)}function Wn(e,{persist:t=wr}={}){let n=e,s=new Set,r=new Set;return{get:()=>n,update(o){let a=o(n);if(!(a===n||a===void 0)){n=a,t?.(n);for(let c of s)c(n)}},subscribe(o){return s.add(o),()=>s.delete(o)},emit(o){for(let a of r)a(o)},onMessage(o){return r.add(o),()=>r.delete(o)}}}var Gn={app_name:"پارلا کنترل",nav_control:"کنترل",nav_device:"دستگاه",nav_admin:"کاربران",nav_history:"گزارش",controller_phone:"شماره کنترلر",phone_not_configured:"شماره سیم‌کارت کنترلر تنظیم نشده است! برای تنظیم لمس کنید.",settings_title:"تنظیمات",security_pin:"رمز امنیتی پین (اختیاری)",pin_hint:"رمز ۴ رقمی",save:"ذخیره",cancel:"انصراف",relay_1:"رله ۱",relay_2:"رله ۲",whitelist_title:"کاربران مجاز (لیست سفید)",add_user:"افزودن کاربر",remove_user:"حذف",list_users:"لیست کاربران",phone_number_hint:"شماره همراه (مثلاً 09121234567)",second_admin_title:"مدیر دوم",set_second_admin:"ثبت مدیر دوم",history_title:"گزارش و تاریخچه پیام‌ها",clear_history:"پاک کردن تاریخچه",no_history:"هنوز پیامی ثبت نشده است.",outgoing_sms:"پیامک ارسالی",incoming_sms:"پیامک دریافتی",rename_relay:"تغییر نام رله",relay_name_hint:"نام دلخواه رله را وارد کنید",reset_default_name:"پیش‌فرض",device_reboot_confirm_title:"تایید راه‌اندازی مجدد",device_reboot_confirm_msg:"آیا از راه‌اندازی مجدد (ریبوت) دستگاه اطمینان دارید؟ تنظیمات ذخیره‌شده حفظ خواهند شد.",help_title:"راهنما",action_on:"روشن",action_off:"خاموش",pulse_seconds_short:"%1$d ثانیه",mode_chip_pulse:"پالس %1$d ثانیه",mode_chip_latch:"ماندگار",mode_chip_unknown:"حالت نامشخص",swipe_hint:"برای روشن به راست بکشید، برای خاموش به چپ",swipe_a11y:"%1$s: برای روشن به راست و برای خاموش به چپ بکشید",fb_waiting:"در انتظار پاسخ کنترلر، %1$d ثانیه",fb_no_reply:"پاسخی نیامد. پیش از تکرار، وضعیت را بررسی کنید.",fb_rejected:"کنترلر رد کرد: %1$s",fb_confirmed_on:"کنترلر تأیید کرد: روشن، ساعت %1$s",fb_confirmed_on_pulse:"کنترلر تأیید کرد: روشن شد (%1$d ثانیه)، ساعت %2$s",fb_confirmed_off:"کنترلر تأیید کرد: خاموش، ساعت %1$s",fb_unknown:"وضعیت فعلی نامشخص",fb_check:"بررسی",fb_wait_other:"تا رسیدن پاسخ قبلی صبر کنید",add_to_home:"افزودن به صفحه‌ی اصلی",shortcut_which:"کدام دستور؟",shortcut_on_desc:"همیشه «روشن» می‌فرستد",shortcut_off_desc:"همیشه «خاموش» می‌فرستد؛ برای هر دو، دو میان‌بر بسازید",shortcut_name:"نام میان‌بر",shortcut_default_on:"%1$s روشن",shortcut_default_off:"%1$s خاموش",help_swipe_title:"روشن و خاموش کردن",help_swipe_desc:"دستگیره‌ی وسط را به راست بکشید تا روشن شود و به چپ تا خاموش شود. وقتی دایره‌ی مقصد پررنگ شد، رها کنید.",help_pulse_title:"رله‌ی پالسی",help_pulse_desc:"روشن کردن، رله را فقط برای زمان تنظیم‌شده (مثلاً ۳ ثانیه) روشن می‌کند و خودش خاموش می‌شود.",help_state_title:"چرا وضعیت رله نشان داده نمی‌شود؟",help_state_desc:"ممکن است کاربر دیگری رله را تغییر داده باشد. برای دانستن وضعیت فعلی «بررسی» را بزنید؛ یک پیامک ارسال می‌شود.",help_reply_title:"پاسخ کنترلر",help_reply_desc:"هر دستور یک پیامک است. تا رسیدن پاسخ، دستور دیگری ارسال نمی‌شود. اگر پس از ۲ دقیقه پاسخی نیامد، پیش از تکرار، وضعیت را بررسی کنید.",help_shortcut_title:"میان‌بر صفحه‌ی اصلی",help_shortcut_desc:"دکمه‌ی سنجاق روی هر رله را بزنید تا راهنمای ساخت میان‌بر «روشن» یا «خاموش» با برنامه‌ی ⁨Shortcuts⁩ آیفون باز شود.",setup_next:"بعدی",setup_back:"قبلی",setup_finish:"شروع",setup_controller_title:"سیم‌کارت کنترلر",setup_phone_label:"شماره‌ی کنترلر",setup_phone_hint:"09123456789",setup_phone_error:"یک شماره‌ی موبایل ایرانی وارد کنید، مثلاً ۰۹۱۲۳۴۵۶۷۸۹",setup_operator_label:"اپراتور",operator_MCI:"همراه اول",operator_IRANCELL:"ایرانسل",operator_RIGHTEL:"رایتل",operator_SHATEL:"شاتل موبایل",setup_pin_label:"رمز مدیر کنترلر (اختیاری)",settings_restart_setup:"اجرای دوباره‌ی راه‌اندازی",setup_role_short_title:"نقش خود را انتخاب کنید",setup_role_user:"کاربر",setup_role_admin:"مدیر",dev_health_title:"سلامت کنترلر",dev_storage:"حافظه",dev_ready:"آماده",dev_on:"روشن",dev_off:"خاموش",dev_network_title:"شبکه‌ی موبایل",dev_net_registered:"ثبت‌شده",dev_net_not_registered:"ثبت‌نشده",dev_net_unknown:"نامشخص",dev_signal_excellent:"سیگنال عالی",dev_signal_good:"سیگنال خوب",dev_signal_fair:"سیگنال متوسط",dev_signal_weak:"سیگنال ضعیف",dev_clock_title:"ساعت و تاریخ",dev_clock_note:"با قطع برق صفر می‌شود",dev_controller:"کنترلر",dev_this_phone:"این گوشی",dev_not_set:"تنظیم نشده",dev_sync:"همگام‌سازی با گوشی",dev_behind:"%1$s عقب",dev_ahead:"%1$s جلو",dev_in_sync:"هماهنگ",dev_balance_title:"اعتبار سیم‌کارت",dev_check:"بررسی",dev_reboot_title:"راه‌اندازی مجدد کنترلر",dev_reboot_desc:"نیاز به رمز مدیر؛ تنظیمات حفظ می‌شود",dev_reboot:"ری‌استارت",dev_not_checked:"هنوز بررسی نشده",dev_checked_ago:"%1$s بررسی شد",dev_waiting:"در انتظار پاسخ…",dev_no_reply:"پاسخی از کنترلر در ۲ دقیقه نرسید. دوباره امتحان کنید.",dev_reply_error:"پاسخ کنترلر: %1$s",time_just_now:"همین الان",time_minutes_ago:"%1$d دقیقه پیش",time_hours_ago:"%1$d ساعت پیش",time_days_ago:"%1$d روز پیش",time_seconds:"%1$d ثانیه",time_minutes:"%1$d دقیقه",dev_modes_title:"حالت رله‌ها",dev_modes_note:"تغییر حالت، رله را روشن یا خاموش نمی‌کند",dev_mode_latch:"ماندگار",dev_mode_pulse:"پالسی",dev_mode_current_unknown:"فعلی: نامشخص",dev_mode_current_latch:"فعلی: ماندگار",dev_mode_current_pulse:"فعلی: پالس %1$d ثانیه",dev_duration:"مدت",dev_save_mode:"ذخیره روی کنترلر",dev_mode_saved:"روی کنترلر ذخیره شد",dev_decrease:"کم کردن",dev_increase:"زیاد کردن",dev_balance_unsupported:"استعلام اعتبار برای اپراتور این سیم‌کارت پشتیبانی نمی‌شود.",app_lock_title:"قفل ورود",app_lock_unlock_hint:"رمز ورود را وارد کنید",app_lock_verify_title:"رمز فعلی",app_lock_verify_hint:"برای ادامه، رمز ورود فعلی را وارد کنید",app_lock_create_title:"رمز ورود جدید",app_lock_create_hint:"یک رمز %1$d رقمی برای باز کردن برنامه انتخاب کنید",app_lock_confirm_title:"تکرار رمز",app_lock_confirm_hint:"همان رمز را دوباره وارد کنید",app_lock_wrong:"رمز اشتباه است",app_lock_wrong_left:"رمز اشتباه است · %1$d تلاش دیگر تا توقف موقت",app_lock_paused:"تلاش‌های اشتباه زیاد بود؛ %1$s دیگر دوباره امتحان کنید",app_lock_seconds:"%1$d ثانیه",app_lock_minutes:"%1$d دقیقه",app_lock_mismatch:"دو رمز یکی نبود؛ دوباره انتخاب کنید",app_lock_too_simple:"این رمز ساده است (مثل ۱۱۱۱ یا ۱۲۳۴)؛ رمز دیگری انتخاب کنید",app_lock_forgot:"رمز را فراموش کرده‌اید؟",app_lock_delete:"پاک کردن رقم",app_lock_digits_entered:"%1$d از %2$d رقم وارد شده",app_lock_reset_title:"بازنشانی رمز ورود",app_lock_switch:"باز کردن برنامه با رمز",app_lock_change:"تغییر رمز ورود",app_lock_note:"این رمز فقط برنامه را روی همین گوشی باز می‌کند و با رمز امنیتی کنترلر فرق دارد. اگر بیش از %1$s از برنامه بیرون بروید، دوباره پرسیده می‌شود.",app_lock_close:"بستن",app_lock_status_off:"خاموش · ورود با رمز",app_lock_status_on:"روشن · با رمز",unread_replies:"%1$d پاسخ خوانده‌نشده",web_send_failed:"ارسال پیامک ناموفق بود",web_controller_missing:"شماره‌ی سیم‌کارت کنترلر در تنظیمات وارد نشده است.",web_first_set_number:"ابتدا شماره‌ی سیم‌کارت کنترلر را در تنظیمات وارد کنید",handoff_timed_out:"پاسخی ثبت نشد",handoff_hint:"پیامک را در «پیام‌ها» بفرستید؛ وقتی پاسخ کنترلر رسید، آن را کپی کنید و اینجا بچسبانید.",handoff_open_messages:"باز کردن پیام‌ها",paste_reply:"چسباندن پاسخ",not_sent:"ارسال نشد",dismiss:"بستن",paste_title:"پاسخ کنترلر",paste_desc:"در «پیام‌ها» روی پاسخ کنترلر انگشت نگه دارید، ⁨Copy⁩ را بزنید و اینجا بچسبانید.",paste_placeholder:"مثلاً OK REL1=ON",paste_submit:"ثبت پاسخ",paste_invalid:"این متن پاسخ کنترلر نیست؛ پاسخ کنترلر با OK یا ERR شروع می‌شود.",paste_ok:"پاسخ کنترلر ثبت شد",paste_rejected:"کنترلر خطا داد: %1$s",paste_repeated:"این همان پاسخی است که قبلاً ثبت شده. پاسخ تازه‌ی کنترلر را در «پیام‌ها» کپی کنید؛ اگر همین است، «ثبت پاسخ» را بزنید.",sequence_next_hint:"پاسخ مرحله‌ی اول ثبت شد. برای ادامه، پیامک دوم را بفرستید.",app_lock_handoff_note:"پس از ارسال یک دستور، اگر تا %1$s از «پیام‌ها» برگردید، رمز دوباره پرسیده نمی‌شود.",crash_title:"مشکلی پیش آمد",crash_desc:"برنامه نتوانست این صفحه را نشان دهد. دوباره باز کنید؛ اگر درست نشد، داده‌های برنامه را پاک کنید (تنظیمات و گزارش‌ها هم پاک می‌شوند).",crash_reload:"باز کردن دوباره",nav_label:"بخش‌های برنامه",paste_unmatched:"پاسخ ثبت شد، ولی به درخواستی که منتظرش بودیم نمی‌خورد.",paste_otp:"کد ورود اپراتور ثبت شد (در گزارش پنهان است)",history_add_reply:"افزودن پاسخ کنترلر",chip_handed:"در پیام‌ها باز شد",chip_not_sent:"ارسال نشد",sequence_next_title:"مرحله‌ی دوم",sequence_next:"ارسال %1$s",sequence_first_failed_silent:"%1$s: پاسخی از کنترلر نرسید؛ %2$s ارسال نشد",sequence_first_failed_error:"%1$s: کنترلر خطا داد؛ %2$s ارسال نشد",sequence_second_failed_silent:"%1$s: پاسخی از کنترلر نرسید",sequence_second_failed_error:"%1$s: کنترلر خطا داد",sequence_clock_done:"ساعت و تاریخ کنترلر تنظیم شد",step_clock:"ساعت",step_date:"تاریخ",step_set_clock:"تنظیم ساعت",step_set_date:"تنظیم تاریخ",install_title:"نصب روی صفحه‌ی اصلی",install_desc:"در ⁨Safari⁩ دکمه‌ی اشتراک‌گذاری را بزنید و «⁨Add to Home Screen⁩» را انتخاب کنید تا برنامه مثل یک اپ باز شود. تنظیمات را پس از نصب، در خود برنامه انجام دهید؛ داده‌های ⁨Safari⁩ ممکن است به برنامه‌ی نصب‌شده منتقل نشود.",balance_web_note:"در آیفون، اعتبار در سایت اپراتور دیده می‌شود: «درخواست کد ورود» را بزنید تا کنترلر کد ورود اپراتور را برای مدیر ۱ بفرستد، سپس سایت اپراتور را باز کنید و با شماره‌ی کنترلر وارد شوید.",balance_arm:"درخواست کد ورود",balance_site:"سایت اپراتور",shortcut_ios_title:"ساخت میان‌بر با برنامه‌ی ⁨Shortcuts⁩",shortcut_ios_step1:"برنامه‌ی ⁨Shortcuts⁩ را باز کنید و + را بزنید.",shortcut_ios_step2:"عمل «⁨Send Message⁩» را اضافه کنید.",shortcut_ios_step3:"متن پیام: %1$s — گیرنده: %2$s",shortcut_ios_step4:"روی «⁨Send Message⁩» بزنید و «⁨Show When Run⁩» را خاموش کنید تا بدون پرسیدن ارسال شود (برای پرسیدن پیش از ارسال، روشن بماند).",shortcut_ios_step5:"نام «%1$s» را بگذارید و از دکمه‌ی اشتراک‌گذاری، «⁨Add to Home Screen⁩» را بزنید.",shortcut_ios_note:"پاسخ کنترلر به میان‌بر در «پیام‌ها» می‌آید.",copy_command:"کپی دستور",copy_number:"کپی شماره",open_shortcuts:"باز کردن ⁨Shortcuts⁩",copied:"کپی شد",copy_failed:"کپی نشد؛ متن را خودتان انتخاب کنید",help_iphone_title:"ارسال پیامک در آیفون",help_iphone_desc:"آیفون اجازه نمی‌دهد برنامه‌ها خودشان پیامک بفرستند یا بخوانند. هر دستور در «پیام‌ها» آماده می‌شود؛ «ارسال» را بزنید، سپس پاسخ کنترلر را کپی کنید و با «چسباندن پاسخ» در برنامه ثبت کنید.",help_back:"بازگشت",lock_web_reset_desc:"رمز برنامه‌ی وب فقط با پاک کردن داده‌های برنامه بازنشانی می‌شود؛ تنظیمات و گزارش‌ها هم پاک می‌شوند.",lock_web_reset_action:"پاک کردن داده‌ها",lock_needs_https:"قفل ورود فقط وقتی کار می‌کند که برنامه از نشانی امن (https) باز شده باشد.",settings_saved:"تنظیمات ذخیره شد",relay_name_saved:"نام رله ذخیره شد",history_cleared:"گزارش پاک شد",fail_add_user:"افزودن کاربر ناموفق بود",fail_remove_user:"حذف کاربر ناموفق بود",fail_list_users:"دریافت فهرست کاربران ناموفق بود",fail_second_admin:"تعیین مدیر ۲ ناموفق بود",fail_reboot:"ری‌استارت ناموفق بود",fail_latch:"تنظیم حالت ماندگار ناموفق بود",fail_pulse:"تنظیم حالت پالسی ناموفق بود",role_ADMIN1:"مدیر ۱",role_ADMIN2:"مدیر ۲",role_USER:"کاربر"},Wo=Object.freeze(Object.keys(Gn)),Cr="۰۱۲۳۴۵۶۷۸۹";function q(e){return String(e).replace(/[0-9]/g,t=>Cr[Number(t)])}function i(e,...t){let n=Gn[e];if(n===void 0)throw new Error(`Missing string ${e}`);return n.replace(/%(\d)\$([ds])/g,(s,r,o)=>{let a=t[Number(r)-1];return o==="d"?q(a):String(a)})}var Er=new Intl.DateTimeFormat("fa-IR",{hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),Ar=new Intl.DateTimeFormat("fa-IR",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),xr=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{day:"numeric",month:"long",year:"numeric"}),Rr=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{year:"numeric",month:"2-digit",day:"2-digit"});function Qn(e){return Ar.format(new Date(e))}function vt(e){return Er.format(new Date(e))}function Ve(e){return xr.format(e instanceof Date?e:new Date(e))}function Zn(e){return`${Rr.format(new Date(e))} ${vt(e)}`}function gt(e,t){if(e==null)return i("dev_not_checked");let n=Math.max(0,Math.floor((t-e)/1e3)),s;return n<60?s=i("time_just_now"):n<3600?s=i("time_minutes_ago",Math.floor(n/60)):n<86400?s=i("time_hours_ago",Math.floor(n/3600)):s=i("time_days_ago",Math.floor(n/86400)),i("dev_checked_ago",s)}function Ye(e){let t=Math.max(1,Math.ceil(e/1e3));return t<60?i("app_lock_seconds",t):i("app_lock_minutes",Math.ceil(t/60))}function Xn(e){return e?i(`operator_${e}`):"—"}var Lr=450,yt=new Set(["UNLOCK","VERIFY_TO_CHANGE","VERIFY_TO_DISABLE"]),Be=class{constructor(){this.config=Kn(),this.entered="",this.newCode=null,this.hiddenAt=null,this.graceUntil=0,this.listeners=new Set,this.state={unlocked:!this.config.verifier,flow:null,resetting:!1,digits:0,message:null,rejections:0,rejecting:!1,checking:!1}}get enabled(){return!!this.config.verifier}get step(){return this.state.flow??(this.enabled&&!this.state.unlocked?"UNLOCK":null)}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}set(t){this.state={...this.state,...t};for(let n of this.listeners)n(this.state)}saveConfig(t){this.config=t,jn(t),this.set({})}isPaused(){return this.config.pausedUntilMs>Date.now()}onDigit(t){let n=this.step;!n||this.state.checking||this.entered.length>=4||yt.has(n)&&this.isPaused()||(this.entered+=t,this.set({digits:this.entered.length,message:null}),this.entered.length===4&&this.submit(n,this.entered))}onDelete(){this.state.checking||!this.entered||(this.entered=this.entered.slice(0,-1),this.set({digits:this.entered.length}))}startFlow(t){this.newCode=null,this.entered="",this.set({flow:t,digits:0,message:null})}startEnable(){this.enabled||this.startFlow("CREATE")}startChange(){this.enabled&&this.startFlow("VERIFY_TO_CHANGE")}startDisable(){this.enabled&&this.startFlow("VERIFY_TO_DISABLE")}cancelFlow(){this.newCode=null,this.entered="",this.set({flow:null,resetting:!1,digits:0,message:null})}onHidden(){this.hiddenAt=Date.now()}allowHandoff(){this.graceUntil=Date.now()+3e5}onShown(){let t=this.hiddenAt;if(this.hiddenAt=null,t===null||!this.enabled||!this.state.unlocked)return;let n=Date.now();kn(n-t,n,this.graceUntil)&&(this.newCode=null,this.entered="",this.set({unlocked:!1,flow:null,resetting:!1,digits:0,message:null}))}submit(t,n){t==="CREATE"?yn(n)?this.reject({kind:"tooSimple"}):(this.newCode=n,this.entered="",this.set({flow:"CONFIRM",digits:0,message:null})):t==="CONFIRM"?n===this.newCode?this.saveNewCode(n):(this.newCode=null,this.reject({kind:"mismatch"},"CREATE")):this.verify(t,n)}async verify(t,n){let s=this.config.verifier;if(!s)return;let r=this.config.failedAttempts;if(this.set({checking:!0}),await Rn(n,s).catch(()=>!1))this.saveConfig({...this.config,failedAttempts:0,pausedUntilMs:0}),this.entered="",this.set({checking:!1,digits:0,message:null}),this.passed(t);else{let a=r+1,c=bn(a);this.saveConfig({...this.config,failedAttempts:a,pausedUntilMs:c>0?Date.now()+c:this.config.pausedUntilMs});let d=Sn(a);this.reject(d>=1&&d<=2?{kind:"wrongLeft",attempts:d}:{kind:"wrong"})}}passed(t){t==="UNLOCK"?this.set({unlocked:!0,flow:null}):t==="VERIFY_TO_CHANGE"?this.set({flow:"CREATE"}):t==="VERIFY_TO_DISABLE"&&(this.saveConfig({verifier:null,failedAttempts:0,pausedUntilMs:0}),this.set({flow:null,unlocked:!0}))}async saveNewCode(t){this.set({checking:!0});let n=await xn(t);this.saveConfig({verifier:n,failedAttempts:0,pausedUntilMs:0}),this.newCode=null,this.entered="",this.set({checking:!1,digits:0,flow:null,resetting:!1,unlocked:!0,message:null})}reject(t,n=null){this.set({checking:!0,rejecting:!0,message:t,rejections:this.state.rejections+1}),setTimeout(()=>{this.entered="",this.set({checking:!1,rejecting:!1,digits:0,flow:n??this.state.flow})},Lr)}};function ge(e){let[,t]=S(0);return R(()=>e.subscribe(()=>t(n=>n+1)),[e]),e}function es({lock:e}){ge(e);let t=e.step,n=e.state,[s,r]=S(Date.now()),[o,a]=S(!1),[c,d]=S(n.rejections),p=yt.has(t)?e.config.pausedUntilMs:0;R(()=>{if(p<=Date.now())return;let v=setInterval(()=>r(Date.now()),250);return()=>clearInterval(v)},[p]),R(()=>d(n.rejections),[n.rejections]),R(()=>{let v=g=>{/^[0-9]$/.test(g.key)?e.onDigit(g.key):g.key==="Backspace"?e.onDelete():g.key==="Escape"&&t!=="UNLOCK"&&e.cancelFlow()};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)},[e,t]);let l=Math.max(0,p-s),f=l===0,_=null;l>0?_=i("app_lock_paused",Ye(l)):n.message&&(_={wrong:()=>i("app_lock_wrong"),wrongLeft:()=>i("app_lock_wrong_left",n.message.attempts),mismatch:()=>i("app_lock_mismatch"),tooSimple:()=>i("app_lock_too_simple")}[n.message.kind]());let h=window.innerHeight<720?{key:62,rowGap:10,colGap:22,badge:64,headerGap:18}:{key:74,rowGap:14,colGap:26,badge:88,headerGap:30},y=t==="UNLOCK"?i("app_name"):t==="CREATE"?i("app_lock_create_title"):t==="CONFIRM"?i("app_lock_confirm_title"):i("app_lock_verify_title"),$=t==="UNLOCK"?i("app_lock_unlock_hint"):t==="CREATE"?i("app_lock_create_hint",4):t==="CONFIRM"?i("app_lock_confirm_hint"):i("app_lock_verify_hint");return u`<div class="lock" style=${`--key:${h.key}px;--row-gap:${h.rowGap}px;--col-gap:${h.colGap}px;--badge:${h.badge}px`}>
        <div class="lock__wash"></div>
        <div class="lock__column">
            <div class="lock__topbar">
                ${t!=="UNLOCK"&&u`<${T} icon="close" label=${i("cancel")} onClick=${()=>e.cancelFlow()} />`}
            </div>
            <div style="flex:0.6"></div>
            ${t==="UNLOCK"?u`<div class="lock__badge"><img src="img/app/logo.png" alt="" /></div>`:u`<div class="lock__badge lock__badge--round">
                      <${C} name=${yt.has(t)?"lock":"password"} size=${Math.round(h.badge*.46)} />
                  </div>`}
            <h1 class="lock__title">${y}</h1>
            <p class="lock__hint">${$}</p>
            <div style=${`height:${h.headerGap}px`}></div>
            <div
                key=${c}
                class=${`dots ${n.rejections>0&&n.rejecting?"dots--shake":""}`}
                role="status"
                aria-label=${i("app_lock_digits_entered",n.digits,4)}
            >
                ${Array.from({length:4},(v,g)=>{let k=n.rejecting?"dot dot--rejecting":g<n.digits?"dot dot--filled":"dot";return u`<span key=${g} class=${k}></span>`})}
            </div>
            <p class="lock__message" aria-live="polite">${_??""}</p>
            <div class="spacer"></div>
            <div class="pad">
                ${["1","2","3","4","5","6","7","8","9"].map(v=>u`<button type="button" key=${v} class="pad__key" disabled=${!f} onClick=${()=>e.onDigit(v)}>${q(v)}</button>`)}
                <span></span>
                <button type="button" class="pad__key" disabled=${!f} onClick=${()=>e.onDigit("0")}>${q("0")}</button>
                ${n.digits>0&&!n.rejecting?u`<button type="button" class="pad__key pad__key--icon" aria-label=${i("app_lock_delete")} onClick=${()=>e.onDelete()}>
                          <${C} name="backspace" size=${Math.round(h.key*.36)} />
                      </button>`:u`<span></span>`}
            </div>
            <div class="lock__forgot">
                ${t==="UNLOCK"&&u`<${E} variant="text" onClick=${()=>a(!0)}>${i("app_lock_forgot")}<//>`}
            </div>
        </div>
        ${o&&u`<${K}
            title=${i("app_lock_reset_title")}
            onDismiss=${()=>a(!1)}
            actions=${u`<${E} variant="text" onClick=${()=>a(!1)}>${i("cancel")}<//>
                <${E}
                    variant="danger"
                    onClick=${()=>{qe(),location.reload()}}
                >
                    ${i("lock_web_reset_action")}
                <//>`}
        >
            <p style="margin:0">${i("lock_web_reset_desc")}</p>
        <//>`}
    </div>`}function ts({lock:e,onClick:t}){return ge(e),u`<button
        type="button"
        onClick=${t}
        style="display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border-radius:16px;background:var(--primary-soft);text-align:start"
    >
        <${C} name="lock" color="var(--primary)" />
        <span style="flex:1">
            <span style="display:block;font-weight:700;color:var(--ink)">${i("app_lock_title")}</span>
            <span class="t-body-small muted">${e.enabled?i("app_lock_status_on"):i("app_lock_status_off")}</span>
        </span>
        <${C} name="keyboard_arrow_right" color="var(--muted)" />
    </button>`}function ns({lock:e,onDismiss:t}){ge(e);let n=En();return u`<${K}
        title=${i("app_lock_title")}
        icon="lock"
        onDismiss=${t}
        actions=${u`<${E} variant="text" onClick=${t}>${i("app_lock_close")}<//>`}
    >
        <div style="display:flex;align-items:center;gap:12px;padding:8px 0">
            <span style=${`flex:1;font-weight:600;color:${n?"var(--ink)":"var(--faint)"}`}>${i("app_lock_switch")}</span>
            <${un}
                checked=${e.enabled}
                disabled=${!n}
                label=${i("app_lock_switch")}
                onChange=${s=>s?e.startEnable():e.startDisable()}
            />
        </div>
        ${e.enabled&&u`<${E} variant="text" icon="password" style="align-self:flex-start" onClick=${()=>e.startChange()}>${i("app_lock_change")}<//>`}
        <p class="t-body-small muted" style="margin:4px 0 0">
            ${n?`${i("app_lock_note",Ye(3e4))} ${i("app_lock_handoff_note",Ye(3e5))}`:i("lock_needs_https")}
        </p>
    <//>`}function rs({settings:e,lock:t,onDismiss:n,onSave:s,onRestartSetup:r,onOpenLock:o}){let[a,c]=S(e.devicePhoneNumber),[d,p]=S(D(e.securityPin,!0)??""),[l,f]=S(!1),_=l&&P(a)===null,m=l&&d!==""&&D(d)===null,h=()=>{s(a,d).ok?n():f(!0)};return u`<${K}
        title=${i("settings_title")}
        onDismiss=${n}
        actions=${u`<${E} variant="text" onClick=${n}>${i("cancel")}<//>
            <${E} onClick=${h}>${i("save")}<//>`}
    >
        <${N}
            label=${i("controller_phone")}
            placeholder=${i("phone_number_hint")}
            value=${a}
            onInput=${c}
            ltr
            inputMode="tel"
            error=${_?i("setup_phone_error"):null}
        />
        <${N}
            label=${i("security_pin")}
            placeholder=${i("pin_hint")}
            value=${d}
            onInput=${y=>{let $=D(y,!0);$!==null&&p($)}}
            type="password"
            inputMode="numeric"
            ltr
            error=${m?i("pin_hint"):null}
        />
        <${ts} lock=${t} onClick=${o} />
        <${E}
            variant="text"
            className="btn--block"
            onClick=${()=>{n(),r()}}
        >
            ${i("settings_restart_setup")}
        <//>
    <//>`}function os({currentCustomName:e,defaultName:t,onDismiss:n,onSave:s}){let[r,o]=S(e.trim()?e:t);return u`<${K}
        title=${i("rename_relay")}
        onDismiss=${n}
        actions=${u`<${E} variant="text" onClick=${n}>${i("cancel")}<//>
            <${E}
                variant="text"
                onClick=${()=>{s(""),n()}}
            >${i("reset_default_name")}<//>
            <${E}
                onClick=${()=>{s(r.trim()),n()}}
            >${i("save")}<//>`}
    >
        <${N} label=${i("relay_name_hint")} value=${r} onInput=${o} autoFocus maxLength=${40} />
    <//>`}function is({onDismiss:e}){let t=[["ic_tile_message","help_iphone_title","help_iphone_desc"],["ic_tile_swipe","help_swipe_title","help_swipe_desc"],["ic_tile_pulse","help_pulse_title","help_pulse_desc"],["ic_tile_question","help_state_title","help_state_desc"],["ic_tile_message","help_reply_title","help_reply_desc"],["ic_tile_home","help_shortcut_title","help_shortcut_desc"]];return u`<div class="page" role="dialog" aria-modal="true" aria-label=${i("help_title")}>
        <div class="page__inner">
            <div class="page__header">
                <${T} icon="arrow_back" label=${i("help_back")} onClick=${e} />
                <h1 class="t-headline" style="font-weight:700;margin:0">${i("help_title")}</h1>
            </div>
            ${t.map(([n,s,r])=>u`<section class="help-card" key=${s}>
                    <${V} name=${n} size=${42} />
                    <div>
                        <div class="help-card__title">${i(s)}</div>
                        <p class="help-card__text">${i(r)}</p>
                    </div>
                </section>`)}
        </div>
    </div>`}function as({relayId:e,relayName:t,controllerNumber:n,store:s,onDismiss:r}){let o=i("shortcut_default_on",t),a=i("shortcut_default_off",t),[c,d]=S("ON"),[p,l]=S(o),[f,_]=S(!1),m=c==="ON",h=`CMD REL${Mn(e)} ${m?"ON":"OFF"}`,y=p.trim()||(m?o:a),$=g=>{d(g),f||l(g==="ON"?o:a)},v=async g=>{s.emit({text:await Oe(g)?i("copied"):i("copy_failed")})};return u`<${_n} onDismiss=${r} label=${i("add_to_home")}>
        <h2 class="t-title-large" style="margin:0">${i("add_to_home")}</h2>
        <div class="preview-row">
            <div class="preview-row__icon" style=${`background:${m?"var(--on-soft)":"var(--off-soft)"};color:${m?"var(--on-deep)":"var(--off)"}`}>
                <${C} name=${m?"power_settings_new":"power_settings_new_off"} />
            </div>
            <div style="flex:1;min-width:0">
                <div style="font-weight:700">${y}</div>
                <div class="t-body-small muted ltr" style="text-align:right">${h}</div>
            </div>
        </div>
        <div class="t-label-large muted">${i("shortcut_which")}</div>
        <${ss} selected=${m} title=${i("action_on")} description=${i("shortcut_on_desc")} onClick=${()=>$("ON")} />
        <${ss} selected=${!m} title=${i("action_off")} description=${i("shortcut_off_desc")} onClick=${()=>$("OFF")} />
        <${N}
            label=${i("shortcut_name")}
            value=${p}
            onInput=${g=>{l(g),_(!0)}}
        />
        <div class="t-title-medium">${i("shortcut_ios_title")}</div>
        <ol class="steps">
            <li>${i("shortcut_ios_step1")}</li>
            <li>${i("shortcut_ios_step2")}</li>
            <li>
                ${i("shortcut_ios_step3","\0","").split(/(\u0000|\u0001)/).map(g=>g==="\0"?u`<span class="code">${h}</span>`:g===""?u`<span class="code">${n||"—"}</span>`:g)}
            </li>
            <li>${i("shortcut_ios_step4")}</li>
            <li>${i("shortcut_ios_step5",y)}</li>
        </ol>
        <p class="t-body-small muted" style="margin:0">${i("shortcut_ios_note")}</p>
        <div class="button-row">
            <${E} variant="tonal" icon="content_copy" onClick=${()=>v(h)}>${i("copy_command")}<//>
            <${E} variant="tonal" icon="content_copy" onClick=${()=>v(n)} disabled=${!n}>${i("copy_number")}<//>
        </div>
        <div class="button-row">
            <a class="btn btn--filled" href="shortcuts://create-shortcut" style="flex:1;text-decoration:none">
                <${C} name="open_in_new" size=${18} />${i("open_shortcuts")}
            </a>
            <${E} variant="outlined" onClick=${r}>${i("cancel")}<//>
        </div>
    <//>`}function ss({selected:e,title:t,description:n,onClick:s}){return u`<button type="button" class=${`option ${e?"option--selected":""}`} onClick=${s} aria-pressed=${e}>
        <${dn} checked=${e} />
        <span>
            <span style="display:block;font-weight:600">${t}</span>
            <span class="t-body-small muted">${n}</span>
        </span>
    </button>`}function ls({clipboardText:e,isRepeated:t,onDismiss:n,onSubmit:s}){let[r,o]=S(""),[a,c]=S(null),[d,p]=S(null),l=(f=r)=>{s(f)==="invalid"?c(i("paste_invalid")):n()};return R(()=>{let f=!0;return e?.then(_=>{!f||!_||!_.trim()||(o(_),t(_)?p(i("paste_repeated")):l(_))}),()=>{f=!1}},[e]),u`<${K}
        title=${i("paste_title")}
        onDismiss=${n}
        actions=${u`<${E} variant="text" onClick=${n}>${i("cancel")}<//>
            <${E} onClick=${()=>l()} disabled=${!r.trim()}>${i("paste_submit")}<//>`}
    >
        <p style="margin:0">${i("paste_desc")}</p>
        ${d&&u`<p class="notice" role="status">${d}</p>`}
        <${N}
            value=${r}
            onInput=${f=>{o(f),c(null),p(null)}}
            placeholder=${i("paste_placeholder")}
            multiline
            ltr
            error=${a}
        />
    <//>`}var Tr=6e4,Dr=12e4;function Ke(e,t){return e.isPending&&(e.pendingSinceMs===null||t-e.pendingSinceMs<W)}function Or(e,t){return e.pending!==null&&(e.pendingSinceMs===null||t-e.pendingSinceMs<W)}function bt(e,t){return Or(e.deviceInfo,t)||he.some(n=>Ke(e.relayStates[n],t))}function ce(e){return e==="RELAY_1"?i("relay_1"):i("relay_2")}function Nr(e,t){return e===A.PULSE&&t>0?{kind:"pulse",seconds:t}:e===A.LATCH?{kind:"latch"}:{kind:"unknown"}}function Ir(e,t,n){if(!n||!t)return null;let s=Q(e);return t.expectationKey===`A:${s}:ON`?"ON":t.expectationKey===`A:${s}:OFF`?"OFF":null}function cs({state:e,actions:t}){let n=oe(),{settings:s,relayStates:r,handoff:o}=e,[a,c]=S(null),[d,p]=S(null),l=bt(e,n),f=!s.devicePhoneNumber.trim();return u`<main class="screen">
        ${f&&u`<button type="button" class="warning-card" onClick=${t.openSettings}>
            <${C} name="info" />
            <span>${i("phone_not_configured")}</span>
        </button>`}
        ${he.map(_=>{let m=r[_],h=Ke(m,n);return u`<${Pr}
                key=${_}
                name=${ae(s,_,ce(_))}
                relay=${m}
                mode=${Dn(s,_)}
                pulseSeconds=${On(s,_)}
                now=${n}
                awaiting=${h}
                otherAwaiting=${l&&!h}
                controlsEnabled=${!l&&!f}
                pendingSide=${Ir(_,o,h)}
                onTurnOn=${()=>t.turnOn(_)}
                onTurnOff=${()=>t.turnOff(_)}
                onCheckStatus=${()=>t.checkStatus(_)}
                onRename=${()=>p(_)}
                onPin=${()=>c(_)}
            />`})}
        ${a&&u`<${as}
            relayId=${a}
            relayName=${ae(s,a,ce(a))}
            controllerNumber=${s.devicePhoneNumber}
            store=${t.store}
            onDismiss=${()=>c(null)}
        />`}
        ${d&&u`<${os}
            currentCustomName=${d==="RELAY_1"?s.relay1CustomName:s.relay2CustomName}
            defaultName=${ce(d)}
            onDismiss=${()=>p(null)}
            onSave=${_=>t.renameRelay(d,_)}
        />`}
    </main>`}function Pr({name:e,relay:t,mode:n,pulseSeconds:s,now:r,awaiting:o,otherAwaiting:a,controlsEnabled:c,pendingSide:d,onTurnOn:p,onTurnOff:l,onCheckStatus:f,onRename:_,onPin:m}){let h=Nr(n,s),y=h.kind==="pulse"?"ic_tile_pulse":h.kind==="latch"?"ic_tile_latch":"ic_tile_relay",$=h.kind==="pulse",v=h.kind==="pulse"?i("mode_chip_pulse",h.seconds):h.kind==="latch"?i("mode_chip_latch"):i("mode_chip_unknown");return u`<section class="card relay-card">
        <div class="relay-card__header">
            <${V} name=${y} size=${46} />
            <button type="button" class="relay-card__name" onClick=${_} aria-label=${`${i("rename_relay")}: ${e}`}>
                <span class="relay-card__name-text">${e}</span>
                <span class=${`mode-chip ${$?"mode-chip--pulse":""}`}>
                    ${$&&u`<${C} name="bolt" size=${13} />`}
                    ${v}
                </span>
            </button>
            <button type="button" class="pin-button" onClick=${m} aria-label=${i("add_to_home")} title=${i("add_to_home")}>
                <${C} name="push_pin" size=${19} />
            </button>
        </div>
        <${gn}
            onLabel=${i("action_on")}
            offLabel=${i("action_off")}
            onSubLabel=${$?i("pulse_seconds_short",s):null}
            a11yLabel=${i("swipe_a11y",e)}
            enabled=${c}
            pendingSide=${d}
            showCenterSpinner=${o&&d===null}
            onTurnOn=${p}
            onTurnOff=${l}
        />
        ${c&&u`<p class="swipe-hint">${i("swipe_hint")}</p>`}
        <${zr}
            relay=${t}
            isPulse=${$}
            pulseSeconds=${s}
            now=${r}
            awaiting=${o}
            otherAwaiting=${a}
            checkEnabled=${c}
            onCheckStatus=${f}
        />
    </section>`}function zr({relay:e,isPulse:t,pulseSeconds:n,now:s,awaiting:r,otherAwaiting:o,checkEnabled:a,onCheckStatus:c}){let d=e.lastReplyAtMs;if(r){let p=Math.max(0,Math.floor((s-(e.pendingSinceMs??s))/1e3));return u`<${le}
            background="var(--warn-soft)"
            color="var(--warn-deep)"
            leading=${u`<${Y} size=${14} stroke=${2} color="var(--warn-deep)" />`}
            text=${i("fb_waiting",p)}
        />`}if(o)return u`<${le} background="var(--surface-muted)" color="var(--muted)" icon="schedule" text=${i("fb_wait_other")} />`;if(e.isPending)return u`<${le}
            background="var(--surface-muted)"
            color="var(--off)"
            icon="error_outline"
            text=${i("fb_no_reply")}
            onCheck=${a?c:null}
        />`;if(e.lastReplyError!==null&&d!==null&&s-d<Dr)return u`<${le}
            background="var(--danger-soft)"
            color="var(--danger-deep)"
            icon="error_outline"
            text=${i("fb_rejected",e.lastReplyError)}
        />`;if(d!==null&&s-d<Tr){let p=Qn(d),l;return e.isActive&&(t||e.mode===A.PULSE)?l=i("fb_confirmed_on_pulse",e.mode===A.PULSE?e.pulseSeconds:n,p):e.isActive?l=i("fb_confirmed_on",p):l=i("fb_confirmed_off",p),u`<${le} background="var(--on-soft)" color="var(--on-deep)" icon="check_circle" text=${l} />`}return u`<${le}
        background="var(--surface-muted)"
        color="var(--muted)"
        icon="help_outline"
        text=${i("fb_unknown")}
        onCheck=${a?c:null}
    />`}function le({background:e,color:t,text:n,icon:s,leading:r,onCheck:o}){return u`<div class="feedback" style=${`background:${e};color:${t}`}>
        ${r??(s&&u`<${C} name=${s} size=${16} />`)}
        <span class="feedback__text">${n}</span>
        ${o&&u`<button type="button" class="feedback__check" onClick=${o}>
            <${C} name="refresh" size=${15} />
            ${i("fb_check")}
        </button>`}
    </div>`}function _s({state:e,actions:t}){let n=oe(),{deviceInfo:s,settings:r,relayStates:o,sequence:a}=e,c=bt(e,n),[d,p]=S(!1),l=ae(r,"RELAY_1",ce("RELAY_1")),f=ae(r,"RELAY_2",ce("RELAY_2")),_=Gr(s.clock,s.clockAtMs),m=r.operator,h=m!==null&&me[m]?.balanceSupported===!0;return u`<main class="screen screen--device">
        <section class="card">
            <${St}
                icon="ic_tile_chip"
                title=${i("dev_health_title")}
                subtitle=${gt(s.statusAtMs,n)}
                waiting=${We(s,n,"STATUS")}
                enabled=${!c}
                onRefresh=${t.refreshStatus}
            />
            <${ye} icon="ic_tile_storage" label=${i("dev_storage")}>
                ${s.storage===null?u`<${Ge} />`:s.storage==="READY"?u`<${je} text=${i("dev_ready")} color="var(--on)" background="var(--on-soft)" icon="check" />`:u`<${je} text=${s.storage} color="var(--warn-deep)" background="var(--warn-soft)" icon="warning_amber" />`}
            <//>
            <div class="row-divider"></div>
            <${ye} icon="ic_tile_relay" label=${l}><${ds} on=${s.statusRelay1On} /><//>
            <div class="row-divider"></div>
            <${ye} icon="ic_tile_relay" label=${f}><${ds} on=${s.statusRelay2On} /><//>
            <${be} info=${s} query="STATUS" now=${n} />
        </section>

        <section class="card">
            <div class="card-header" style="padding-bottom:4px">
                <${V} name="ic_tile_modes" size=${40} />
                <div class="card-header__text">
                    <div class="card-title">${i("dev_modes_title")}</div>
                    <div class="card-subtitle">${i("dev_modes_note")}</div>
                </div>
            </div>
            <${us}
                relayId="RELAY_1"
                name=${l}
                currentMode=${r.relay1Mode}
                currentPulseSeconds=${r.relay1PulseSeconds}
                relay=${o.RELAY_1}
                now=${n}
                busy=${c}
                actions=${t}
            />
            <div class="row-divider"></div>
            <${us}
                relayId="RELAY_2"
                name=${f}
                currentMode=${r.relay2Mode}
                currentPulseSeconds=${r.relay2PulseSeconds}
                relay=${o.RELAY_2}
                now=${n}
                busy=${c}
                actions=${t}
            />
        </section>

        <section class="card">
            <${St}
                icon="ic_tile_network"
                title=${i("dev_network_title")}
                subtitle=${gt(s.networkAtMs,n)}
                waiting=${We(s,n,"NETWORK")}
                enabled=${!c}
                onRefresh=${t.refreshNetwork}
            />
            <div style="display:flex;align-items:center;gap:10px;padding-top:6px">
                <${Fr} filled=${Vr(s.rssi)} />
                <div style="flex:1;display:flex;align-items:center;min-width:0">
                    ${Ur(s)}
                </div>
                <span class="ltr" style="font-weight:800;font-size:17px">
                    ${s.rssi!==null?`−${Math.abs(s.rssi)} dBm`:s.networkAtMs!==null?"NA":""}
                </span>
            </div>
            <${be} info=${s} query="NETWORK" now=${n} />
        </section>

        <section class="card">
            <${St}
                icon="ic_tile_clock"
                title=${i("dev_clock_title")}
                subtitle=${i("dev_clock_note")}
                waiting=${We(s,n,"CLOCK","DATE")}
                enabled=${!c&&!a?.awaitingSecond}
                onRefresh=${t.refreshClock}
            />
            <${ye} label=${i("dev_controller")}>
                ${(()=>{let y=Wr(s,n,i("dev_not_set"));return y===null?u`<${Ge} />`:u`<span style="font-weight:700">${y}</span>`})()}
            <//>
            <div class="row-divider"></div>
            <${ye} label=${i("dev_this_phone")}>
                <span style="font-weight:700">${`${vt(n)}، ${Ve(n)}`}</span>
            <//>
            <div style="display:flex;align-items:center;padding-top:10px;gap:8px">
                ${_!==null&&(Math.abs(_)<=60?u`<${je} text=${i("dev_in_sync")} color="var(--on)" background="var(--on-soft)" icon="check" />`:u`<${je}
                          text=${i(_<0?"dev_behind":"dev_ahead",Br(Math.abs(_)))}
                          color="var(--warn-deep)"
                          background="var(--warn-soft)"
                          icon="warning_amber"
                      />`)}
                <span class="spacer"></span>
                <${E} className="btn--square" icon="sync" onClick=${t.syncClock} disabled=${c||!!a?.awaitingSecond}>
                    ${i("dev_sync")}
                <//>
            </div>
            <${be} info=${s} query="CLOCK" now=${n} />
            <${be} info=${s} query="DATE" now=${n} />
        </section>

        <section class="card">
            <div class="card-header" style="padding-bottom:0">
                <${V} name="ic_tile_sim" size=${40} />
                <div class="card-header__text">
                    <div class="card-title">${i("dev_balance_title")}</div>
                    <div class="card-subtitle">${Xn(m)}</div>
                </div>
            </div>
            ${h?u`<p class="note muted">${i("balance_web_note")}</p>
                      <div class="button-row" style="margin-top:10px">
                          <${E} variant="tonal" className="btn--square" icon="sms" onClick=${t.armOtp} disabled=${c}>
                              ${i("balance_arm")}
                          <//>
                          <a
                              class="btn btn--outlined btn--square"
                              style="flex:1;text-decoration:none"
                              href=${me[m].website}
                              target="_blank"
                              rel="noopener noreferrer"
                          >
                              <${C} name="open_in_new" size=${18} />${i("balance_site")}
                          </a>
                      </div>`:u`<p class="note muted">${i("dev_balance_unsupported")}</p>`}
        </section>

        <section class="card">
            <div style="display:flex;align-items:center;gap:8px">
                <div style="flex:1">
                    <div class="card-title">${i("dev_reboot_title")}</div>
                    <div class="card-subtitle">${i("dev_reboot_desc")}</div>
                </div>
                ${We(s,n,"REBOOT")?u`<${Y} color="var(--danger)" />`:u`<${E} variant="danger-outlined" className="btn--square" icon="restart_alt" onClick=${()=>p(!0)} disabled=${c}>
                          ${i("dev_reboot")}
                      <//>`}
            </div>
            <${be} info=${s} query="REBOOT" now=${n} />
        </section>

        ${d&&u`<${Hr}
            storedPin=${r.securityPin}
            onDismiss=${()=>p(!1)}
            onReboot=${y=>{p(!1),t.reboot(y)}}
        />`}
    </main>`}function Ur(e){let t=e.network?.toUpperCase()??null;if(t===null)return u`<${Ge} />`;let n=t==="REGISTERED"?i("dev_net_registered"):t==="NOT_REGISTERED"?i("dev_net_not_registered"):i("dev_net_unknown"),s=Yr(e.rssi);return u`<span style="font-weight:700;font-size:17px">${n}</span>
        ${s&&u`<span class="muted" style="font-size:16px">${`، ${i(s)}`}</span>`}`}function Hr({storedPin:e,onDismiss:t,onReboot:n}){let[s,r]=S(D(e,!0)??""),o=D(s);return u`<${K}
        title=${i("device_reboot_confirm_title")}
        onDismiss=${t}
        actions=${u`<${E} variant="text" onClick=${t}>${i("cancel")}<//>
            <${E} variant="danger" onClick=${()=>n(o)} disabled=${!(s===""||o!==null)}>
                ${i("dev_reboot")}
            <//>`}
    >
        <p style="margin:0">${i("device_reboot_confirm_msg")}</p>
        <${N}
            label=${i("setup_pin_label")}
            value=${s}
            onInput=${a=>{let c=D(a,!0);c!==null&&r(c)}}
            type="password"
            inputMode="numeric"
            ltr
        />
    <//>`}function us({relayId:e,name:t,currentMode:n,currentPulseSeconds:s,relay:r,now:o,busy:a,actions:c}){let d=s>=1&&s<=60?s:3,[p,l]=S(n??A.LATCH),[f,_]=S(d);R(()=>l(n??A.LATCH),[n]),R(()=>_(d),[s]);let m=r?Ke(r,o):!1,h=n!==null&&p===n&&(p===A.LATCH||f===s),y=n===A.PULSE&&s>0?i("dev_mode_current_pulse",s):n===A.LATCH?i("dev_mode_current_latch"):i("dev_mode_current_unknown"),$=null,v=r?.lastReplyError,g=r?.lastReplyAtMs,k=r?.modeSavedAtMs;return m?$=u`<span class="t-body-small" style="color:var(--warn-deep)">${i("dev_waiting")}</span>`:v&&g!==null&&o-g<12e4?$=u`<span class="t-body-small" style="color:var(--danger)">${i("dev_reply_error",v)}</span>`:h&&k!==null&&k!==void 0&&o-k<6e4&&($=u`<span class="t-body-small" style="color:var(--on)">${i("dev_mode_saved")}</span>`),u`<div class="mode-editor">
        <div style="display:flex;align-items:center;gap:8px">
            <${V} name="ic_tile_relay" size=${24} />
            <span style="flex:1;font-weight:700">${t}</span>
            <span class="t-body-small muted">${y}</span>
        </div>
        <div class="segmented" role="radiogroup">
            ${[[A.LATCH,"dev_mode_latch","toggle_on"],[A.PULSE,"dev_mode_pulse","bolt"]].map(([b,x,z])=>u`<button
                    type="button"
                    key=${b}
                    role="radio"
                    aria-checked=${p===b}
                    class=${`segmented__option ${p===b?"segmented__option--selected":""}`}
                    disabled=${a}
                    onClick=${()=>l(b)}
                >
                    <${C} name=${z} size=${18} />${i(x)}
                </button>`)}
        </div>
        ${p===A.PULSE&&u`<div class="stepper">
            <span class="muted" style="flex:1">${i("dev_duration")}</span>
            <${T} icon="remove" label=${i("dev_decrease")} disabled=${a||f<=1} onClick=${()=>_(Math.max(1,f-1))} />
            <span class="stepper__value">${i("pulse_seconds_short",f)}</span>
            <${T} icon="add" label=${i("dev_increase")} disabled=${a||f>=60} onClick=${()=>_(Math.min(60,f+1))} />
        </div>`}
        <div style="display:flex;align-items:center;gap:8px">
            ${$}
            <span class="spacer"></span>
            ${m?u`<${Y} />`:u`<${E}
                      className="btn--square"
                      disabled=${a||h}
                      onClick=${()=>p===A.LATCH?c.configureLatch(e):c.configurePulse(e,f)}
                  >
                      ${i("dev_save_mode")}
                  <//>`}
        </div>
    </div>`}function St({icon:e,title:t,subtitle:n,waiting:s,enabled:r,onRefresh:o}){return u`<div class="card-header">
        <${V} name=${e} size=${40} />
        <div class="card-header__text">
            <div class="card-title">${t}</div>
            <div class=${`card-subtitle ${s?"card-subtitle--waiting":""}`}>${s?i("dev_waiting"):n}</div>
        </div>
        ${s?u`<span style="padding:13px"><${Y} /></span>`:u`<${T} icon="refresh" label=${i("dev_check")} disabled=${!r} onClick=${o} />`}
    </div>`}function ye({label:e,icon:t,children:n}){return u`<div class="value-row">
        ${t&&u`<${V} name=${t} size=${24} />`}
        <span class="value-row__label">${e}</span>
        ${n}
    </div>`}function Ge(){return u`<span class="dash">—</span>`}function ds({on:e}){return e==null?u`<${Ge} />`:e?u`<span style="color:var(--on);font-weight:800">${i("dev_on")}</span>`:u`<span style="font-weight:800">${i("dev_off")}</span>`}function je({text:e,color:t,background:n,icon:s}){return u`<span class="status-chip" style=${`color:${t};background:${n}`}>
        <${C} name=${s} size=${14} />${e}
    </span>`}function Fr({filled:e}){return u`<span class="signal-bars" aria-hidden="true">
        ${[6,9,12,15,18].map((t,n)=>u`<span key=${n} class=${n<e?"on":""} style=${`height:${t}px`}></span>`)}
    </span>`}function be({info:e,query:t,now:n}){if(qr(e,t,n))return u`<p class="error-line">${i("dev_no_reply")}</p>`;let s=e.lastErrorAtMs;return e.lastErrorQuery===t&&e.lastError!==null&&s!==null&&n-s<12e4?u`<p class="error-line">${i("dev_reply_error",e.lastError)}</p>`:null}function We(e,t,...n){let s=e.pendingSinceMs;return e.pending!==null&&n.includes(e.pending)&&(s===null||t-s<W)}function qr(e,t,n){let s=e.pendingSinceMs;return e.pending===t&&s!==null&&n-s>=W}function Vr(e){return e===null?0:e>=-60?5:e>=-70?4:e>=-85?3:e>=-100?2:1}function Yr(e){return e===null?null:e>=-60?"dev_signal_excellent":e>=-70?"dev_signal_good":e>=-85?"dev_signal_fair":"dev_signal_weak"}function Br(e){return e<120?i("time_seconds",e):i("time_minutes",Math.floor(e/60))}function ps(e){let t=/^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(e??"");if(!t)return null;let[n,s,r]=[Number(t[1]),Number(t[2]),Number(t[3]??0)];return n>23||s>59||r>59?null:n*3600+s*60+r}function Kr(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e??"");if(!t)return null;let n=new Date(Number(t[1]),Number(t[2])-1,Number(t[3]),12);return n.getMonth()===Number(t[2])-1?n:null}function jr(e){let t=(e%86400+86400)%86400,n=s=>String(s).padStart(2,"0");return`${n(Math.floor(t/3600))}:${n(Math.floor(t%3600/60))}:${n(t%60)}`}function Wr(e,t,n){if(e.clock===null&&e.date===null)return null;let s=e.clock!=="NA"?ps(e.clock):null,r=e.date!=="NA"?Kr(e.date):null,o=e.clockAtMs!==null?Math.max(0,Math.floor((t-e.clockAtMs)/1e3)):0,a=null;e.clock!==null&&(s===null?a=e.clock==="NA"?n:q(e.clock):a=q(jr(s+o)));let c=null;if(e.date!==null)if(r===null)c=e.date==="NA"?n:q(e.date);else if(s!==null){let d=Math.floor((s+o)/86400),p=new Date(r);p.setDate(p.getDate()+d),c=Ve(p)}else c=Ve(r);return[a,c].filter(d=>d!==null).join("، ")}function Gr(e,t){if(e===null||e==="NA"||t===null||!/^\d+:\d+:\d+$/.test(e))return null;let n=ps(e);if(n===null)return null;let s=new Date(t),r=s.getHours()*3600+s.getMinutes()*60+s.getSeconds(),o=n-r;return o>43200&&(o-=86400),o<-43200&&(o+=86400),o}function fs({state:e,actions:t}){let[n,s]=S(""),[r,o]=S("");return u`<main class="screen screen--padded">
        <h2 class="section-title">${i("whitelist_title")}</h2>
        <div class="filled-card">
            <${N}
                label=${i("add_user")}
                placeholder=${i("phone_number_hint")}
                value=${n}
                onInput=${s}
                ltr
                inputMode="tel"
            />
            <div class="button-row">
                <${E}
                    icon="person_add"
                    onClick=${()=>{n.trim()&&t.addUser(n)&&s("")}}
                >
                    ${i("add_user")}
                <//>
                <${E} variant="outlined" icon="sync" onClick=${t.listUsers}>${i("list_users")}<//>
            </div>
        </div>

        ${e.users.map(a=>u`<div class="user-row" key=${a.phone}>
                <div>
                    <div class="ltr" style="font-weight:700;text-align:right">${a.phone}</div>
                    <span class="suggestion-chip">${i(`role_${a.role}`)}</span>
                </div>
                <${T} icon="delete" label=${i("remove_user")} color="var(--danger)" onClick=${()=>t.removeUser(a.phone)} />
            </div>`)}

        <h3 class="section-subtitle">${i("second_admin_title")}</h3>
        <div class="filled-card">
            <${N}
                label=${i("second_admin_title")}
                placeholder=${i("phone_number_hint")}
                value=${r}
                onInput=${o}
                ltr
                inputMode="tel"
            />
            <${E}
                className="btn--block"
                onClick=${()=>{r.trim()&&t.setSecondAdmin(r)&&o("")}}
            >
                ${i("set_second_admin")}
            <//>
        </div>
    </main>`}function kt(e){return{isSuccess:!1,commandId:null,errorCode:null,message:null,relayStates:[],usersList:[],rawText:"",isConfigResponse:!1,userStatus:null,secondAdminStatus:null,clockTime:null,deviceDate:null,networkStatus:null,rssi:null,firmwareVersion:null,rebootStatus:null,resetStatus:null,...e}}var Qr={FORMAT:"Invalid token count or command syntax",TARGET:"Unsupported target",ACTION:"Unsupported action",MODE:"Action conflicts with configured mode",PARAM:"Invalid parameter or range",BUSY:"Device currently cannot execute the request",STORAGE:"Configuration or access-list could not be committed",AUTH:"Unauthorized access",CAPACITY:"User storage capacity reached"};function hs(e){return Qr[e.toUpperCase()]??e}var $s="(PULSE(?:\\s+\\d+S?)?|PLS(?:\\s+\\d+S?)?|LCH|ON|OFF)",Zr=new RegExp(`(?:REL1|R1)=${$s}`,"i"),Xr=new RegExp(`(?:REL2|R2)=${$s}`,"i");function vs(e){let t=e.trim(),n=t.toUpperCase(),s=n.startsWith("OK"),r=n.startsWith("ERR");if(!s&&!r)return kt({isSuccess:!1,message:t,rawText:e});let o=null,a=t.indexOf("MSG=");if(a!==-1&&(o=t.slice(a+4).trim()),r){let v,g;if(n.startsWith("ERROR CODE=")){let k=t.indexOf("CODE=");v=(k===-1?t:t.slice(k+5)).split(/[ \n]/)[0].trim().toUpperCase(),g=o??hs(v)}else{let b=t.replace(/^ERR(OR)?\s*/i,"").trim().split(/\s+/);v=b.length>0&&b[0].trim()!==""?b[0].toUpperCase():"UNKNOWN";let x=hs(v),z=b.length>1?b.slice(1).join(" "):"";g=o??(z?`${x} (${z})`:x)}return kt({isSuccess:!1,errorCode:v,message:g,rawText:e})}let c=null,d=t.indexOf("COMMAND=CMD-");if(d!==-1){let v=Number.parseInt(t.slice(d+12,d+15),10);c=Number.isNaN(v)?null:v}let p=[],l={16:["RELAY_1",!0],17:["RELAY_1",!1],18:["RELAY_2",!0],19:["RELAY_2",!1]}[c];l&&p.push(U(l[0],{isActive:l[1]}));let f=/=(?:LCH|PLS)/i.test(t);for(let[v,g]of[["RELAY_1",Zr],["RELAY_2",Xr]]){let k=g.exec(t);if(k){let b=Jr(v,k[1].toUpperCase(),t);p=p.filter(x=>x.id!==v),p.push(b)}}let _=[],m=/USR=LIST/i.test(t);if(c===12||t.includes(" P=")||m){let v=t;if(m){let k=/USR=LIST/i.exec(t)[0];v=t.slice(t.indexOf(k)+k.length).trim()}let g=v.split(/[\s,]+/).filter(k=>k.trim()!=="");for(let k of g){let b=k.toUpperCase();if(k.includes(":")&&!b.startsWith("COMMAND")&&!b.startsWith("CLK")){let x=k.split(":");if(x.length===2&&x[0]!==""){let z=x[1].toUpperCase(),Se=z==="A1"||z==="ADMIN1"?"ADMIN1":z==="A2"||z==="ADMIN2"?"ADMIN2":"USER";_.push({phone:x[0],role:Se})}}else k.replace(/\D/g,"").length>=7&&_.push({phone:k,role:"USER"})}}let h=v=>{let g=v.exec(t);return g?g[1]:null},y=h(/USR=([A-Za-z0-9_]+)/i)?.toUpperCase()??null;y==="LIST"&&(y=null);let $=h(/RSSI=(-?\d+)/i);return kt({isSuccess:!0,commandId:c,message:o,relayStates:p,usersList:_,rawText:e,isConfigResponse:f,userStatus:y,secondAdminStatus:h(/ADM2=([A-Za-z0-9_]+)/i)?.toUpperCase()??null,clockTime:h(/CLK=([0-9:]+)/i),deviceDate:h(/DAT=([0-9-]+)/i),networkStatus:h(/NET=([A-Za-z0-9_]+)/i)?.toUpperCase()??null,rssi:$===null?null:Number.parseInt($,10),firmwareVersion:h(/FW=([A-Za-z0-9._-]+)/i),rebootStatus:h(/REB=([A-Za-z0-9_]+)/i)?.toUpperCase()??null,resetStatus:h(/RST=([A-Za-z0-9_]+)/i)?.toUpperCase()??null})}function Jr(e,t,n){if(t.startsWith("ON")){let s=/MODE=PULSE/i.test(n);return U(e,{isActive:!0,mode:s?A.PULSE:A.LATCH})}return t.startsWith("OFF")?U(e,{isActive:!1}):t.startsWith("PULSE")?U(e,{isActive:!0,mode:A.PULSE,pulseSeconds:ms(t)}):t.startsWith("PLS")?U(e,{isActive:!1,mode:A.PULSE,pulseSeconds:ms(t)}):t.startsWith("LCH")?U(e,{isActive:!1,mode:A.LATCH}):U(e,{isActive:!1})}function ms(e){let t=/\d+/.exec(e);return t?Number.parseInt(t[0],10):5}var eo=/^\s*OTP\s+(\d{4,8})\s*$/i;function wt(e){let t=eo.exec(e);return t?t[1]:null}var Qe="••••",gs="[ \\t\\n\\u000B\\u000C\\r]",Ct="[^ \\t\\n\\u000B\\u000C\\r]",to="[ \\t]",ys="(^|[^A-Za-z0-9_])",no="[A-Za-z_][A-Za-z0-9_]*=",so=new RegExp(`${ys}(DEV${gs}+(?:REB|RST)${gs}+)${Ct}[^\\n\\r]*`,"gi"),ro=new RegExp(`${ys}((?:PIN|NEW)=)${Ct}+(?:${to}+(?!${no})${Ct}+)*`,"gi");function ue(e){return e.replace(so,(n,s,r)=>s+r+Qe).replace(ro,(n,s,r)=>s+r+Qe)}var oo={AddUser:"fail_add_user",RemoveUser:"fail_remove_user",ListUsers:"fail_list_users",SetSecondAdmin:"fail_second_admin",DeviceReboot:"fail_reboot",ConfigureLatch:"fail_latch",ConfigurePulse:"fail_pulse"};function bs(e,t,n){if(t===null)return i("setup_phone_error");if(!n.devicePhoneNumber.trim())return i("web_controller_missing");let s=i(oo[t.type]??"web_send_failed");if(!(e instanceof Z)||e.kind!=="argument")return s;switch(t.type){case"AddUser":case"RemoveUser":return i("setup_phone_error");case"DeviceReboot":return i("pin_hint");case"SetSecondAdmin":try{return _t(M.addUser(t.phone),n),i("pin_hint")}catch{return i("setup_phone_error")}default:return s}}function Ze(e,t){try{return e(t)}catch{return null}}function Xe(e,t,n=Date.now()){let s=e.get().settings,r=s.devicePhoneNumber.trim();if(!t)return{ok:!1,error:bs(null,null,s)};if(!r)return{ok:!1,error:i("web_controller_missing")};let o;try{o=_t(t,s)}catch(c){if(c instanceof Z)return{ok:!1,error:bs(c,t,s)};throw c}let a=ue(zn(t));return e.update(c=>{let d=c.matcher,p=d.track(t,n),l=p?.expectation.kind==="device"&&c.sequence&&!c.sequence.awaitingSecond,{relayStates:f,deviceInfo:_}=c;if(p){let y=X(p.expectation);y.length>0&&(f=ao(f,y,p.sinceMs)),p.expectation.kind==="device"&&(_=xs(_,d.pendingDevice()))}let m={id:c.nextLogId,timestamp:p?.sinceMs??n,isOutgoing:!0,rawText:ue(o),summary:a,isSuccess:!0,phoneNumber:r,handedOff:!0},h=ft(t);return{...c,sequence:l?null:c.sequence,relayStates:f,deviceInfo:_,logs:[m,...c.logs].slice(0,Fe),nextLogId:c.nextLogId+1,handoff:{requestId:p?.id??null,expectationKey:h?j(h):null,logId:m.id,summary:a,number:r,body:o,atMs:n,settled:!1,rejection:null,dismissed:!1}}}),{ok:!0,number:r,body:o}}function ws(e,t=Date.now()){e.update(n=>{let s=n.handoff;if(!s)return n;let r=n.matcher,{relayStates:o,deviceInfo:a}=n,c=s.requestId!==null?r.requestById(s.requestId):null;if(c){r.expire(t),r.withdraw(c);let l=X(c.expectation);l.length>0&&(o=lo(o,l,f=>r.pendingSince(f))),c.expectation.kind==="device"&&(a=xs(a,r.pendingDevice()))}let d=n.logs.map(l=>l.id===s.logId?{...l,isSuccess:!1,handedOff:!1}:l),p=n.sequence?.awaitingSecond?n.sequence:null;return{...n,relayStates:o,deviceInfo:a,logs:d,handoff:null,sequence:p}})}function Cs(e){e.update(t=>t.handoff?{...t,handoff:{...t.handoff,dismissed:!0}}:t)}function Es(e,t,n=Date.now()){let s=String(t??"").replace(/\r\n?/g,`
`).trim();if(!s||!Vn(s))return{kind:"invalid"};let r=e.get().settings.devicePhoneNumber;if(wt(s)!==null)return e.update(d=>({...d,logs:[Ss(d,`OTP ${Qe}`,"Operator login code forwarded",!0,r,n),...d.logs].slice(0,Fe),nextLogId:d.nextLogId+1})),{kind:"otp"};let o=vs(s),a=[],c=null;e.update(d=>{let p=d.matcher;p.expire(n);let l=p.onReply(s,!1),f=_o(d.deviceInfo,s,o,n,l,p),_=co(d.relayStates,o,l,n,k=>p.isAwaiting(k)),m=d.settings;for(let k of uo(o,l))m=po(m,k.id,k.mode,k.pulseSeconds);let h=o.usersList.length>0?o.usersList:d.users,y=Ss(d,s,io(o),o.isSuccess,r,n),$=d.handoff,v=l.settled.map(j);$&&!$.settled&&v.includes($.expectationKey)&&($={...$,settled:!0,rejection:l.rejection,body:void 0});let g=d.sequence;if(g&&!g.awaitingSecond&&l.releasesDevice&&!p.isAwaitingDevice()){let k=f.lastErrorAtMs!==null&&f.lastErrorAtMs>=g.stepStartedAtMs,b=Rs(g.kind);g.step===1?k?(a.push({text:i("sequence_first_failed_error",b.first,b.second)}),g=null):g={...g,awaitingSecond:!0}:(k?a.push({text:i("sequence_second_failed_error",b.second)}):g.kind==="sync"&&a.push({text:i("sequence_clock_done")}),g=null)}return c={kind:"reply",settled:l.settled.length>0,rejection:l.rejection,isSuccess:o.isSuccess,errorCode:o.errorCode},{...d,settings:m,deviceInfo:f,relayStates:_,users:h,handoff:$,sequence:g,logs:[y,...d.logs].slice(0,Fe),nextLogId:d.nextLogId+1}});for(let d of a)e.emit(d);return c}function As(e,t){let n=String(t??"").replace(/\r\n?/g,`
`).trim();if(!n||wt(n)!==null)return!1;let s=Je(e).find(r=>!r.isOutgoing);return s!==void 0&&s.rawText===ue(n)}function Ss(e,t,n,s,r,o){return{id:e.nextLogId,timestamp:o,isOutgoing:!1,rawText:ue(t),summary:ue(n),isSuccess:s,phoneNumber:r}}function io(e){let t=[];if(e.clockTime!==null&&t.push(`CLK=${e.clockTime}`),e.deviceDate!==null&&t.push(`DAT=${e.deviceDate}`),e.networkStatus!==null||e.rssi!==null){let n=e.networkStatus??"",s=e.rssi!==null?`RSSI=${e.rssi}`:"";t.push(`ANT: ${n} ${s}`.trim())}return e.firmwareVersion!==null&&t.push(`FW=${e.firmwareVersion}`),e.rebootStatus!==null&&t.push(`REB=${e.rebootStatus}`),e.resetStatus!==null&&t.push(`RST=${e.resetStatus}`),e.userStatus!==null&&t.push(`USR=${e.userStatus}`),e.secondAdminStatus!==null&&t.push(`ADM2=${e.secondAdminStatus}`),e.isSuccess&&e.relayStates.length>0?`Confirmed: ${e.isConfigResponse?e.relayStates.map(s=>`${s.id}=${s.mode===A.PULSE?`PLS ${s.pulseSeconds}S`:"LCH"}`).join(", "):e.relayStates.map(s=>{let r=s.mode===A.PULSE?` (Pulse ${s.pulseSeconds}s)`:"";return`${s.id}: ${s.isActive?"ON":"OFF"}${r}`}).join(", ")}`:e.isSuccess&&t.length>0?`Confirmed: ${t.join(" ")}`:e.isSuccess&&e.usersList.length>0?`Confirmed: ${e.usersList.length} users`:e.isSuccess&&e.message!==null?`Confirmed: ${e.message}`:e.isSuccess?"Command Succeeded":e.errorCode!==null?`Error: ${e.errorCode} - ${e.message??""}`:"Incoming Response"}function ao(e,t,n){let s={...e};for(let r of t){let o=s[r]??U(r);s[r]={...o,isPending:!0,pendingSinceMs:n,lastReplyError:null}}return s}function lo(e,t,n){let s={...e};for(let r of t){if(!s[r])continue;let o=n(r);s[r]={...s[r],isPending:o!==null,pendingSinceMs:o}}return s}function xs(e,t){return{...e,pending:t?.query??null,pendingSinceMs:t?.sinceMs??null}}function co(e,t,n,s,r=()=>!1){let o={...e};for(let a of t.relayStates){let c=o[a.id];t.isConfigResponse&&c?o[a.id]={...c,mode:a.mode,pulseSeconds:a.pulseSeconds}:o[a.id]={...a,isPending:c?.isPending??!1,pendingSinceMs:c?.pendingSinceMs??null,lastReplyAtMs:s,lastReplyError:null,modeSavedAtMs:c?.modeSavedAtMs??null}}if(n.rejection===null){for(let a of n.settled)if(a.kind==="mode")for(let c of X(a))o[c]&&(o[c]={...o[c],modeSavedAtMs:s})}for(let a of n.releasedRelays){let c=o[a];!c||r(a)||(o[a]=n.rejection!==null?{...c,isPending:!1,pendingSinceMs:null,lastReplyAtMs:s,lastReplyError:n.rejection}:{...c,isPending:!1,pendingSinceMs:null})}return o}function uo(e,t){let n=new Set;if(t.rejection===null){for(let s of t.settled)if(s.kind==="actuation"&&s.action==="ON")for(let r of X(s))n.add(r)}return e.relayStates.filter(s=>e.isConfigResponse||s.mode===A.PULSE||s.isActive&&n.has(s.id))}function _o(e,t,n,s,r,o){let a=/STORE=([A-Za-z_]+)/i.exec(t),c=a?a[1].toUpperCase():null,d=e,p=e.pending;c!==null&&(d={...d,storage:c,statusRelay1On:n.relayStates.find(f=>f.id==="RELAY_1")?.isActive??d.statusRelay1On,statusRelay2On:n.relayStates.find(f=>f.id==="RELAY_2")?.isActive??d.statusRelay2On,statusAtMs:s}),n.networkStatus!==null||n.rssi!==null?d={...d,network:n.networkStatus,rssi:n.rssi,networkAtMs:s}:p==="NETWORK"&&n.isSuccess&&/RSSI=NA/i.test(t)&&(d={...d,rssi:null,networkAtMs:s});let l=r.releasesDevice&&e.pendingSinceMs!==null?e.pendingSinceMs:s;return(n.clockTime!==null||n.isSuccess&&/CLK=NA/i.test(t))&&(d={...d,clock:n.clockTime??"NA",clockAtMs:p==="CLOCK"?l:s}),(n.deviceDate!==null||n.isSuccess&&/DAT=NA/i.test(t))&&(d={...d,date:n.deviceDate??"NA",dateAtMs:p==="DATE"?l:s}),p!==null&&r.releasesDevice&&!o.isAwaitingDevice()&&(r.rejection!==null&&(d={...d,lastError:`ERR ${r.rejection}`,lastErrorQuery:p,lastErrorAtMs:s}),d={...d,pending:null,pendingSinceMs:null}),d}function po(e,t,n,s){return t==="RELAY_1"?{...e,relay1Mode:n,relay1PulseSeconds:s}:{...e,relay2Mode:n,relay2PulseSeconds:s}}function Rs(e){return e==="sync"?{first:i("step_set_clock"),second:i("step_set_date")}:{first:i("step_clock"),second:i("step_date")}}function Ms(e){return Rs(e.kind).second}function Et(e,t,n=Date.now()){if(!e.get().settings.devicePhoneNumber.trim())return{ok:!1,error:i("web_first_set_number")};let s=new Date(n),r=t==="sync"?M.setDeviceClock(s.getHours(),s.getMinutes(),s.getSeconds()):M.queryDeviceClock(),o=Xe(e,r,n);return o.ok&&e.update(a=>({...a,sequence:{kind:t,step:1,stepStartedAtMs:n,awaitingSecond:!1}})),o}function Ls(e,t=Date.now()){let n=e.get().sequence;if(!n?.awaitingSecond)return{ok:!1,error:i("web_send_failed")};let s=new Date(t),r=n.kind==="sync"?M.setDeviceDate(s.getFullYear(),s.getMonth()+1,s.getDate()):M.queryDeviceDate(),o=Xe(e,r,t);return o.ok&&e.update(a=>({...a,sequence:{...n,step:2,stepStartedAtMs:t,awaitingSecond:!1}})),o}function Ts(e){e.update(t=>t.sequence?{...t,sequence:null}:t)}function ks(e){return P(e)??String(e??"").trim()}function Ds(e,t){e.update(n=>ks(n.settings.devicePhoneNumber)!==ks(t.devicePhoneNumber)?{...n,settings:{...t,relay1Mode:null,relay1PulseSeconds:0,relay2Mode:null,relay2PulseSeconds:0},matcher:new J,relayStates:Ie(),deviceInfo:Pe(),users:[],handoff:null,sequence:null}:{...n,settings:t})}function Os(e,t,n,s,r){let o=P(n),a=t!==I.ADMIN||!r.trim()?"":D(r);if(o===null||a===null)return{ok:!1,error:o===null?i("setup_phone_error"):i("pin_hint")};let c=e.get().settings;return Ds(e,{...c,setupCompleted:!0,appRole:t,devicePhoneNumber:o,operator:s,securityPin:t===I.ADMIN?a:c.securityPin}),e.update(d=>({...d,tab:"control"})),{ok:!0}}function Ns(e){e.update(t=>({...t,settings:{...t.settings,setupCompleted:!1}}))}function Is(e,t,n){let s=P(t),r=n.trim()===""?"":D(n);return s===null||r===null?{ok:!1,error:s===null?i("setup_phone_error"):i("pin_hint")}:(Ds(e,{...e.get().settings,devicePhoneNumber:s,securityPin:r}),e.emit({text:i("settings_saved")}),{ok:!0})}function Ps(e,t,n){let s=t==="RELAY_1"?"relay1CustomName":"relay2CustomName";e.update(r=>({...r,settings:{...r.settings,[s]:n.trim()}})),e.emit({text:i("relay_name_saved")})}function Je(e){let t=e.settings.devicePhoneNumber.trim();return t?e.logs.filter(n=>In(n.phoneNumber,t)):e.logs}function zs(e){return e.tab==="history"||e.historySeenAtMs===null?0:Je(e).filter(t=>!t.isOutgoing&&t.timestamp>e.historySeenAtMs).length}function Us(e,t=Date.now()){e.update(n=>({...n,historySeenAtMs:t}))}function Hs(e){e.update(t=>({...t,logs:[]})),e.emit({text:i("history_cleared")})}function Fs(e,t){e.update(n=>n.tab===t?n:{...n,tab:t})}function qs({state:e,actions:t}){let n=Je(e);return u`<main class="screen screen--padded" style="gap:12px">
        <div class="history-header">
            <h2 class="section-title">${i("history_title")}</h2>
            <div style="display:flex">
                <${T} icon="content_paste" label=${i("history_add_reply")} onClick=${t.pasteReply} />
                ${n.length>0&&u`<${T} icon="delete" label=${i("clear_history")} color="var(--danger)" onClick=${t.clearHistory} />`}
            </div>
        </div>
        ${n.length===0?u`<div class="empty">${i("no_history")}</div>`:u`<div class="history-list">${n.map(s=>u`<${ho} key=${s.id} log=${s} />`)}</div>`}
    </main>`}function ho({log:e}){let t=e.isOutgoing?e.isSuccess?{text:i("chip_handed"),color:"var(--primary)"}:{text:i("chip_not_sent"),color:"var(--danger)"}:e.isSuccess?{text:"Success",color:"var(--on)"}:{text:"Error",color:"var(--danger)"};return u`<article class=${`log-card ${e.isOutgoing?"":"log-card--incoming"}`}>
        <div class="log-card__head">
            <span class="log-card__kind">
                <${C}
                    name=${e.isOutgoing?"send":"call_received"}
                    size=${16}
                    color=${e.isOutgoing?"var(--primary)":"var(--on)"}
                />
                ${e.isOutgoing?i("outgoing_sms"):i("incoming_sms")}
            </span>
            <span class="log-card__time">${Zn(e.timestamp)}</span>
        </div>
        <div class="log-card__summary">${e.summary}</div>
        <pre class="log-card__raw">${e.rawText}</pre>
        <div class="log-card__foot">
            <span class="suggestion-chip" style=${`color:${t.color}`}>${t.text}</span>
        </div>
    </article>`}function Ys({initial:e,onFinish:t}){let[n,s]=S(1),[r,o]=S(e.setupCompleted||e.operator!==null?e.appRole:I.USER),[a,c]=S(e.devicePhoneNumber),[d,p]=S(e.operator??"MCI"),[l,f]=S(D(e.securityPin,!0)??""),[_,m]=S(!1),h=()=>{let y=P(a),$=r!==I.ADMIN||l===""?"":D(l);y!==null&&$!==null?t(r,y,d,$):m(!0)};return u`<div class="setup">
        <div class="step-progress" aria-hidden="true">
            <span class="on"></span>
            <span class=${n>=2?"on":""}></span>
        </div>
        <div class="setup__content">
            ${n===1?u`<${mo} role=${r} onRoleChange=${o} />`:u`<${$o}
                      role=${r}
                      phone=${a}
                      onPhoneChange=${c}
                      operator=${d}
                      onOperatorChange=${p}
                      pin=${l}
                      onPinChange=${y=>{let $=D(y,!0);$!==null&&f($)}}
                      showErrors=${_}
                  />`}
        </div>
        <div class="setup__footer">
            ${n===1?u`<${E} className="btn--large btn--block" onClick=${()=>s(2)}>${i("setup_next")}<//>`:u`<${E} className="btn--large" style="flex:1" onClick=${h}>${i("setup_finish")}<//>
                      <${E} variant="text" style="min-height:56px;color:var(--muted)" onClick=${()=>s(1)}>${i("setup_back")}<//>`}
        </div>
    </div>`}function mo({role:e,onRoleChange:t}){return u`
        ${fe()&&!De()&&u`<div class="install-hint">
            <${C} name="ios_share" />
            <div>
                <div style="font-weight:700;color:var(--ink)">${i("install_title")}</div>
                ${i("install_desc")}
            </div>
        </div>`}
        <h1 class="t-headline" style="margin:0">${i("setup_role_short_title")}</h1>
        <div style="display:flex;gap:14px;margin-top:8px">
            <${Vs} selected=${e===I.USER} icon="ic_role_user" label=${i("setup_role_user")} onClick=${()=>t(I.USER)} />
            <${Vs} selected=${e===I.ADMIN} icon="ic_role_admin" label=${i("setup_role_admin")} onClick=${()=>t(I.ADMIN)} />
        </div>
    `}function Vs({selected:e,icon:t,label:n,onClick:s}){return u`<button type="button" class=${`choice-card role-card ${e?"choice-card--selected":""}`} onClick=${s} aria-pressed=${e}>
        <img src=${`img/tiles/${t}.svg`} width="96" height="96" alt="" />
        <span class="role-card__label">${n}</span>
        ${e&&u`<${Bs} style="top:12px;inset-inline-start:12px" />`}
    </button>`}function Bs({style:e}){return u`<span class="check-badge" style=${e}><${C} name="check" size=${17} /></span>`}function $o({role:e,phone:t,onPhoneChange:n,operator:s,onOperatorChange:r,pin:o,onPinChange:a,showErrors:c}){let d=c&&P(t)===null,p=c&&o!==""&&D(o)===null,l=me[s].balanceSupported;return u`
        <h1 class="t-headline" style="margin:0">${i("setup_controller_title")}</h1>
        <${N}
            label=${i("setup_phone_label")}
            placeholder=${i("setup_phone_hint")}
            value=${t}
            onInput=${n}
            icon="sim_card"
            rounded
            ltr
            inputMode="tel"
            error=${d?i("setup_phone_error"):null}
        />
        <div class="t-label-large muted" style="font-weight:700">${i("setup_operator_label")}</div>
        <div class="operator-grid">
            ${Ne.map(f=>u`<button
                    type="button"
                    key=${f}
                    class=${`choice-card operator-card ${f===s?"choice-card--selected":""}`}
                    onClick=${()=>r(f)}
                    aria-pressed=${f===s}
                >
                    <img class="operator-card__logo" src=${`img/operators/${f.toLowerCase()}.png`} alt=${i(`operator_${f}`)} />
                    <span class="operator-card__name">${i(`operator_${f}`)}</span>
                    ${f===s&&u`<${Bs} style="bottom:8px;inset-inline-start:8px" />`}
                </button>`)}
        </div>
        <p class="t-body-small" style=${`margin:0;color:${l?"var(--muted)":"var(--warn-deep)"}`}>
            ${l?i("balance_web_note"):i("dev_balance_unsupported")}
        </p>
        ${e===I.ADMIN&&u`<${N}
            label=${i("setup_pin_label")}
            value=${o}
            onInput=${a}
            icon="lock"
            rounded
            ltr
            type="password"
            inputMode="numeric"
            error=${p?i("pin_hint"):null}
        />`}
    `}var At=[{id:"control",label:"nav_control",icon:"power_settings_new"},{id:"device",label:"nav_device",icon:"developer_board"},{id:"admin",label:"nav_admin",icon:"people_alt"},{id:"history",label:"nav_history",icon:"receipt_long"}];function vo(e){let[t,n]=S(e.get());return R(()=>e.subscribe(n),[e]),t}function Ks({store:e,lock:t}){let n=vo(e);ge(t);let[s,r]=S(null);R(()=>{let _=()=>document.visibilityState==="hidden"?t.onHidden():t.onShown();return document.addEventListener("visibilitychange",_),()=>document.removeEventListener("visibilitychange",_)},[t]);let o=ot(()=>So(e,r,t),[e,t]);if(t.step)return u`<${es} lock=${t} />`;if(!n.settings.setupCompleted)return u`<${Ys}
                initial=${n.settings}
                onFinish=${(_,m,h,y)=>{let $=Os(e,_,m,h,y);$.ok||e.emit({text:$.error})}}
            />
            <${at} store=${e} low />`;let d=n.settings.appRole===I.ADMIN?At:At.filter(_=>_.id==="control"||_.id==="history"),p=d.some(_=>_.id===n.tab)?n.tab:"control",l=p==="control"?i("app_name"):i(At.find(_=>_.id===p).label),f=js(n.handoff)||!!n.sequence?.awaitingSecond;return u`<div class=${`app ${f?"app--handoff":""}`}>
        <header class="topbar">
            <h1 class="topbar__title">${l}</h1>
            <${T} icon="help_outline" label=${i("help_title")} onClick=${()=>r({kind:"help"})} />
            <${T} icon="settings" label=${i("settings_title")} onClick=${()=>r({kind:"settings"})} />
        </header>

        ${p==="control"&&fe()&&!De()&&!n.installHintDismissed&&u`<div style="max-width:560px;width:100%;margin:0 auto;padding:0 14px">
            <div class="install-hint">
                <${C} name="ios_share" />
                <div style="flex:1">
                    <div style="font-weight:700;color:var(--ink)">${i("install_title")}</div>
                    ${i("install_desc")}
                </div>
                <${T}
                    icon="close"
                    label=${i("dismiss")}
                    color="var(--muted)"
                    onClick=${()=>e.update(_=>({..._,installHintDismissed:!0}))}
                />
            </div>
        </div>`}

        ${p==="control"&&u`<${cs} state=${n} actions=${o} />`}
        ${p==="device"&&u`<${_s} state=${n} actions=${o} />`}
        ${p==="admin"&&u`<${fs} state=${n} actions=${o} />`}
        ${p==="history"&&u`<${go} store=${e} state=${n} actions=${o} />`}

        <${bo} handoff=${n.handoff} sequence=${n.sequence} actions=${o} />
        <${yo} tabs=${d} current=${p} unread=${zs({...n,tab:p})} onSelect=${_=>Fs(e,_)} />
        <${at} store=${e} />

        ${s?.kind==="settings"&&u`<${rs}
            settings=${n.settings}
            lock=${t}
            onDismiss=${()=>r(null)}
            onSave=${(_,m)=>{let h=Is(e,_,m);return h.ok||e.emit({text:h.error}),h}}
            onRestartSetup=${()=>Ns(e)}
            onOpenLock=${()=>r({kind:"lock"})}
        />`}
        ${s?.kind==="lock"&&u`<${ns} lock=${t} onDismiss=${()=>r(null)} />`}
        ${s?.kind==="help"&&u`<${is} onDismiss=${()=>r(null)} />`}
        ${s?.kind==="paste"&&u`<${ls}
            clipboardText=${s.clipboardText}
            isRepeated=${_=>As(e.get(),_)}
            onDismiss=${()=>r(null)}
            onSubmit=${_=>o.submitReply(_)}
        />`}
    </div>`}function js(e){return!!(e&&!e.settled&&!e.dismissed)}function go({store:e,state:t,actions:n}){return R(()=>{Us(e)},[e,t.logs.length]),u`<${qs} state=${t} actions=${n} />`}function yo({tabs:e,current:t,unread:n,onSelect:s}){return u`<nav class="tabbar" aria-label=${i("nav_label")}>
        <div class="tabbar__pill">
            ${e.map(r=>{let o=r.id===t,a=r.id==="history"?n:0;return u`<button
                    type="button"
                    key=${r.id}
                    aria-current=${o?"page":void 0}
                    class=${`tab ${o?"tab--selected":""}`}
                    onClick=${()=>s(r.id)}
                >
                    <span class="tab__icon">
                        <${C} name=${o?r.icon:`${r.icon}_outlined`} size=${27} />
                        ${a>0&&u`<span class="badge" aria-label=${i("unread_replies",a)}>${a>99?`${q(99)}+`:q(a)}</span>`}
                    </span>
                    <span class="tab__label">${i(r.label)}</span>
                </button>`})}
        </div>
    </nav>`}function bo({handoff:e,sequence:t,actions:n}){let s=oe();if(js(e)){let r=Math.max(0,s-e.atMs),o=r>=W;return u`<div class="handoff" role="region" aria-label=${i("paste_title")}>
            <div class=${`handoff__card ${o?"handoff__card--idle":""}`}>
                <div class="handoff__row">
                    ${o?u`<${C} name="schedule" size=${18} />`:u`<${Y} size=${16} stroke=${2} color="var(--warn-deep)" />`}
                    <span class="handoff__title">
                        ${o?i("handoff_timed_out"):i("fb_waiting",Math.floor(r/1e3))}
                    </span>
                    ${e.body?u`<button type="button" class="handoff__command ltr" onClick=${()=>n.copyCommand(e.body)} aria-label=${i("copy_command")}>
                              ${e.summary}<${C} name="content_copy" size=${14} />
                          </button>`:u`<span class="handoff__command ltr">${e.summary}</span>`}
                </div>
                <p class="handoff__hint">${i("handoff_hint")}</p>
                <div class="handoff__actions">
                    <${E} icon="content_paste" onClick=${n.pasteReply}>${i("paste_reply")}<//>
                    ${!o&&e.body&&u`<${E} variant="text" onClick=${()=>n.reopenMessages(e)}>${i("handoff_open_messages")}<//>`}
                    <span class="spacer"></span>
                    ${o?u`<${E} variant="text" onClick=${n.dismissHandoff}>${i("dismiss")}<//>`:u`<${E} variant="text" style="color:var(--danger)" onClick=${n.notSent}>${i("not_sent")}<//>`}
                </div>
            </div>
        </div>`}return t?.awaitingSecond?u`<div class="handoff" role="region" aria-label=${i("sequence_next_title")}>
            <div class="handoff__card handoff__card--next">
                <div class="handoff__row">
                    <${C} name="sms" size=${18} />
                    <span class="handoff__title">${i("sequence_next_title")}</span>
                </div>
                <p class="handoff__hint">${i("sequence_next_hint")}</p>
                <div class="handoff__actions">
                    <${E} icon="send" onClick=${n.continueClock}>
                        ${i("sequence_next",Ms(t))}
                    <//>
                    <span class="spacer"></span>
                    <${E} variant="text" onClick=${n.cancelSequence}>${i("cancel")}<//>
                </div>
            </div>
        </div>`:null}function So(e,t,n){let s=c=>c.ok?(n.allowHandoff(),mn(hn(c.number,c.body)),!0):(e.emit({text:c.error}),!1),r=c=>s(Xe(e,c)),o=()=>e.get().settings.devicePhoneNumber.trim()?!0:(e.emit({text:i("web_first_set_number")}),!1);return{store:e,openSettings:()=>t({kind:"settings"}),turnOn:c=>o()&&r(M.turnOn(Q(c))),turnOff:c=>o()&&r(M.turnOff(Q(c))),checkStatus:c=>o()&&r(M.queryStatus(Q(c))),renameRelay:(c,d)=>Ps(e,c,d),refreshStatus:()=>o()&&r(M.queryDeviceStatus()),refreshNetwork:()=>o()&&r(M.queryAntennaStatus()),refreshClock:()=>s(Et(e,"read")),syncClock:()=>s(Et(e,"sync")),continueClock:()=>s(Ls(e)),cancelSequence:()=>Ts(e),configureLatch:c=>r(M.configureLatch(Q(c))),configurePulse:(c,d)=>r(M.configurePulse(Q(c),d)),reboot:c=>r(M.deviceReboot(c)),armOtp:()=>o()&&r(M.armOtp()),addUser:c=>r(Ze(M.addUser,c)),removeUser:c=>r(Ze(M.removeUser,c)),listUsers:()=>r(M.listUsers()),setSecondAdmin:c=>r(Ze(M.setSecondAdmin,c)),clearHistory:()=>Hs(e),notSent:()=>ws(e),dismissHandoff:()=>Cs(e),reopenMessages:c=>s({ok:!0,number:c.number,body:c.body}),copyCommand:async c=>e.emit({text:await Oe(c)?i("copied"):i("copy_failed")}),submitReply:c=>{let d=Es(e,c);return d.kind==="invalid"?"invalid":(d.kind==="otp"?e.emit({text:i("paste_otp")}):d.rejection?e.emit({text:i("paste_rejected",`ERR ${d.rejection}`)}):d.settled?e.emit({text:i("paste_ok")}):e.emit({text:i("paste_unmatched")}),d.kind)},pasteReply:()=>t({kind:"paste",clipboardText:$n()})}}function ko({store:e,lock:t}){let[n]=on();return n?u`<main class="crash" role="alert">
            <h1 class="t-headline">${i("crash_title")}</h1>
            <p>${i("crash_desc")}</p>
            <button type="button" class="btn btn--filled btn--block" onClick=${()=>location.reload()}>${i("crash_reload")}</button>
            <button
                type="button"
                class="btn btn--text btn--block"
                style="color:var(--danger)"
                onClick=${()=>{qe(),location.reload()}}
            >
                ${i("lock_web_reset_action")}
            </button>
        </main>`:u`<${Ks} store=${e} lock=${t} />`}var wo=Wn(Bn()),Co=new Be;sn(u`<${ko} store=${wo} lock=${Co} />`,document.getElementById("app"));"serviceWorker"in navigator&&window.isSecureContext&&window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});navigator.storage?.persist?.().catch(()=>{});
