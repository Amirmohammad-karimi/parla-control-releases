var Ie,E,ln,$e,cn,Wt,ms,De={},un=[],$s=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;function Z(e,t){for(var n in t)e[n]=t[n];return e}function dn(e){var t=e.parentNode;t&&t.removeChild(e)}function _n(e,t,n){var r,s,o,a={};for(o in t)o=="key"?r=t[o]:o=="ref"?s=t[o]:a[o]=t[o];if(arguments.length>2&&(a.children=arguments.length>3?Ie.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)a[o]===void 0&&(a[o]=e.defaultProps[o]);return Me(e,a,r,s,null)}function Me(e,t,n,r,s){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:s??++ln};return E.vnode!=null&&E.vnode(o),o}function Pe(e){return e.children}function Le(e,t){this.props=e,this.context=t}function le(e,t){if(t==null)return e.__?le(e.__,e.__.__k.indexOf(e)+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?le(e):null}function pn(e){var t,n;if((e=e.__)!=null&&e.__c!=null){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null){e.__e=e.__c.base=n.__e;break}return pn(e)}}function Gt(e){(!e.__d&&(e.__d=!0)&&$e.push(e)&&!Oe.__r++||Wt!==E.debounceRendering)&&((Wt=E.debounceRendering)||cn)(Oe)}function Oe(){for(var e;Oe.__r=$e.length;)e=$e.sort(function(t,n){return t.__v.__b-n.__v.__b}),$e=[],e.some(function(t){var n,r,s,o,a,d;t.__d&&(a=(o=(n=t).__v).__e,(d=n.__P)&&(r=[],(s=Z({},o)).__v=o.__v+1,dt(d,o,s,n.__n,d.ownerSVGElement!==void 0,o.__h!=null?[a]:null,r,a??le(o),o.__h),$n(r,o),o.__e!=a&&pn(o)))})}function fn(e,t,n,r,s,o,a,d,_,u){var l,h,p,f,m,y,$,g=r&&r.__k||un,v=g.length;for(n.__k=[],l=0;l<t.length;l++)if((f=n.__k[l]=(f=t[l])==null||typeof f=="boolean"?null:typeof f=="string"||typeof f=="number"||typeof f=="bigint"?Me(null,f,null,null,f):Array.isArray(f)?Me(Pe,{children:f},null,null,null):f.__b>0?Me(f.type,f.props,f.key,null,f.__v):f)!=null){if(f.__=n,f.__b=n.__b+1,(p=g[l])===null||p&&f.key==p.key&&f.type===p.type)g[l]=void 0;else for(h=0;h<v;h++){if((p=g[h])&&f.key==p.key&&f.type===p.type){g[h]=void 0;break}p=null}dt(e,f,p=p||De,s,o,a,d,_,u),m=f.__e,(h=f.ref)&&p.ref!=h&&($||($=[]),p.ref&&$.push(p.ref,null,f),$.push(h,f.__c||m,f)),m!=null?(y==null&&(y=m),typeof f.type=="function"&&f.__k!=null&&f.__k===p.__k?f.__d=_=hn(f,_,e):_=mn(e,f,p,g,m,_),u||n.type!=="option"?typeof n.type=="function"&&(n.__d=_):e.value=""):_&&p.__e==_&&_.parentNode!=e&&(_=le(p))}for(n.__e=y,l=v;l--;)g[l]!=null&&(typeof n.type=="function"&&g[l].__e!=null&&g[l].__e==n.__d&&(n.__d=le(r,l+1)),vn(g[l],g[l]));if($)for(l=0;l<$.length;l++)gn($[l],$[++l],$[++l])}function hn(e,t,n){var r,s;for(r=0;r<e.__k.length;r++)(s=e.__k[r])&&(s.__=e,t=typeof s.type=="function"?hn(s,t,n):mn(n,s,s,e.__k,s.__e,t));return t}function mn(e,t,n,r,s,o){var a,d,_;if(t.__d!==void 0)a=t.__d,t.__d=void 0;else if(n==null||s!=o||s.parentNode==null)e:if(o==null||o.parentNode!==e)e.appendChild(s),a=null;else{for(d=o,_=0;(d=d.nextSibling)&&_<r.length;_+=2)if(d==s)break e;e.insertBefore(s,o),a=o}return a!==void 0?a:s.nextSibling}function Qt(e,t,n){t[0]==="-"?e.setProperty(t,n):e[t]=n==null?"":typeof n!="number"||$s.test(t)?n:n+"px"}function Ae(e,t,n,r,s){var o;e:if(t==="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||Qt(e.style,t,"");if(n)for(t in n)r&&n[t]===r[t]||Qt(e.style,t,n[t])}else if(t[0]==="o"&&t[1]==="n")o=t!==(t=t.replace(/Capture$/,"")),t=t.toLowerCase()in e?t.toLowerCase().slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r||e.addEventListener(t,o?Xt:Zt,o):e.removeEventListener(t,o?Xt:Zt,o);else if(t!=="dangerouslySetInnerHTML"){if(s)t=t.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(t!=="href"&&t!=="list"&&t!=="form"&&t!=="tabIndex"&&t!=="download"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n!=null&&(n!==!1||t[0]==="a"&&t[1]==="r")?e.setAttribute(t,n):e.removeAttribute(t))}}function Zt(e){this.l[e.type+!1](E.event?E.event(e):e)}function Xt(e){this.l[e.type+!0](E.event?E.event(e):e)}function dt(e,t,n,r,s,o,a,d,_){var u,l,h,p,f,m,y,$,g,v,k,b=t.type;if(t.constructor!==void 0)return null;n.__h!=null&&(_=n.__h,d=t.__e=n.__e,t.__h=null,o=[d]),(u=E.__b)&&u(t);try{e:if(typeof b=="function"){if($=t.props,g=(u=b.contextType)&&r[u.__c],v=u?g?g.props.value:u.__:r,n.__c?y=(l=t.__c=n.__c).__=l.__E:("prototype"in b&&b.prototype.render?t.__c=l=new b($,v):(t.__c=l=new Le($,v),l.constructor=b,l.render=vs),g&&g.sub(l),l.props=$,l.state||(l.state={}),l.context=v,l.__n=r,h=l.__d=!0,l.__h=[]),l.__s==null&&(l.__s=l.state),b.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=Z({},l.__s)),Z(l.__s,b.getDerivedStateFromProps($,l.__s))),p=l.props,f=l.state,h)b.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(b.getDerivedStateFromProps==null&&$!==p&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps($,v),!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate($,l.__s,v)===!1||t.__v===n.__v){l.props=$,l.state=l.__s,t.__v!==n.__v&&(l.__d=!1),l.__v=t,t.__e=n.__e,t.__k=n.__k,t.__k.forEach(function(x){x&&(x.__=t)}),l.__h.length&&a.push(l);break e}l.componentWillUpdate!=null&&l.componentWillUpdate($,l.__s,v),l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(p,f,m)})}l.context=v,l.props=$,l.state=l.__s,(u=E.__r)&&u(t),l.__d=!1,l.__v=t,l.__P=e,u=l.render(l.props,l.state,l.context),l.state=l.__s,l.getChildContext!=null&&(r=Z(Z({},r),l.getChildContext())),h||l.getSnapshotBeforeUpdate==null||(m=l.getSnapshotBeforeUpdate(p,f)),k=u!=null&&u.type===Pe&&u.key==null?u.props.children:u,fn(e,Array.isArray(k)?k:[k],t,n,r,s,o,a,d,_),l.base=t.__e,t.__h=null,l.__h.length&&a.push(l),y&&(l.__E=l.__=null),l.__e=!1}else o==null&&t.__v===n.__v?(t.__k=n.__k,t.__e=n.__e):t.__e=gs(n.__e,t,n,r,s,o,a,_);(u=E.diffed)&&u(t)}catch(x){t.__v=null,(_||o!=null)&&(t.__e=d,t.__h=!!_,o[o.indexOf(d)]=null),E.__e(x,t,n)}}function $n(e,t){E.__c&&E.__c(t,e),e.some(function(n){try{e=n.__h,n.__h=[],e.some(function(r){r.call(n)})}catch(r){E.__e(r,n.__v)}})}function gs(e,t,n,r,s,o,a,d){var _,u,l,h=n.props,p=t.props,f=t.type,m=0;if(f==="svg"&&(s=!0),o!=null){for(;m<o.length;m++)if((_=o[m])&&(_===e||(f?_.localName==f:_.nodeType==3))){e=_,o[m]=null;break}}if(e==null){if(f===null)return document.createTextNode(p);e=s?document.createElementNS("http://www.w3.org/2000/svg",f):document.createElement(f,p.is&&p),o=null,d=!1}if(f===null)h===p||d&&e.data===p||(e.data=p);else{if(o=o&&Ie.call(e.childNodes),u=(h=n.props||De).dangerouslySetInnerHTML,l=p.dangerouslySetInnerHTML,!d){if(o!=null)for(h={},m=0;m<e.attributes.length;m++)h[e.attributes[m].name]=e.attributes[m].value;(l||u)&&(l&&(u&&l.__html==u.__html||l.__html===e.innerHTML)||(e.innerHTML=l&&l.__html||""))}if((function(y,$,g,v,k){var b;for(b in g)b==="children"||b==="key"||b in $||Ae(y,b,null,g[b],v);for(b in $)k&&typeof $[b]!="function"||b==="children"||b==="key"||b==="value"||b==="checked"||g[b]===$[b]||Ae(y,b,$[b],g[b],v)})(e,p,h,s,d),l)t.__k=[];else if(m=t.props.children,fn(e,Array.isArray(m)?m:[m],t,n,r,s&&f!=="foreignObject",o,a,o?o[0]:n.__k&&le(n,0),d),o!=null)for(m=o.length;m--;)o[m]!=null&&dn(o[m]);d||("value"in p&&(m=p.value)!==void 0&&(m!==e.value||f==="progress"&&!m)&&Ae(e,"value",m,h.value,!1),"checked"in p&&(m=p.checked)!==void 0&&m!==e.checked&&Ae(e,"checked",m,h.checked,!1))}return e}function gn(e,t,n){try{typeof e=="function"?e(t):e.current=t}catch(r){E.__e(r,n)}}function vn(e,t,n){var r,s;if(E.unmount&&E.unmount(e),(r=e.ref)&&(r.current&&r.current!==e.__e||gn(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(o){E.__e(o,t)}r.base=r.__P=null}if(r=e.__k)for(s=0;s<r.length;s++)r[s]&&vn(r[s],t,typeof e.type!="function");n||e.__e==null||dn(e.__e),e.__e=e.__d=void 0}function vs(e,t,n){return this.constructor(e,n)}function yn(e,t,n){var r,s,o;E.__&&E.__(e,t),s=(r=typeof n=="function")?null:n&&n.__k||t.__k,o=[],dt(t,e=(!r&&n||t).__k=_n(Pe,null,[e]),s||De,De,t.ownerSVGElement!==void 0,!r&&n?[n]:s?null:t.firstChild?Ie.call(t.childNodes):null,o,!r&&n?n:s?s.__e:t.firstChild,r),$n(o,e)}Ie=un.slice,E={__e:function(e,t){for(var n,r,s;t=t.__;)if((n=t.__c)&&!n.__)try{if((r=n.constructor)&&r.getDerivedStateFromError!=null&&(n.setState(r.getDerivedStateFromError(e)),s=n.__d),n.componentDidCatch!=null&&(n.componentDidCatch(e),s=n.__d),s)return n.__E=n}catch(o){e=o}throw e}},ln=0,Le.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=Z({},this.state),typeof e=="function"&&(e=e(Z({},n),this.props)),e&&Z(n,e),e!=null&&this.__v&&(t&&this.__h.push(t),Gt(this))},Le.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Gt(this))},Le.prototype.render=Pe,$e=[],cn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Oe.__r=0,ms=0;var ce,P,Jt,Ne=0,ct=[],en=E.__b,tn=E.__r,nn=E.diffed,rn=E.__c,sn=E.unmount;function ge(e,t){E.__h&&E.__h(P,e,Ne||t),Ne=0;var n=P.__H||(P.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function S(e){return Ne=1,ys(kn,e)}function ys(e,t,n){var r=ge(ce++,2);return r.t=e,r.__c||(r.__=[n?n(t):kn(void 0,t),function(s){var o=r.t(r.__[0],s);r.__[0]!==o&&(r.__=[o,r.__[1]],r.__c.setState({}))}],r.__c=P),r.__}function A(e,t){var n=ge(ce++,3);!E.__s&&pt(n.__H,t)&&(n.__=e,n.__H=t,P.__H.__h.push(n))}function bn(e,t){var n=ge(ce++,4);!E.__s&&pt(n.__H,t)&&(n.__=e,n.__H=t,P.__h.push(n))}function Q(e){return Ne=5,_t(function(){return{current:e}},[])}function _t(e,t){var n=ge(ce++,7);return pt(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function Sn(e){var t=ge(ce++,10),n=S();return t.__=e,P.componentDidCatch||(P.componentDidCatch=function(r){t.__&&t.__(r),n[1](r)}),[n[0],function(){n[1](void 0)}]}function bs(){ct.forEach(function(e){if(e.__P)try{e.__H.__h.forEach(Te),e.__H.__h.forEach(ut),e.__H.__h=[]}catch(t){e.__H.__h=[],E.__e(t,e.__v)}}),ct=[]}E.__b=function(e){P=null,en&&en(e)},E.__r=function(e){tn&&tn(e),ce=0;var t=(P=e.__c).__H;t&&(t.__h.forEach(Te),t.__h.forEach(ut),t.__h=[])},E.diffed=function(e){nn&&nn(e);var t=e.__c;t&&t.__H&&t.__H.__h.length&&(ct.push(t)!==1&&Jt===E.requestAnimationFrame||((Jt=E.requestAnimationFrame)||function(n){var r,s=function(){clearTimeout(o),on&&cancelAnimationFrame(r),setTimeout(n)},o=setTimeout(s,100);on&&(r=requestAnimationFrame(s))})(bs)),P=void 0},E.__c=function(e,t){t.some(function(n){try{n.__h.forEach(Te),n.__h=n.__h.filter(function(r){return!r.__||ut(r)})}catch(r){t.some(function(s){s.__h&&(s.__h=[])}),t=[],E.__e(r,n.__v)}}),rn&&rn(e,t)},E.unmount=function(e){sn&&sn(e);var t=e.__c;if(t&&t.__H)try{t.__H.__.forEach(Te)}catch(n){E.__e(n,t.__v)}};var on=typeof requestAnimationFrame=="function";function Te(e){var t=P;typeof e.__c=="function"&&e.__c(),P=t}function ut(e){var t=P;e.__c=e.__(),P=t}function pt(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function kn(e,t){return typeof t=="function"?t(e):t}var wn=function(e,t,n,r){var s;t[0]=0;for(var o=1;o<t.length;o++){var a=t[o++],d=t[o]?(t[0]|=a?1:2,n[t[o++]]):t[++o];a===3?r[0]=d:a===4?r[1]=Object.assign(r[1]||{},d):a===5?(r[1]=r[1]||{})[t[++o]]=d:a===6?r[1][t[++o]]+=d+"":a?(s=e.apply(d,wn(e,d,n,["",null])),r.push(s),d[0]?t[0]|=2:(t[o-2]=0,t[o]=s)):r.push(d)}return r},an=new Map,c=(function(e){var t=an.get(this);return t||(t=new Map,an.set(this,t)),(t=wn(this,t.get(e)||(t.set(e,t=(function(n){for(var r,s,o=1,a="",d="",_=[0],u=function(p){o===1&&(p||(a=a.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?_.push(0,p,a):o===3&&(p||a)?(_.push(3,p,a),o=2):o===2&&a==="..."&&p?_.push(4,p,0):o===2&&a&&!p?_.push(5,0,!0,a):o>=5&&((a||!p&&o===5)&&(_.push(o,0,a,s),o=6),p&&(_.push(o,p,0,s),o=6)),a=""},l=0;l<n.length;l++){l&&(o===1&&u(),u(l));for(var h=0;h<n[l].length;h++)r=n[l][h],o===1?r==="<"?(u(),_=[_],o=3):a+=r:o===4?a==="--"&&r===">"?(o=1,a=""):a=r+a[0]:d?r===d?d="":a+=r:r==='"'||r==="'"?d=r:r===">"?(u(),o=1):o&&(r==="="?(o=5,s=a,a=""):r==="/"&&(o<5||n[l][h+1]===">")?(u(),o===3&&(_=_[0]),o=_,(_=_[0]).push(2,0,o),o=0):r===" "||r==="	"||r===`
`||r==="\r"?(u(),o=2):a+=r),o===3&&a==="!--"&&(o=4,_=_[0])}return u(),_})(e)),t),arguments,[])).length>1?t:t[0]}).bind(_n);var Cn={add:'<path d="M18 13h-5v5c0 .55-.45 1-1 1s-1-.45-1-1v-5H6c-.55 0-1-.45-1-1s.45-1 1-1h5V6c0-.55.45-1 1-1s1 .45 1 1v5h5c.55 0 1 .45 1 1s-.45 1-1 1z"/>',add_to_home_screen:'<path d="M18 1.01 8 1c-1.1 0-2 .9-2 2v3c0 .55.45 1 1 1s1-.45 1-1V5h10v14H8v-1c0-.55-.45-1-1-1s-1 .45-1 1v3c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM11 15c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1H6c-.55 0-1 .45-1 1s.45 1 1 1h2.59L3.7 14.89a.996.996 0 1 0 1.41 1.41L10 11.41V14c0 .55.45 1 1 1z"/>',arrow_back:'<path d="M19 11H7.83l4.88-4.88c.39-.39.39-1.03 0-1.42a.996.996 0 0 0-1.41 0l-6.59 6.59a.996.996 0 0 0 0 1.41l6.59 6.59a.996.996 0 1 0 1.41-1.41L7.83 13H19c.55 0 1-.45 1-1s-.45-1-1-1z"/>',backspace:'<path d="M22 3H7c-.69 0-1.23.35-1.59.88L.37 11.45c-.22.34-.22.77 0 1.11l5.04 7.56c.36.52.9.88 1.59.88h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3.7 13.3a.996.996 0 0 1-1.41 0L14 13.41l-2.89 2.89a.996.996 0 1 1-1.41-1.41L12.59 12 9.7 9.11a.996.996 0 1 1 1.41-1.41L14 10.59l2.89-2.89a.996.996 0 1 1 1.41 1.41L15.41 12l2.89 2.89c.38.38.38 1.02 0 1.41z"/>',bolt:'<path d="M10.67 21c-.35 0-.62-.31-.57-.66L11 14H7.5c-.88 0-.33-.75-.31-.78 1.26-2.23 3.15-5.53 5.65-9.93a.577.577 0 0 1 1.07.37l-.9 6.34h3.51c.4 0 .62.19.4.66-3.29 5.74-5.2 9.09-5.75 10.05-.1.18-.29.29-.5.29z"/>',call_received:'<path d="M19.3 4.71a.996.996 0 0 0-1.41 0L7 15.59V10c0-.55-.45-1-1-1s-1 .45-1 1v8c0 .55.45 1 1 1h8c.55 0 1-.45 1-1s-.45-1-1-1H8.41L19.3 6.11c.38-.38.38-1.02 0-1.4z"/>',check:'<path d="M9 16.17 5.53 12.7a.996.996 0 1 0-1.41 1.41l4.18 4.18c.39.39 1.02.39 1.41 0L20.29 7.71a.996.996 0 1 0-1.41-1.41L9 16.17z"/>',check_circle:'<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9.29 16.29 5.7 12.7a.996.996 0 1 1 1.41-1.41L10 14.17l6.88-6.88a.996.996 0 1 1 1.41 1.41l-7.59 7.59a.996.996 0 0 1-1.41 0z"/>',close:'<path d="M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59 7.11 5.7A.996.996 0 1 0 5.7 7.11L10.59 12 5.7 16.89a.996.996 0 1 0 1.41 1.41L12 13.41l4.89 4.89a.996.996 0 1 0 1.41-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z"/>',content_copy:'<path d="M15 20H5V7c0-.55-.45-1-1-1s-1 .45-1 1v13c0 1.1.9 2 2 2h10c.55 0 1-.45 1-1s-.45-1-1-1zm5-4V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h9c1.1 0 2-.9 2-2zm-2 0H9V4h9v12z"/>',content_paste:'<path d="M19 2h-4.18C14.4.84 13.3 0 12 0S9.6.84 9.18 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm6 18H6c-.55 0-1-.45-1-1V5c0-.55.45-1 1-1h1v1c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2V4h1c.55 0 1 .45 1 1v14c0 .55-.45 1-1 1z"/>',delete:'<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v10zM18 4h-2.5l-.71-.71c-.18-.18-.44-.29-.7-.29H9.91c-.26 0-.52.11-.7.29L8.5 4H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1z"/>',delete_outline:'<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v10zM9 9h6c.55 0 1 .45 1 1v8c0 .55-.45 1-1 1H9c-.55 0-1-.45-1-1v-8c0-.55.45-1 1-1zm6.5-5-.71-.71c-.18-.18-.44-.29-.7-.29H9.91c-.26 0-.52.11-.7.29L8.5 4H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1h-2.5z"/>',developer_board:'<path d="M22 8c0-.55-.45-1-1-1h-1V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-2h1c.55 0 1-.45 1-1s-.45-1-1-1h-1v-2h1c.55 0 1-.45 1-1s-.45-1-1-1h-1V9h1c.55 0 1-.45 1-1zm-5 11H5c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v12c0 .55-.45 1-1 1zM6.5 13h4c.28 0 .5.22.5.5v3c0 .28-.22.5-.5.5h-4c-.28 0-.5-.22-.5-.5v-3c0-.28.22-.5.5-.5zm6-6h3c.28 0 .5.22.5.5v2c0 .28-.22.5-.5.5h-3c-.28 0-.5-.22-.5-.5v-2c0-.28.22-.5.5-.5zm-6 0h4c.28 0 .5.22.5.5v4c0 .28-.22.5-.5.5h-4c-.28 0-.5-.22-.5-.5v-4c0-.28.22-.5.5-.5zm6 4h3c.28 0 .5.22.5.5v5c0 .28-.22.5-.5.5h-3c-.28 0-.5-.22-.5-.5v-5c0-.28.22-.5.5-.5z"/>',developer_board_outlined:'<path d="M22 9V7h-2V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-2h2v-2h-2v-2h2v-2h-2V9h2zm-4 10H4V5h14v14zM6 13h5v4H6v-4zm6-6h4v3h-4V7zM6 7h5v5H6V7zm6 4h4v6h-4v-6z"/>',error_outline:'<path d="M12 7c.55 0 1 .45 1 1v4c0 .55-.45 1-1 1s-1-.45-1-1V8c0-.55.45-1 1-1zm-.01-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm1-3h-2v-2h2v2z"/>',help_outline:'<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-4h2v2h-2zm1.61-9.96c-2.06-.3-3.88.97-4.43 2.79-.18.58.26 1.17.87 1.17h.2c.41 0 .74-.29.88-.67.32-.89 1.27-1.5 2.3-1.28.95.2 1.65 1.13 1.57 2.1-.1 1.34-1.62 1.63-2.45 2.88 0 .01-.01.01-.01.02-.01.02-.02.03-.03.05-.09.15-.18.32-.25.5-.01.03-.03.05-.04.08-.01.02-.01.04-.02.07-.12.34-.2.75-.2 1.25h2c0-.42.11-.77.28-1.07.02-.03.03-.06.05-.09.08-.14.18-.27.28-.39.01-.01.02-.03.03-.04.1-.12.21-.23.33-.34.96-.91 2.26-1.65 1.99-3.56-.24-1.74-1.61-3.21-3.35-3.47z"/>',info:'<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-.55 0-1-.45-1-1v-4c0-.55.45-1 1-1s1 .45 1 1v4c0 .55-.45 1-1 1zm1-8h-2V7h2v2z"/>',ios_share:'<path d="M18 8h-2c-.55 0-1 .45-1 1s.45 1 1 1h2v11H6V10h2c.55 0 1-.45 1-1s-.45-1-1-1H6c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z"/><path d="M12 16c.55 0 1-.45 1-1V5h1.79c.45 0 .67-.54.35-.85l-2.79-2.79c-.2-.2-.51-.2-.71 0L8.85 4.15a.5.5 0 0 0 .36.85H11v10c0 .55.45 1 1 1z"/>',keyboard_arrow_right:'<path d="M9.29 15.88 13.17 12 9.29 8.12a.996.996 0 1 1 1.41-1.41l4.59 4.59c.39.39.39 1.02 0 1.41L10.7 17.3a.996.996 0 0 1-1.41 0c-.38-.39-.39-1.03 0-1.42z"/>',keyboard_double_arrow_left:'<path d="M18.29 17.29a.996.996 0 0 0 0-1.41L14.42 12l3.88-3.88a.996.996 0 1 0-1.41-1.41L12.3 11.3a.996.996 0 0 0 0 1.41l4.59 4.59c.38.38 1.01.38 1.4-.01z"/><path d="M11.7 17.29a.996.996 0 0 0 0-1.41L7.83 12l3.88-3.88a.996.996 0 1 0-1.41-1.41L5.71 11.3a.996.996 0 0 0 0 1.41l4.59 4.59c.38.38 1.01.38 1.4-.01z"/>',keyboard_double_arrow_right:'<path d="M5.7 6.71a.996.996 0 0 0 0 1.41L9.58 12 5.7 15.88a.996.996 0 1 0 1.41 1.41l4.59-4.59a.996.996 0 0 0 0-1.41L7.12 6.71c-.39-.39-1.03-.39-1.42 0z"/><path d="M12.29 6.71a.996.996 0 0 0 0 1.41L16.17 12l-3.88 3.88a.996.996 0 1 0 1.41 1.41l4.59-4.59a.996.996 0 0 0 0-1.41L13.7 6.7c-.38-.38-1.02-.38-1.41.01z"/>',language:'<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 0 1 5.08 16zm2.95-8H5.08a7.987 7.987 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>',lock:'<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z"/>',open_in_new:'<path d="M18 19H6c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h5c.55 0 1-.45 1-1s-.45-1-1-1H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6c0-.55-.45-1-1-1s-1 .45-1 1v5c0 .55-.45 1-1 1zM14 4c0 .55.45 1 1 1h2.59l-9.13 9.13a.996.996 0 1 0 1.41 1.41L19 6.41V9c0 .55.45 1 1 1s1-.45 1-1V4c0-.55-.45-1-1-1h-5c-.55 0-1 .45-1 1z"/>',password:'<path d="M3 17h18c.55 0 1 .45 1 1s-.45 1-1 1H3c-.55 0-1-.45-1-1s.45-1 1-1zm-.5-4.43c.36.21.82.08 1.03-.28l.47-.82.48.83c.21.36.67.48 1.03.28.36-.21.48-.66.28-1.02l-.49-.84h.95c.41 0 .75-.34.75-.75s-.34-.75-.75-.75H5.3l.47-.82c.21-.36.09-.82-.27-1.03a.764.764 0 0 0-1.03.28L4 8.47l-.47-.82a.764.764 0 0 0-1.03-.28c-.36.21-.48.67-.27 1.03l.47.82h-.95c-.41 0-.75.34-.75.75s.34.75.75.75h.95l-.48.83c-.2.36-.08.82.28 1.02zm8 0c.36.21.82.08 1.03-.28l.47-.82.48.83c.21.36.67.48 1.03.28.36-.21.48-.66.28-1.02l-.48-.83h.95c.41 0 .75-.34.75-.75s-.34-.75-.75-.75h-.96l.47-.82a.76.76 0 0 0-.27-1.03.746.746 0 0 0-1.02.27l-.48.82-.47-.82a.742.742 0 0 0-1.02-.27c-.36.21-.48.67-.27 1.03l.47.82h-.96a.74.74 0 0 0-.75.74c0 .41.34.75.75.75h.95l-.48.83c-.2.36-.08.82.28 1.02zM23 9.97c0-.41-.34-.75-.75-.75h-.95l.47-.82a.76.76 0 0 0-.27-1.03.746.746 0 0 0-1.02.27l-.48.83-.47-.82a.742.742 0 0 0-1.02-.27c-.36.21-.48.67-.27 1.03l.47.82h-.95a.743.743 0 0 0-.76.74c0 .41.34.75.75.75h.95l-.48.83a.74.74 0 0 0 .28 1.02c.36.21.82.08 1.03-.28l.47-.82.48.83c.21.36.67.48 1.03.28.36-.21.48-.66.28-1.02l-.48-.83h.95c.4-.01.74-.35.74-.76z"/>',people_alt:'<path fill-rule="evenodd" d="M16.67 13.13C18.04 14.06 19 15.32 19 17v3h3c.55 0 1-.45 1-1v-2c0-2.18-3.57-3.47-6.33-3.87z"/><circle cx="9" cy="8" r="4" fill-rule="evenodd"/><path fill-rule="evenodd" d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4c-.47 0-.91.1-1.33.24a5.98 5.98 0 0 1 0 7.52c.42.14.86.24 1.33.24zm-6 1c-2.67 0-8 1.34-8 4v2c0 .55.45 1 1 1h14c.55 0 1-.45 1-1v-2c0-2.66-5.33-4-8-4z"/>',people_alt_outlined:'<path d="M16.67 13.13C18.04 14.06 19 15.32 19 17v3h4v-3c0-2.18-3.57-3.47-6.33-3.87zM15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4c-.47 0-.91.1-1.33.24a5.98 5.98 0 0 1 0 7.52c.42.14.86.24 1.33.24zm-6 0c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 7c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4zm6 5H3v-.99C3.2 16.29 6.3 15 9 15s5.8 1.29 6 2v1z"/>',person_add:'<path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V8c0-.55-.45-1-1-1s-1 .45-1 1v2H2c-.55 0-1 .45-1 1s.45 1 1 1h2v2c0 .55.45 1 1 1s1-.45 1-1v-2h2c.55 0 1-.45 1-1s-.45-1-1-1H6zm9 4c-2.67 0-8 1.34-8 4v1c0 .55.45 1 1 1h14c.55 0 1-.45 1-1v-1c0-2.66-5.33-4-8-4z"/>',power_settings_new:'<path d="M12 3c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1s1-.45 1-1V4c0-.55-.45-1-1-1zm5.14 2.86a.99.99 0 0 0-.01 1.39c1.13 1.2 1.83 2.8 1.87 4.57.09 3.83-3.08 7.13-6.91 7.17A6.981 6.981 0 0 1 5 12c0-1.84.71-3.51 1.87-4.76.37-.39.37-1-.01-1.38a.993.993 0 0 0-1.43.02A8.92 8.92 0 0 0 3 11.74c-.14 4.88 3.83 9.1 8.71 9.25 5.1.16 9.29-3.93 9.29-9 0-2.37-.92-4.51-2.42-6.11-.38-.41-1.04-.42-1.44-.02z"/>',power_settings_new_off:'<path d="M12 3C11.45 3 11 3.45 11 4L11 8.172L13 10.172L13 4C13 3.45 12.55 3 12 3ZM19.617 16.788C20.493 15.399 21 13.754 21 11.99C21 9.62 20.08 7.48 18.58 5.88C18.2 5.47 17.54 5.46 17.14 5.86A.99 .99 0 0 0 17.13 7.25C18.26 8.45 18.96 10.05 19 11.82C19.029 13.071 18.711 14.265 18.136 15.307ZM16.166 17.58C15.018 18.448 13.606 18.974 12.09 18.99A6.981 6.981 0 0 1 5 12C5 10.427 5.519 8.978 6.395 7.809L4.98 6.394A8.92 8.92 0 0 0 3 11.74C2.86 16.62 6.83 20.84 11.71 20.99C13.945 21.06 16.004 20.314 17.614 19.028ZM3.517 3.513A1 1 0 0 0 2.103 4.927L19.073 21.897A1 1 0 0 0 20.487 20.483Z"/>',power_settings_new_outlined:'<path d="M13 3h-2v10h2V3zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7A6.995 6.995 0 0 1 7.58 6.58L6.17 5.17A8.932 8.932 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83z"/>',push_pin:'<path fill-rule="evenodd" d="M19 12.87c0-.47-.34-.85-.8-.98A2.997 2.997 0 0 1 16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.38-.93 2.54-2.2 2.89-.46.13-.8.51-.8.98V13c0 .55.45 1 1 1h4.98l.02 7c0 .55.45 1 1 1s1-.45 1-1l-.02-7H18c.55 0 1-.45 1-1v-.13z"/>',receipt_long:'<path d="M14 9h-4c-.55 0-1-.45-1-1s.45-1 1-1h4c.55 0 1 .45 1 1s-.45 1-1 1zm0 3h-4c-.55 0-1-.45-1-1s.45-1 1-1h4c.55 0 1 .45 1 1s-.45 1-1 1z"/><path d="M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H4c-.55 0-1 .45-1 1v2c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM15 20H6c-.55 0-1-.45-1-1v-1h10v2zm4-1c0 .55-.45 1-1 1s-1-.45-1-1v-2c0-.55-.45-1-1-1H8V5h11v14z"/><circle cx="17" cy="8" r="1"/><circle cx="17" cy="11" r="1"/>',receipt_long_outlined:'<path d="M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM15 20H6c-.55 0-1-.45-1-1v-1h10v2zm4-1c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14z"/><path d="M9 7h6v2H9zm7 0h2v2h-2zm-7 3h6v2H9zm7 0h2v2h-2z"/>',refresh:'<path d="M17.65 6.35a7.95 7.95 0 0 0-6.48-2.31c-3.67.37-6.69 3.35-7.1 7.02C3.52 15.91 7.27 20 12 20a7.98 7.98 0 0 0 7.21-4.56c.32-.67-.16-1.44-.9-1.44-.37 0-.72.2-.88.53a5.994 5.994 0 0 1-6.8 3.31c-2.22-.49-4.01-2.3-4.48-4.52A6.002 6.002 0 0 1 12 6c1.66 0 3.14.69 4.22 1.78l-1.51 1.51c-.63.63-.19 1.71.7 1.71H19c.55 0 1-.45 1-1V6.41c0-.89-1.08-1.34-1.71-.71l-.64.65z"/>',remove:'<path d="M18 13H6c-.55 0-1-.45-1-1s.45-1 1-1h12c.55 0 1 .45 1 1s-.45 1-1 1z"/>',restart_alt:'<path d="M12 5V3.21c0-.45-.54-.67-.85-.35l-2.8 2.79c-.2.2-.2.51 0 .71l2.79 2.79c.32.31.86.09.86-.36V7c3.31 0 6 2.69 6 6 0 2.72-1.83 5.02-4.31 5.75-.42.12-.69.52-.69.95 0 .65.62 1.16 1.25.97A7.991 7.991 0 0 0 20 13c0-4.42-3.58-8-8-8zm-6 8c0-1.34.44-2.58 1.19-3.59.3-.4.26-.95-.09-1.31-.42-.42-1.14-.38-1.5.1a7.991 7.991 0 0 0 4.15 12.47c.63.19 1.25-.32 1.25-.97 0-.43-.27-.83-.69-.95C7.83 18.02 6 15.72 6 13z"/>',schedule:'<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-.22-13h-.06c-.4 0-.72.32-.72.72v4.72c0 .35.18.68.49.86l4.15 2.49c.34.2.78.1.98-.24a.71.71 0 0 0-.25-.99l-3.87-2.3V7.72c0-.4-.32-.72-.72-.72z"/>',send:'<path d="m3.4 20.4 17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"/>',settings:'<path d="M19.5 12c0-.23-.01-.45-.03-.68l1.86-1.41c.4-.3.51-.86.26-1.3l-1.87-3.23a.987.987 0 0 0-1.25-.42l-2.15.91c-.37-.26-.76-.49-1.17-.68l-.29-2.31c-.06-.5-.49-.88-.99-.88h-3.73c-.51 0-.94.38-1 .88l-.29 2.31c-.41.19-.8.42-1.17.68l-2.15-.91c-.46-.2-1-.02-1.25.42L2.41 8.62c-.25.44-.14.99.26 1.3l1.86 1.41a7.343 7.343 0 0 0 0 1.35l-1.86 1.41c-.4.3-.51.86-.26 1.3l1.87 3.23c.25.44.79.62 1.25.42l2.15-.91c.37.26.76.49 1.17.68l.29 2.31c.06.5.49.88.99.88h3.73c.5 0 .93-.38.99-.88l.29-2.31c.41-.19.8-.42 1.17-.68l2.15.91c.46.2 1 .02 1.25-.42l1.87-3.23c.25-.44.14-.99-.26-1.3l-1.86-1.41c.03-.23.04-.45.04-.68zm-7.46 3.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/>',sim_card:'<path d="M19.99 4c0-1.1-.89-2-1.99-2h-7.17c-.53 0-1.04.21-1.42.59L4.59 7.41C4.21 7.79 4 8.3 4 8.83V20c0 1.1.9 2 2 2h12.01c1.1 0 1.99-.9 1.99-2l-.01-16zM8 19c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm8 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-8-4c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1zm4 4c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1zm0-6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm4 2c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1z"/>',sms:'<path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 11H7V9h2v2zm4 0h-2V9h2v2zm4 0h-2V9h2v2z"/>',swap_horiz:'<path d="m6.14 11.86-2.78 2.79c-.19.2-.19.51 0 .71l2.78 2.79c.31.32.85.09.85-.35V16H13c.55 0 1-.45 1-1s-.45-1-1-1H6.99v-1.79c0-.45-.54-.67-.85-.35zm14.51-3.21-2.78-2.79c-.31-.32-.85-.09-.85.35V8H11c-.55 0-1 .45-1 1s.45 1 1 1h6.01v1.79c0 .45.54.67.85.35l2.78-2.79c.2-.19.2-.51.01-.7z"/>',sync:'<path d="M12 4V2.21c0-.45-.54-.67-.85-.35l-2.8 2.79c-.2.2-.2.51 0 .71l2.79 2.79c.32.31.86.09.86-.36V6c3.31 0 6 2.69 6 6 0 .79-.15 1.56-.44 2.25-.15.36-.04.77.23 1.04.51.51 1.37.33 1.64-.34.37-.91.57-1.91.57-2.95 0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-.79.15-1.56.44-2.25.15-.36.04-.77-.23-1.04-.51-.51-1.37-.33-1.64.34C4.2 9.96 4 10.96 4 12c0 4.42 3.58 8 8 8v1.79c0 .45.54.67.85.35l2.79-2.79c.2-.2.2-.51 0-.71l-2.79-2.79a.5.5 0 0 0-.85.36V18z"/>',toggle_on:'<path d="M17 7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h10c2.76 0 5-2.24 5-5s-2.24-5-5-5zm0 8c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>',undo:'<path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L3.71 8.71C3.08 8.08 2 8.52 2 9.41V15c0 .55.45 1 1 1h5.59c.89 0 1.34-1.08.71-1.71l-1.91-1.91c1.39-1.16 3.16-1.88 5.12-1.88 3.16 0 5.89 1.84 7.19 4.5.27.56.91.84 1.5.64.71-.23 1.07-1.04.75-1.72C20.23 10.42 16.65 8 12.5 8z"/>',warning_amber:'<path d="M12 5.99 19.53 19H4.47L12 5.99M2.74 18c-.77 1.33.19 3 1.73 3h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18zM11 11v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zm0 5h2v2h-2z"/>'};var Ss=new Set(["help_outline","receipt_long","receipt_long_outlined","arrow_back","send","call_received","backspace","keyboard_arrow_right"]);function C({name:e,size:t=24,color:n,className:r="",label:s}){let o=["icon",Ss.has(e)?"mirror":"",r].filter(Boolean).join(" ");return c`<svg
        class=${o}
        width=${t}
        height=${t}
        viewBox="0 0 24 24"
        style=${n?`color:${n}`:void 0}
        role=${s?"img":void 0}
        aria-label=${s}
        aria-hidden=${s?void 0:"true"}
        dangerouslySetInnerHTML=${{__html:Cn[e]??""}}
    ></svg>`}function ue(e=0){let[,t]=S(Date.now());return A(()=>{let n,r=()=>{clearTimeout(n);let s=Date.now();t(s),n=setTimeout(r,1e3-Math.max(0,s-e)%1e3)};return r(),document.addEventListener("visibilitychange",r),window.addEventListener("pageshow",r),()=>{clearTimeout(n),document.removeEventListener("visibilitychange",r),window.removeEventListener("pageshow",r)}},[e]),Date.now()}function j({name:e,size:t=40}){return c`<img class="tile" src=${`img/tiles/${e}.svg`} width=${t} height=${t} alt="" />`}function W({size:e=22,stroke:t=2.5,color:n="var(--primary)"}){let r=20-t;return c`<svg class="spinner" width=${e} height=${e} viewBox="0 0 40 40" style=${`color:${n}`} aria-hidden="true">
        <circle cx="20" cy="20" r=${r} stroke-width=${t*40/e} />
    </svg>`}function w({variant:e="filled",className:t="",icon:n,children:r,...s}){return c`<button type="button" class=${`btn btn--${e} ${t}`} ...${s}>
        ${n&&c`<${C} name=${n} size=${18} />`}
        ${r}
    </button>`}function D({icon:e,label:t,size:n=24,color:r,...s}){return c`<button type="button" class="icon-button" aria-label=${t} title=${t} style=${r?`color:${r}`:void 0} ...${s}>
        <${C} name=${e} size=${n} />
    </button>`}function N({label:e,value:t,onInput:n,placeholder:r,icon:s,error:o,ltr:a=!1,rounded:d=!1,type:_="text",inputMode:u,autoComplete:l="off",multiline:h=!1,autoFocus:p=!1,maxLength:f,onEnter:m}){let y=Q(null);A(()=>{!p||!y.current||(y.current.focus(),y.current.select?.())},[]);let $=["field",d?"field--rounded":"",s?"field--with-icon":"",o?"field--error":"",t?"field--floating":"",e?"":"field--no-label"].join(" "),g={class:`field__input ${a?"ltr":""}`,value:t,placeholder:r??"",autocomplete:l,autocorrect:"off",autocapitalize:"off",spellcheck:!1,inputmode:u,maxLength:f,ref:y,dir:a?"ltr":"auto",onInput:v=>n(v.currentTarget.value),onKeyDown:m&&!h?v=>v.key==="Enter"&&m():void 0};return c`<label class=${$}>
        <div class="field__box">
            ${s&&c`<${C} name=${s} className="field__icon" />`}
            ${h?c`<textarea ...${g} rows="4"></textarea>`:c`<input type=${_} ...${g} />`}
            ${e&&c`<span class="field__label">${e}</span>`}
        </div>
        ${o&&c`<p class="field__support">${o}</p>`}
    </label>`}function ze({checked:e,onChange:t,disabled:n=!1,label:r}){return c`<button
        type="button"
        role="switch"
        aria-checked=${e?"true":"false"}
        aria-label=${r}
        class=${`switch ${e?"switch--on":""}`}
        disabled=${n}
        onClick=${()=>t(!e)}
    ></button>`}function En({checked:e}){return c`<span class=${`radio ${e?"radio--on":""}`} aria-hidden="true"></span>`}function B({title:e,icon:t,onDismiss:n,actions:r,children:s,centerTitle:o=!1}){let a=Q(null);return An(n),Rn(a),c`<div class="scrim" onClick=${d=>d.target===d.currentTarget&&n?.()}>
        <div class="dialog" ref=${a} tabindex="-1" role="dialog" aria-modal="true" aria-label=${e}>
            ${t&&c`<div class="dialog__icon"><${C} name=${t} /></div>`}
            ${e&&c`<h2 class=${`dialog__title ${o||t?"dialog__title--center":""}`}>${e}</h2>`}
            <div class="dialog__body">${s}</div>
            ${r&&c`<div class="dialog__actions">${r}</div>`}
        </div>
    </div>`}function xn({onDismiss:e,children:t,label:n}){let r=Q(null);return An(e),Rn(r),c`<div class="scrim sheet-scrim" onClick=${s=>s.target===s.currentTarget&&e()}>
        <div class="sheet" ref=${r} tabindex="-1" role="dialog" aria-modal="true" aria-label=${n}>
            <div class="sheet__handle"></div>
            <div class="sheet__body">${t}</div>
        </div>
    </div>`}var ks='button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function Rn(e){A(()=>{let t=e.current,n=document.activeElement;t&&!t.contains(document.activeElement)&&t.focus({preventScroll:!0});let r=s=>{if(s.key!=="Tab"||!t)return;let o=[...t.querySelectorAll(ks)];if(o.length===0){s.preventDefault();return}let a=o[0],d=o[o.length-1];s.shiftKey&&(document.activeElement===a||document.activeElement===t)?(s.preventDefault(),d.focus()):!s.shiftKey&&document.activeElement===d&&(s.preventDefault(),a.focus())};return document.addEventListener("keydown",r),()=>{document.removeEventListener("keydown",r),n?.focus&&document.contains(n)&&n.focus({preventScroll:!0})}},[])}function An(e){A(()=>{if(!e)return;let t=n=>n.key==="Escape"&&e();return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[e])}function ft({store:e,low:t=!1}){let[n,r]=S([]);A(()=>e.onMessage(o=>r(a=>[...a,{...o,id:Math.random()}])),[e]);let s=n[0];return A(()=>{if(!s)return;let o=setTimeout(()=>r(a=>a.slice(1)),s.action?8e3:4e3);return()=>clearTimeout(o)},[s]),s?c`<div class=${`snackbar-host ${t?"snackbar-host--low":""}`} role="status" aria-live="polite">
        <div class="snackbar">
            <span class="snackbar__text">${s.text}</span>
            ${s.action&&c`<button
                type="button"
                class="snackbar__action"
                onClick=${()=>{s.action.run(),r(o=>o.slice(1))}}
            >
                ${s.action.label}
            </button>`}
        </div>
    </div>`:null}function ve(){let e=navigator.userAgent||"";return/iPhone|iPad|iPod/.test(e)||e.includes("Macintosh")&&navigator.maxTouchPoints>1}function Ue(){return window.matchMedia?.("(display-mode: standalone)").matches===!0||navigator.standalone===!0}function Mn(e,t){let n=ve()?"&":"?";return`sms:${e}${n}body=${encodeURIComponent(t)}`}function Ln(e){let t=new CustomEvent("parla:sms",{cancelable:!0,detail:{uri:e}});window.dispatchEvent(t)&&(window.location.href=e)}async function Tn(){try{return navigator.clipboard?.readText?await navigator.clipboard.readText():null}catch{return null}}async function He(e){try{return await navigator.clipboard.writeText(e),!0}catch{return!1}}function Dn(e=20){try{navigator.vibrate?.(e)}catch{}}var ht=72,ws=8,Cs=.82;function On({onLabel:e,offLabel:t,onSubLabel:n,a11yLabel:r,enabled:s,pendingSide:o,showCenterSpinner:a,onTurnOn:d,onTurnOff:_}){let u=Q(null),l=Q(null),h=Q(null),p=Q(o),[f,m]=S(320),[y,$]=S(0),[g,v]=S(null),[k,b]=S(!1);p.current=o,bn(()=>{let T=()=>u.current&&m(u.current.clientWidth);return T(),window.addEventListener("resize",T),()=>window.removeEventListener("resize",T)},[]);let x=Math.max(1,(f-ht)/2-ws),I=x*Cs;A(()=>{l.current||$(o==="ON"?x:o==="OFF"?-x:0)},[o,x]);let ie=T=>{if(l.current=null,h.current=null,v(null),b(!1),T==="ON")$(x),d();else if(T==="OFF")$(-x),_();else{$(0);return}setTimeout(()=>{!p.current&&!l.current&&$(0)},1500)},ot=T=>{!s||T.button>0||(T.currentTarget.setPointerCapture?.(T.pointerId),l.current={startX:T.clientX,startOffset:y,pointerId:T.pointerId},b(!0))},it=T=>{let re=l.current;if(!re||re.pointerId!==T.pointerId)return;let lt=Math.max(-x,Math.min(x,re.startOffset+T.clientX-re.startX));$(lt);let Re=lt>=I?"ON":lt<=-I?"OFF":null;Re&&Re!==h.current&&Dn(25),h.current=Re,v(Re)},G=T=>{let re=l.current;!re||re.pointerId!==T.pointerId||ie(h.current)},Y=()=>{l.current&&ie(null)},ae=Math.min(1,Math.abs(y)/x),Bt=y>0,ps=s||o!==null||a,at=f/2,Kt=at+y,jt=Math.min(at,Kt)-ht/2,fs=Math.max(at,Kt)+ht/2,hs=Bt?`rgba(18, 184, 134, ${.1+.22*ae})`:`rgba(75, 75, 94, ${.1+.22*ae})`,me;return o!==null||a?me=c`<${W} size=${28} stroke=${3} color="var(--warn-deep)" />`:g==="ON"||Bt&&ae>.05?me=c`<${C} name="keyboard_double_arrow_right" color="var(--on-deep)" />`:ae>.05?me=c`<${C} name="keyboard_double_arrow_left" color="var(--off)" />`:me=c`<${C} name="swap_horiz" />`,c`<div
        ref=${u}
        class=${`swipe ${ps?"":"swipe--disabled"}`}
        role="group"
        aria-label=${r}
    >
        ${ae>.02&&c`<div class="swipe__trail" style=${`left:${jt}px;width:${fs-jt}px;background:${hs}`}></div>`}
        <div class=${`swipe__end swipe__end--off ${g==="OFF"||o==="OFF"?"swipe__end--hot":""}`}>
            <${C} name="power_settings_new_off" size=${22} />
            <span class="swipe__label">${t}</span>
        </div>
        <div class=${`swipe__end swipe__end--on ${g==="ON"||o==="ON"?"swipe__end--hot":""}`}>
            <${C} name="power_settings_new" size=${22} />
            <span class="swipe__label">${e}</span>
            ${n&&c`<span class="swipe__sublabel">${n}</span>`}
        </div>
        ${s&&o===null&&!a&&ae<.05&&c`<div class="swipe__chevrons" aria-hidden="true">
            <${C} name="keyboard_double_arrow_left" />
            <${C} name="keyboard_double_arrow_right" />
        </div>`}
        <div
            class=${`swipe__knob ${k?"":"swipe__knob--animate"}`}
            style=${`transform:translateX(${y}px)`}
            onPointerDown=${ot}
            onPointerMove=${it}
            onPointerUp=${G}
            onPointerCancel=${Y}
            onLostPointerCapture=${Y}
        >
            ${me}
        </div>
        ${s&&c`<button type="button" class="sr-only" onClick=${d}>${e}</button>
            <button type="button" class="sr-only" onClick=${_}>${t}</button>`}
    </div>`}function Nn(e){if(e.length<2)return!1;let t=new Set;for(let r=1;r<e.length;r+=1)t.add(e.charCodeAt(r)-e.charCodeAt(r-1));if(t.size!==1)return!1;let[n]=t;return n===0||n===1||n===-1}function In(e){if(e<5)return 0;let t=Math.min(e-5,16);return Math.min(3e4*2**t,18e5)}function Pn(e){return Math.max(5-e,0)}function Es(e){return e>=3e4}function zn(e,t,n){return Es(e)&&t>n}function Fn(){return!!globalThis.crypto?.subtle&&globalThis.isSecureContext!==!1}function Un(e){let t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function Hn(e){try{let t=atob(e);return Uint8Array.from(t,n=>n.charCodeAt(0))}catch{return null}}async function qn(e,t,n){let r=await crypto.subtle.importKey("raw",new TextEncoder().encode(e),"PBKDF2",!1,["deriveBits"]),s=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:t,iterations:n},r,256);return new Uint8Array(s)}async function Vn(e,t=6e4){let n=crypto.getRandomValues(new Uint8Array(16));return{salt:Un(n),hash:Un(await qn(e,n,t)),iterations:t}}async function Yn(e,t){if(!t||!(t.iterations>0))return!1;let n=Hn(t.salt),r=Hn(t.hash);if(!n?.length||!r?.length)return!1;let s=await qn(e,n,t.iterations);if(s.length!==r.length)return!1;let o=0;for(let a=0;a<s.length;a+=1)o|=s[a]^r[a];return o===0}var ye=Object.freeze(["RELAY_1","RELAY_2"]);function Bn(e){return e==="RELAY_1"?1:2}function X(e){return e==="RELAY_1"?"REL1":"REL2"}function Kn(e){switch(e){case"REL1":return["RELAY_1"];case"REL2":return["RELAY_2"];case"RELX":return["RELAY_1","RELAY_2"];default:throw new Error(`Unknown relay target ${e}`)}}var R=Object.freeze({LATCH:"LATCH",PULSE:"PULSE"}),K=Object.freeze({STATUS:"STATUS",NETWORK:"NETWORK",CLOCK:"CLOCK",DATE:"DATE",REBOOT:"REBOOT"}),O=Object.freeze({USER:"USER",ADMIN:"ADMIN"}),se=Object.freeze(["MCI","IRANCELL","RIGHTEL","SHATEL"]),be=Object.freeze({MCI:{balanceSupported:!0,website:"https://my.mci.ir/"},IRANCELL:{balanceSupported:!0,website:"https://my.irancell.ir/"},RIGHTEL:{balanceSupported:!0,website:"https://my.rightel.ir/"},SHATEL:{balanceSupported:!1,website:null}});function q(e,t={}){return{id:e,isActive:!1,mode:R.LATCH,pulseSeconds:5,isPending:!1,pendingSinceMs:null,pendingUntilMs:null,lastReplyAtMs:null,lastReplyError:null,modeSavedAtMs:null,...t}}function Fe(){return{RELAY_1:q("RELAY_1"),RELAY_2:q("RELAY_2")}}function qe(){return{storage:null,statusRelay1On:null,statusRelay2On:null,statusAtMs:null,network:null,rssi:null,networkAtMs:null,clock:null,clockAtMs:null,date:null,dateAtMs:null,pending:null,pendingSinceMs:null,lastError:null,lastErrorQuery:null,lastErrorAtMs:null}}function jn(){return{devicePhoneNumber:"",securityPin:"",relay1CustomName:"",relay2CustomName:"",relay1Mode:null,relay1PulseSeconds:0,relay2Mode:null,relay2PulseSeconds:0,setupCompleted:!1,appRole:O.USER,operator:null}}function Wn(e,t){return t==="RELAY_1"?e.relay1Mode:e.relay2Mode}function Gn(e,t){return t==="RELAY_1"?e.relay1PulseSeconds:e.relay2PulseSeconds}function _e(e,t,n){let r=t==="RELAY_1"?e.relay1CustomName:e.relay2CustomName;return r&&r.trim()?r:n}var M=Object.freeze({turnOn:e=>({type:"TurnOn",target:e}),turnOff:e=>({type:"TurnOff",target:e}),queryStatus:(e="RELX")=>({type:"QueryStatus",target:e}),configureLatch:e=>({type:"ConfigureLatch",target:e}),configurePulse:(e,t)=>({type:"ConfigurePulse",target:e,seconds:t}),setDeviceClock(e,t,n){if(!de(e,0,23))throw new RangeError("Hour must be 00..23");if(!de(t,0,59))throw new RangeError("Minute must be 00..59");if(!de(n,0,59))throw new RangeError("Second must be 00..59");return{type:"SetDeviceClock",hour:e,minute:t,second:n}},queryDeviceClock:()=>({type:"QueryDeviceClock"}),setDeviceDate(e,t,n){let r=e>=2e3?e-2e3:e;if(!de(r,0,99))throw new RangeError("Year must be 0..99 or 2000..2099");if(!de(t,1,12))throw new RangeError("Month must be 01..12");let s=2e3+r,a=[31,s%4===0&&s%100!==0||s%400===0?29:28,31,30,31,30,31,31,30,31,30,31][t-1];if(!de(n,1,a))throw new RangeError(`Day must be valid for ${s}-${t}`);return{type:"SetDeviceDate",year:e,month:t,day:n,twoDigitYear:r}},queryDeviceDate:()=>({type:"QueryDeviceDate"}),queryAntennaStatus:()=>({type:"QueryAntennaStatus"}),queryDeviceStatus:()=>({type:"QueryDeviceStatus"}),deviceReboot:(e=null)=>({type:"DeviceReboot",pin:e}),deviceFactoryReset:(e=null)=>({type:"DeviceFactoryReset",pin:e}),armOtp:()=>({type:"ArmOtp"}),addUser:e=>({type:"AddUser",phone:mt(e)}),removeUser:e=>({type:"RemoveUser",phone:mt(e)}),listUsers:()=>({type:"ListUsers"}),clearUsers:()=>({type:"ClearUsers"}),setSecondAdmin:e=>({type:"SetSecondAdmin",phone:mt(e)}),changePin:(e,t)=>({type:"ChangePin",currentPin:e,newPin:t})});function de(e,t,n){return Number.isInteger(e)&&e>=t&&e<=n}function mt(e){if(typeof e!="string"||e.trim()==="")throw new RangeError("Phone number cannot be blank");return e}var xs=/^\+989\d{9}$/;function Qn(e){let t=e.charCodeAt(0);return t>=48&&t<=57?e:t>=1776&&t<=1785?String.fromCharCode(48+t-1776):t>=1632&&t<=1641?String.fromCharCode(48+t-1632):null}function z(e){let t="";for(let r of String(e??"")){let s=Qn(r);s!==null?t+=s:r==="+"&&(t+=r)}let n;return t.startsWith("+98")?n=t:t.startsWith("0098")?n="+"+t.slice(2):t.startsWith("98")&&t.length===12?n="+"+t:t.startsWith("09")?n="+98"+t.slice(1):t.startsWith("9")&&t.length===10?n="+98"+t:n=t,xs.test(n)?n:null}function L(e,t=!1){let n="";for(let s of String(e??"").trim()){let o=Qn(s);if(o===null)return null;n+=o}return(t?n.length<=4:n.length===4)?n:null}function Zn(e,t){let n=z(e),r=z(t);if(n!==null&&r!==null)return n===r;let s=String(e??"").replace(/\D/g,""),o=String(t??"").replace(/\D/g,"");if(!s||!o)return!1;if(s===o)return!0;let a=10;return s.length>=a&&o.length>=a?s.slice(-a)===o.slice(-a):Math.min(s.length,o.length)>=7&&(s.endsWith(o)||o.endsWith(s))}var Rs=4,As="؜‎‏‪‫‬‭‮⁦⁧⁨⁩",Ms=new RegExp("^\\p{Zs}$","u"),J=class extends Error{constructor(t,n){super(n),this.name="EncoderRejection",this.kind=t}},V=e=>String(e).padStart(2,"0");function Xn(e){return`DEV REG PIN=${vt(e)}`}function yt(e,t){switch(e.type){case"TurnOn":return`CMD ${e.target} ON`;case"TurnOff":return`CMD ${e.target} OFF`;case"QueryStatus":return`CMD ${e.target} STATUS`;case"ConfigureLatch":return`SET ${e.target} LCH`;case"ConfigurePulse":return`SET ${e.target} PLS ${Ve(e.seconds)}S`;case"SetDeviceClock":return`DEV CLK ${V(e.hour)} ${V(e.minute)} ${V(e.second)}`;case"QueryDeviceClock":return"DEV CLK STATUS";case"SetDeviceDate":return`DEV DAT ${V(e.twoDigitYear)} ${V(e.month)} ${V(e.day)}`;case"QueryDeviceDate":return"DEV DAT STATUS";case"QueryAntennaStatus":return"DEV ANT STATUS";case"QueryDeviceStatus":return"DEV STATUS";case"DeviceReboot":return`DEV REB ${vt(e.pin??t.securityPin)}`;case"DeviceFactoryReset":return gt("SMS factory reset");case"ArmOtp":return"DEV OTP";case"AddUser":return`SET USR ADD ${$t(e.phone)}`;case"RemoveUser":return`SET USR DEL ${$t(e.phone)}`;case"ListUsers":return"SET USR LIST";case"ClearUsers":return gt("Clearing all users");case"SetSecondAdmin":{let n=$t(e.phone),r=vt(t.securityPin);return`SET ADM2 ${n} PIN=${r}`}case"ChangePin":return gt("Changing the PIN");default:throw new Error(`Unknown command ${e.type}`)}}function Jn(e){switch(e.type){case"TurnOn":return`CMD ${e.target} ON`;case"TurnOff":return`CMD ${e.target} OFF`;case"QueryStatus":return`CMD ${e.target} STATUS`;case"ConfigurePulse":return`SET ${e.target} PLS ${Ve(e.seconds)}S`;case"ConfigureLatch":return`SET ${e.target} LCH`;case"SetDeviceClock":return`DEV CLK ${V(e.hour)} ${V(e.minute)} ${V(e.second)}`;case"QueryDeviceClock":return"DEV CLK STATUS";case"SetDeviceDate":return`DEV DAT ${V(e.twoDigitYear)} ${V(e.month)} ${V(e.day)}`;case"QueryDeviceDate":return"DEV DAT STATUS";case"QueryAntennaStatus":return"DEV ANT STATUS";case"QueryDeviceStatus":return"DEV STATUS";case"DeviceReboot":return"DEV REB";case"DeviceFactoryReset":return"DEV RST";case"ArmOtp":return"DEV OTP";case"AddUser":return`SET USR ADD ${e.phone.trim()}`;case"RemoveUser":return`SET USR DEL ${e.phone.trim()}`;case"ListUsers":return"SET USR LIST";case"ClearUsers":return"Clear Users";case"SetSecondAdmin":return`SET ADM2 ${e.phone.trim()}`;case"ChangePin":return"Change PIN";default:return e.type}}function Ve(e){return Math.min(60,Math.max(1,Math.trunc(e)))}function vt(e){let t=String(e??"").trim();if(t.length!==Rs||!/^[0-9]+$/.test(t))throw new J("argument","The admin PIN must be exactly four digits (0-9)");return t}function $t(e){let t=String(e??""),n=[...t].every(Ls)?z(t):null;if(n===null)throw new J("argument","The phone number must be an Iranian mobile number");return n}function Ls(e){let t=e.charCodeAt(0);return t>=48&&t<=57||t>=1776&&t<=1785||t>=1632&&t<=1641||e==="+"||e===" "||e==="-"||e==="("||e===")"||Ms.test(e)?!0:As.includes(e)}function gt(e){throw new J("unsupported",`${e} is not supported by this controller firmware`)}var U=12e4,Be=6e4;function H(e){return e.sinceMs+(e.expectation?.kind==="actuation"?Be:U)}function St(e){switch(e.type){case"TurnOn":return{kind:"actuation",target:e.target,action:"ON"};case"TurnOff":return{kind:"actuation",target:e.target,action:"OFF"};case"QueryStatus":return{kind:"actuation",target:e.target,action:"STATUS"};case"ConfigureLatch":return{kind:"mode",target:e.target,mode:R.LATCH,pulseSeconds:0};case"ConfigurePulse":return{kind:"mode",target:e.target,mode:R.PULSE,pulseSeconds:Ve(e.seconds)};case"QueryDeviceStatus":return{kind:"device",query:K.STATUS};case"QueryAntennaStatus":return{kind:"device",query:K.NETWORK};case"QueryDeviceClock":case"SetDeviceClock":return{kind:"device",query:K.CLOCK};case"QueryDeviceDate":case"SetDeviceDate":return{kind:"device",query:K.DATE};case"DeviceReboot":return{kind:"device",query:K.REBOOT};case"AddUser":return{kind:"other",confirmation:"USER_ADDED"};case"RemoveUser":return{kind:"other",confirmation:"USER_DELETED"};case"ListUsers":return{kind:"other",confirmation:"USER_LIST"};case"SetSecondAdmin":return{kind:"other",confirmation:"SECOND_ADMIN_SET"};case"ArmOtp":return{kind:"other",confirmation:"OTP_ARMED"};default:return null}}function ee(e){switch(e.kind){case"actuation":return`A:${e.target}:${e.action}`;case"mode":return`M:${e.target}:${e.mode}:${e.pulseSeconds}`;case"device":return`D:${e.query}`;default:return`O:${e.confirmation}`}}function te(e){return e.kind==="actuation"||e.kind==="mode"?Kn(e.target):[]}var Ye=Object.freeze({settled:[],answered:[],releasedRelays:[],releasesDevice:!1,rejection:null}),ne=class e{constructor(){this.outstanding=[],this.relayClaims={RELAY_1:[],RELAY_2:[]},this.deviceClaims=[],this.nextId=1}track(t,n){let r=St(t);if(!r)return null;let s={id:this.nextId++,expectation:r,sinceMs:n,timedOut:!1};this.outstanding.push(s);for(let o of this.claimsOf(r))o.push(s);return this.expire(n),s}expire(t){for(let n of this.outstanding)t>=H(n)&&(n.timedOut=!0);for(let n of this.markers()){let r=n[n.length-1];r&&oe(n,s=>s.timedOut&&s!==r)}oe(this.outstanding,n=>n.timedOut&&!this.holdsAMarker(n))}withdraw(t){oe(this.outstanding,n=>n===t);for(let n of this.claimsOf(t.expectation))oe(n,r=>r===t)}onReply(t,n=!1){let r=Ts(t),s,o=null;if(r.kind==="unrelated")return Ye;if(r.kind==="error"){if(n)return oe(this.outstanding,h=>ee(h.expectation)==="O:OTP_ARMED"),Ye;let l=this.inWindow();if(l.length!==1)return Ye;s=l,o=r.code}else{let l=this.awaited().filter(m=>Is(m,r)),h=new Set(this.inWindow().map(ee)),p=l.filter(m=>h.has(ee(m)));p.length===0&&(p=l);let f=p.filter(m=>m.kind==="actuation"&&m.action==="STATUS");if(s=f.length>0?f:p,s.length===0)return Ye}let a=new Set(s.map(ee)),d=this.outstanding.filter(l=>a.has(ee(l.expectation)));oe(this.outstanding,l=>d.includes(l));let _=ye.filter(l=>bt(this.relayClaims[l],d)),u=bt(this.deviceClaims,d);for(let l of this.markers())bt(l,d)?l.length=0:oe(l,h=>d.includes(h));return{settled:s,answered:d,releasedRelays:_,releasesDevice:u,rejection:o}}isAwaiting(t){return this.relayClaims[t].length>0}isAwaitingDevice(){return this.deviceClaims.length>0}pendingRelay(t){let n=this.relayClaims[t];return n[n.length-1]??null}pendingSince(t){return this.pendingRelay(t)?.sinceMs??null}pendingDevice(){let t=this.deviceClaims[this.deviceClaims.length-1];return!t||t.expectation.kind!=="device"?null:{query:t.expectation.query,sinceMs:t.sinceMs}}awaited(){return er(this.outstanding.map(t=>t.expectation))}inWindow(){return er(this.outstanding.filter(t=>!t.timedOut).map(t=>t.expectation))}requestById(t){return this.allRequests().find(n=>n.id===t)??null}markers(){return[this.relayClaims.RELAY_1,this.relayClaims.RELAY_2,this.deviceClaims]}holdsAMarker(t){return this.markers().some(n=>n[n.length-1]===t)}claimsOf(t){return t.kind==="device"?[this.deviceClaims]:te(t).map(n=>this.relayClaims[n])}allRequests(){let t=[...this.outstanding];for(let n of this.markers())for(let r of n)t.includes(r)||t.push(r);return t}toJSON(){let t=n=>n.map(r=>r.id);return{nextId:this.nextId,requests:this.allRequests().map(n=>({...n})),outstanding:t(this.outstanding),relayClaims:{RELAY_1:t(this.relayClaims.RELAY_1),RELAY_2:t(this.relayClaims.RELAY_2)},deviceClaims:t(this.deviceClaims)}}static fromJSON(t){let n=new e;if(!t||!Array.isArray(t.requests))return n;let r=new Map(t.requests.map(o=>[o.id,{...o}])),s=o=>Array.isArray(o)?o.map(a=>r.get(a)).filter(Boolean):[];return n.nextId=Number.isInteger(t.nextId)?t.nextId:t.requests.length+1,n.outstanding=s(t.outstanding),n.relayClaims={RELAY_1:s(t.relayClaims?.RELAY_1),RELAY_2:s(t.relayClaims?.RELAY_2)},n.deviceClaims=s(t.deviceClaims),n}};function oe(e,t){for(let n=e.length-1;n>=0;n-=1)t(e[n])&&e.splice(n,1)}function bt(e,t){return e.length>0&&t.includes(e[e.length-1])}function er(e){let t=new Map;for(let n of e){let r=ee(n);t.has(r)||t.set(r,n)}return[...t.values()]}var rr=/[ \t\n\u000B\u000C\r]+/;function Ts(e){let t=e.split(rr).filter(n=>n!=="").map(n=>n.toUpperCase());switch(t[0]){case"OK":return Ds(t)??Os(t);case"ERR":return Ns(t);default:return{kind:"unrelated"}}}function Ds(e){let t=new Map,n=new Map,r=1;for(;r<e.length;){let s=e[r++],o;if(s.startsWith("REL1="))o="RELAY_1";else if(s.startsWith("REL2="))o="RELAY_2";else return null;if(t.has(o)||n.has(o))return null;switch(s.slice(5)){case"ON":t.set(o,"ON");break;case"OFF":t.set(o,"OFF");break;case"LCH":n.set(o,{mode:R.LATCH,pulseSeconds:0});break;case"PULSE":if(tr(e[r++])===null)return null;t.set(o,"PULSE");break;case"PLS":{let a=tr(e[r++]);if(a===null)return null;n.set(o,{mode:R.PULSE,pulseSeconds:a});break}default:return null}}return t.size>0&&n.size===0?{kind:"states",values:t}:n.size>0&&t.size===0?{kind:"modes",values:n}:null}function tr(e){if(e===void 0||e.length<2||!e.endsWith("S"))return null;let t=e.slice(0,-1);if(t.length>2||!/^[0-9]+$/.test(t))return null;let n=Number.parseInt(t,10);return n>=1&&n<=60?n:null}function Os(e){let t=e[1];if(t===void 0)return{kind:"unrelated"};let n=(r,s)=>r.length>s.length&&r.startsWith(s);return n(t,"STORE=")?{kind:"device",query:K.STATUS}:n(t,"NET=")?{kind:"device",query:K.NETWORK}:n(t,"CLK=")?{kind:"device",query:K.CLOCK}:n(t,"DAT=")?{kind:"device",query:K.DATE}:t==="REB=ACCEPTED"?{kind:"device",query:K.REBOOT}:t==="USR=ADDED"?{kind:"other",confirmation:"USER_ADDED"}:t==="USR=DELETED"?{kind:"other",confirmation:"USER_DELETED"}:t==="USR"&&e[2]!==void 0&&n(e[2],"P=")?{kind:"other",confirmation:"USER_LIST"}:t==="ADM2=SET"?{kind:"other",confirmation:"SECOND_ADMIN_SET"}:t==="OTP=ARMED"?{kind:"other",confirmation:"OTP_ARMED"}:{kind:"unrelated"}}function Ns(e){let t=e[1];return e.length===2&&t!==void 0&&/^[A-Z_]+$/.test(t)?{kind:"error",code:t}:{kind:"unrelated"}}function nr(e,t){return e.size===t.length&&t.every(n=>e.has(n))}function Is(e,t){switch(e.kind){case"actuation":return t.kind==="states"&&nr(t.values,te(e))&&[...t.values.values()].every(n=>e.action==="ON"?n==="ON"||n==="PULSE":e.action==="OFF"?n==="OFF":n==="ON"||n==="OFF");case"mode":return t.kind==="modes"&&nr(t.values,te(e))&&[...t.values.values()].every(n=>n.mode===e.mode&&n.pulseSeconds===e.pulseSeconds);case"device":return t.kind==="device"&&t.query===e.query;default:return t.kind==="other"&&t.confirmation===e.confirmation}}function sr(e){let t=e.trim().split(rr)[0]?.toUpperCase();return t==="OK"||t==="ERR"||t==="OTP"}var Ct="parla.web.state.v1",Et="parla.web.lock.v1",Ke=500;function or(e=Date.now()){return{settings:jn(),relayStates:Fe(),deviceInfo:qe(),users:[],matcher:new ne,logs:[],nextLogId:1,historySeenAtMs:e,handoff:null,controlFeedback:null,registration:null,sequence:null,tab:"control",installHintDismissed:!1}}function ir(e){return!e||typeof e.number!="string"||!/^\+989\d{9}$/.test(e.number)||!se.includes(e.operator)||!Number.isFinite(e.atMs)?null:{number:e.number,operator:e.operator,atMs:e.atMs}}function Ps(e){let{handoff:t}=e;return JSON.stringify({...e,matcher:e.matcher.toJSON(),controlFeedback:e.controlFeedback?.request?.id??null,registration:ir(e.registration),handoff:t?{...t,body:void 0}:null})}function wt(e,t){return t===null?e===null||["string","number","boolean"].includes(typeof e)?e:null:typeof t=="number"?Number.isFinite(e)?e:t:typeof e==typeof t?e:t}function kt(e,t){let n={...e};if(!t||typeof t!="object")return n;for(let r of Object.keys(e))r in t&&(n[r]=wt(t[r],e[r]));return n}function Se(e,t,n){return t.includes(e)?e:n}function zs(e,t){let n=or(t),r;try{r=JSON.parse(e)}catch{return n}if(!r||typeof r!="object")return n;let s=kt(n.settings,r.settings);s.relay1Mode=Se(s.relay1Mode,[null,"LATCH","PULSE"],null),s.relay2Mode=Se(s.relay2Mode,[null,"LATCH","PULSE"],null),s.appRole=Se(s.appRole,["USER","ADMIN"],"USER"),s.operator=Se(s.operator,[null,...se],null);let o=Array.isArray(r.logs)?r.logs.filter(h=>h&&Number.isFinite(h.id)&&Number.isFinite(h.timestamp)&&typeof h.isOutgoing=="boolean"&&typeof h.rawText=="string"&&typeof h.summary=="string"):[],a=Array.isArray(r.users)?r.users.filter(h=>h&&typeof h.phone=="string"&&typeof h.role=="string"):[],d=Us(r.matcher,t),_="controlFeedback"in r?r.controlFeedback:r.handoff?.requestId,u=d.requestById(_);function l(h){let p=kt(n.relayStates[h],r.relayStates?.[h]),f=d.pendingRelay(h);return p.pendingUntilMs=f?.expectation&&Number.isFinite(f.sinceMs)?H(f):null,p}return{...n,settings:s,relayStates:{RELAY_1:l("RELAY_1"),RELAY_2:l("RELAY_2")},deviceInfo:kt(n.deviceInfo,r.deviceInfo),users:a,matcher:d,controlFeedback:u?.expectation?.kind==="actuation"?{request:u}:null,registration:s.setupCompleted?null:ir(r.registration),logs:o,nextLogId:Math.max(wt(r.nextLogId,1),...o.map(h=>h.id+1)),historySeenAtMs:wt(r.historySeenAtMs,t),handoff:r.handoff&&typeof r.handoff=="object"&&Number.isFinite(r.handoff.atMs)?r.handoff:null,sequence:r.sequence&&typeof r.sequence=="object"&&Number.isFinite(r.sequence.stepStartedAtMs)?r.sequence:null,tab:Se(r.tab,["control","device","admin","history"],"control"),installHintDismissed:r.installHintDismissed===!0}}function Us(e,t){try{let n=ne.fromJSON(e);return n.expire(t),n}catch{return new ne}}function ar(e=globalThis.localStorage,t=Date.now()){let n=e?.getItem(Ct);return n?zs(n,t):or(t)}function Hs(e,t=globalThis.localStorage){try{t?.setItem(Ct,Ps(e))}catch{}}function lr(e=globalThis.localStorage){try{return{verifier:null,failedAttempts:0,pausedUntilMs:0,...JSON.parse(e?.getItem(Et)??"null")}}catch{return{verifier:null,failedAttempts:0,pausedUntilMs:0}}}function cr(e,t=globalThis.localStorage){try{t?.setItem(Et,JSON.stringify(e))}catch{}}function je(e=globalThis.localStorage){e?.removeItem(Ct),e?.removeItem(Et)}function ur(e,{persist:t=Hs}={}){let n=e,r=new Set,s=new Set;return{get:()=>n,update(o){let a=o(n);if(!(a===n||a===void 0)){n=a,t?.(n);for(let d of r)d(n)}},subscribe(o){return r.add(o),()=>r.delete(o)},emit(o){for(let a of s)a(o)},onMessage(o){return s.add(o),()=>s.delete(o)}}}var dr={app_name:"پارلا کنترل",nav_control:"کنترل",nav_device:"دستگاه",nav_admin:"کاربران",nav_history:"گزارش",controller_phone:"شماره کنترلر",phone_not_configured:"شماره سیم‌کارت کنترلر تنظیم نشده است! برای تنظیم لمس کنید.",settings_title:"تنظیمات",security_pin:"رمز امنیتی پین (اختیاری)",pin_hint:"رمز ۴ رقمی",save:"ذخیره",cancel:"انصراف",relay_1:"رله ۱",relay_2:"رله ۲",whitelist_title:"کاربران مجاز (لیست سفید)",add_user:"افزودن کاربر",remove_user:"حذف",list_users:"لیست کاربران",phone_number_hint:"شماره همراه (مثلاً 09121234567)",second_admin_title:"مدیر دوم",set_second_admin:"ثبت مدیر دوم",history_title:"گزارش و تاریخچه پیام‌ها",clear_history:"پاک کردن تاریخچه",no_history:"هنوز پیامی ثبت نشده است.",outgoing_sms:"پیامک ارسالی",incoming_sms:"پیامک دریافتی",rename_relay:"تغییر نام رله",relay_name_hint:"نام دلخواه رله را وارد کنید",reset_default_name:"پیش‌فرض",device_reboot_confirm_title:"تایید راه‌اندازی مجدد",device_reboot_confirm_msg:"آیا از راه‌اندازی مجدد (ریبوت) دستگاه اطمینان دارید؟ تنظیمات ذخیره‌شده حفظ خواهند شد.",help_title:"راهنما",action_on:"روشن",action_off:"خاموش",pulse_seconds_short:"%1$d ثانیه",mode_chip_pulse:"پالس %1$d ثانیه",mode_chip_latch:"ماندگار",mode_chip_unknown:"حالت نامشخص",swipe_hint:"برای روشن به راست بکشید، برای خاموش به چپ",swipe_a11y:"%1$s: برای روشن به راست و برای خاموش به چپ بکشید",control_seconds:"ثانیه",control_remaining:"در انتظار پاسخ، %1$d ثانیه مانده",control_handoff_remaining:"%1$d ثانیه مانده",control_handoff_hint:"پیامک را در «پیام‌ها» بفرستید و پاسخ کنترلر را کپی کنید و اینجا بچسبانید.",control_confirmed:"درخواست تأیید شد",control_failed:"درخواست تأیید نشد",fb_waiting:"در انتظار پاسخ کنترلر، %1$d ثانیه",fb_no_reply:"پاسخی نیامد. پیش از تکرار، وضعیت را بررسی کنید.",fb_rejected:"کنترلر رد کرد: %1$s",fb_confirmed_on:"کنترلر تأیید کرد: روشن، ساعت %1$s",fb_confirmed_on_pulse:"کنترلر تأیید کرد: روشن شد (%1$d ثانیه)، ساعت %2$s",fb_confirmed_off:"کنترلر تأیید کرد: خاموش، ساعت %1$s",fb_unknown:"وضعیت فعلی نامشخص",fb_check:"بررسی",fb_wait_other:"تا رسیدن پاسخ قبلی صبر کنید",add_to_home:"افزودن به صفحه‌ی اصلی",shortcut_which:"کدام دستور؟",shortcut_on_desc:"همیشه «روشن» می‌فرستد",shortcut_off_desc:"همیشه «خاموش» می‌فرستد؛ برای هر دو، دو میان‌بر بسازید",shortcut_name:"نام میان‌بر",shortcut_default_on:"%1$s روشن",shortcut_default_off:"%1$s خاموش",help_swipe_title:"روشن و خاموش کردن",help_swipe_desc:"دستگیره‌ی وسط را به راست بکشید تا روشن شود و به چپ تا خاموش شود. وقتی دایره‌ی مقصد پررنگ شد، رها کنید.",help_pulse_title:"رله‌ی پالسی",help_pulse_desc:"روشن کردن، رله را فقط برای زمان تنظیم‌شده (مثلاً ۳ ثانیه) روشن می‌کند و خودش خاموش می‌شود.",help_state_title:"چرا وضعیت رله نشان داده نمی‌شود؟",help_state_desc:"ممکن است کاربر دیگری رله را تغییر داده باشد. برای دانستن وضعیت فعلی «بررسی» را بزنید؛ یک پیامک ارسال می‌شود.",help_reply_title:"پاسخ کنترلر",help_reply_desc:"هر دستور یک پیامک است. برای روشن، خاموش و بررسی وضعیت رله ۶۰ ثانیه و برای بقیهٔ دستورها ۲ دقیقه برای چسباندن پاسخ فرصت دارید. اگر پاسخی نیامد، پیش از تکرار، وضعیت را بررسی کنید.",help_shortcut_title:"میان‌بر صفحه‌ی اصلی",help_shortcut_desc:"دکمه‌ی سنجاق روی هر رله را بزنید تا راهنمای ساخت میان‌بر «روشن» یا «خاموش» با برنامه‌ی ⁨Shortcuts⁩ آیفون باز شود.",setup_next:"بعدی",setup_back:"قبلی",setup_finish:"شروع",setup_controller_title:"سیم‌کارت کنترلر",setup_phone_label:"شماره‌ی کنترلر",setup_phone_hint:"09123456789",setup_phone_error:"یک شماره‌ی موبایل ایرانی وارد کنید، مثلاً ۰۹۱۲۳۴۵۶۷۸۹",setup_operator_label:"اپراتور",operator_MCI:"همراه اول",operator_IRANCELL:"ایرانسل",operator_RIGHTEL:"رایتل",operator_SHATEL:"شاتل موبایل",setup_pin_label:"رمز مدیر کنترلر (اختیاری)",settings_restart_setup:"اجرای دوباره‌ی راه‌اندازی",setup_role_short_title:"نقش خود را انتخاب کنید",setup_role_user:"کاربر",setup_role_admin:"مدیر",reg_success:"شما با موفقیت به عنوان مدیر اصلی ثبت شدید.",reg_opt_in:"ثبت به عنوان مدیر اصلی",reg_explain:"فقط برای کنترلری که هنوز مدیر اصلی ندارد. شمارهٔ سیم‌کارتی که پیامک را با آن می‌فرستید، مدیر اصلی می‌شود. در گوشی دو سیم‌کارته، خط ارسال را بررسی کنید.",reg_new_pin:"رمز جدید ۴ رقمی (الزامی)",reg_send:"یک رمز ۴ رقمی انتخاب کنید. پیامک حاوی رمز است. در «پیام‌ها» خودتان «ارسال» را بزنید، سپس پاسخ همین کنترلر را کپی کنید و اینجا بچسبانید.",reg_remaining:"%1$d ثانیه تا پایان مهلت تأیید",reg_waiting:"تأیید ثبت مدیر اصلی",reg_instructions:"باز شدن «پیام‌ها» به معنی ارسال نیست. پس از زدن «ارسال»، فقط پاسخ تازهٔ کنترلر به شمارهٔ ⁦%1$s⁩ را کپی کنید و در کادر زیر بچسبانید. متن پاسخ باید دقیقاً این باشد:",reg_reenter:"برنامه دوباره باز شده است. همان رمز ۴ رقمی را از پیامک ارسالی وارد کنید؛ پیامک را دوباره نفرستید.",reg_sent_pin:"رمز پیامک ارسالی",reg_check_source:"پیامک را فرستادم و بررسی کردم که این پاسخ تازه از همین کنترلر است.",reg_verify:"برنامه نمی‌تواند فرستندهٔ پاسخ را تشخیص دهد. تا تأیید شما تنظیمات جدید ذخیره نمی‌شود.",reg_confirm:"تأیید و ذخیره",reg_cancel_note:"انصراف فقط پیگیری را متوقف می‌کند و پیامک ارسال‌شده را لغو نمی‌کند.",reg_error:"کنترلر خطا داده است. ثبت تأیید نشد. پاسخ و شمارهٔ فرستنده را بررسی کنید یا انصراف دهید.",reg_unmatched:"این پاسخ دقیقاً با پیام تأیید ثبت مطابقت ندارد. پاسخ تازهٔ همین کنترلر را بچسبانید.",reg_expired:"مهلت تأیید تمام شد. تنظیمات جدید ذخیره نشد. پیش از ارسال دوباره، «پیام‌ها» را بررسی کنید. اگر ثبت پذیرفته شده، از راه‌اندازی عادی مدیر با همان رمز استفاده کنید.",dev_health_title:"سلامت کنترلر",dev_storage:"حافظه",dev_ready:"آماده",dev_on:"روشن",dev_off:"خاموش",dev_network_title:"شبکه‌ی موبایل",dev_net_registered:"ثبت‌شده",dev_net_not_registered:"ثبت‌نشده",dev_net_unknown:"نامشخص",dev_signal_excellent:"سیگنال عالی",dev_signal_good:"سیگنال خوب",dev_signal_fair:"سیگنال متوسط",dev_signal_weak:"سیگنال ضعیف",dev_clock_title:"ساعت و تاریخ",dev_clock_note:"با قطع برق صفر می‌شود",dev_controller:"کنترلر",dev_this_phone:"این گوشی",dev_not_set:"تنظیم نشده",dev_sync:"همگام‌سازی با گوشی",dev_behind:"%1$s عقب",dev_ahead:"%1$s جلو",dev_in_sync:"هماهنگ",dev_balance_title:"اعتبار سیم‌کارت",dev_check:"بررسی",dev_reboot_title:"راه‌اندازی مجدد کنترلر",dev_reboot_desc:"نیاز به رمز مدیر؛ تنظیمات حفظ می‌شود",dev_reboot:"ری‌استارت",dev_not_checked:"هنوز بررسی نشده",dev_checked_ago:"%1$s بررسی شد",dev_waiting:"در انتظار پاسخ…",dev_no_reply:"پاسخی از کنترلر در ۲ دقیقه نرسید. دوباره امتحان کنید.",dev_reply_error:"پاسخ کنترلر: %1$s",time_just_now:"همین الان",time_minutes_ago:"%1$d دقیقه پیش",time_hours_ago:"%1$d ساعت پیش",time_days_ago:"%1$d روز پیش",time_seconds:"%1$d ثانیه",time_minutes:"%1$d دقیقه",dev_modes_title:"حالت رله‌ها",dev_modes_note:"تغییر حالت، رله را روشن یا خاموش نمی‌کند",dev_mode_latch:"ماندگار",dev_mode_pulse:"پالسی",dev_mode_current_unknown:"فعلی: نامشخص",dev_mode_current_latch:"فعلی: ماندگار",dev_mode_current_pulse:"فعلی: پالس %1$d ثانیه",dev_duration:"مدت",dev_save_mode:"ذخیره روی کنترلر",dev_mode_saved:"روی کنترلر ذخیره شد",dev_decrease:"کم کردن",dev_increase:"زیاد کردن",dev_balance_unsupported:"استعلام اعتبار برای اپراتور این سیم‌کارت پشتیبانی نمی‌شود.",app_lock_title:"قفل ورود",app_lock_unlock_hint:"رمز ورود را وارد کنید",app_lock_verify_title:"رمز فعلی",app_lock_verify_hint:"برای ادامه، رمز ورود فعلی را وارد کنید",app_lock_create_title:"رمز ورود جدید",app_lock_create_hint:"یک رمز %1$d رقمی برای باز کردن برنامه انتخاب کنید",app_lock_confirm_title:"تکرار رمز",app_lock_confirm_hint:"همان رمز را دوباره وارد کنید",app_lock_wrong:"رمز اشتباه است",app_lock_wrong_left:"رمز اشتباه است · %1$d تلاش دیگر تا توقف موقت",app_lock_paused:"تلاش‌های اشتباه زیاد بود؛ %1$s دیگر دوباره امتحان کنید",app_lock_seconds:"%1$d ثانیه",app_lock_minutes:"%1$d دقیقه",app_lock_mismatch:"دو رمز یکی نبود؛ دوباره انتخاب کنید",app_lock_too_simple:"این رمز ساده است (مثل ۱۱۱۱ یا ۱۲۳۴)؛ رمز دیگری انتخاب کنید",app_lock_forgot:"رمز را فراموش کرده‌اید؟",app_lock_delete:"پاک کردن رقم",app_lock_digits_entered:"%1$d از %2$d رقم وارد شده",app_lock_reset_title:"بازنشانی رمز ورود",app_lock_switch:"باز کردن برنامه با رمز",app_lock_change:"تغییر رمز ورود",app_lock_note:"این رمز فقط برنامه را روی همین گوشی باز می‌کند و با رمز امنیتی کنترلر فرق دارد. اگر بیش از %1$s از برنامه بیرون بروید، دوباره پرسیده می‌شود.",app_lock_close:"بستن",app_lock_status_off:"خاموش · ورود با رمز",app_lock_status_on:"روشن · با رمز",unread_replies:"%1$d پاسخ خوانده‌نشده",web_send_failed:"ارسال پیامک ناموفق بود",web_controller_missing:"شماره‌ی سیم‌کارت کنترلر در تنظیمات وارد نشده است.",web_first_set_number:"ابتدا شماره‌ی سیم‌کارت کنترلر را در تنظیمات وارد کنید",handoff_timed_out:"پاسخی ثبت نشد",handoff_hint:"پیامک را در «پیام‌ها» بفرستید؛ وقتی پاسخ کنترلر رسید، آن را کپی کنید و اینجا بچسبانید.",handoff_open_messages:"باز کردن پیام‌ها",paste_reply:"چسباندن پاسخ",not_sent:"ارسال نشد",dismiss:"بستن",paste_title:"پاسخ کنترلر",paste_desc:"در «پیام‌ها» روی پاسخ کنترلر انگشت نگه دارید، ⁨Copy⁩ را بزنید و اینجا بچسبانید.",paste_placeholder:"مثلاً OK REL1=ON",paste_submit:"ثبت پاسخ",paste_invalid:"این متن پاسخ کنترلر نیست؛ پاسخ کنترلر با OK یا ERR شروع می‌شود.",paste_ok:"پاسخ کنترلر ثبت شد",paste_rejected:"کنترلر خطا داد: %1$s",paste_repeated:"این همان پاسخی است که قبلاً ثبت شده. پاسخ تازه‌ی کنترلر را در «پیام‌ها» کپی کنید؛ اگر همین است، «ثبت پاسخ» را بزنید.",sequence_next_hint:"پاسخ مرحله‌ی اول ثبت شد. برای ادامه، پیامک دوم را بفرستید.",app_lock_handoff_note:"پس از ارسال یک دستور، اگر تا %1$s از «پیام‌ها» برگردید، رمز دوباره پرسیده نمی‌شود.",crash_title:"مشکلی پیش آمد",crash_desc:"برنامه نتوانست این صفحه را نشان دهد. دوباره باز کنید؛ اگر درست نشد، داده‌های برنامه را پاک کنید (تنظیمات و گزارش‌ها هم پاک می‌شوند).",crash_reload:"باز کردن دوباره",nav_label:"بخش‌های برنامه",paste_unmatched:"پاسخ ثبت شد، ولی به درخواستی که منتظرش بودیم نمی‌خورد.",paste_otp:"کد ورود اپراتور ثبت شد (در گزارش پنهان است)",history_add_reply:"افزودن پاسخ کنترلر",chip_handed:"در پیام‌ها باز شد",chip_not_sent:"ارسال نشد",sequence_next_title:"مرحله‌ی دوم",sequence_next:"ارسال %1$s",sequence_first_failed_silent:"%1$s: پاسخی از کنترلر نرسید؛ %2$s ارسال نشد",sequence_first_failed_error:"%1$s: کنترلر خطا داد؛ %2$s ارسال نشد",sequence_second_failed_silent:"%1$s: پاسخی از کنترلر نرسید",sequence_second_failed_error:"%1$s: کنترلر خطا داد",sequence_clock_done:"ساعت و تاریخ کنترلر تنظیم شد",step_clock:"ساعت",step_date:"تاریخ",step_set_clock:"تنظیم ساعت",step_set_date:"تنظیم تاریخ",install_title:"نصب روی صفحه‌ی اصلی",install_desc:"در ⁨Safari⁩ دکمه‌ی اشتراک‌گذاری را بزنید و «⁨Add to Home Screen⁩» را انتخاب کنید تا برنامه مثل یک اپ باز شود. تنظیمات را پس از نصب، در خود برنامه انجام دهید؛ داده‌های ⁨Safari⁩ ممکن است به برنامه‌ی نصب‌شده منتقل نشود.",balance_web_note:"در آیفون، اعتبار در سایت اپراتور دیده می‌شود: «درخواست کد ورود» را بزنید تا کنترلر کد ورود اپراتور را برای مدیر ۱ بفرستد، سپس سایت اپراتور را باز کنید و با شماره‌ی کنترلر وارد شوید.",balance_arm:"درخواست کد ورود",balance_site:"سایت اپراتور",shortcut_ios_title:"ساخت میان‌بر با برنامه‌ی ⁨Shortcuts⁩",shortcut_ios_step1:"برنامه‌ی ⁨Shortcuts⁩ را باز کنید و + را بزنید.",shortcut_ios_step2:"عمل «⁨Send Message⁩» را اضافه کنید.",shortcut_ios_step3:"متن پیام: %1$s — گیرنده: %2$s",shortcut_ios_step4:"روی «⁨Send Message⁩» بزنید و «⁨Show When Run⁩» را خاموش کنید تا بدون پرسیدن ارسال شود (برای پرسیدن پیش از ارسال، روشن بماند).",shortcut_ios_step5:"نام «%1$s» را بگذارید و از دکمه‌ی اشتراک‌گذاری، «⁨Add to Home Screen⁩» را بزنید.",shortcut_ios_note:"پاسخ کنترلر به میان‌بر در «پیام‌ها» می‌آید.",copy_command:"کپی دستور",copy_number:"کپی شماره",open_shortcuts:"باز کردن ⁨Shortcuts⁩",copied:"کپی شد",copy_failed:"کپی نشد؛ متن را خودتان انتخاب کنید",help_iphone_title:"ارسال پیامک در آیفون",help_iphone_desc:"آیفون اجازه نمی‌دهد برنامه‌ها خودشان پیامک بفرستند یا بخوانند. هر دستور در «پیام‌ها» آماده می‌شود؛ «ارسال» را بزنید، سپس پاسخ کنترلر را کپی کنید و با «چسباندن پاسخ» در برنامه ثبت کنید.",help_back:"بازگشت",lock_web_reset_desc:"رمز برنامه‌ی وب فقط با پاک کردن داده‌های برنامه بازنشانی می‌شود؛ تنظیمات و گزارش‌ها هم پاک می‌شوند.",lock_web_reset_action:"پاک کردن داده‌ها",lock_needs_https:"قفل ورود فقط وقتی کار می‌کند که برنامه از نشانی امن (https) باز شده باشد.",settings_saved:"تنظیمات ذخیره شد",relay_name_saved:"نام رله ذخیره شد",history_cleared:"گزارش پاک شد",fail_add_user:"افزودن کاربر ناموفق بود",fail_remove_user:"حذف کاربر ناموفق بود",fail_list_users:"دریافت فهرست کاربران ناموفق بود",fail_second_admin:"تعیین مدیر ۲ ناموفق بود",fail_reboot:"ری‌استارت ناموفق بود",fail_latch:"تنظیم حالت ماندگار ناموفق بود",fail_pulse:"تنظیم حالت پالسی ناموفق بود",role_ADMIN1:"مدیر ۱",role_ADMIN2:"مدیر ۲",role_USER:"کاربر"},pi=Object.freeze(Object.keys(dr)),Fs="۰۱۲۳۴۵۶۷۸۹";function F(e){return String(e).replace(/[0-9]/g,t=>Fs[Number(t)])}function i(e,...t){let n=dr[e];if(n===void 0)throw new Error(`Missing string ${e}`);return n.replace(/%(\d)\$([ds])/g,(r,s,o)=>{let a=t[Number(s)-1];return o==="d"?F(a):String(a)})}var qs=new Intl.DateTimeFormat("fa-IR",{hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),Vs=new Intl.DateTimeFormat("fa-IR",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),Ys=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{day:"numeric",month:"long",year:"numeric"}),Bs=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{year:"numeric",month:"2-digit",day:"2-digit"});function _r(e){return Vs.format(new Date(e))}function xt(e){return qs.format(new Date(e))}function We(e){return Ys.format(e instanceof Date?e:new Date(e))}function pr(e){return`${Bs.format(new Date(e))} ${xt(e)}`}function Rt(e,t){if(e==null)return i("dev_not_checked");let n=Math.max(0,Math.floor((t-e)/1e3)),r;return n<60?r=i("time_just_now"):n<3600?r=i("time_minutes_ago",Math.floor(n/60)):n<86400?r=i("time_hours_ago",Math.floor(n/3600)):r=i("time_days_ago",Math.floor(n/86400)),i("dev_checked_ago",r)}function Ge(e){let t=Math.max(1,Math.ceil(e/1e3));return t<60?i("app_lock_seconds",t):i("app_lock_minutes",Math.ceil(t/60))}function fr(e){return e?i(`operator_${e}`):"—"}var js=450,At=new Set(["UNLOCK","VERIFY_TO_CHANGE","VERIFY_TO_DISABLE"]),Qe=class{constructor(){this.config=lr(),this.entered="",this.newCode=null,this.hiddenAt=null,this.graceUntil=0,this.listeners=new Set,this.state={unlocked:!this.config.verifier,flow:null,resetting:!1,digits:0,message:null,rejections:0,rejecting:!1,checking:!1}}get enabled(){return!!this.config.verifier}get step(){return this.state.flow??(this.enabled&&!this.state.unlocked?"UNLOCK":null)}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}set(t){this.state={...this.state,...t};for(let n of this.listeners)n(this.state)}saveConfig(t){this.config=t,cr(t),this.set({})}isPaused(){return this.config.pausedUntilMs>Date.now()}onDigit(t){let n=this.step;!n||this.state.checking||this.entered.length>=4||At.has(n)&&this.isPaused()||(this.entered+=t,this.set({digits:this.entered.length,message:null}),this.entered.length===4&&this.submit(n,this.entered))}onDelete(){this.state.checking||!this.entered||(this.entered=this.entered.slice(0,-1),this.set({digits:this.entered.length}))}startFlow(t){this.newCode=null,this.entered="",this.set({flow:t,digits:0,message:null})}startEnable(){this.enabled||this.startFlow("CREATE")}startChange(){this.enabled&&this.startFlow("VERIFY_TO_CHANGE")}startDisable(){this.enabled&&this.startFlow("VERIFY_TO_DISABLE")}cancelFlow(){this.newCode=null,this.entered="",this.set({flow:null,resetting:!1,digits:0,message:null})}onHidden(){this.hiddenAt=Date.now()}allowHandoff(){this.graceUntil=Date.now()+3e5}onShown(){let t=this.hiddenAt;if(this.hiddenAt=null,t===null||!this.enabled||!this.state.unlocked)return;let n=Date.now();zn(n-t,n,this.graceUntil)&&(this.newCode=null,this.entered="",this.set({unlocked:!1,flow:null,resetting:!1,digits:0,message:null}))}submit(t,n){t==="CREATE"?Nn(n)?this.reject({kind:"tooSimple"}):(this.newCode=n,this.entered="",this.set({flow:"CONFIRM",digits:0,message:null})):t==="CONFIRM"?n===this.newCode?this.saveNewCode(n):(this.newCode=null,this.reject({kind:"mismatch"},"CREATE")):this.verify(t,n)}async verify(t,n){let r=this.config.verifier;if(!r)return;let s=this.config.failedAttempts;if(this.set({checking:!0}),await Yn(n,r).catch(()=>!1))this.saveConfig({...this.config,failedAttempts:0,pausedUntilMs:0}),this.entered="",this.set({checking:!1,digits:0,message:null}),this.passed(t);else{let a=s+1,d=In(a);this.saveConfig({...this.config,failedAttempts:a,pausedUntilMs:d>0?Date.now()+d:this.config.pausedUntilMs});let _=Pn(a);this.reject(_>=1&&_<=2?{kind:"wrongLeft",attempts:_}:{kind:"wrong"})}}passed(t){t==="UNLOCK"?this.set({unlocked:!0,flow:null}):t==="VERIFY_TO_CHANGE"?this.set({flow:"CREATE"}):t==="VERIFY_TO_DISABLE"&&(this.saveConfig({verifier:null,failedAttempts:0,pausedUntilMs:0}),this.set({flow:null,unlocked:!0}))}async saveNewCode(t){this.set({checking:!0});let n=await Vn(t);this.saveConfig({verifier:n,failedAttempts:0,pausedUntilMs:0}),this.newCode=null,this.entered="",this.set({checking:!1,digits:0,flow:null,resetting:!1,unlocked:!0,message:null})}reject(t,n=null){this.set({checking:!0,rejecting:!0,message:t,rejections:this.state.rejections+1}),setTimeout(()=>{this.entered="",this.set({checking:!1,rejecting:!1,digits:0,flow:n??this.state.flow})},js)}};function we(e){let[,t]=S(0);return A(()=>e.subscribe(()=>t(n=>n+1)),[e]),e}function mr({lock:e}){we(e);let t=e.step,n=e.state,[r,s]=S(Date.now()),[o,a]=S(!1),[d,_]=S(n.rejections),u=At.has(t)?e.config.pausedUntilMs:0;A(()=>{if(u<=Date.now())return;let g=setInterval(()=>s(Date.now()),250);return()=>clearInterval(g)},[u]),A(()=>_(n.rejections),[n.rejections]),A(()=>{let g=v=>{/^[0-9]$/.test(v.key)?e.onDigit(v.key):v.key==="Backspace"?e.onDelete():v.key==="Escape"&&t!=="UNLOCK"&&e.cancelFlow()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[e,t]);let l=Math.max(0,u-r),h=l===0,p=null;l>0?p=i("app_lock_paused",Ge(l)):n.message&&(p={wrong:()=>i("app_lock_wrong"),wrongLeft:()=>i("app_lock_wrong_left",n.message.attempts),mismatch:()=>i("app_lock_mismatch"),tooSimple:()=>i("app_lock_too_simple")}[n.message.kind]());let m=window.innerHeight<720?{key:62,rowGap:10,colGap:22,badge:64,headerGap:18}:{key:74,rowGap:14,colGap:26,badge:88,headerGap:30},y=t==="UNLOCK"?i("app_name"):t==="CREATE"?i("app_lock_create_title"):t==="CONFIRM"?i("app_lock_confirm_title"):i("app_lock_verify_title"),$=t==="UNLOCK"?i("app_lock_unlock_hint"):t==="CREATE"?i("app_lock_create_hint",4):t==="CONFIRM"?i("app_lock_confirm_hint"):i("app_lock_verify_hint");return c`<div class="lock" style=${`--key:${m.key}px;--row-gap:${m.rowGap}px;--col-gap:${m.colGap}px;--badge:${m.badge}px`}>
        <div class="lock__wash"></div>
        <div class="lock__column">
            <div class="lock__topbar">
                ${t!=="UNLOCK"&&c`<${D} icon="close" label=${i("cancel")} onClick=${()=>e.cancelFlow()} />`}
            </div>
            <div style="flex:0.6"></div>
            ${t==="UNLOCK"?c`<div class="lock__badge"><img src="img/app/logo.png" alt="" /></div>`:c`<div class="lock__badge lock__badge--round">
                      <${C} name=${At.has(t)?"lock":"password"} size=${Math.round(m.badge*.46)} />
                  </div>`}
            <h1 class="lock__title">${y}</h1>
            <p class="lock__hint">${$}</p>
            <div style=${`height:${m.headerGap}px`}></div>
            <div
                key=${d}
                class=${`dots ${n.rejections>0&&n.rejecting?"dots--shake":""}`}
                role="status"
                aria-label=${i("app_lock_digits_entered",n.digits,4)}
            >
                ${Array.from({length:4},(g,v)=>{let k=n.rejecting?"dot dot--rejecting":v<n.digits?"dot dot--filled":"dot";return c`<span key=${v} class=${k}></span>`})}
            </div>
            <p class="lock__message" aria-live="polite">${p??""}</p>
            <div class="spacer"></div>
            <div class="pad">
                ${["1","2","3","4","5","6","7","8","9"].map(g=>c`<button type="button" key=${g} class="pad__key" disabled=${!h} onClick=${()=>e.onDigit(g)}>${F(g)}</button>`)}
                <span></span>
                <button type="button" class="pad__key" disabled=${!h} onClick=${()=>e.onDigit("0")}>${F("0")}</button>
                ${n.digits>0&&!n.rejecting?c`<button type="button" class="pad__key pad__key--icon" aria-label=${i("app_lock_delete")} onClick=${()=>e.onDelete()}>
                          <${C} name="backspace" size=${Math.round(m.key*.36)} />
                      </button>`:c`<span></span>`}
            </div>
            <div class="lock__forgot">
                ${t==="UNLOCK"&&c`<${w} variant="text" onClick=${()=>a(!0)}>${i("app_lock_forgot")}<//>`}
            </div>
        </div>
        ${o&&c`<${B}
            title=${i("app_lock_reset_title")}
            onDismiss=${()=>a(!1)}
            actions=${c`<${w} variant="text" onClick=${()=>a(!1)}>${i("cancel")}<//>
                <${w}
                    variant="danger"
                    onClick=${()=>{je(),location.reload()}}
                >
                    ${i("lock_web_reset_action")}
                <//>`}
        >
            <p style="margin:0">${i("lock_web_reset_desc")}</p>
        <//>`}
    </div>`}function $r({lock:e,onClick:t}){return we(e),c`<button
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
    </button>`}function gr({lock:e,onDismiss:t}){we(e);let n=Fn();return c`<${B}
        title=${i("app_lock_title")}
        icon="lock"
        onDismiss=${t}
        actions=${c`<${w} variant="text" onClick=${t}>${i("app_lock_close")}<//>`}
    >
        <div style="display:flex;align-items:center;gap:12px;padding:8px 0">
            <span style=${`flex:1;font-weight:600;color:${n?"var(--ink)":"var(--faint)"}`}>${i("app_lock_switch")}</span>
            <${ze}
                checked=${e.enabled}
                disabled=${!n}
                label=${i("app_lock_switch")}
                onChange=${r=>r?e.startEnable():e.startDisable()}
            />
        </div>
        ${e.enabled&&c`<${w} variant="text" icon="password" style="align-self:flex-start" onClick=${()=>e.startChange()}>${i("app_lock_change")}<//>`}
        <p class="t-body-small muted" style="margin:4px 0 0">
            ${n?`${i("app_lock_note",Ge(3e4))} ${i("app_lock_handoff_note",Ge(3e5))}`:i("lock_needs_https")}
        </p>
    <//>`}function yr({settings:e,lock:t,onDismiss:n,onSave:r,onRestartSetup:s,onOpenLock:o}){let[a,d]=S(e.devicePhoneNumber),[_,u]=S(L(e.securityPin,!0)??""),[l,h]=S(!1),p=l&&z(a)===null,f=l&&_!==""&&L(_)===null,m=()=>{r(a,_).ok?n():h(!0)};return c`<${B}
        title=${i("settings_title")}
        onDismiss=${n}
        actions=${c`<${w} variant="text" onClick=${n}>${i("cancel")}<//>
            <${w} onClick=${m}>${i("save")}<//>`}
    >
        <${N}
            label=${i("controller_phone")}
            placeholder=${i("phone_number_hint")}
            value=${a}
            onInput=${d}
            ltr
            inputMode="tel"
            error=${p?i("setup_phone_error"):null}
        />
        <${N}
            label=${i("security_pin")}
            placeholder=${i("pin_hint")}
            value=${_}
            onInput=${y=>{let $=L(y,!0);$!==null&&u($)}}
            type="password"
            inputMode="numeric"
            ltr
            error=${f?i("pin_hint"):null}
        />
        <${$r} lock=${t} onClick=${o} />
        <${w}
            variant="text"
            className="btn--block"
            onClick=${()=>{n(),s()}}
        >
            ${i("settings_restart_setup")}
        <//>
    <//>`}function br({currentCustomName:e,defaultName:t,onDismiss:n,onSave:r}){let[s,o]=S(e.trim()?e:t);return c`<${B}
        title=${i("rename_relay")}
        onDismiss=${n}
        actions=${c`<${w} variant="text" onClick=${n}>${i("cancel")}<//>
            <${w}
                variant="text"
                onClick=${()=>{r(""),n()}}
            >${i("reset_default_name")}<//>
            <${w}
                onClick=${()=>{r(s.trim()),n()}}
            >${i("save")}<//>`}
    >
        <${N} label=${i("relay_name_hint")} value=${s} onInput=${o} autoFocus maxLength=${40} />
    <//>`}function Sr({onDismiss:e}){let t=[["ic_tile_message","help_iphone_title","help_iphone_desc"],["ic_tile_swipe","help_swipe_title","help_swipe_desc"],["ic_tile_pulse","help_pulse_title","help_pulse_desc"],["ic_tile_question","help_state_title","help_state_desc"],["ic_tile_message","help_reply_title","help_reply_desc"],["ic_tile_home","help_shortcut_title","help_shortcut_desc"]];return c`<div class="page" role="dialog" aria-modal="true" aria-label=${i("help_title")}>
        <div class="page__inner">
            <div class="page__header">
                <${D} icon="arrow_back" label=${i("help_back")} onClick=${e} />
                <h1 class="t-headline" style="font-weight:700;margin:0">${i("help_title")}</h1>
            </div>
            ${t.map(([n,r,s])=>c`<section class="help-card" key=${r}>
                    <${j} name=${n} size=${42} />
                    <div>
                        <div class="help-card__title">${i(r)}</div>
                        <p class="help-card__text">${i(s)}</p>
                    </div>
                </section>`)}
        </div>
    </div>`}function kr({relayId:e,relayName:t,controllerNumber:n,store:r,onDismiss:s}){let o=i("shortcut_default_on",t),a=i("shortcut_default_off",t),[d,_]=S("ON"),[u,l]=S(o),[h,p]=S(!1),f=d==="ON",m=`CMD REL${Bn(e)} ${f?"ON":"OFF"}`,y=u.trim()||(f?o:a),$=v=>{_(v),h||l(v==="ON"?o:a)},g=async v=>{r.emit({text:await He(v)?i("copied"):i("copy_failed")})};return c`<${xn} onDismiss=${s} label=${i("add_to_home")}>
        <h2 class="t-title-large" style="margin:0">${i("add_to_home")}</h2>
        <div class="preview-row">
            <div class="preview-row__icon" style=${`background:${f?"var(--on-soft)":"var(--off-soft)"};color:${f?"var(--on-deep)":"var(--off)"}`}>
                <${C} name=${f?"power_settings_new":"power_settings_new_off"} />
            </div>
            <div style="flex:1;min-width:0">
                <div style="font-weight:700">${y}</div>
                <div class="t-body-small muted ltr" style="text-align:right">${m}</div>
            </div>
        </div>
        <div class="t-label-large muted">${i("shortcut_which")}</div>
        <${vr} selected=${f} title=${i("action_on")} description=${i("shortcut_on_desc")} onClick=${()=>$("ON")} />
        <${vr} selected=${!f} title=${i("action_off")} description=${i("shortcut_off_desc")} onClick=${()=>$("OFF")} />
        <${N}
            label=${i("shortcut_name")}
            value=${u}
            onInput=${v=>{l(v),p(!0)}}
        />
        <div class="t-title-medium">${i("shortcut_ios_title")}</div>
        <ol class="steps">
            <li>${i("shortcut_ios_step1")}</li>
            <li>${i("shortcut_ios_step2")}</li>
            <li>
                ${i("shortcut_ios_step3","\0","").split(/(\u0000|\u0001)/).map(v=>v==="\0"?c`<span class="code">${m}</span>`:v===""?c`<span class="code">${n||"—"}</span>`:v)}
            </li>
            <li>${i("shortcut_ios_step4")}</li>
            <li>${i("shortcut_ios_step5",y)}</li>
        </ol>
        <p class="t-body-small muted" style="margin:0">${i("shortcut_ios_note")}</p>
        <div class="button-row">
            <${w} variant="tonal" icon="content_copy" onClick=${()=>g(m)}>${i("copy_command")}<//>
            <${w} variant="tonal" icon="content_copy" onClick=${()=>g(n)} disabled=${!n}>${i("copy_number")}<//>
        </div>
        <div class="button-row">
            <a class="btn btn--filled" href="shortcuts://create-shortcut" style="flex:1;text-decoration:none">
                <${C} name="open_in_new" size=${18} />${i("open_shortcuts")}
            </a>
            <${w} variant="outlined" onClick=${s}>${i("cancel")}<//>
        </div>
    <//>`}function vr({selected:e,title:t,description:n,onClick:r}){return c`<button type="button" class=${`option ${e?"option--selected":""}`} onClick=${r} aria-pressed=${e}>
        <${En} checked=${e} />
        <span>
            <span style="display:block;font-weight:600">${t}</span>
            <span class="t-body-small muted">${n}</span>
        </span>
    </button>`}function wr({clipboardText:e,isRepeated:t,onDismiss:n,onSubmit:r}){let[s,o]=S(""),[a,d]=S(null),[_,u]=S(null),l=(h=s)=>{r(h)==="invalid"?d(i("paste_invalid")):n()};return A(()=>{let h=!0;return e?.then(p=>{!h||!p||!p.trim()||(o(p),t(p)?u(i("paste_repeated")):l(p))}),()=>{h=!1}},[e]),c`<${B}
        title=${i("paste_title")}
        onDismiss=${n}
        actions=${c`<${w} variant="text" onClick=${n}>${i("cancel")}<//>
            <${w} onClick=${()=>l()} disabled=${!s.trim()}>${i("paste_submit")}<//>`}
    >
        <p style="margin:0">${i("paste_desc")}</p>
        ${_&&c`<p class="notice" role="status">${_}</p>`}
        <${N}
            value=${s}
            onInput=${h=>{o(h),d(null),u(null)}}
            placeholder=${i("paste_placeholder")}
            multiline
            ltr
            error=${a}
        />
    <//>`}var Ws=6e4,Gs=12e4,Er=2e3;function Ze(e,t){return e.isPending?e.pendingUntilMs!=null?t<e.pendingUntilMs:e.pendingSinceMs===null||t-e.pendingSinceMs<U:!1}function Qs(e,t){return e.pending!==null&&(e.pendingSinceMs===null||t-e.pendingSinceMs<U)}function Mt(e,t){return Qs(e.deviceInfo,t)||ye.some(n=>Ze(e.relayStates[n],t))}function fe(e){return e==="RELAY_1"?i("relay_1"):i("relay_2")}function Zs(e,t){return e===R.PULSE&&t>0?{kind:"pulse",seconds:t}:e===R.LATCH?{kind:"latch"}:{kind:"unknown"}}function Xs(e,t,n){let r=t?.expectation;return!n||r?.kind!=="actuation"||r.target!==X(e)||r.action==="STATUS"?null:r.action}function xr(e,t){return Math.ceil(Math.min(Be,H(e)-t)/1e3)}function Lt(e,t,n,r=!1){return e?.expectation?.kind==="actuation"?i(r?"control_handoff_remaining":"control_remaining",xr(e,n)):i("fb_waiting",Math.max(0,Math.floor((n-t)/1e3)))}function Js(e,t){if(!e)return null;let{request:n}=e;if(n&&t<H(n))return{seconds:xr(n,t)};let r=n?H(n):e.atMs;return t<r||t>=r+Er?null:{success:e.success===!0}}var Cr=2*Math.PI*52;function eo({indicator:e}){if(!e)return null;let{seconds:t,success:n}=e;if(t===void 0)return c`<div class="control-indicator" role="status">
            <span class=${`control-indicator__result ${n?"control-indicator__result--ok":""}`}>
                <${C} name=${n?"check":"close"} size=${56} />
            </span>
            <span class="sr-only">${n?i("control_confirmed"):i("control_failed")}</span>
        </div>`;let r=t*1e3/Be;return c`<div class="control-indicator" role="timer" aria-label=${i("control_remaining",t)}>
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" stroke-width="6" aria-hidden="true">
            <circle cx="60" cy="60" r="52" stroke="var(--primary-soft)" />
            <circle cx="60" cy="60" r="52" stroke="var(--primary)" stroke-linecap="round" transform="rotate(-90 60 60)"
                stroke-dasharray=${Cr} stroke-dashoffset=${Cr*(1-r)} />
        </svg>
        <strong>${F(t)}</strong>
        <span>${i("control_seconds")}</span>
    </div>`}function Tt({controlFeedback:e,handoff:t}){let n=e?.request,r=n?H(n):e?.atMs,s=r!==void 0&&Date.now()<r+Er;return ue(s?n?.sinceMs??r:t?.atMs)}function Rr({state:e,actions:t}){let{settings:n,relayStates:r,controlFeedback:s,matcher:o}=e,a=Tt(e),[d,_]=S(null),[u,l]=S(null),h=Mt(e,a),p=!n.devicePhoneNumber.trim();return c`<main class="screen screen--control">
        ${p&&c`<button type="button" class="warning-card" onClick=${t.openSettings}>
            <${C} name="info" />
            <span>${i("phone_not_configured")}</span>
        </button>`}
        ${ye.map(f=>{let m=r[f],y=Ze(m,a),$=o.pendingRelay(f);return c`<${to}
                key=${f}
                name=${_e(n,f,fe(f))}
                relay=${m}
                mode=${Wn(n,f)}
                pulseSeconds=${Gn(n,f)}
                now=${a}
                otherAwaiting=${h&&!y}
                controlsEnabled=${!h&&!p}
                pendingSide=${Xs(f,$,y)}
                waiting=${y?Lt($,m.pendingSinceMs??a,a):null}
                onTurnOn=${()=>t.turnOn(f)}
                onTurnOff=${()=>t.turnOff(f)}
                onCheckStatus=${()=>t.checkStatus(f)}
                onRename=${()=>l(f)}
                onPin=${()=>_(f)}
            />`})}
        <${eo} indicator=${Js(s,a)} />
        ${d&&c`<${kr}
            relayId=${d}
            relayName=${_e(n,d,fe(d))}
            controllerNumber=${n.devicePhoneNumber}
            store=${t.store}
            onDismiss=${()=>_(null)}
        />`}
        ${u&&c`<${br}
            currentCustomName=${u==="RELAY_1"?n.relay1CustomName:n.relay2CustomName}
            defaultName=${fe(u)}
            onDismiss=${()=>l(null)}
            onSave=${f=>t.renameRelay(u,f)}
        />`}
    </main>`}function to({name:e,relay:t,mode:n,pulseSeconds:r,now:s,otherAwaiting:o,controlsEnabled:a,pendingSide:d,waiting:_,onTurnOn:u,onTurnOff:l,onCheckStatus:h,onRename:p,onPin:f}){let m=Zs(n,r),y=m.kind==="pulse"?"ic_tile_pulse":m.kind==="latch"?"ic_tile_latch":"ic_tile_relay",$=m.kind==="pulse",g=m.kind==="pulse"?i("mode_chip_pulse",m.seconds):m.kind==="latch"?i("mode_chip_latch"):i("mode_chip_unknown");return c`<section class="card relay-card">
        <div class="relay-card__header">
            <${j} name=${y} size=${46} />
            <button type="button" class="relay-card__name" onClick=${p} aria-label=${`${i("rename_relay")}: ${e}`}>
                <span class="relay-card__name-text">${e}</span>
                <span class=${`mode-chip ${$?"mode-chip--pulse":""}`}>
                    ${$&&c`<${C} name="bolt" size=${13} />`}
                    ${g}
                </span>
            </button>
            <button type="button" class="pin-button" onClick=${f} aria-label=${i("add_to_home")} title=${i("add_to_home")}>
                <${C} name="push_pin" size=${19} />
            </button>
        </div>
        <${On}
            onLabel=${i("action_on")}
            offLabel=${i("action_off")}
            onSubLabel=${$?i("pulse_seconds_short",r):null}
            a11yLabel=${i("swipe_a11y",e)}
            enabled=${a}
            pendingSide=${d}
            showCenterSpinner=${_!==null&&d===null}
            onTurnOn=${u}
            onTurnOff=${l}
        />
        ${a&&c`<p class="swipe-hint">${i("swipe_hint")}</p>`}
        <${no}
            relay=${t}
            isPulse=${$}
            pulseSeconds=${r}
            now=${s}
            waiting=${_}
            otherAwaiting=${o}
            checkEnabled=${a}
            onCheckStatus=${h}
        />
    </section>`}function no({relay:e,isPulse:t,pulseSeconds:n,now:r,waiting:s,otherAwaiting:o,checkEnabled:a,onCheckStatus:d}){let _=e.lastReplyAtMs;if(s)return c`<${pe}
            background="var(--warn-soft)"
            color="var(--warn-deep)"
            leading=${c`<${W} size=${14} stroke=${2} color="var(--warn-deep)" />`}
            text=${s}
        />`;if(o)return c`<${pe} background="var(--surface-muted)" color="var(--muted)" icon="schedule" text=${i("fb_wait_other")} />`;if(e.isPending)return c`<${pe}
            background="var(--surface-muted)"
            color="var(--off)"
            icon="error_outline"
            text=${i("fb_no_reply")}
            onCheck=${a?d:null}
        />`;if(e.lastReplyError!==null&&_!==null&&r-_<Gs)return c`<${pe}
            background="var(--danger-soft)"
            color="var(--danger-deep)"
            icon="error_outline"
            text=${i("fb_rejected",e.lastReplyError)}
        />`;if(_!==null&&r-_<Ws){let u=_r(_),l;return e.isActive&&(t||e.mode===R.PULSE)?l=i("fb_confirmed_on_pulse",e.mode===R.PULSE?e.pulseSeconds:n,u):e.isActive?l=i("fb_confirmed_on",u):l=i("fb_confirmed_off",u),c`<${pe} background="var(--on-soft)" color="var(--on-deep)" icon="check_circle" text=${l} />`}return c`<${pe}
        background="var(--surface-muted)"
        color="var(--muted)"
        icon="help_outline"
        text=${i("fb_unknown")}
        onCheck=${a?d:null}
    />`}function pe({background:e,color:t,text:n,icon:r,leading:s,onCheck:o}){return c`<div class="feedback" style=${`background:${e};color:${t}`}>
        ${s??(r&&c`<${C} name=${r} size=${16} />`)}
        <span class="feedback__text">${n}</span>
        ${o&&c`<button type="button" class="feedback__check" onClick=${o}>
            <${C} name="refresh" size=${15} />
            ${i("fb_check")}
        </button>`}
    </div>`}function Lr({state:e,actions:t}){let n=Tt(e),{deviceInfo:r,settings:s,relayStates:o,sequence:a}=e,d=Mt(e,n),[_,u]=S(!1),l=_e(s,"RELAY_1",fe("RELAY_1")),h=_e(s,"RELAY_2",fe("RELAY_2")),p=fo(r.clock,r.clockAtMs),f=s.operator,m=f!==null&&be[f]?.balanceSupported===!0;return c`<main class="screen screen--device">
        <section class="card">
            <${Dt}
                icon="ic_tile_chip"
                title=${i("dev_health_title")}
                subtitle=${Rt(r.statusAtMs,n)}
                waiting=${Je(r,n,"STATUS")}
                enabled=${!d}
                onRefresh=${t.refreshStatus}
            />
            <${Ce} icon="ic_tile_storage" label=${i("dev_storage")}>
                ${r.storage===null?c`<${et} />`:r.storage==="READY"?c`<${Xe} text=${i("dev_ready")} color="var(--on)" background="var(--on-soft)" icon="check" />`:c`<${Xe} text=${r.storage} color="var(--warn-deep)" background="var(--warn-soft)" icon="warning_amber" />`}
            <//>
            <div class="row-divider"></div>
            <${Ce} icon="ic_tile_relay" label=${l}><${Mr} on=${r.statusRelay1On} /><//>
            <div class="row-divider"></div>
            <${Ce} icon="ic_tile_relay" label=${h}><${Mr} on=${r.statusRelay2On} /><//>
            <${Ee} info=${r} query="STATUS" now=${n} />
        </section>

        <section class="card">
            <div class="card-header" style="padding-bottom:4px">
                <${j} name="ic_tile_modes" size=${40} />
                <div class="card-header__text">
                    <div class="card-title">${i("dev_modes_title")}</div>
                    <div class="card-subtitle">${i("dev_modes_note")}</div>
                </div>
            </div>
            <${Ar}
                relayId="RELAY_1"
                name=${l}
                currentMode=${s.relay1Mode}
                currentPulseSeconds=${s.relay1PulseSeconds}
                relay=${o.RELAY_1}
                now=${n}
                busy=${d}
                actions=${t}
            />
            <div class="row-divider"></div>
            <${Ar}
                relayId="RELAY_2"
                name=${h}
                currentMode=${s.relay2Mode}
                currentPulseSeconds=${s.relay2PulseSeconds}
                relay=${o.RELAY_2}
                now=${n}
                busy=${d}
                actions=${t}
            />
        </section>

        <section class="card">
            <${Dt}
                icon="ic_tile_network"
                title=${i("dev_network_title")}
                subtitle=${Rt(r.networkAtMs,n)}
                waiting=${Je(r,n,"NETWORK")}
                enabled=${!d}
                onRefresh=${t.refreshNetwork}
            />
            <div style="display:flex;align-items:center;gap:10px;padding-top:6px">
                <${oo} filled=${ao(r.rssi)} />
                <div style="flex:1;display:flex;align-items:center;min-width:0">
                    ${ro(r)}
                </div>
                <span class="ltr" style="font-weight:800;font-size:17px">
                    ${r.rssi!==null?`−${Math.abs(r.rssi)} dBm`:r.networkAtMs!==null?"NA":""}
                </span>
            </div>
            <${Ee} info=${r} query="NETWORK" now=${n} />
        </section>

        <section class="card">
            <${Dt}
                icon="ic_tile_clock"
                title=${i("dev_clock_title")}
                subtitle=${i("dev_clock_note")}
                waiting=${Je(r,n,"CLOCK","DATE")}
                enabled=${!d&&!a?.awaitingSecond}
                onRefresh=${t.refreshClock}
            />
            <${Ce} label=${i("dev_controller")}>
                ${(()=>{let y=po(r,n,i("dev_not_set"));return y===null?c`<${et} />`:c`<span style="font-weight:700">${y}</span>`})()}
            <//>
            <div class="row-divider"></div>
            <${Ce} label=${i("dev_this_phone")}>
                <span style="font-weight:700">${`${xt(n)}، ${We(n)}`}</span>
            <//>
            <div style="display:flex;align-items:center;padding-top:10px;gap:8px">
                ${p!==null&&(Math.abs(p)<=60?c`<${Xe} text=${i("dev_in_sync")} color="var(--on)" background="var(--on-soft)" icon="check" />`:c`<${Xe}
                          text=${i(p<0?"dev_behind":"dev_ahead",co(Math.abs(p)))}
                          color="var(--warn-deep)"
                          background="var(--warn-soft)"
                          icon="warning_amber"
                      />`)}
                <span class="spacer"></span>
                <${w} className="btn--square" icon="sync" onClick=${t.syncClock} disabled=${d||!!a?.awaitingSecond}>
                    ${i("dev_sync")}
                <//>
            </div>
            <${Ee} info=${r} query="CLOCK" now=${n} />
            <${Ee} info=${r} query="DATE" now=${n} />
        </section>

        <section class="card">
            <div class="card-header" style="padding-bottom:0">
                <${j} name="ic_tile_sim" size=${40} />
                <div class="card-header__text">
                    <div class="card-title">${i("dev_balance_title")}</div>
                    <div class="card-subtitle">${fr(f)}</div>
                </div>
            </div>
            ${m?c`<p class="note muted">${i("balance_web_note")}</p>
                      <div class="button-row" style="margin-top:10px">
                          <${w} variant="tonal" className="btn--square" icon="sms" onClick=${t.armOtp} disabled=${d}>
                              ${i("balance_arm")}
                          <//>
                          <a
                              class="btn btn--outlined btn--square"
                              style="flex:1;text-decoration:none"
                              href=${be[f].website}
                              target="_blank"
                              rel="noopener noreferrer"
                          >
                              <${C} name="open_in_new" size=${18} />${i("balance_site")}
                          </a>
                      </div>`:c`<p class="note muted">${i("dev_balance_unsupported")}</p>`}
        </section>

        <section class="card">
            <div style="display:flex;align-items:center;gap:8px">
                <div style="flex:1">
                    <div class="card-title">${i("dev_reboot_title")}</div>
                    <div class="card-subtitle">${i("dev_reboot_desc")}</div>
                </div>
                ${Je(r,n,"REBOOT")?c`<${W} color="var(--danger)" />`:c`<${w} variant="danger-outlined" className="btn--square" icon="restart_alt" onClick=${()=>u(!0)} disabled=${d}>
                          ${i("dev_reboot")}
                      <//>`}
            </div>
            <${Ee} info=${r} query="REBOOT" now=${n} />
        </section>

        ${_&&c`<${so}
            storedPin=${s.securityPin}
            onDismiss=${()=>u(!1)}
            onReboot=${y=>{u(!1),t.reboot(y)}}
        />`}
    </main>`}function ro(e){let t=e.network?.toUpperCase()??null;if(t===null)return c`<${et} />`;let n=t==="REGISTERED"?i("dev_net_registered"):t==="NOT_REGISTERED"?i("dev_net_not_registered"):i("dev_net_unknown"),r=lo(e.rssi);return c`<span style="font-weight:700;font-size:17px">${n}</span>
        ${r&&c`<span class="muted" style="font-size:16px">${`، ${i(r)}`}</span>`}`}function so({storedPin:e,onDismiss:t,onReboot:n}){let[r,s]=S(L(e,!0)??""),o=L(r);return c`<${B}
        title=${i("device_reboot_confirm_title")}
        onDismiss=${t}
        actions=${c`<${w} variant="text" onClick=${t}>${i("cancel")}<//>
            <${w} variant="danger" onClick=${()=>n(o)} disabled=${!(r===""||o!==null)}>
                ${i("dev_reboot")}
            <//>`}
    >
        <p style="margin:0">${i("device_reboot_confirm_msg")}</p>
        <${N}
            label=${i("setup_pin_label")}
            value=${r}
            onInput=${a=>{let d=L(a,!0);d!==null&&s(d)}}
            type="password"
            inputMode="numeric"
            ltr
        />
    <//>`}function Ar({relayId:e,name:t,currentMode:n,currentPulseSeconds:r,relay:s,now:o,busy:a,actions:d}){let _=r>=1&&r<=60?r:3,[u,l]=S(n??R.LATCH),[h,p]=S(_);A(()=>l(n??R.LATCH),[n]),A(()=>p(_),[r]);let f=s?Ze(s,o):!1,m=n!==null&&u===n&&(u===R.LATCH||h===r),y=n===R.PULSE&&r>0?i("dev_mode_current_pulse",r):n===R.LATCH?i("dev_mode_current_latch"):i("dev_mode_current_unknown"),$=null,g=s?.lastReplyError,v=s?.lastReplyAtMs,k=s?.modeSavedAtMs;return f?$=c`<span class="t-body-small" style="color:var(--warn-deep)">${i("dev_waiting")}</span>`:g&&v!==null&&o-v<12e4?$=c`<span class="t-body-small" style="color:var(--danger)">${i("dev_reply_error",g)}</span>`:m&&k!==null&&k!==void 0&&o-k<6e4&&($=c`<span class="t-body-small" style="color:var(--on)">${i("dev_mode_saved")}</span>`),c`<div class="mode-editor">
        <div style="display:flex;align-items:center;gap:8px">
            <${j} name="ic_tile_relay" size=${24} />
            <span style="flex:1;font-weight:700">${t}</span>
            <span class="t-body-small muted">${y}</span>
        </div>
        <div class="segmented" role="radiogroup">
            ${[[R.LATCH,"dev_mode_latch","toggle_on"],[R.PULSE,"dev_mode_pulse","bolt"]].map(([b,x,I])=>c`<button
                    type="button"
                    key=${b}
                    role="radio"
                    aria-checked=${u===b}
                    class=${`segmented__option ${u===b?"segmented__option--selected":""}`}
                    disabled=${a}
                    onClick=${()=>l(b)}
                >
                    <${C} name=${I} size=${18} />${i(x)}
                </button>`)}
        </div>
        ${u===R.PULSE&&c`<div class="stepper">
            <span class="muted" style="flex:1">${i("dev_duration")}</span>
            <${D} icon="remove" label=${i("dev_decrease")} disabled=${a||h<=1} onClick=${()=>p(Math.max(1,h-1))} />
            <span class="stepper__value">${i("pulse_seconds_short",h)}</span>
            <${D} icon="add" label=${i("dev_increase")} disabled=${a||h>=60} onClick=${()=>p(Math.min(60,h+1))} />
        </div>`}
        <div style="display:flex;align-items:center;gap:8px">
            ${$}
            <span class="spacer"></span>
            ${f?c`<${W} />`:c`<${w}
                      className="btn--square"
                      disabled=${a||m}
                      onClick=${()=>u===R.LATCH?d.configureLatch(e):d.configurePulse(e,h)}
                  >
                      ${i("dev_save_mode")}
                  <//>`}
        </div>
    </div>`}function Dt({icon:e,title:t,subtitle:n,waiting:r,enabled:s,onRefresh:o}){return c`<div class="card-header">
        <${j} name=${e} size=${40} />
        <div class="card-header__text">
            <div class="card-title">${t}</div>
            <div class=${`card-subtitle ${r?"card-subtitle--waiting":""}`}>${r?i("dev_waiting"):n}</div>
        </div>
        ${r?c`<span style="padding:13px"><${W} /></span>`:c`<${D} icon="refresh" label=${i("dev_check")} disabled=${!s} onClick=${o} />`}
    </div>`}function Ce({label:e,icon:t,children:n}){return c`<div class="value-row">
        ${t&&c`<${j} name=${t} size=${24} />`}
        <span class="value-row__label">${e}</span>
        ${n}
    </div>`}function et(){return c`<span class="dash">—</span>`}function Mr({on:e}){return e==null?c`<${et} />`:e?c`<span style="color:var(--on);font-weight:800">${i("dev_on")}</span>`:c`<span style="font-weight:800">${i("dev_off")}</span>`}function Xe({text:e,color:t,background:n,icon:r}){return c`<span class="status-chip" style=${`color:${t};background:${n}`}>
        <${C} name=${r} size=${14} />${e}
    </span>`}function oo({filled:e}){return c`<span class="signal-bars" aria-hidden="true">
        ${[6,9,12,15,18].map((t,n)=>c`<span key=${n} class=${n<e?"on":""} style=${`height:${t}px`}></span>`)}
    </span>`}function Ee({info:e,query:t,now:n}){if(io(e,t,n))return c`<p class="error-line">${i("dev_no_reply")}</p>`;let r=e.lastErrorAtMs;return e.lastErrorQuery===t&&e.lastError!==null&&r!==null&&n-r<12e4?c`<p class="error-line">${i("dev_reply_error",e.lastError)}</p>`:null}function Je(e,t,...n){let r=e.pendingSinceMs;return e.pending!==null&&n.includes(e.pending)&&(r===null||t-r<U)}function io(e,t,n){let r=e.pendingSinceMs;return e.pending===t&&r!==null&&n-r>=U}function ao(e){return e===null?0:e>=-60?5:e>=-70?4:e>=-85?3:e>=-100?2:1}function lo(e){return e===null?null:e>=-60?"dev_signal_excellent":e>=-70?"dev_signal_good":e>=-85?"dev_signal_fair":"dev_signal_weak"}function co(e){return e<120?i("time_seconds",e):i("time_minutes",Math.floor(e/60))}function Tr(e){let t=/^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(e??"");if(!t)return null;let[n,r,s]=[Number(t[1]),Number(t[2]),Number(t[3]??0)];return n>23||r>59||s>59?null:n*3600+r*60+s}function uo(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e??"");if(!t)return null;let n=new Date(Number(t[1]),Number(t[2])-1,Number(t[3]),12);return n.getMonth()===Number(t[2])-1?n:null}function _o(e){let t=(e%86400+86400)%86400,n=r=>String(r).padStart(2,"0");return`${n(Math.floor(t/3600))}:${n(Math.floor(t%3600/60))}:${n(t%60)}`}function po(e,t,n){if(e.clock===null&&e.date===null)return null;let r=e.clock!=="NA"?Tr(e.clock):null,s=e.date!=="NA"?uo(e.date):null,o=e.clockAtMs!==null?Math.max(0,Math.floor((t-e.clockAtMs)/1e3)):0,a=null;e.clock!==null&&(r===null?a=e.clock==="NA"?n:F(e.clock):a=F(_o(r+o)));let d=null;if(e.date!==null)if(s===null)d=e.date==="NA"?n:F(e.date);else if(r!==null){let _=Math.floor((r+o)/86400),u=new Date(s);u.setDate(u.getDate()+_),d=We(u)}else d=We(s);return[a,d].filter(_=>_!==null).join("، ")}function fo(e,t){if(e===null||e==="NA"||t===null||!/^\d+:\d+:\d+$/.test(e))return null;let n=Tr(e);if(n===null)return null;let r=new Date(t),s=r.getHours()*3600+r.getMinutes()*60+r.getSeconds(),o=n-s;return o>43200&&(o-=86400),o<-43200&&(o+=86400),o}function Dr({state:e,actions:t}){let[n,r]=S(""),[s,o]=S("");return c`<main class="screen screen--padded">
        <h2 class="section-title">${i("whitelist_title")}</h2>
        <div class="filled-card">
            <${N}
                label=${i("add_user")}
                placeholder=${i("phone_number_hint")}
                value=${n}
                onInput=${r}
                ltr
                inputMode="tel"
            />
            <div class="button-row">
                <${w}
                    icon="person_add"
                    onClick=${()=>{n.trim()&&t.addUser(n)&&r("")}}
                >
                    ${i("add_user")}
                <//>
                <${w} variant="outlined" icon="sync" onClick=${t.listUsers}>${i("list_users")}<//>
            </div>
        </div>

        ${e.users.map(a=>c`<div class="user-row" key=${a.phone}>
                <div>
                    <div class="ltr" style="font-weight:700;text-align:right">${a.phone}</div>
                    <span class="suggestion-chip">${i(`role_${a.role}`)}</span>
                </div>
                <${D} icon="delete" label=${i("remove_user")} color="var(--danger)" onClick=${()=>t.removeUser(a.phone)} />
            </div>`)}

        <h3 class="section-subtitle">${i("second_admin_title")}</h3>
        <div class="filled-card">
            <${N}
                label=${i("second_admin_title")}
                placeholder=${i("phone_number_hint")}
                value=${s}
                onInput=${o}
                ltr
                inputMode="tel"
            />
            <${w}
                className="btn--block"
                onClick=${()=>{s.trim()&&t.setSecondAdmin(s)&&o("")}}
            >
                ${i("set_second_admin")}
            <//>
        </div>
    </main>`}function Ot(e){return{isSuccess:!1,commandId:null,errorCode:null,message:null,relayStates:[],usersList:[],rawText:"",isConfigResponse:!1,userStatus:null,secondAdminStatus:null,clockTime:null,deviceDate:null,networkStatus:null,rssi:null,firmwareVersion:null,rebootStatus:null,resetStatus:null,...e}}var ho={FORMAT:"Invalid token count or command syntax",TARGET:"Unsupported target",ACTION:"Unsupported action",MODE:"Action conflicts with configured mode",PARAM:"Invalid parameter or range",BUSY:"Device currently cannot execute the request",STORAGE:"Configuration or access-list could not be committed",AUTH:"Unauthorized access",CAPACITY:"User storage capacity reached"};function Or(e){return ho[e.toUpperCase()]??e}var Ir="(PULSE(?:\\s+\\d+S?)?|PLS(?:\\s+\\d+S?)?|LCH|ON|OFF)",mo=new RegExp(`(?:REL1|R1)=${Ir}`,"i"),$o=new RegExp(`(?:REL2|R2)=${Ir}`,"i");function Pr(e){let t=e.trim(),n=t.toUpperCase(),r=n.startsWith("OK"),s=n.startsWith("ERR");if(!r&&!s)return Ot({isSuccess:!1,message:t,rawText:e});let o=null,a=t.indexOf("MSG=");if(a!==-1&&(o=t.slice(a+4).trim()),s){let g,v;if(n.startsWith("ERROR CODE=")){let k=t.indexOf("CODE=");g=(k===-1?t:t.slice(k+5)).split(/[ \n]/)[0].trim().toUpperCase(),v=o??Or(g)}else{let b=t.replace(/^ERR(OR)?\s*/i,"").trim().split(/\s+/);g=b.length>0&&b[0].trim()!==""?b[0].toUpperCase():"UNKNOWN";let x=Or(g),I=b.length>1?b.slice(1).join(" "):"";v=o??(I?`${x} (${I})`:x)}return Ot({isSuccess:!1,errorCode:g,message:v,rawText:e})}let d=null,_=t.indexOf("COMMAND=CMD-");if(_!==-1){let g=Number.parseInt(t.slice(_+12,_+15),10);d=Number.isNaN(g)?null:g}let u=[],l={16:["RELAY_1",!0],17:["RELAY_1",!1],18:["RELAY_2",!0],19:["RELAY_2",!1]}[d];l&&u.push(q(l[0],{isActive:l[1]}));let h=/=(?:LCH|PLS)/i.test(t);for(let[g,v]of[["RELAY_1",mo],["RELAY_2",$o]]){let k=v.exec(t);if(k){let b=go(g,k[1].toUpperCase(),t);u=u.filter(x=>x.id!==g),u.push(b)}}let p=[],f=/USR=LIST/i.test(t);if(d===12||t.includes(" P=")||f){let g=t;if(f){let k=/USR=LIST/i.exec(t)[0];g=t.slice(t.indexOf(k)+k.length).trim()}let v=g.split(/[\s,]+/).filter(k=>k.trim()!=="");for(let k of v){let b=k.toUpperCase();if(k.includes(":")&&!b.startsWith("COMMAND")&&!b.startsWith("CLK")){let x=k.split(":");if(x.length===2&&x[0]!==""){let I=x[1].toUpperCase(),ie=I==="A1"||I==="ADMIN1"?"ADMIN1":I==="A2"||I==="ADMIN2"?"ADMIN2":"USER";p.push({phone:x[0],role:ie})}}else k.replace(/\D/g,"").length>=7&&p.push({phone:k,role:"USER"})}}let m=g=>{let v=g.exec(t);return v?v[1]:null},y=m(/USR=([A-Za-z0-9_]+)/i)?.toUpperCase()??null;y==="LIST"&&(y=null);let $=m(/RSSI=(-?\d+)/i);return Ot({isSuccess:!0,commandId:d,message:o,relayStates:u,usersList:p,rawText:e,isConfigResponse:h,userStatus:y,secondAdminStatus:m(/ADM2=([A-Za-z0-9_]+)/i)?.toUpperCase()??null,clockTime:m(/CLK=([0-9:]+)/i),deviceDate:m(/DAT=([0-9-]+)/i),networkStatus:m(/NET=([A-Za-z0-9_]+)/i)?.toUpperCase()??null,rssi:$===null?null:Number.parseInt($,10),firmwareVersion:m(/FW=([A-Za-z0-9._-]+)/i),rebootStatus:m(/REB=([A-Za-z0-9_]+)/i)?.toUpperCase()??null,resetStatus:m(/RST=([A-Za-z0-9_]+)/i)?.toUpperCase()??null})}function go(e,t,n){if(t.startsWith("ON")){let r=/MODE=PULSE/i.test(n);return q(e,{isActive:!0,mode:r?R.PULSE:R.LATCH})}return t.startsWith("OFF")?q(e,{isActive:!1}):t.startsWith("PULSE")?q(e,{isActive:!0,mode:R.PULSE,pulseSeconds:Nr(t)}):t.startsWith("PLS")?q(e,{isActive:!1,mode:R.PULSE,pulseSeconds:Nr(t)}):t.startsWith("LCH")?q(e,{isActive:!1,mode:R.LATCH}):q(e,{isActive:!1})}function Nr(e){let t=/\d+/.exec(e);return t?Number.parseInt(t[0],10):5}var vo=/^\s*OTP\s+(\d{4,8})\s*$/i;function Nt(e){let t=vo.exec(e);return t?t[1]:null}var tt="••••",zr="[ \\t\\n\\u000B\\u000C\\r]",It="[^ \\t\\n\\u000B\\u000C\\r]",yo="[ \\t]",Ur="(^|[^A-Za-z0-9_])",bo="[A-Za-z_][A-Za-z0-9_]*=",So=new RegExp(`${Ur}(DEV${zr}+(?:REB|RST)${zr}+)${It}[^\\n\\r]*`,"gi"),ko=new RegExp(`${Ur}((?:PIN|NEW)=)${It}+(?:${yo}+(?!${bo})${It}+)*`,"gi");function he(e){return e.replace(So,(n,r,s)=>r+s+tt).replace(ko,(n,r,s)=>r+s+tt)}var wo={AddUser:"fail_add_user",RemoveUser:"fail_remove_user",ListUsers:"fail_list_users",SetSecondAdmin:"fail_second_admin",DeviceReboot:"fail_reboot",ConfigureLatch:"fail_latch",ConfigurePulse:"fail_pulse"};function Hr(e,t,n){if(t===null)return i("setup_phone_error");if(!n.devicePhoneNumber.trim())return i("web_controller_missing");let r=i(wo[t.type]??"web_send_failed");if(!(e instanceof J)||e.kind!=="argument")return r;switch(t.type){case"AddUser":case"RemoveUser":return i("setup_phone_error");case"DeviceReboot":return i("pin_hint");case"SetSecondAdmin":try{return yt(M.addUser(t.phone),n),i("pin_hint")}catch{return i("setup_phone_error")}default:return r}}function rt(e,t){try{return e(t)}catch{return null}}function xe(e,t,n=Date.now()){let r=e.get().settings,s=r.devicePhoneNumber.trim();if(!t)return{ok:!1,error:Hr(null,null,r)};let o=St(t),a=u=>(o?.kind==="actuation"&&e.update(l=>({...l,controlFeedback:{success:!1,atMs:n}})),{ok:!1,error:u});if(!s)return a(i("web_controller_missing"));let d;try{d=yt(t,r)}catch(u){if(u instanceof J)return a(Hr(u,t,r));throw u}let _=he(Jn(t));return e.update(u=>{let l=u.matcher,h=l.track(t,n),p=h?.expectation.kind==="device"&&u.sequence&&!u.sequence.awaitingSecond,{relayStates:f,deviceInfo:m}=u;if(h){let $=te(h.expectation);$.length>0&&(f=Eo(f,$,h)),h.expectation.kind==="device"&&(m=jr(m,l.pendingDevice()))}let y={id:u.nextLogId,timestamp:h?.sinceMs??n,isOutgoing:!0,rawText:he(d),summary:_,isSuccess:!0,phoneNumber:s,handedOff:!0};return{...u,controlFeedback:o?.kind==="actuation"?{request:h}:u.controlFeedback,sequence:p?null:u.sequence,relayStates:f,deviceInfo:m,logs:[y,...u.logs].slice(0,Ke),nextLogId:u.nextLogId+1,handoff:{requestId:h?.id??null,expectationKey:o?ee(o):null,logId:y.id,summary:_,number:s,body:d,atMs:n,settled:!1,rejection:null,dismissed:!1}}}),{ok:!0,number:s,body:d}}function Pt(e,t=Date.now()){e.update(n=>{let r=n.handoff;if(!r||r.settled)return n;let s=n.matcher,{relayStates:o,deviceInfo:a}=n,d=r.requestId!==null?s.requestById(r.requestId):null;if(d){s.expire(t),s.withdraw(d);let h=te(d.expectation);h.length>0&&(o=xo(o,h,p=>s.pendingRelay(p))),d.expectation.kind==="device"&&(a=jr(a,s.pendingDevice()))}let _=n.logs.map(h=>h.id===r.logId?{...h,isSuccess:!1,handedOff:!1}:h),u=n.sequence?.awaitingSecond?n.sequence:null,l=d&&d===n.controlFeedback?.request?Vr(d,!1,t):n.controlFeedback;return{...n,relayStates:o,deviceInfo:a,logs:_,handoff:null,sequence:u,controlFeedback:l}})}function Vr(e,t,n){let r=H(e),s=!e.timedOut&&n>=e.sinceMs&&n<r;return{success:t&&s,atMs:Math.min(n,r)}}function Yr(e){e.update(t=>t.handoff?{...t,handoff:{...t.handoff,dismissed:!0}}:t)}function Br(e,t,n=Date.now()){let r=String(t??"").replace(/\r\n?/g,`
`).trim();if(!r||!sr(r))return{kind:"invalid"};let s=e.get().settings.devicePhoneNumber;if(Nt(r)!==null)return e.update(_=>({..._,logs:[Fr(_,`OTP ${tt}`,"Operator login code forwarded",!0,s,n),..._.logs].slice(0,Ke),nextLogId:_.nextLogId+1})),{kind:"otp"};let o=Pr(r),a=[],d=null;e.update(_=>{let u=_.matcher;u.expire(n);let l=u.onReply(r,!1),h=Mo(_.deviceInfo,r,o,n,l,u),p=Ro(_.relayStates,o,l,n,k=>u.isAwaiting(k)),f=_.settings;for(let k of Ao(o,l))f=Lo(f,k.id,k.mode,k.pulseSeconds);let m=o.usersList.length>0?o.usersList:_.users,y=Fr(_,r,Co(o),o.isSuccess,s,n),$=_.handoff;$&&!$.settled&&l.answered.some(k=>k.id===$.requestId)&&($={...$,settled:!0,rejection:l.rejection,body:void 0});let{controlFeedback:g}=_;if(g?.request&&l.answered.includes(g.request)){let k=o.isSuccess&&l.rejection===null;g=Vr(g.request,k,n)}let v=_.sequence;if(v&&!v.awaitingSecond&&l.releasesDevice&&!u.isAwaitingDevice()){let k=h.lastErrorAtMs!==null&&h.lastErrorAtMs>=v.stepStartedAtMs,b=Wr(v.kind);v.step===1?k?(a.push({text:i("sequence_first_failed_error",b.first,b.second)}),v=null):v={...v,awaitingSecond:!0}:(k?a.push({text:i("sequence_second_failed_error",b.second)}):v.kind==="sync"&&a.push({text:i("sequence_clock_done")}),v=null)}return d={kind:"reply",settled:l.settled.length>0,rejection:l.rejection,isSuccess:o.isSuccess,errorCode:o.errorCode},{..._,settings:f,deviceInfo:h,relayStates:p,users:m,handoff:$,controlFeedback:g,sequence:v,logs:[y,..._.logs].slice(0,Ke),nextLogId:_.nextLogId+1}});for(let _ of a)e.emit(_);return d}function Kr(e,t){let n=String(t??"").replace(/\r\n?/g,`
`).trim();if(!n||Nt(n)!==null)return!1;let r=st(e).find(s=>!s.isOutgoing);return r!==void 0&&r.rawText===he(n)}function Fr(e,t,n,r,s,o){return{id:e.nextLogId,timestamp:o,isOutgoing:!1,rawText:he(t),summary:he(n),isSuccess:r,phoneNumber:s}}function Co(e){let t=[];if(e.clockTime!==null&&t.push(`CLK=${e.clockTime}`),e.deviceDate!==null&&t.push(`DAT=${e.deviceDate}`),e.networkStatus!==null||e.rssi!==null){let n=e.networkStatus??"",r=e.rssi!==null?`RSSI=${e.rssi}`:"";t.push(`ANT: ${n} ${r}`.trim())}return e.firmwareVersion!==null&&t.push(`FW=${e.firmwareVersion}`),e.rebootStatus!==null&&t.push(`REB=${e.rebootStatus}`),e.resetStatus!==null&&t.push(`RST=${e.resetStatus}`),e.userStatus!==null&&t.push(`USR=${e.userStatus}`),e.secondAdminStatus!==null&&t.push(`ADM2=${e.secondAdminStatus}`),e.isSuccess&&e.relayStates.length>0?`Confirmed: ${e.isConfigResponse?e.relayStates.map(r=>`${r.id}=${r.mode===R.PULSE?`PLS ${r.pulseSeconds}S`:"LCH"}`).join(", "):e.relayStates.map(r=>{let s=r.mode===R.PULSE?` (Pulse ${r.pulseSeconds}s)`:"";return`${r.id}: ${r.isActive?"ON":"OFF"}${s}`}).join(", ")}`:e.isSuccess&&t.length>0?`Confirmed: ${t.join(" ")}`:e.isSuccess&&e.usersList.length>0?`Confirmed: ${e.usersList.length} users`:e.isSuccess&&e.message!==null?`Confirmed: ${e.message}`:e.isSuccess?"Command Succeeded":e.errorCode!==null?`Error: ${e.errorCode} - ${e.message??""}`:"Incoming Response"}function nt(e){return{isPending:!!e,pendingSinceMs:e?.sinceMs??null,pendingUntilMs:e?H(e):null}}function Eo(e,t,n){let r={...e};for(let s of t){let o=r[s]??q(s);r[s]={...o,...nt(n),lastReplyError:null}}return r}function xo(e,t,n){let r={...e};for(let s of t)r[s]&&(r[s]={...r[s],...nt(n(s))});return r}function jr(e,t){return{...e,pending:t?.query??null,pendingSinceMs:t?.sinceMs??null}}function Ro(e,t,n,r,s=()=>!1){let o={...e};for(let a of t.relayStates){let d=o[a.id];t.isConfigResponse&&d?o[a.id]={...d,mode:a.mode,pulseSeconds:a.pulseSeconds}:o[a.id]={...a,isPending:d?.isPending??!1,pendingSinceMs:d?.pendingSinceMs??null,pendingUntilMs:d?.pendingUntilMs??null,lastReplyAtMs:r,lastReplyError:null,modeSavedAtMs:d?.modeSavedAtMs??null}}if(n.rejection===null){for(let a of n.settled)if(a.kind==="mode")for(let d of te(a))o[d]&&(o[d]={...o[d],modeSavedAtMs:r})}for(let a of n.releasedRelays){let d=o[a];!d||s(a)||(o[a]=n.rejection!==null?{...d,...nt(null),lastReplyAtMs:r,lastReplyError:n.rejection}:{...d,...nt(null)})}return o}function Ao(e,t){let n=new Set;if(t.rejection===null){for(let r of t.settled)if(r.kind==="actuation"&&r.action==="ON")for(let s of te(r))n.add(s)}return e.relayStates.filter(r=>e.isConfigResponse||r.mode===R.PULSE||r.isActive&&n.has(r.id))}function Mo(e,t,n,r,s,o){let a=/STORE=([A-Za-z_]+)/i.exec(t),d=a?a[1].toUpperCase():null,_=e,u=e.pending;d!==null&&(_={..._,storage:d,statusRelay1On:n.relayStates.find(h=>h.id==="RELAY_1")?.isActive??_.statusRelay1On,statusRelay2On:n.relayStates.find(h=>h.id==="RELAY_2")?.isActive??_.statusRelay2On,statusAtMs:r}),n.networkStatus!==null||n.rssi!==null?_={..._,network:n.networkStatus,rssi:n.rssi,networkAtMs:r}:u==="NETWORK"&&n.isSuccess&&/RSSI=NA/i.test(t)&&(_={..._,rssi:null,networkAtMs:r});let l=s.releasesDevice&&e.pendingSinceMs!==null?e.pendingSinceMs:r;return(n.clockTime!==null||n.isSuccess&&/CLK=NA/i.test(t))&&(_={..._,clock:n.clockTime??"NA",clockAtMs:u==="CLOCK"?l:r}),(n.deviceDate!==null||n.isSuccess&&/DAT=NA/i.test(t))&&(_={..._,date:n.deviceDate??"NA",dateAtMs:u==="DATE"?l:r}),u!==null&&s.releasesDevice&&!o.isAwaitingDevice()&&(s.rejection!==null&&(_={..._,lastError:`ERR ${s.rejection}`,lastErrorQuery:u,lastErrorAtMs:r}),_={..._,pending:null,pendingSinceMs:null}),_}function Lo(e,t,n,r){return t==="RELAY_1"?{...e,relay1Mode:n,relay1PulseSeconds:r}:{...e,relay2Mode:n,relay2PulseSeconds:r}}function Wr(e){return e==="sync"?{first:i("step_set_clock"),second:i("step_set_date")}:{first:i("step_clock"),second:i("step_date")}}function Gr(e){return Wr(e.kind).second}function zt(e,t,n=Date.now()){if(!e.get().settings.devicePhoneNumber.trim())return{ok:!1,error:i("web_first_set_number")};let r=new Date(n),s=t==="sync"?M.setDeviceClock(r.getHours(),r.getMinutes(),r.getSeconds()):M.queryDeviceClock(),o=xe(e,s,n);return o.ok&&e.update(a=>({...a,sequence:{kind:t,step:1,stepStartedAtMs:n,awaitingSecond:!1}})),o}function Qr(e,t=Date.now()){let n=e.get().sequence;if(!n?.awaitingSecond)return{ok:!1,error:i("web_send_failed")};let r=new Date(t),s=n.kind==="sync"?M.setDeviceDate(r.getFullYear(),r.getMonth()+1,r.getDate()):M.queryDeviceDate(),o=xe(e,s,t);return o.ok&&e.update(a=>({...a,sequence:{...n,step:2,stepStartedAtMs:t,awaitingSecond:!1}})),o}function Zr(e){e.update(t=>t.sequence?{...t,sequence:null}:t)}function qr(e){return z(e)??String(e??"").trim()}function Xr(e,t){e.update(n=>qr(n.settings.devicePhoneNumber)!==qr(t.devicePhoneNumber)?{...n,registration:null,settings:{...t,relay1Mode:null,relay1PulseSeconds:0,relay2Mode:null,relay2PulseSeconds:0},matcher:new ne,relayStates:Fe(),deviceInfo:qe(),users:[],handoff:null,controlFeedback:null,sequence:null}:{...n,settings:t,registration:null})}var Ut="OK REG=ACCEPTED";function Jr(e,t,n,r,s=Date.now()){let o=e.get();if(o.settings.setupCompleted||o.registration||!se.includes(n))return{ok:!1,error:i("web_send_failed")};let a=z(t),d=L(r);if(a===null)return{ok:!1,error:i("setup_phone_error")};if(d===null)return{ok:!1,error:i("pin_hint")};let _=Xn(d);return e.update(u=>({...u,registration:{number:a,operator:n,atMs:s}})),{ok:!0,number:a,body:_}}function Ht(e,t){e.update(n=>n.registration===t?{...n,registration:null}:n)}function Ft(e,t=Date.now()){return t<e.atMs||t-e.atMs>=U}function es(e,t,{reply:n,sourceChecked:r,pin:s},o=Date.now()){if(!t||t!==e.get().registration||Ft(t,o))return{ok:!1,error:i("reg_expired")};if(r!==!0)return{ok:!1,error:i("reg_check_source")};if(n!==Ut)return{ok:!1,error:/^ERR(?: |$)/.test(n)?i("reg_error"):i("reg_unmatched")};let a=L(s);return a===null?{ok:!1,error:i("pin_hint")}:qt(e,O.ADMIN,t.number,t.operator,a)}function qt(e,t,n,r,s){let o=z(n),a=t!==O.ADMIN||!s.trim()?"":L(s);if(o===null||a===null)return{ok:!1,error:o===null?i("setup_phone_error"):i("pin_hint")};let d=e.get().settings;return Xr(e,{...d,setupCompleted:!0,appRole:t,devicePhoneNumber:o,operator:r,securityPin:t===O.ADMIN?a:d.securityPin}),e.update(_=>({..._,tab:"control"})),{ok:!0}}function ts(e){e.update(t=>({...t,settings:{...t.settings,setupCompleted:!1}}))}function ns(e,t,n){let r=z(t),s=n.trim()===""?"":L(n);return r===null||s===null?{ok:!1,error:r===null?i("setup_phone_error"):i("pin_hint")}:(Xr(e,{...e.get().settings,devicePhoneNumber:r,securityPin:s}),e.emit({text:i("settings_saved")}),{ok:!0})}function rs(e,t,n){let r=t==="RELAY_1"?"relay1CustomName":"relay2CustomName";e.update(s=>({...s,settings:{...s.settings,[r]:n.trim()}})),e.emit({text:i("relay_name_saved")})}function st(e){let t=e.settings.devicePhoneNumber.trim();return t?e.logs.filter(n=>Zn(n.phoneNumber,t)):e.logs}function ss(e){return e.tab==="history"||e.historySeenAtMs===null?0:st(e).filter(t=>!t.isOutgoing&&t.timestamp>e.historySeenAtMs).length}function os(e,t=Date.now()){e.update(n=>({...n,historySeenAtMs:t}))}function is(e){e.update(t=>({...t,logs:[]})),e.emit({text:i("history_cleared")})}function as(e,t){e.update(n=>n.tab===t?n:{...n,tab:t})}function ls({state:e,actions:t}){let n=st(e);return c`<main class="screen screen--padded" style="gap:12px">
        <div class="history-header">
            <h2 class="section-title">${i("history_title")}</h2>
            <div style="display:flex">
                <${D} icon="content_paste" label=${i("history_add_reply")} onClick=${t.pasteReply} />
                ${n.length>0&&c`<${D} icon="delete" label=${i("clear_history")} color="var(--danger)" onClick=${t.clearHistory} />`}
            </div>
        </div>
        ${n.length===0?c`<div class="empty">${i("no_history")}</div>`:c`<div class="history-list">${n.map(r=>c`<${Do} key=${r.id} log=${r} />`)}</div>`}
    </main>`}function Do({log:e}){let t=e.isOutgoing?e.isSuccess?{text:i("chip_handed"),color:"var(--primary)"}:{text:i("chip_not_sent"),color:"var(--danger)"}:e.isSuccess?{text:"Success",color:"var(--on)"}:{text:"Error",color:"var(--danger)"};return c`<article class=${`log-card ${e.isOutgoing?"":"log-card--incoming"}`}>
        <div class="log-card__head">
            <span class="log-card__kind">
                <${C}
                    name=${e.isOutgoing?"send":"call_received"}
                    size=${16}
                    color=${e.isOutgoing?"var(--primary)":"var(--on)"}
                />
                ${e.isOutgoing?i("outgoing_sms"):i("incoming_sms")}
            </span>
            <span class="log-card__time">${pr(e.timestamp)}</span>
        </div>
        <div class="log-card__summary">${e.summary}</div>
        <pre class="log-card__raw">${e.rawText}</pre>
        <div class="log-card__foot">
            <span class="suggestion-chip" style=${`color:${t.color}`}>${t.text}</span>
        </div>
    </article>`}function us({initial:e,pending:t,onFinish:n,onRegister:r,onConfirm:s,onCancel:o}){let[a,d]=S(t?2:1),_=e.setupCompleted||e.operator!==null?e.appRole:O.USER,[u,l]=S(t?O.ADMIN:_),[h,p]=S(t?.number??e.devicePhoneNumber),[f,m]=S(t?.operator??e.operator??"MCI"),[y,$]=S(L(e.securityPin,!0)??""),[g,v]=S(t?"":null),[k,b]=S(!1),x=u===O.ADMIN&&g!==null;if(t)return c`<${Io}
            pending=${t}
            chosenPin=${g}
            onConfirm=${s}
            onCancel=${()=>{v(""),b(!1),o()}}
        />`;let I=G=>{v(G?"":null),b(!1)},ie=G=>{let Y=L(G,!0);Y!==null&&$(Y)},ot=()=>{let G=z(h),Y="";if(x?Y=L(g):u===O.ADMIN&&y!==""&&(Y=L(y)),G===null||Y===null){b(!0);return}x?r(G,f,Y):n(u,G,f,Y)},it=()=>{I(!1),d(1)};return c`<div class="setup">
        <div class="step-progress" aria-hidden="true">
            <span class="on"></span>
            <span class=${a>=2?"on":""}></span>
        </div>
        <div class="setup__content">
            ${a===1?c`<${Oo} role=${u} onRoleChange=${l} />`:c`<${No}
                      role=${u}
                      phone=${h}
                      onPhoneChange=${p}
                      operator=${f}
                      onOperatorChange=${m}
                      registering=${x}
                      onModeChange=${I}
                      pin=${x?g:y}
                      onPinChange=${x?v:ie}
                      showErrors=${k}
                  />`}
        </div>
        <div class="setup__footer">
            ${a===1?c`<${w} className="btn--large btn--block" onClick=${()=>d(2)}>${i("setup_next")}<//>`:c`<${w} className="btn--large" style="flex:1" onClick=${ot}>
                          ${x?i("handoff_open_messages"):i("setup_finish")}
                      <//>
                      <${w} variant="text" style="min-height:56px;color:var(--muted)" onClick=${it}>${i("setup_back")}<//>`}
        </div>
    </div>`}function Oo({role:e,onRoleChange:t}){return c`
        ${ve()&&!Ue()&&c`<div class="install-hint">
            <${C} name="ios_share" />
            <div>
                <div style="font-weight:700;color:var(--ink)">${i("install_title")}</div>
                ${i("install_desc")}
            </div>
        </div>`}
        <h1 class="t-headline" style="margin:0">${i("setup_role_short_title")}</h1>
        <div style="display:flex;gap:14px;margin-top:8px">
            <${cs} selected=${e===O.USER} icon="ic_role_user" label=${i("setup_role_user")} onClick=${()=>t(O.USER)} />
            <${cs} selected=${e===O.ADMIN} icon="ic_role_admin" label=${i("setup_role_admin")} onClick=${()=>t(O.ADMIN)} />
        </div>
    `}function cs({selected:e,icon:t,label:n,onClick:r}){return c`<button type="button" class=${`choice-card role-card ${e?"choice-card--selected":""}`} onClick=${r} aria-pressed=${e}>
        <img src=${`img/tiles/${t}.svg`} width="96" height="96" alt="" />
        <span class="role-card__label">${n}</span>
        ${e&&c`<${ds} style="top:12px;inset-inline-start:12px" />`}
    </button>`}function ds({style:e}){return c`<span class="check-badge" style=${e}><${C} name="check" size=${17} /></span>`}function No({role:e,phone:t,onPhoneChange:n,operator:r,onOperatorChange:s,registering:o,onModeChange:a,pin:d,onPinChange:_,showErrors:u}){let l=u&&z(t)===null,h=u&&(o||d!=="")&&L(d)===null,p=be[r].balanceSupported;return c`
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
            error=${l?i("setup_phone_error"):null}
        />
        <div class="t-label-large muted" style="font-weight:700">${i("setup_operator_label")}</div>
        <div class="operator-grid">
            ${se.map(f=>c`<button
                    type="button"
                    key=${f}
                    class=${`choice-card operator-card ${f===r?"choice-card--selected":""}`}
                    onClick=${()=>s(f)}
                    aria-pressed=${f===r}
                >
                    <img class="operator-card__logo" src=${`img/operators/${f.toLowerCase()}.png`} alt=${i(`operator_${f}`)} />
                    <span class="operator-card__name">${i(`operator_${f}`)}</span>
                    ${f===r&&c`<${ds} style="bottom:8px;inset-inline-start:8px" />`}
                </button>`)}
        </div>
        <p class="t-body-small" style=${`margin:0;color:${p?"var(--muted)":"var(--warn-deep)"}`}>
            ${p?i("balance_web_note"):i("dev_balance_unsupported")}
        </p>
        ${e===O.ADMIN&&c`
            <div class="value-row">
                <span class="t-title-medium spacer">${i("reg_opt_in")}</span>
                <${ze} label=${i("reg_opt_in")} checked=${o} onChange=${a} />
            </div>
            ${o&&c`<p class="notice">${i("reg_explain")}</p>`}
            <${N}
                key=${o?"new":"existing"}
                label=${o?i("reg_new_pin"):i("setup_pin_label")}
                value=${d}
                onInput=${_}
                icon="lock"
                rounded
                ltr
                type="password"
                inputMode="numeric"
                error=${h?i("pin_hint"):null}
            />
            ${o&&c`<div class="t-body-medium">${i("reg_send")}</div>`}
        `}
    `}function Io({pending:e,chosenPin:t,onConfirm:n,onCancel:r}){let s=ue(),[o,a]=S(""),[d,_]=S(!1),[u,l]=S(""),[h,p]=S(null),f=Ft(e,s),m=Math.ceil((e.atMs+U-s)/1e3),y=()=>{let $=n({reply:o,sourceChecked:d,pin:t||u});$.ok||p($.error)};return c`<div class="setup">
        <div class="setup__content">
            <h1 class="t-headline" style="margin:0">${i("reg_waiting")}</h1>
            ${f?c`<p class="notice" role="alert">${i("reg_expired")}</p>`:c`
                <div>${i("reg_instructions",e.number)}</div>
                <strong class="ltr">${Ut}</strong>
                <div class="t-body-medium muted">${i("reg_remaining",m)}</div>
                <${N}
                    label=${i("paste_title")}
                    value=${o}
                    onInput=${$=>{a($),_(!1),p(null)}}
                    multiline
                    ltr
                />
                ${!t&&c`
                    <p class="notice">${i("reg_reenter")}</p>
                    <${N}
                        label=${i("reg_sent_pin")}
                        value=${u}
                        onInput=${$=>{l($),p(null)}}
                        type="password"
                        inputMode="numeric"
                        ltr
                    />
                `}
                <div class="t-body-medium muted">${i("reg_verify")}</div>
                <label class="value-row t-body-medium">
                    <input type="checkbox" checked=${d} disabled=${!o}
                        onChange=${$=>_($.currentTarget.checked)} />
                    ${i("reg_check_source")}
                </label>
                ${h&&c`<p class="notice" role="alert">${h}</p>`}
                <div class="t-body-small muted">${i("reg_cancel_note")}</div>
            `}
        </div>
        <div class="setup__footer">
            ${!f&&c`<${w} className="btn--large" style="flex:1" onClick=${y} disabled=${!o||!d}>
                ${i("reg_confirm")}
            <//>`}
            <${w} variant="text" onClick=${r}>${f?i("setup_back"):i("cancel")}<//>
        </div>
    </div>`}var Vt=[{id:"control",label:"nav_control",icon:"power_settings_new"},{id:"device",label:"nav_device",icon:"developer_board"},{id:"admin",label:"nav_admin",icon:"people_alt"},{id:"history",label:"nav_history",icon:"receipt_long"}];function Po(e){let[t,n]=S(e.get());return A(()=>e.subscribe(n),[e]),t}function _s({store:e,lock:t}){let n=Po(e);we(t);let[r,s]=S(null);A(()=>{let p=()=>document.visibilityState==="hidden"?t.onHidden():t.onShown();return document.addEventListener("visibilitychange",p),()=>document.removeEventListener("visibilitychange",p)},[t]);let o=_t(()=>Fo(e,s,t),[e,t]);if(t.step)return c`<${mr} lock=${t} />`;if(!n.settings.setupCompleted)return c`<${us}
                initial=${n.settings}
                pending=${n.registration}
                onRegister=${o.registerAdmin}
                onCancel=${()=>Ht(e,n.registration)}
                onConfirm=${p=>{let f=es(e,n.registration,p);return f.ok&&s({kind:"registered"}),f}}
                onFinish=${(p,f,m,y)=>{let $=qt(e,p,f,m,y);$.ok||e.emit({text:$.error})}}
            />
            <${ft} store=${e} low />`;let _=n.settings.appRole===O.ADMIN?Vt:Vt.filter(p=>p.id==="control"||p.id==="history"),u=_.some(p=>p.id===n.tab)?n.tab:"control",l=u==="control"?i("app_name"):i(Vt.find(p=>p.id===u).label),h=Yt(n.handoff)||!!n.sequence?.awaitingSecond;return c`<div class=${`app ${h?"app--handoff":""}`}>
        <header class="topbar">
            <h1 class="topbar__title">${l}</h1>
            <${D} icon="help_outline" label=${i("help_title")} onClick=${()=>s({kind:"help"})} />
            <${D} icon="settings" label=${i("settings_title")} onClick=${()=>s({kind:"settings"})} />
        </header>

        ${u==="control"&&ve()&&!Ue()&&!n.installHintDismissed&&c`<div style="max-width:560px;width:100%;margin:0 auto;padding:0 14px">
            <div class="install-hint">
                <${C} name="ios_share" />
                <div style="flex:1">
                    <div style="font-weight:700;color:var(--ink)">${i("install_title")}</div>
                    ${i("install_desc")}
                </div>
                <${D}
                    icon="close"
                    label=${i("dismiss")}
                    color="var(--muted)"
                    onClick=${()=>e.update(p=>({...p,installHintDismissed:!0}))}
                />
            </div>
        </div>`}

        ${u==="control"&&c`<${Rr} state=${n} actions=${o} />`}
        ${u==="device"&&c`<${Lr} state=${n} actions=${o} />`}
        ${u==="admin"&&c`<${Dr} state=${n} actions=${o} />`}
        ${u==="history"&&c`<${zo} store=${e} state=${n} actions=${o} />`}

        <${Ho}
            handoff=${n.handoff}
            request=${Yt(n.handoff)?n.matcher.requestById(n.handoff.requestId):null}
            sequence=${n.sequence}
            actions=${o}
        />
        <${Uo} tabs=${_} current=${u} unread=${ss({...n,tab:u})} onSelect=${p=>as(e,p)} />
        <${ft} store=${e} />

        ${r?.kind==="registered"&&c`<${B}
            title=${i("reg_opt_in")}
            onDismiss=${()=>s(null)}
            actions=${c`<${w} onClick=${()=>s(null)}>${i("dismiss")}<//>`}
        >${i("reg_success")}<//>`}
        ${r?.kind==="settings"&&c`<${yr}
            settings=${n.settings}
            lock=${t}
            onDismiss=${()=>s(null)}
            onSave=${(p,f)=>{let m=ns(e,p,f);return m.ok||e.emit({text:m.error}),m}}
            onRestartSetup=${()=>ts(e)}
            onOpenLock=${()=>s({kind:"lock"})}
        />`}
        ${r?.kind==="lock"&&c`<${gr} lock=${t} onDismiss=${()=>s(null)} />`}
        ${r?.kind==="help"&&c`<${Sr} onDismiss=${()=>s(null)} />`}
        ${r?.kind==="paste"&&c`<${wr}
            clipboardText=${r.clipboardText}
            isRepeated=${p=>Kr(e.get(),p)}
            onDismiss=${()=>s(null)}
            onSubmit=${p=>o.submitReply(p)}
        />`}
    </div>`}function Yt(e){return!!(e&&!e.settled&&!e.dismissed)}function zo({store:e,state:t,actions:n}){return A(()=>{os(e)},[e,t.logs.length]),c`<${ls} state=${t} actions=${n} />`}function Uo({tabs:e,current:t,unread:n,onSelect:r}){return c`<nav class="tabbar" aria-label=${i("nav_label")}>
        <div class="tabbar__pill">
            ${e.map(s=>{let o=s.id===t,a=s.id==="history"?n:0;return c`<button
                    type="button"
                    key=${s.id}
                    aria-current=${o?"page":void 0}
                    class=${`tab ${o?"tab--selected":""}`}
                    onClick=${()=>r(s.id)}
                >
                    <span class="tab__icon">
                        <${C} name=${o?s.icon:`${s.icon}_outlined`} size=${27} />
                        ${a>0&&c`<span class="badge" aria-label=${i("unread_replies",a)}>${a>99?`${F(99)}+`:F(a)}</span>`}
                    </span>
                    <span class="tab__label">${i(s.label)}</span>
                </button>`})}
        </div>
    </nav>`}function Ho({handoff:e,request:t,sequence:n,actions:r}){let s=ue(e?.atMs);if(Yt(e)){let o=t?H(t):e.atMs+U,a=s>=o,d=t?.expectation?.kind==="actuation";return c`<div class="handoff" role="region" aria-label=${i("paste_title")}>
            <div class=${`handoff__card ${a?"handoff__card--idle":""}`}>
                <div class="handoff__row">
                    ${a?c`<${C} name="schedule" size=${18} />`:c`<${W} size=${16} stroke=${2} color="var(--warn-deep)" />`}
                    <span class="handoff__title">
                        ${a?i("handoff_timed_out"):Lt(t,e.atMs,s,!0)}
                    </span>
                    ${e.body?c`<button type="button" class="handoff__command ltr" onClick=${()=>r.copyCommand(e.body)} aria-label=${i("copy_command")}>
                              ${e.summary}<${C} name="content_copy" size=${14} />
                          </button>`:c`<span class="handoff__command ltr">${e.summary}</span>`}
                </div>
                <p class="handoff__hint">${d?i("control_handoff_hint"):i("handoff_hint")}</p>
                <div class="handoff__actions">
                    <${w} icon="content_paste" onClick=${r.pasteReply}>${i("paste_reply")}<//>
                    ${!a&&e.body&&c`<${w} variant="text" onClick=${()=>r.reopenMessages(e)}>${i("handoff_open_messages")}<//>`}
                    <span class="spacer"></span>
                    ${a?c`<${w} variant="text" onClick=${r.dismissHandoff}>${i("dismiss")}<//>`:c`<${w} variant="text" style="color:var(--danger)" onClick=${r.notSent}>${i("not_sent")}<//>`}
                </div>
            </div>
        </div>`}return n?.awaitingSecond?c`<div class="handoff" role="region" aria-label=${i("sequence_next_title")}>
            <div class="handoff__card handoff__card--next">
                <div class="handoff__row">
                    <${C} name="sms" size=${18} />
                    <span class="handoff__title">${i("sequence_next_title")}</span>
                </div>
                <p class="handoff__hint">${i("sequence_next_hint")}</p>
                <div class="handoff__actions">
                    <${w} icon="send" onClick=${r.continueClock}>
                        ${i("sequence_next",Gr(n))}
                    <//>
                    <span class="spacer"></span>
                    <${w} variant="text" onClick=${r.cancelSequence}>${i("cancel")}<//>
                </div>
            </div>
        </div>`:null}function Fo(e,t,n){let r=u=>u.ok?(n.allowHandoff(),Ln(Mn(u.number,u.body)),!0):(e.emit({text:u.error}),!1),s=u=>r(xe(e,u)),o=(u,l)=>{try{return r(u)}catch{return u.ok&&e.get().handoff===l&&Pt(e),e.emit({text:i("web_send_failed")}),!1}},a=u=>{let l=xe(e,u);return o(l,e.get().handoff)},d=()=>e.get().settings.devicePhoneNumber.trim()?!0:(e.emit({text:i("web_first_set_number")}),!1);return{store:e,openSettings:()=>t({kind:"settings"}),registerAdmin(u,l,h){let p=Jr(e,u,l,h);try{return r(p)}catch{return Ht(e,e.get().registration),e.emit({text:i("web_send_failed")}),!1}},turnOn:u=>a(M.turnOn(X(u))),turnOff:u=>a(M.turnOff(X(u))),checkStatus:u=>a(M.queryStatus(X(u))),renameRelay:(u,l)=>rs(e,u,l),refreshStatus:()=>d()&&s(M.queryDeviceStatus()),refreshNetwork:()=>d()&&s(M.queryAntennaStatus()),refreshClock:()=>r(zt(e,"read")),syncClock:()=>r(zt(e,"sync")),continueClock:()=>r(Qr(e)),cancelSequence:()=>Zr(e),configureLatch:u=>s(M.configureLatch(X(u))),configurePulse:(u,l)=>s(M.configurePulse(X(u),l)),reboot:u=>s(M.deviceReboot(u)),armOtp:()=>d()&&s(M.armOtp()),addUser:u=>s(rt(M.addUser,u)),removeUser:u=>s(rt(M.removeUser,u)),listUsers:()=>s(M.listUsers()),setSecondAdmin:u=>s(rt(M.setSecondAdmin,u)),clearHistory:()=>is(e),notSent:()=>Pt(e),dismissHandoff:()=>Yr(e),reopenMessages(u){let l=e.get();if(u!==l.handoff||u.settled)return!1;let h={ok:!0,number:u.number,body:u.body};return l.controlFeedback?.request?.id===u.requestId?o(h,u):r(h)},copyCommand:async u=>e.emit({text:await He(u)?i("copied"):i("copy_failed")}),submitReply:u=>{let l=Br(e,u);return l.kind==="invalid"?"invalid":(l.kind==="otp"?e.emit({text:i("paste_otp")}):l.rejection?e.emit({text:i("paste_rejected",`ERR ${l.rejection}`)}):l.settled?e.emit({text:i("paste_ok")}):e.emit({text:i("paste_unmatched")}),l.kind)},pasteReply:()=>t({kind:"paste",clipboardText:Tn()})}}function qo({store:e,lock:t}){let[n]=Sn();return n?c`<main class="crash" role="alert">
            <h1 class="t-headline">${i("crash_title")}</h1>
            <p>${i("crash_desc")}</p>
            <button type="button" class="btn btn--filled btn--block" onClick=${()=>location.reload()}>${i("crash_reload")}</button>
            <button
                type="button"
                class="btn btn--text btn--block"
                style="color:var(--danger)"
                onClick=${()=>{je(),location.reload()}}
            >
                ${i("lock_web_reset_action")}
            </button>
        </main>`:c`<${_s} store=${e} lock=${t} />`}var Vo=ur(ar()),Yo=new Qe;yn(c`<${qo} store=${Vo} lock=${Yo} />`,document.getElementById("app"));"serviceWorker"in navigator&&window.isSecureContext&&window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});navigator.storage?.persist?.().catch(()=>{});
