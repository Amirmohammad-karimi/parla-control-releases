var Ke,A,bn,ye,Sn,ln,Is,Ve={},kn=[],Ps=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;function X(e,t){for(var n in t)e[n]=t[n];return e}function wn(e){var t=e.parentNode;t&&t.removeChild(e)}function En(e,t,n){var r,s,o,l={};for(o in t)o=="key"?r=t[o]:o=="ref"?s=t[o]:l[o]=t[o];if(arguments.length>2&&(l.children=arguments.length>3?Ke.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(o in e.defaultProps)l[o]===void 0&&(l[o]=e.defaultProps[o]);return He(e,l,r,s,null)}function He(e,t,n,r,s){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:s??++bn};return A.vnode!=null&&A.vnode(o),o}function je(e){return e.children}function Fe(e,t){this.props=e,this.context=t}function le(e,t){if(t==null)return e.__?le(e.__,e.__.__k.indexOf(e)+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?le(e):null}function An(e){var t,n;if((e=e.__)!=null&&e.__c!=null){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null){e.__e=e.__c.base=n.__e;break}return An(e)}}function cn(e){(!e.__d&&(e.__d=!0)&&ye.push(e)&&!Be.__r++||ln!==A.debounceRendering)&&((ln=A.debounceRendering)||Sn)(Be)}function Be(){for(var e;Be.__r=ye.length;)e=ye.sort(function(t,n){return t.__v.__b-n.__v.__b}),ye=[],e.some(function(t){var n,r,s,o,l,u;t.__d&&(l=(o=(n=t).__v).__e,(u=n.__P)&&(r=[],(s=X({},o)).__v=o.__v+1,St(u,o,s,n.__n,u.ownerSVGElement!==void 0,o.__h!=null?[l]:null,r,l??le(o),o.__h),Mn(r,o),o.__e!=l&&An(o)))})}function Rn(e,t,n,r,s,o,l,u,_,d){var a,h,p,f,m,b,g,$=r&&r.__k||kn,v=$.length;for(n.__k=[],a=0;a<t.length;a++)if((f=n.__k[a]=(f=t[a])==null||typeof f=="boolean"?null:typeof f=="string"||typeof f=="number"||typeof f=="bigint"?He(null,f,null,null,f):Array.isArray(f)?He(je,{children:f},null,null,null):f.__b>0?He(f.type,f.props,f.key,null,f.__v):f)!=null){if(f.__=n,f.__b=n.__b+1,(p=$[a])===null||p&&f.key==p.key&&f.type===p.type)$[a]=void 0;else for(h=0;h<v;h++){if((p=$[h])&&f.key==p.key&&f.type===p.type){$[h]=void 0;break}p=null}St(e,f,p=p||Ve,s,o,l,u,_,d),m=f.__e,(h=f.ref)&&p.ref!=h&&(g||(g=[]),p.ref&&g.push(p.ref,null,f),g.push(h,f.__c||m,f)),m!=null?(b==null&&(b=m),typeof f.type=="function"&&f.__k!=null&&f.__k===p.__k?f.__d=_=Cn(f,_,e):_=xn(e,f,p,$,m,_),d||n.type!=="option"?typeof n.type=="function"&&(n.__d=_):e.value=""):_&&p.__e==_&&_.parentNode!=e&&(_=le(p))}for(n.__e=b,a=v;a--;)$[a]!=null&&(typeof n.type=="function"&&$[a].__e!=null&&$[a].__e==n.__d&&(n.__d=le(r,a+1)),Ln($[a],$[a]));if(g)for(a=0;a<g.length;a++)Tn(g[a],g[++a],g[++a])}function Cn(e,t,n){var r,s;for(r=0;r<e.__k.length;r++)(s=e.__k[r])&&(s.__=e,t=typeof s.type=="function"?Cn(s,t,n):xn(n,s,s,e.__k,s.__e,t));return t}function xn(e,t,n,r,s,o){var l,u,_;if(t.__d!==void 0)l=t.__d,t.__d=void 0;else if(n==null||s!=o||s.parentNode==null)e:if(o==null||o.parentNode!==e)e.appendChild(s),l=null;else{for(u=o,_=0;(u=u.nextSibling)&&_<r.length;_+=2)if(u==s)break e;e.insertBefore(s,o),l=o}return l!==void 0?l:s.nextSibling}function un(e,t,n){t[0]==="-"?e.setProperty(t,n):e[t]=n==null?"":typeof n!="number"||Ps.test(t)?n:n+"px"}function ze(e,t,n,r,s){var o;e:if(t==="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||un(e.style,t,"");if(n)for(t in n)r&&n[t]===r[t]||un(e.style,t,n[t])}else if(t[0]==="o"&&t[1]==="n")o=t!==(t=t.replace(/Capture$/,"")),t=t.toLowerCase()in e?t.toLowerCase().slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?r||e.addEventListener(t,o?_n:dn,o):e.removeEventListener(t,o?_n:dn,o);else if(t!=="dangerouslySetInnerHTML"){if(s)t=t.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(t!=="href"&&t!=="list"&&t!=="form"&&t!=="tabIndex"&&t!=="download"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n!=null&&(n!==!1||t[0]==="a"&&t[1]==="r")?e.setAttribute(t,n):e.removeAttribute(t))}}function dn(e){this.l[e.type+!1](A.event?A.event(e):e)}function _n(e){this.l[e.type+!0](A.event?A.event(e):e)}function St(e,t,n,r,s,o,l,u,_){var d,a,h,p,f,m,b,g,$,v,k,y=t.type;if(t.constructor!==void 0)return null;n.__h!=null&&(_=n.__h,u=t.__e=n.__e,t.__h=null,o=[u]),(d=A.__b)&&d(t);try{e:if(typeof y=="function"){if(g=t.props,$=(d=y.contextType)&&r[d.__c],v=d?$?$.props.value:d.__:r,n.__c?b=(a=t.__c=n.__c).__=a.__E:("prototype"in y&&y.prototype.render?t.__c=a=new y(g,v):(t.__c=a=new Fe(g,v),a.constructor=y,a.render=zs),$&&$.sub(a),a.props=g,a.state||(a.state={}),a.context=v,a.__n=r,h=a.__d=!0,a.__h=[]),a.__s==null&&(a.__s=a.state),y.getDerivedStateFromProps!=null&&(a.__s==a.state&&(a.__s=X({},a.__s)),X(a.__s,y.getDerivedStateFromProps(g,a.__s))),p=a.props,f=a.state,h)y.getDerivedStateFromProps==null&&a.componentWillMount!=null&&a.componentWillMount(),a.componentDidMount!=null&&a.__h.push(a.componentDidMount);else{if(y.getDerivedStateFromProps==null&&g!==p&&a.componentWillReceiveProps!=null&&a.componentWillReceiveProps(g,v),!a.__e&&a.shouldComponentUpdate!=null&&a.shouldComponentUpdate(g,a.__s,v)===!1||t.__v===n.__v){a.props=g,a.state=a.__s,t.__v!==n.__v&&(a.__d=!1),a.__v=t,t.__e=n.__e,t.__k=n.__k,t.__k.forEach(function(C){C&&(C.__=t)}),a.__h.length&&l.push(a);break e}a.componentWillUpdate!=null&&a.componentWillUpdate(g,a.__s,v),a.componentDidUpdate!=null&&a.__h.push(function(){a.componentDidUpdate(p,f,m)})}a.context=v,a.props=g,a.state=a.__s,(d=A.__r)&&d(t),a.__d=!1,a.__v=t,a.__P=e,d=a.render(a.props,a.state,a.context),a.state=a.__s,a.getChildContext!=null&&(r=X(X({},r),a.getChildContext())),h||a.getSnapshotBeforeUpdate==null||(m=a.getSnapshotBeforeUpdate(p,f)),k=d!=null&&d.type===je&&d.key==null?d.props.children:d,Rn(e,Array.isArray(k)?k:[k],t,n,r,s,o,l,u,_),a.base=t.__e,t.__h=null,a.__h.length&&l.push(a),b&&(a.__E=a.__=null),a.__e=!1}else o==null&&t.__v===n.__v?(t.__k=n.__k,t.__e=n.__e):t.__e=Us(n.__e,t,n,r,s,o,l,_);(d=A.diffed)&&d(t)}catch(C){t.__v=null,(_||o!=null)&&(t.__e=u,t.__h=!!_,o[o.indexOf(u)]=null),A.__e(C,t,n)}}function Mn(e,t){A.__c&&A.__c(t,e),e.some(function(n){try{e=n.__h,n.__h=[],e.some(function(r){r.call(n)})}catch(r){A.__e(r,n.__v)}})}function Us(e,t,n,r,s,o,l,u){var _,d,a,h=n.props,p=t.props,f=t.type,m=0;if(f==="svg"&&(s=!0),o!=null){for(;m<o.length;m++)if((_=o[m])&&(_===e||(f?_.localName==f:_.nodeType==3))){e=_,o[m]=null;break}}if(e==null){if(f===null)return document.createTextNode(p);e=s?document.createElementNS("http://www.w3.org/2000/svg",f):document.createElement(f,p.is&&p),o=null,u=!1}if(f===null)h===p||u&&e.data===p||(e.data=p);else{if(o=o&&Ke.call(e.childNodes),d=(h=n.props||Ve).dangerouslySetInnerHTML,a=p.dangerouslySetInnerHTML,!u){if(o!=null)for(h={},m=0;m<e.attributes.length;m++)h[e.attributes[m].name]=e.attributes[m].value;(a||d)&&(a&&(d&&a.__html==d.__html||a.__html===e.innerHTML)||(e.innerHTML=a&&a.__html||""))}if((function(b,g,$,v,k){var y;for(y in $)y==="children"||y==="key"||y in g||ze(b,y,null,$[y],v);for(y in g)k&&typeof g[y]!="function"||y==="children"||y==="key"||y==="value"||y==="checked"||$[y]===g[y]||ze(b,y,g[y],$[y],v)})(e,p,h,s,u),a)t.__k=[];else if(m=t.props.children,Rn(e,Array.isArray(m)?m:[m],t,n,r,s&&f!=="foreignObject",o,l,o?o[0]:n.__k&&le(n,0),u),o!=null)for(m=o.length;m--;)o[m]!=null&&wn(o[m]);u||("value"in p&&(m=p.value)!==void 0&&(m!==e.value||f==="progress"&&!m)&&ze(e,"value",m,h.value,!1),"checked"in p&&(m=p.checked)!==void 0&&m!==e.checked&&ze(e,"checked",m,h.checked,!1))}return e}function Tn(e,t,n){try{typeof e=="function"?e(t):e.current=t}catch(r){A.__e(r,n)}}function Ln(e,t,n){var r,s;if(A.unmount&&A.unmount(e),(r=e.ref)&&(r.current&&r.current!==e.__e||Tn(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(o){A.__e(o,t)}r.base=r.__P=null}if(r=e.__k)for(s=0;s<r.length;s++)r[s]&&Ln(r[s],t,typeof e.type!="function");n||e.__e==null||wn(e.__e),e.__e=e.__d=void 0}function zs(e,t,n){return this.constructor(e,n)}function kt(e,t,n){var r,s,o;A.__&&A.__(e,t),s=(r=typeof n=="function")?null:n&&n.__k||t.__k,o=[],St(t,e=(!r&&n||t).__k=En(je,null,[e]),s||Ve,Ve,t.ownerSVGElement!==void 0,!r&&n?[n]:s?null:t.firstChild?Ke.call(t.childNodes):null,o,!r&&n?n:s?s.__e:t.firstChild,r),Mn(o,e)}Ke=kn.slice,A={__e:function(e,t){for(var n,r,s;t=t.__;)if((n=t.__c)&&!n.__)try{if((r=n.constructor)&&r.getDerivedStateFromError!=null&&(n.setState(r.getDerivedStateFromError(e)),s=n.__d),n.componentDidCatch!=null&&(n.componentDidCatch(e),s=n.__d),s)return n.__E=n}catch(o){e=o}throw e}},bn=0,Fe.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=X({},this.state),typeof e=="function"&&(e=e(X({},n),this.props)),e&&X(n,e),e!=null&&this.__v&&(t&&this.__h.push(t),cn(this))},Fe.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),cn(this))},Fe.prototype.render=je,ye=[],Sn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Be.__r=0,Is=0;var ce,U,pn,Ye=0,yt=[],fn=A.__b,hn=A.__r,mn=A.diffed,$n=A.__c,gn=A.unmount;function be(e,t){A.__h&&A.__h(U,e,Ye||t),Ye=0;var n=U.__H||(U.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function S(e){return Ye=1,Hs(Nn,e)}function Hs(e,t,n){var r=be(ce++,2);return r.t=e,r.__c||(r.__=[n?n(t):Nn(void 0,t),function(s){var o=r.t(r.__[0],s);r.__[0]!==o&&(r.__=[o,r.__[1]],r.__c.setState({}))}],r.__c=U),r.__}function x(e,t){var n=be(ce++,3);!A.__s&&wt(n.__H,t)&&(n.__=e,n.__H=t,U.__H.__h.push(n))}function Dn(e,t){var n=be(ce++,4);!A.__s&&wt(n.__H,t)&&(n.__=e,n.__H=t,U.__h.push(n))}function Z(e){return Ye=5,Se(function(){return{current:e}},[])}function Se(e,t){var n=be(ce++,7);return wt(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function On(e){var t=be(ce++,10),n=S();return t.__=e,U.componentDidCatch||(U.componentDidCatch=function(r){t.__&&t.__(r),n[1](r)}),[n[0],function(){n[1](void 0)}]}function Fs(){yt.forEach(function(e){if(e.__P)try{e.__H.__h.forEach(qe),e.__H.__h.forEach(bt),e.__H.__h=[]}catch(t){e.__H.__h=[],A.__e(t,e.__v)}}),yt=[]}A.__b=function(e){U=null,fn&&fn(e)},A.__r=function(e){hn&&hn(e),ce=0;var t=(U=e.__c).__H;t&&(t.__h.forEach(qe),t.__h.forEach(bt),t.__h=[])},A.diffed=function(e){mn&&mn(e);var t=e.__c;t&&t.__H&&t.__H.__h.length&&(yt.push(t)!==1&&pn===A.requestAnimationFrame||((pn=A.requestAnimationFrame)||function(n){var r,s=function(){clearTimeout(o),vn&&cancelAnimationFrame(r),setTimeout(n)},o=setTimeout(s,100);vn&&(r=requestAnimationFrame(s))})(Fs)),U=void 0},A.__c=function(e,t){t.some(function(n){try{n.__h.forEach(qe),n.__h=n.__h.filter(function(r){return!r.__||bt(r)})}catch(r){t.some(function(s){s.__h&&(s.__h=[])}),t=[],A.__e(r,n.__v)}}),$n&&$n(e,t)},A.unmount=function(e){gn&&gn(e);var t=e.__c;if(t&&t.__H)try{t.__H.__.forEach(qe)}catch(n){A.__e(n,t.__v)}};var vn=typeof requestAnimationFrame=="function";function qe(e){var t=U;typeof e.__c=="function"&&e.__c(),U=t}function bt(e){var t=U;e.__c=e.__(),U=t}function wt(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Nn(e,t){return typeof t=="function"?t(e):t}var In=function(e,t,n,r){var s;t[0]=0;for(var o=1;o<t.length;o++){var l=t[o++],u=t[o]?(t[0]|=l?1:2,n[t[o++]]):t[++o];l===3?r[0]=u:l===4?r[1]=Object.assign(r[1]||{},u):l===5?(r[1]=r[1]||{})[t[++o]]=u:l===6?r[1][t[++o]]+=u+"":l?(s=e.apply(u,In(e,u,n,["",null])),r.push(s),u[0]?t[0]|=2:(t[o-2]=0,t[o]=s)):r.push(u)}return r},yn=new Map,c=(function(e){var t=yn.get(this);return t||(t=new Map,yn.set(this,t)),(t=In(this,t.get(e)||(t.set(e,t=(function(n){for(var r,s,o=1,l="",u="",_=[0],d=function(p){o===1&&(p||(l=l.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?_.push(0,p,l):o===3&&(p||l)?(_.push(3,p,l),o=2):o===2&&l==="..."&&p?_.push(4,p,0):o===2&&l&&!p?_.push(5,0,!0,l):o>=5&&((l||!p&&o===5)&&(_.push(o,0,l,s),o=6),p&&(_.push(o,p,0,s),o=6)),l=""},a=0;a<n.length;a++){a&&(o===1&&d(),d(a));for(var h=0;h<n[a].length;h++)r=n[a][h],o===1?r==="<"?(d(),_=[_],o=3):l+=r:o===4?l==="--"&&r===">"?(o=1,l=""):l=r+l[0]:u?r===u?u="":l+=r:r==='"'||r==="'"?u=r:r===">"?(d(),o=1):o&&(r==="="?(o=5,s=l,l=""):r==="/"&&(o<5||n[a][h+1]===">")?(d(),o===3&&(_=_[0]),o=_,(_=_[0]).push(2,0,o),o=0):r===" "||r==="	"||r===`
`||r==="\r"?(d(),o=2):l+=r),o===3&&l==="!--"&&(o=4,_=_[0])}return d(),_})(e)),t),arguments,[])).length>1?t:t[0]}).bind(En);var Pn={add:'<path d="M18 13h-5v5c0 .55-.45 1-1 1s-1-.45-1-1v-5H6c-.55 0-1-.45-1-1s.45-1 1-1h5V6c0-.55.45-1 1-1s1 .45 1 1v5h5c.55 0 1 .45 1 1s-.45 1-1 1z"/>',add_to_home_screen:'<path d="M18 1.01 8 1c-1.1 0-2 .9-2 2v3c0 .55.45 1 1 1s1-.45 1-1V5h10v14H8v-1c0-.55-.45-1-1-1s-1 .45-1 1v3c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM11 15c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1H6c-.55 0-1 .45-1 1s.45 1 1 1h2.59L3.7 14.89a.996.996 0 1 0 1.41 1.41L10 11.41V14c0 .55.45 1 1 1z"/>',arrow_back:'<path d="M19 11H7.83l4.88-4.88c.39-.39.39-1.03 0-1.42a.996.996 0 0 0-1.41 0l-6.59 6.59a.996.996 0 0 0 0 1.41l6.59 6.59a.996.996 0 1 0 1.41-1.41L7.83 13H19c.55 0 1-.45 1-1s-.45-1-1-1z"/>',backspace:'<path d="M22 3H7c-.69 0-1.23.35-1.59.88L.37 11.45c-.22.34-.22.77 0 1.11l5.04 7.56c.36.52.9.88 1.59.88h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3.7 13.3a.996.996 0 0 1-1.41 0L14 13.41l-2.89 2.89a.996.996 0 1 1-1.41-1.41L12.59 12 9.7 9.11a.996.996 0 1 1 1.41-1.41L14 10.59l2.89-2.89a.996.996 0 1 1 1.41 1.41L15.41 12l2.89 2.89c.38.38.38 1.02 0 1.41z"/>',bolt:'<path d="M10.67 21c-.35 0-.62-.31-.57-.66L11 14H7.5c-.88 0-.33-.75-.31-.78 1.26-2.23 3.15-5.53 5.65-9.93a.577.577 0 0 1 1.07.37l-.9 6.34h3.51c.4 0 .62.19.4.66-3.29 5.74-5.2 9.09-5.75 10.05-.1.18-.29.29-.5.29z"/>',call_received:'<path d="M19.3 4.71a.996.996 0 0 0-1.41 0L7 15.59V10c0-.55-.45-1-1-1s-1 .45-1 1v8c0 .55.45 1 1 1h8c.55 0 1-.45 1-1s-.45-1-1-1H8.41L19.3 6.11c.38-.38.38-1.02 0-1.4z"/>',check:'<path d="M9 16.17 5.53 12.7a.996.996 0 1 0-1.41 1.41l4.18 4.18c.39.39 1.02.39 1.41 0L20.29 7.71a.996.996 0 1 0-1.41-1.41L9 16.17z"/>',check_circle:'<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9.29 16.29 5.7 12.7a.996.996 0 1 1 1.41-1.41L10 14.17l6.88-6.88a.996.996 0 1 1 1.41 1.41l-7.59 7.59a.996.996 0 0 1-1.41 0z"/>',close:'<path d="M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59 7.11 5.7A.996.996 0 1 0 5.7 7.11L10.59 12 5.7 16.89a.996.996 0 1 0 1.41 1.41L12 13.41l4.89 4.89a.996.996 0 1 0 1.41-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z"/>',content_copy:'<path d="M15 20H5V7c0-.55-.45-1-1-1s-1 .45-1 1v13c0 1.1.9 2 2 2h10c.55 0 1-.45 1-1s-.45-1-1-1zm5-4V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h9c1.1 0 2-.9 2-2zm-2 0H9V4h9v12z"/>',content_paste:'<path d="M19 2h-4.18C14.4.84 13.3 0 12 0S9.6.84 9.18 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm6 18H6c-.55 0-1-.45-1-1V5c0-.55.45-1 1-1h1v1c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2V4h1c.55 0 1 .45 1 1v14c0 .55-.45 1-1 1z"/>',delete:'<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v10zM18 4h-2.5l-.71-.71c-.18-.18-.44-.29-.7-.29H9.91c-.26 0-.52.11-.7.29L8.5 4H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1z"/>',delete_outline:'<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v10zM9 9h6c.55 0 1 .45 1 1v8c0 .55-.45 1-1 1H9c-.55 0-1-.45-1-1v-8c0-.55.45-1 1-1zm6.5-5-.71-.71c-.18-.18-.44-.29-.7-.29H9.91c-.26 0-.52.11-.7.29L8.5 4H6c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1h-2.5z"/>',developer_board:'<path d="M22 8c0-.55-.45-1-1-1h-1V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-2h1c.55 0 1-.45 1-1s-.45-1-1-1h-1v-2h1c.55 0 1-.45 1-1s-.45-1-1-1h-1V9h1c.55 0 1-.45 1-1zm-5 11H5c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v12c0 .55-.45 1-1 1zM6.5 13h4c.28 0 .5.22.5.5v3c0 .28-.22.5-.5.5h-4c-.28 0-.5-.22-.5-.5v-3c0-.28.22-.5.5-.5zm6-6h3c.28 0 .5.22.5.5v2c0 .28-.22.5-.5.5h-3c-.28 0-.5-.22-.5-.5v-2c0-.28.22-.5.5-.5zm-6 0h4c.28 0 .5.22.5.5v4c0 .28-.22.5-.5.5h-4c-.28 0-.5-.22-.5-.5v-4c0-.28.22-.5.5-.5zm6 4h3c.28 0 .5.22.5.5v5c0 .28-.22.5-.5.5h-3c-.28 0-.5-.22-.5-.5v-5c0-.28.22-.5.5-.5z"/>',developer_board_outlined:'<path d="M22 9V7h-2V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-2h2v-2h-2v-2h2v-2h-2V9h2zm-4 10H4V5h14v14zM6 13h5v4H6v-4zm6-6h4v3h-4V7zM6 7h5v5H6V7zm6 4h4v6h-4v-6z"/>',error_outline:'<path d="M12 7c.55 0 1 .45 1 1v4c0 .55-.45 1-1 1s-1-.45-1-1V8c0-.55.45-1 1-1zm-.01-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm1-3h-2v-2h2v2z"/>',help_outline:'<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-4h2v2h-2zm1.61-9.96c-2.06-.3-3.88.97-4.43 2.79-.18.58.26 1.17.87 1.17h.2c.41 0 .74-.29.88-.67.32-.89 1.27-1.5 2.3-1.28.95.2 1.65 1.13 1.57 2.1-.1 1.34-1.62 1.63-2.45 2.88 0 .01-.01.01-.01.02-.01.02-.02.03-.03.05-.09.15-.18.32-.25.5-.01.03-.03.05-.04.08-.01.02-.01.04-.02.07-.12.34-.2.75-.2 1.25h2c0-.42.11-.77.28-1.07.02-.03.03-.06.05-.09.08-.14.18-.27.28-.39.01-.01.02-.03.03-.04.1-.12.21-.23.33-.34.96-.91 2.26-1.65 1.99-3.56-.24-1.74-1.61-3.21-3.35-3.47z"/>',info:'<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-.55 0-1-.45-1-1v-4c0-.55.45-1 1-1s1 .45 1 1v4c0 .55-.45 1-1 1zm1-8h-2V7h2v2z"/>',ios_share:'<path d="M18 8h-2c-.55 0-1 .45-1 1s.45 1 1 1h2v11H6V10h2c.55 0 1-.45 1-1s-.45-1-1-1H6c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z"/><path d="M12 16c.55 0 1-.45 1-1V5h1.79c.45 0 .67-.54.35-.85l-2.79-2.79c-.2-.2-.51-.2-.71 0L8.85 4.15a.5.5 0 0 0 .36.85H11v10c0 .55.45 1 1 1z"/>',keyboard_arrow_right:'<path d="M9.29 15.88 13.17 12 9.29 8.12a.996.996 0 1 1 1.41-1.41l4.59 4.59c.39.39.39 1.02 0 1.41L10.7 17.3a.996.996 0 0 1-1.41 0c-.38-.39-.39-1.03 0-1.42z"/>',keyboard_double_arrow_left:'<path d="M18.29 17.29a.996.996 0 0 0 0-1.41L14.42 12l3.88-3.88a.996.996 0 1 0-1.41-1.41L12.3 11.3a.996.996 0 0 0 0 1.41l4.59 4.59c.38.38 1.01.38 1.4-.01z"/><path d="M11.7 17.29a.996.996 0 0 0 0-1.41L7.83 12l3.88-3.88a.996.996 0 1 0-1.41-1.41L5.71 11.3a.996.996 0 0 0 0 1.41l4.59 4.59c.38.38 1.01.38 1.4-.01z"/>',keyboard_double_arrow_right:'<path d="M5.7 6.71a.996.996 0 0 0 0 1.41L9.58 12 5.7 15.88a.996.996 0 1 0 1.41 1.41l4.59-4.59a.996.996 0 0 0 0-1.41L7.12 6.71c-.39-.39-1.03-.39-1.42 0z"/><path d="M12.29 6.71a.996.996 0 0 0 0 1.41L16.17 12l-3.88 3.88a.996.996 0 1 0 1.41 1.41l4.59-4.59a.996.996 0 0 0 0-1.41L13.7 6.7c-.38-.38-1.02-.38-1.41.01z"/>',language:'<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 0 1 5.08 16zm2.95-8H5.08a7.987 7.987 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>',lock:'<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z"/>',open_in_new:'<path d="M18 19H6c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h5c.55 0 1-.45 1-1s-.45-1-1-1H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6c0-.55-.45-1-1-1s-1 .45-1 1v5c0 .55-.45 1-1 1zM14 4c0 .55.45 1 1 1h2.59l-9.13 9.13a.996.996 0 1 0 1.41 1.41L19 6.41V9c0 .55.45 1 1 1s1-.45 1-1V4c0-.55-.45-1-1-1h-5c-.55 0-1 .45-1 1z"/>',password:'<path d="M3 17h18c.55 0 1 .45 1 1s-.45 1-1 1H3c-.55 0-1-.45-1-1s.45-1 1-1zm-.5-4.43c.36.21.82.08 1.03-.28l.47-.82.48.83c.21.36.67.48 1.03.28.36-.21.48-.66.28-1.02l-.49-.84h.95c.41 0 .75-.34.75-.75s-.34-.75-.75-.75H5.3l.47-.82c.21-.36.09-.82-.27-1.03a.764.764 0 0 0-1.03.28L4 8.47l-.47-.82a.764.764 0 0 0-1.03-.28c-.36.21-.48.67-.27 1.03l.47.82h-.95c-.41 0-.75.34-.75.75s.34.75.75.75h.95l-.48.83c-.2.36-.08.82.28 1.02zm8 0c.36.21.82.08 1.03-.28l.47-.82.48.83c.21.36.67.48 1.03.28.36-.21.48-.66.28-1.02l-.48-.83h.95c.41 0 .75-.34.75-.75s-.34-.75-.75-.75h-.96l.47-.82a.76.76 0 0 0-.27-1.03.746.746 0 0 0-1.02.27l-.48.82-.47-.82a.742.742 0 0 0-1.02-.27c-.36.21-.48.67-.27 1.03l.47.82h-.96a.74.74 0 0 0-.75.74c0 .41.34.75.75.75h.95l-.48.83c-.2.36-.08.82.28 1.02zM23 9.97c0-.41-.34-.75-.75-.75h-.95l.47-.82a.76.76 0 0 0-.27-1.03.746.746 0 0 0-1.02.27l-.48.83-.47-.82a.742.742 0 0 0-1.02-.27c-.36.21-.48.67-.27 1.03l.47.82h-.95a.743.743 0 0 0-.76.74c0 .41.34.75.75.75h.95l-.48.83a.74.74 0 0 0 .28 1.02c.36.21.82.08 1.03-.28l.47-.82.48.83c.21.36.67.48 1.03.28.36-.21.48-.66.28-1.02l-.48-.83h.95c.4-.01.74-.35.74-.76z"/>',people_alt:'<path fill-rule="evenodd" d="M16.67 13.13C18.04 14.06 19 15.32 19 17v3h3c.55 0 1-.45 1-1v-2c0-2.18-3.57-3.47-6.33-3.87z"/><circle cx="9" cy="8" r="4" fill-rule="evenodd"/><path fill-rule="evenodd" d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4c-.47 0-.91.1-1.33.24a5.98 5.98 0 0 1 0 7.52c.42.14.86.24 1.33.24zm-6 1c-2.67 0-8 1.34-8 4v2c0 .55.45 1 1 1h14c.55 0 1-.45 1-1v-2c0-2.66-5.33-4-8-4z"/>',people_alt_outlined:'<path d="M16.67 13.13C18.04 14.06 19 15.32 19 17v3h4v-3c0-2.18-3.57-3.47-6.33-3.87zM15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4c-.47 0-.91.1-1.33.24a5.98 5.98 0 0 1 0 7.52c.42.14.86.24 1.33.24zm-6 0c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 7c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4zm6 5H3v-.99C3.2 16.29 6.3 15 9 15s5.8 1.29 6 2v1z"/>',person_add:'<path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V8c0-.55-.45-1-1-1s-1 .45-1 1v2H2c-.55 0-1 .45-1 1s.45 1 1 1h2v2c0 .55.45 1 1 1s1-.45 1-1v-2h2c.55 0 1-.45 1-1s-.45-1-1-1H6zm9 4c-2.67 0-8 1.34-8 4v1c0 .55.45 1 1 1h14c.55 0 1-.45 1-1v-1c0-2.66-5.33-4-8-4z"/>',power_settings_new:'<path d="M12 3c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1s1-.45 1-1V4c0-.55-.45-1-1-1zm5.14 2.86a.99.99 0 0 0-.01 1.39c1.13 1.2 1.83 2.8 1.87 4.57.09 3.83-3.08 7.13-6.91 7.17A6.981 6.981 0 0 1 5 12c0-1.84.71-3.51 1.87-4.76.37-.39.37-1-.01-1.38a.993.993 0 0 0-1.43.02A8.92 8.92 0 0 0 3 11.74c-.14 4.88 3.83 9.1 8.71 9.25 5.1.16 9.29-3.93 9.29-9 0-2.37-.92-4.51-2.42-6.11-.38-.41-1.04-.42-1.44-.02z"/>',power_settings_new_off:'<path d="M12 3C11.45 3 11 3.45 11 4L11 8.172L13 10.172L13 4C13 3.45 12.55 3 12 3ZM19.617 16.788C20.493 15.399 21 13.754 21 11.99C21 9.62 20.08 7.48 18.58 5.88C18.2 5.47 17.54 5.46 17.14 5.86A.99 .99 0 0 0 17.13 7.25C18.26 8.45 18.96 10.05 19 11.82C19.029 13.071 18.711 14.265 18.136 15.307ZM16.166 17.58C15.018 18.448 13.606 18.974 12.09 18.99A6.981 6.981 0 0 1 5 12C5 10.427 5.519 8.978 6.395 7.809L4.98 6.394A8.92 8.92 0 0 0 3 11.74C2.86 16.62 6.83 20.84 11.71 20.99C13.945 21.06 16.004 20.314 17.614 19.028ZM3.517 3.513A1 1 0 0 0 2.103 4.927L19.073 21.897A1 1 0 0 0 20.487 20.483Z"/>',power_settings_new_outlined:'<path d="M13 3h-2v10h2V3zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7A6.995 6.995 0 0 1 7.58 6.58L6.17 5.17A8.932 8.932 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83z"/>',push_pin:'<path fill-rule="evenodd" d="M19 12.87c0-.47-.34-.85-.8-.98A2.997 2.997 0 0 1 16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.38-.93 2.54-2.2 2.89-.46.13-.8.51-.8.98V13c0 .55.45 1 1 1h4.98l.02 7c0 .55.45 1 1 1s1-.45 1-1l-.02-7H18c.55 0 1-.45 1-1v-.13z"/>',receipt_long:'<path d="M14 9h-4c-.55 0-1-.45-1-1s.45-1 1-1h4c.55 0 1 .45 1 1s-.45 1-1 1zm0 3h-4c-.55 0-1-.45-1-1s.45-1 1-1h4c.55 0 1 .45 1 1s-.45 1-1 1z"/><path d="M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H4c-.55 0-1 .45-1 1v2c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM15 20H6c-.55 0-1-.45-1-1v-1h10v2zm4-1c0 .55-.45 1-1 1s-1-.45-1-1v-2c0-.55-.45-1-1-1H8V5h11v14z"/><circle cx="17" cy="8" r="1"/><circle cx="17" cy="11" r="1"/>',receipt_long_outlined:'<path d="M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2l-1.5 1.5zM15 20H6c-.55 0-1-.45-1-1v-1h10v2zm4-1c0 .55-.45 1-1 1s-1-.45-1-1v-3H8V5h11v14z"/><path d="M9 7h6v2H9zm7 0h2v2h-2zm-7 3h6v2H9zm7 0h2v2h-2z"/>',refresh:'<path d="M17.65 6.35a7.95 7.95 0 0 0-6.48-2.31c-3.67.37-6.69 3.35-7.1 7.02C3.52 15.91 7.27 20 12 20a7.98 7.98 0 0 0 7.21-4.56c.32-.67-.16-1.44-.9-1.44-.37 0-.72.2-.88.53a5.994 5.994 0 0 1-6.8 3.31c-2.22-.49-4.01-2.3-4.48-4.52A6.002 6.002 0 0 1 12 6c1.66 0 3.14.69 4.22 1.78l-1.51 1.51c-.63.63-.19 1.71.7 1.71H19c.55 0 1-.45 1-1V6.41c0-.89-1.08-1.34-1.71-.71l-.64.65z"/>',remove:'<path d="M18 13H6c-.55 0-1-.45-1-1s.45-1 1-1h12c.55 0 1 .45 1 1s-.45 1-1 1z"/>',restart_alt:'<path d="M12 5V3.21c0-.45-.54-.67-.85-.35l-2.8 2.79c-.2.2-.2.51 0 .71l2.79 2.79c.32.31.86.09.86-.36V7c3.31 0 6 2.69 6 6 0 2.72-1.83 5.02-4.31 5.75-.42.12-.69.52-.69.95 0 .65.62 1.16 1.25.97A7.991 7.991 0 0 0 20 13c0-4.42-3.58-8-8-8zm-6 8c0-1.34.44-2.58 1.19-3.59.3-.4.26-.95-.09-1.31-.42-.42-1.14-.38-1.5.1a7.991 7.991 0 0 0 4.15 12.47c.63.19 1.25-.32 1.25-.97 0-.43-.27-.83-.69-.95C7.83 18.02 6 15.72 6 13z"/>',schedule:'<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-.22-13h-.06c-.4 0-.72.32-.72.72v4.72c0 .35.18.68.49.86l4.15 2.49c.34.2.78.1.98-.24a.71.71 0 0 0-.25-.99l-3.87-2.3V7.72c0-.4-.32-.72-.72-.72z"/>',send:'<path d="m3.4 20.4 17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"/>',settings:'<path d="M19.5 12c0-.23-.01-.45-.03-.68l1.86-1.41c.4-.3.51-.86.26-1.3l-1.87-3.23a.987.987 0 0 0-1.25-.42l-2.15.91c-.37-.26-.76-.49-1.17-.68l-.29-2.31c-.06-.5-.49-.88-.99-.88h-3.73c-.51 0-.94.38-1 .88l-.29 2.31c-.41.19-.8.42-1.17.68l-2.15-.91c-.46-.2-1-.02-1.25.42L2.41 8.62c-.25.44-.14.99.26 1.3l1.86 1.41a7.343 7.343 0 0 0 0 1.35l-1.86 1.41c-.4.3-.51.86-.26 1.3l1.87 3.23c.25.44.79.62 1.25.42l2.15-.91c.37.26.76.49 1.17.68l.29 2.31c.06.5.49.88.99.88h3.73c.5 0 .93-.38.99-.88l.29-2.31c.41-.19.8-.42 1.17-.68l2.15.91c.46.2 1 .02 1.25-.42l1.87-3.23c.25-.44.14-.99-.26-1.3l-1.86-1.41c.03-.23.04-.45.04-.68zm-7.46 3.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/>',sim_card:'<path d="M19.99 4c0-1.1-.89-2-1.99-2h-7.17c-.53 0-1.04.21-1.42.59L4.59 7.41C4.21 7.79 4 8.3 4 8.83V20c0 1.1.9 2 2 2h12.01c1.1 0 1.99-.9 1.99-2l-.01-16zM8 19c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm8 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-8-4c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1zm4 4c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1zm0-6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm4 2c-.55 0-1-.45-1-1v-2c0-.55.45-1 1-1s1 .45 1 1v2c0 .55-.45 1-1 1z"/>',sms:'<path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 11H7V9h2v2zm4 0h-2V9h2v2zm4 0h-2V9h2v2z"/>',swap_horiz:'<path d="m6.14 11.86-2.78 2.79c-.19.2-.19.51 0 .71l2.78 2.79c.31.32.85.09.85-.35V16H13c.55 0 1-.45 1-1s-.45-1-1-1H6.99v-1.79c0-.45-.54-.67-.85-.35zm14.51-3.21-2.78-2.79c-.31-.32-.85-.09-.85.35V8H11c-.55 0-1 .45-1 1s.45 1 1 1h6.01v1.79c0 .45.54.67.85.35l2.78-2.79c.2-.19.2-.51.01-.7z"/>',sync:'<path d="M12 4V2.21c0-.45-.54-.67-.85-.35l-2.8 2.79c-.2.2-.2.51 0 .71l2.79 2.79c.32.31.86.09.86-.36V6c3.31 0 6 2.69 6 6 0 .79-.15 1.56-.44 2.25-.15.36-.04.77.23 1.04.51.51 1.37.33 1.64-.34.37-.91.57-1.91.57-2.95 0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-.79.15-1.56.44-2.25.15-.36.04-.77-.23-1.04-.51-.51-1.37-.33-1.64.34C4.2 9.96 4 10.96 4 12c0 4.42 3.58 8 8 8v1.79c0 .45.54.67.85.35l2.79-2.79c.2-.2.2-.51 0-.71l-2.79-2.79a.5.5 0 0 0-.85.36V18z"/>',toggle_on:'<path d="M17 7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h10c2.76 0 5-2.24 5-5s-2.24-5-5-5zm0 8c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>',undo:'<path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L3.71 8.71C3.08 8.08 2 8.52 2 9.41V15c0 .55.45 1 1 1h5.59c.89 0 1.34-1.08.71-1.71l-1.91-1.91c1.39-1.16 3.16-1.88 5.12-1.88 3.16 0 5.89 1.84 7.19 4.5.27.56.91.84 1.5.64.71-.23 1.07-1.04.75-1.72C20.23 10.42 16.65 8 12.5 8z"/>',warning_amber:'<path d="M12 5.99 19.53 19H4.47L12 5.99M2.74 18c-.77 1.33.19 3 1.73 3h15.06c1.54 0 2.5-1.67 1.73-3L13.73 4.99c-.77-1.33-2.69-1.33-3.46 0L2.74 18zM11 11v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zm0 5h2v2h-2z"/>'};var qs=new Set(["help_outline","receipt_long","receipt_long_outlined","arrow_back","send","call_received","backspace","keyboard_arrow_right"]);function E({name:e,size:t=24,color:n,className:r="",label:s}){let o=["icon",qs.has(e)?"mirror":"",r].filter(Boolean).join(" ");return c`<svg
        class=${o}
        width=${t}
        height=${t}
        viewBox="0 0 24 24"
        style=${n?`color:${n}`:void 0}
        role=${s?"img":void 0}
        aria-label=${s}
        aria-hidden=${s?void 0:"true"}
        dangerouslySetInnerHTML=${{__html:Pn[e]??""}}
    ></svg>`}function J(e=0){let[,t]=S(Date.now());return x(()=>{let n,r=()=>{clearTimeout(n);let s=Date.now();t(s),n=setTimeout(r,1e3-Math.max(0,s-e)%1e3)};return r(),document.addEventListener("visibilitychange",r),window.addEventListener("pageshow",r),()=>{clearTimeout(n),document.removeEventListener("visibilitychange",r),window.removeEventListener("pageshow",r)}},[e]),Date.now()}function W({name:e,size:t=40}){return c`<img class="tile" src=${`img/tiles/${e}.svg`} width=${t} height=${t} alt="" />`}function G({size:e=22,stroke:t=2.5,color:n="var(--primary)"}){let r=20-t;return c`<svg class="spinner" width=${e} height=${e} viewBox="0 0 40 40" style=${`color:${n}`} aria-hidden="true">
        <circle cx="20" cy="20" r=${r} stroke-width=${t*40/e} />
    </svg>`}function w({variant:e="filled",className:t="",icon:n,children:r,...s}){return c`<button type="button" class=${`btn btn--${e} ${t}`} ...${s}>
        ${n&&c`<${E} name=${n} size=${18} />`}
        ${r}
    </button>`}function L({icon:e,label:t,size:n=24,color:r,...s}){return c`<button type="button" class="icon-button" aria-label=${t} title=${t} style=${r?`color:${r}`:void 0} ...${s}>
        <${E} name=${e} size=${n} />
    </button>`}function N({label:e,value:t,onInput:n,placeholder:r,icon:s,error:o,ltr:l=!1,rounded:u=!1,type:_="text",inputMode:d,autoComplete:a="off",multiline:h=!1,autoFocus:p=!1,maxLength:f,onEnter:m}){let b=Z(null);x(()=>{!p||!b.current||(b.current.focus(),b.current.select?.())},[]);let g=["field",u?"field--rounded":"",s?"field--with-icon":"",o?"field--error":"",t?"field--floating":"",e?"":"field--no-label"].join(" "),$={class:`field__input ${l?"ltr":""}`,value:t,placeholder:r??"",autocomplete:a,autocorrect:"off",autocapitalize:"off",spellcheck:!1,inputmode:d,maxLength:f,ref:b,dir:l?"ltr":"auto",onInput:v=>n(v.currentTarget.value),onKeyDown:m&&!h?v=>v.key==="Enter"&&m():void 0};return c`<label class=${g}>
        <div class="field__box">
            ${s&&c`<${E} name=${s} className="field__icon" />`}
            ${h?c`<textarea ...${$} rows="4"></textarea>`:c`<input type=${_} ...${$} />`}
            ${e&&c`<span class="field__label">${e}</span>`}
        </div>
        ${o&&c`<p class="field__support">${o}</p>`}
    </label>`}function We({checked:e,onChange:t,disabled:n=!1,label:r}){return c`<button
        type="button"
        role="switch"
        aria-checked=${e?"true":"false"}
        aria-label=${r}
        class=${`switch ${e?"switch--on":""}`}
        disabled=${n}
        onClick=${()=>t(!e)}
    ></button>`}function Un({checked:e}){return c`<span class=${`radio ${e?"radio--on":""}`} aria-hidden="true"></span>`}function V({title:e,icon:t,onDismiss:n,actions:r,children:s,centerTitle:o=!1}){let l=Z(null);return Fn(n),Hn(l),c`<div class="scrim" onClick=${u=>u.target===u.currentTarget&&n?.()}>
        <div class="dialog" ref=${l} tabindex="-1" role="dialog" aria-modal="true" aria-label=${e}>
            ${t&&c`<div class="dialog__icon"><${E} name=${t} /></div>`}
            ${e&&c`<h2 class=${`dialog__title ${o||t?"dialog__title--center":""}`}>${e}</h2>`}
            <div class="dialog__body">${s}</div>
            ${r&&c`<div class="dialog__actions">${r}</div>`}
        </div>
    </div>`}function zn({onDismiss:e,children:t,label:n}){let r=Z(null);return Fn(e),Hn(r),c`<div class="scrim sheet-scrim" onClick=${s=>s.target===s.currentTarget&&e()}>
        <div class="sheet" ref=${r} tabindex="-1" role="dialog" aria-modal="true" aria-label=${n}>
            <div class="sheet__handle"></div>
            <div class="sheet__body">${t}</div>
        </div>
    </div>`}var Vs='button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function Hn(e){x(()=>{let t=e.current,n=document.activeElement;t&&!t.contains(document.activeElement)&&t.focus({preventScroll:!0});let r=s=>{if(s.key!=="Tab"||!t)return;let o=[...t.querySelectorAll(Vs)];if(o.length===0){s.preventDefault();return}let l=o[0],u=o[o.length-1];s.shiftKey&&(document.activeElement===l||document.activeElement===t)?(s.preventDefault(),u.focus()):!s.shiftKey&&document.activeElement===u&&(s.preventDefault(),l.focus())};return document.addEventListener("keydown",r),()=>{document.removeEventListener("keydown",r),n?.focus&&document.contains(n)&&n.focus({preventScroll:!0})}},[])}function Fn(e){x(()=>{if(!e)return;let t=n=>n.key==="Escape"&&e();return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[e])}function Et({store:e,low:t=!1}){let[n,r]=S([]);x(()=>e.onMessage(o=>r(l=>[...l,{...o,id:Math.random()}])),[e]);let s=n[0];return x(()=>{if(!s)return;let o=setTimeout(()=>r(l=>l.slice(1)),s.action?8e3:4e3);return()=>clearTimeout(o)},[s]),s?c`<div class=${`snackbar-host ${t?"snackbar-host--low":""}`} role="status" aria-live="polite">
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
    </div>`:null}function ke(){let e=navigator.userAgent||"";return/iPhone|iPad|iPod/.test(e)||e.includes("Macintosh")&&navigator.maxTouchPoints>1}function Ge(){return window.matchMedia?.("(display-mode: standalone)").matches===!0||navigator.standalone===!0}function qn(e,t){let n=ke()?"&":"?";return`sms:${e}${n}body=${encodeURIComponent(t)}`}function Vn(e){let t=new CustomEvent("parla:sms",{cancelable:!0,detail:{uri:e}});window.dispatchEvent(t)&&(window.location.href=e)}async function Bn(){try{return navigator.clipboard?.readText?await navigator.clipboard.readText():null}catch{return null}}async function Qe(e){try{return await navigator.clipboard.writeText(e),!0}catch{return!1}}function Yn(e=20){try{navigator.vibrate?.(e)}catch{}}var At=72,Bs=8,Ys=.82;function Kn({onLabel:e,offLabel:t,a11yLabel:n,enabled:r,pendingSide:s,showCenterSpinner:o,onTurnOn:l,onTurnOff:u}){let _=Z(null),d=Z(null),a=Z(null),h=Z(s),[p,f]=S(320),[m,b]=S(0),[g,$]=S(null),[v,k]=S(!1);h.current=s,Dn(()=>{let O=()=>_.current&&f(_.current.clientWidth);return O(),window.addEventListener("resize",O),()=>window.removeEventListener("resize",O)},[]);let y=Math.max(1,(p-At)/2-Bs),C=y*Ys;x(()=>{d.current||b(s==="ON"?y:s==="OFF"?-y:0)},[s,y]);let I=O=>{if(d.current=null,a.current=null,$(null),k(!1),O==="ON")b(y),l();else if(O==="OFF")b(-y),u();else{b(0);return}setTimeout(()=>{!h.current&&!d.current&&b(0)},1500)},ge=O=>{!r||O.button>0||(O.currentTarget.setPointerCapture?.(O.pointerId),d.current={startX:O.clientX,startOffset:m,pointerId:O.pointerId},k(!0))},mt=O=>{let se=d.current;if(!se||se.pointerId!==O.pointerId)return;let vt=Math.max(-y,Math.min(y,se.startOffset+O.clientX-se.startX));b(vt);let Ue=vt>=C?"ON":vt<=-C?"OFF":null;Ue&&Ue!==a.current&&Yn(25),a.current=Ue,$(Ue)},$t=O=>{let se=d.current;!se||se.pointerId!==O.pointerId||I(a.current)},j=()=>{d.current&&I(null)},P=Math.min(1,Math.abs(m)/y),sn=m>0,Ds=r||s!==null||o,gt=p/2,on=gt+m,an=Math.min(gt,on)-At/2,Os=Math.max(gt,on)+At/2,Ns=sn?`rgba(18, 184, 134, ${.1+.22*P})`:`rgba(75, 75, 94, ${.1+.22*P})`,ve;return s!==null||o?ve=c`<${G} size=${28} stroke=${3} color="var(--warn-deep)" />`:g==="ON"||sn&&P>.05?ve=c`<${E} name="keyboard_double_arrow_right" color="var(--on-deep)" />`:P>.05?ve=c`<${E} name="keyboard_double_arrow_left" color="var(--off)" />`:ve=c`<${E} name="swap_horiz" />`,c`<div
        ref=${_}
        class=${`swipe ${Ds?"":"swipe--disabled"}`}
        role="group"
        aria-label=${n}
    >
        ${P>.02&&c`<div class="swipe__trail" style=${`left:${an}px;width:${Os-an}px;background:${Ns}`}></div>`}
        <div class=${`swipe__end swipe__end--off ${g==="OFF"||s==="OFF"?"swipe__end--hot":""}`}>
            <${E} name="power_settings_new_off" size=${22} />
            <span class="swipe__label">${t}</span>
        </div>
        <div class=${`swipe__end swipe__end--on ${g==="ON"||s==="ON"?"swipe__end--hot":""}`}>
            <${E} name="power_settings_new" size=${22} />
            <span class="swipe__label">${e}</span>
        </div>
        ${r&&s===null&&!o&&P<.05&&c`<div class="swipe__chevrons" aria-hidden="true">
            <${E} name="keyboard_double_arrow_left" />
            <${E} name="keyboard_double_arrow_right" />
        </div>`}
        <div
            class=${`swipe__knob ${v?"":"swipe__knob--animate"}`}
            style=${`transform:translateX(${m}px)`}
            onPointerDown=${ge}
            onPointerMove=${mt}
            onPointerUp=${$t}
            onPointerCancel=${j}
            onLostPointerCapture=${j}
        >
            ${ve}
        </div>
        ${r&&c`<button type="button" class="sr-only" onClick=${l}>${e}</button>
            <button type="button" class="sr-only" onClick=${u}>${t}</button>`}
    </div>`}function jn(e){if(e.length<2)return!1;let t=new Set;for(let r=1;r<e.length;r+=1)t.add(e.charCodeAt(r)-e.charCodeAt(r-1));if(t.size!==1)return!1;let[n]=t;return n===0||n===1||n===-1}function Wn(e){if(e<5)return 0;let t=Math.min(e-5,16);return Math.min(3e4*2**t,18e5)}function Gn(e){return Math.max(5-e,0)}function Ks(e){return e>=3e4}function Qn(e,t,n){return Ks(e)&&t>n}function Jn(){return!!globalThis.crypto?.subtle&&globalThis.isSecureContext!==!1}function Zn(e){let t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function Xn(e){try{let t=atob(e);return Uint8Array.from(t,n=>n.charCodeAt(0))}catch{return null}}async function er(e,t,n){let r=await crypto.subtle.importKey("raw",new TextEncoder().encode(e),"PBKDF2",!1,["deriveBits"]),s=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:t,iterations:n},r,256);return new Uint8Array(s)}async function tr(e,t=6e4){let n=crypto.getRandomValues(new Uint8Array(16));return{salt:Zn(n),hash:Zn(await er(e,n,t)),iterations:t}}async function nr(e,t){if(!t||!(t.iterations>0))return!1;let n=Xn(t.salt),r=Xn(t.hash);if(!n?.length||!r?.length)return!1;let s=await er(e,n,t.iterations);if(s.length!==r.length)return!1;let o=0;for(let l=0;l<s.length;l+=1)o|=s[l]^r[l];return o===0}var we=Object.freeze(["RELAY_1","RELAY_2"]);function Ct(e){return e==="RELAY_1"?1:2}function de(e){return e==="RELAY_1"?"REL1":"REL2"}function rr(e){switch(e){case"REL1":return["RELAY_1"];case"REL2":return["RELAY_2"];case"RELX":return["RELAY_1","RELAY_2"];default:throw new Error(`Unknown relay target ${e}`)}}var R=Object.freeze({LATCH:"LATCH",PULSE:"PULSE"}),B=Object.freeze({STATUS:"STATUS",NETWORK:"NETWORK",CLOCK:"CLOCK",DATE:"DATE",REBOOT:"REBOOT"}),M=Object.freeze({USER:"USER",ADMIN:"ADMIN"}),oe=Object.freeze(["MCI","IRANCELL","RIGHTEL","SHATEL"]),Ee=Object.freeze({MCI:{balanceSupported:!0,website:"https://my.mci.ir/"},IRANCELL:{balanceSupported:!0,website:"https://my.irancell.ir/"},RIGHTEL:{balanceSupported:!0,website:"https://my.rightel.ir/"},SHATEL:{balanceSupported:!1,website:null}});function F(e,t={}){return{id:e,isActive:!1,mode:R.LATCH,pulseSeconds:5,isPending:!1,pendingSinceMs:null,pendingUntilMs:null,lastReplyAtMs:null,lastReplyError:null,lastErrorAtMs:null,modeSavedAtMs:null,...t}}function Ze(){return{RELAY_1:F("RELAY_1"),RELAY_2:F("RELAY_2")}}function Xe(){return{storage:null,statusRelay1On:null,statusRelay2On:null,statusAtMs:null,network:null,rssi:null,networkAtMs:null,clock:null,clockAtMs:null,date:null,dateAtMs:null,pending:null,pendingSinceMs:null,lastError:null,lastErrorQuery:null,lastErrorAtMs:null}}function sr(){return{devicePhoneNumber:"",securityPin:"",relay1CustomName:"",relay2CustomName:"",relay1Mode:null,relay1PulseSeconds:0,relay2Mode:null,relay2PulseSeconds:0,relay1Active:null,relay1StatusAtMs:null,relay2Active:null,relay2StatusAtMs:null,setupCompleted:!1,appRole:M.USER,operator:null}}function xt(e,t){return t==="RELAY_1"?e.relay1Mode:e.relay2Mode}function or(e,t){return t==="RELAY_1"?e.relay1PulseSeconds:e.relay2PulseSeconds}var js=6e4;function ir(e,t,n){if(e.appRole!==M.USER)return null;let[r,s]=t==="RELAY_1"?[e.relay1Active,e.relay1StatusAtMs]:[e.relay2Active,e.relay2StatusAtMs];return r===null||s===null||r&&xt(e,t)===R.PULSE&&n-s>=js?null:{isActive:r,atMs:s}}function _e(e,t,n){let r=t==="RELAY_1"?e.relay1CustomName:e.relay2CustomName;return r&&r.trim()?r:n}var T=Object.freeze({turnOn:e=>({type:"TurnOn",target:e}),turnOff:e=>({type:"TurnOff",target:e}),queryStatus:(e="RELX")=>({type:"QueryStatus",target:e}),configureLatch:e=>({type:"ConfigureLatch",target:e}),configurePulse:(e,t)=>({type:"ConfigurePulse",target:e,seconds:t}),setDeviceClock(e,t,n){if(!ue(e,0,23))throw new RangeError("Hour must be 00..23");if(!ue(t,0,59))throw new RangeError("Minute must be 00..59");if(!ue(n,0,59))throw new RangeError("Second must be 00..59");return{type:"SetDeviceClock",hour:e,minute:t,second:n}},queryDeviceClock:()=>({type:"QueryDeviceClock"}),setDeviceDate(e,t,n){let r=e>=2e3?e-2e3:e;if(!ue(r,0,99))throw new RangeError("Year must be 0..99 or 2000..2099");if(!ue(t,1,12))throw new RangeError("Month must be 01..12");let s=2e3+r,l=[31,s%4===0&&s%100!==0||s%400===0?29:28,31,30,31,30,31,31,30,31,30,31][t-1];if(!ue(n,1,l))throw new RangeError(`Day must be valid for ${s}-${t}`);return{type:"SetDeviceDate",year:e,month:t,day:n,twoDigitYear:r}},queryDeviceDate:()=>({type:"QueryDeviceDate"}),queryAntennaStatus:()=>({type:"QueryAntennaStatus"}),queryDeviceStatus:()=>({type:"QueryDeviceStatus"}),deviceReboot:(e=null)=>({type:"DeviceReboot",pin:e}),deviceFactoryReset:(e=null)=>({type:"DeviceFactoryReset",pin:e}),armOtp:()=>({type:"ArmOtp"}),addUser:e=>({type:"AddUser",phone:Rt(e)}),removeUser:e=>({type:"RemoveUser",phone:Rt(e)}),listUsers:()=>({type:"ListUsers"}),clearUsers:()=>({type:"ClearUsers"}),setSecondAdmin:e=>({type:"SetSecondAdmin",phone:Rt(e)}),changePin:(e,t)=>({type:"ChangePin",currentPin:e,newPin:t})});function ue(e,t,n){return Number.isInteger(e)&&e>=t&&e<=n}function Rt(e){if(typeof e!="string"||e.trim()==="")throw new RangeError("Phone number cannot be blank");return e}var Ws=/^\+989\d{9}$/;function ar(e){let t=e.charCodeAt(0);return t>=48&&t<=57?e:t>=1776&&t<=1785?String.fromCharCode(48+t-1776):t>=1632&&t<=1641?String.fromCharCode(48+t-1632):null}function z(e){let t="";for(let r of String(e??"")){let s=ar(r);s!==null?t+=s:r==="+"&&(t+=r)}let n;return t.startsWith("+98")?n=t:t.startsWith("0098")?n="+"+t.slice(2):t.startsWith("98")&&t.length===12?n="+"+t:t.startsWith("09")?n="+98"+t.slice(1):t.startsWith("9")&&t.length===10?n="+98"+t:n=t,Ws.test(n)?n:null}function D(e,t=!1){let n="";for(let s of String(e??"").trim()){let o=ar(s);if(o===null)return null;n+=o}return(t?n.length<=4:n.length===4)?n:null}function lr(e,t){let n=z(e),r=z(t);if(n!==null&&r!==null)return n===r;let s=String(e??"").replace(/\D/g,""),o=String(t??"").replace(/\D/g,"");if(!s||!o)return!1;if(s===o)return!0;let l=10;return s.length>=l&&o.length>=l?s.slice(-l)===o.slice(-l):Math.min(s.length,o.length)>=7&&(s.endsWith(o)||o.endsWith(s))}var Gs=4,Qs="؜‎‏‪‫‬‭‮⁦⁧⁨⁩",Zs=new RegExp("^\\p{Zs}$","u"),ee=class extends Error{constructor(t,n){super(n),this.name="EncoderRejection",this.kind=t}},q=e=>String(e).padStart(2,"0");function cr(e){return`DEV REG PIN=${Lt(e)}`}function Dt(e,t){switch(e.type){case"TurnOn":return`CMD ${e.target} ON`;case"TurnOff":return`CMD ${e.target} OFF`;case"QueryStatus":return`CMD ${e.target} STATUS`;case"ConfigureLatch":return`SET ${e.target} LCH`;case"ConfigurePulse":return`SET ${e.target} PLS ${Je(e.seconds)}S`;case"SetDeviceClock":return`DEV CLK ${q(e.hour)} ${q(e.minute)} ${q(e.second)}`;case"QueryDeviceClock":return"DEV CLK STATUS";case"SetDeviceDate":return`DEV DAT ${q(e.twoDigitYear)} ${q(e.month)} ${q(e.day)}`;case"QueryDeviceDate":return"DEV DAT STATUS";case"QueryAntennaStatus":return"DEV ANT STATUS";case"QueryDeviceStatus":return"DEV STATUS";case"DeviceReboot":return`DEV REB ${Lt(e.pin??t.securityPin)}`;case"DeviceFactoryReset":return Tt("SMS factory reset");case"ArmOtp":return"DEV OTP";case"AddUser":return`SET USR ADD ${Mt(e.phone)}`;case"RemoveUser":return`SET USR DEL ${Mt(e.phone)}`;case"ListUsers":return"SET USR LIST";case"ClearUsers":return Tt("Clearing all users");case"SetSecondAdmin":{let n=Mt(e.phone),r=Lt(t.securityPin);return`SET ADM2 ${n} PIN=${r}`}case"ChangePin":return Tt("Changing the PIN");default:throw new Error(`Unknown command ${e.type}`)}}function ur(e){switch(e.type){case"TurnOn":return`CMD ${e.target} ON`;case"TurnOff":return`CMD ${e.target} OFF`;case"QueryStatus":return`CMD ${e.target} STATUS`;case"ConfigurePulse":return`SET ${e.target} PLS ${Je(e.seconds)}S`;case"ConfigureLatch":return`SET ${e.target} LCH`;case"SetDeviceClock":return`DEV CLK ${q(e.hour)} ${q(e.minute)} ${q(e.second)}`;case"QueryDeviceClock":return"DEV CLK STATUS";case"SetDeviceDate":return`DEV DAT ${q(e.twoDigitYear)} ${q(e.month)} ${q(e.day)}`;case"QueryDeviceDate":return"DEV DAT STATUS";case"QueryAntennaStatus":return"DEV ANT STATUS";case"QueryDeviceStatus":return"DEV STATUS";case"DeviceReboot":return"DEV REB";case"DeviceFactoryReset":return"DEV RST";case"ArmOtp":return"DEV OTP";case"AddUser":return`SET USR ADD ${e.phone.trim()}`;case"RemoveUser":return`SET USR DEL ${e.phone.trim()}`;case"ListUsers":return"SET USR LIST";case"ClearUsers":return"Clear Users";case"SetSecondAdmin":return`SET ADM2 ${e.phone.trim()}`;case"ChangePin":return"Change PIN";default:return e.type}}function Je(e){return Math.min(60,Math.max(1,Math.trunc(e)))}function Lt(e){let t=String(e??"").trim();if(t.length!==Gs||!/^[0-9]+$/.test(t))throw new ee("argument","The admin PIN must be exactly four digits (0-9)");return t}function Mt(e){let t=String(e??""),n=[...t].every(Xs)?z(t):null;if(n===null)throw new ee("argument","The phone number must be an Iranian mobile number");return n}function Xs(e){let t=e.charCodeAt(0);return t>=48&&t<=57||t>=1776&&t<=1785||t>=1632&&t<=1641||e==="+"||e===" "||e==="-"||e==="("||e===")"||Zs.test(e)?!0:Qs.includes(e)}function Tt(e){throw new ee("unsupported",`${e} is not supported by this controller firmware`)}var H=6e4,tt=12e4;function pe(e){return e.manualReply===!0?1/0:e.sinceMs+H}function Nt(e){switch(e.type){case"TurnOn":return{kind:"actuation",target:e.target,action:"ON"};case"TurnOff":return{kind:"actuation",target:e.target,action:"OFF"};case"QueryStatus":return{kind:"actuation",target:e.target,action:"STATUS"};case"ConfigureLatch":return{kind:"mode",target:e.target,mode:R.LATCH,pulseSeconds:0};case"ConfigurePulse":return{kind:"mode",target:e.target,mode:R.PULSE,pulseSeconds:Je(e.seconds)};case"QueryDeviceStatus":return{kind:"device",query:B.STATUS};case"QueryAntennaStatus":return{kind:"device",query:B.NETWORK};case"QueryDeviceClock":case"SetDeviceClock":return{kind:"device",query:B.CLOCK};case"QueryDeviceDate":case"SetDeviceDate":return{kind:"device",query:B.DATE};case"DeviceReboot":return{kind:"device",query:B.REBOOT};case"AddUser":return{kind:"other",confirmation:"USER_ADDED"};case"RemoveUser":return{kind:"other",confirmation:"USER_DELETED"};case"ListUsers":return{kind:"other",confirmation:"USER_LIST"};case"SetSecondAdmin":return{kind:"other",confirmation:"SECOND_ADMIN_SET"};case"ArmOtp":return{kind:"other",confirmation:"OTP_ARMED"};default:return null}}function te(e){switch(e.kind){case"actuation":return`A:${e.target}:${e.action}`;case"mode":return`M:${e.target}:${e.mode}:${e.pulseSeconds}`;case"device":return`D:${e.query}`;default:return`O:${e.confirmation}`}}function ne(e){return e.kind==="actuation"||e.kind==="mode"?rr(e.target):[]}var et=Object.freeze({settled:[],answered:[],releasedRelays:[],releasesDevice:!1,rejection:null}),re=class e{constructor(){this.outstanding=[],this.relayClaims={RELAY_1:[],RELAY_2:[]},this.deviceClaims=[],this.nextId=1}track(t,n,{manualReply:r=!1}={}){let s=Nt(t);if(!s)return null;let o={id:this.nextId++,expectation:s,sinceMs:n,timedOut:!1};r&&(o.manualReply=!0),this.outstanding.push(o);for(let l of this.claimsOf(s))l.push(o);return this.expire(n),o}expire(t,n=H){for(let r of this.outstanding)!r.manualReply&&t>=r.sinceMs+n&&(r.timedOut=!0);for(let r of this.markers()){let s=r[r.length-1];s&&ie(r,o=>o.timedOut&&o!==s)}ie(this.outstanding,r=>r.timedOut&&!this.holdsAMarker(r))}withdraw(t){ie(this.outstanding,n=>n===t);for(let n of this.claimsOf(t.expectation))ie(n,r=>r===t)}onReply(t,n=!1){let r=Js(t),s,o=null;if(r.kind==="unrelated")return et;if(r.kind==="error"){if(n)return ie(this.outstanding,h=>te(h.expectation)==="O:OTP_ARMED"),et;let a=this.inWindow();if(a.length!==1)return et;s=a,o=r.code}else{let a=this.awaited().filter(m=>ro(m,r)),h=new Set(this.inWindow().map(te)),p=a.filter(m=>h.has(te(m)));p.length===0&&(p=a);let f=p.filter(m=>m.kind==="actuation"&&m.action==="STATUS");if(s=f.length>0?f:p,s.length===0)return et}let l=new Set(s.map(te)),u=this.outstanding.filter(a=>l.has(te(a.expectation)));ie(this.outstanding,a=>u.includes(a));let _=we.filter(a=>Ot(this.relayClaims[a],u)),d=Ot(this.deviceClaims,u);for(let a of this.markers())Ot(a,u)?a.length=0:ie(a,h=>u.includes(h));return{settled:s,answered:u,releasedRelays:_,releasesDevice:d,rejection:o}}isAwaiting(t){return this.relayClaims[t].length>0}isAwaitingDevice(){return this.deviceClaims.length>0}pendingRelay(t){let n=this.relayClaims[t];return n[n.length-1]??null}pendingSince(t){return this.pendingRelay(t)?.sinceMs??null}pendingDevice(){let t=this.deviceClaims[this.deviceClaims.length-1];return!t||t.expectation.kind!=="device"?null:{query:t.expectation.query,sinceMs:t.sinceMs}}awaited(){return dr(this.outstanding.map(t=>t.expectation))}inWindow(){return dr(this.outstanding.filter(t=>!t.timedOut).map(t=>t.expectation))}requestById(t){return this.allRequests().find(n=>n.id===t)??null}markers(){return[this.relayClaims.RELAY_1,this.relayClaims.RELAY_2,this.deviceClaims]}holdsAMarker(t){return this.markers().some(n=>n[n.length-1]===t)}claimsOf(t){return t.kind==="device"?[this.deviceClaims]:ne(t).map(n=>this.relayClaims[n])}allRequests(){let t=[...this.outstanding];for(let n of this.markers())for(let r of n)t.includes(r)||t.push(r);return t}toJSON(){let t=n=>n.map(r=>r.id);return{nextId:this.nextId,requests:this.allRequests().map(n=>({...n})),outstanding:t(this.outstanding),relayClaims:{RELAY_1:t(this.relayClaims.RELAY_1),RELAY_2:t(this.relayClaims.RELAY_2)},deviceClaims:t(this.deviceClaims)}}static fromJSON(t){let n=new e;if(!t||!Array.isArray(t.requests))return n;let r=new Map(t.requests.map(o=>[o.id,{...o}])),s=o=>Array.isArray(o)?o.map(l=>r.get(l)).filter(Boolean):[];return n.nextId=Number.isInteger(t.nextId)?t.nextId:t.requests.length+1,n.outstanding=s(t.outstanding),n.relayClaims={RELAY_1:s(t.relayClaims?.RELAY_1),RELAY_2:s(t.relayClaims?.RELAY_2)},n.deviceClaims=s(t.deviceClaims),n}};function ie(e,t){for(let n=e.length-1;n>=0;n-=1)t(e[n])&&e.splice(n,1)}function Ot(e,t){return e.length>0&&t.includes(e[e.length-1])}function dr(e){let t=new Map;for(let n of e){let r=te(n);t.has(r)||t.set(r,n)}return[...t.values()]}var fr=/[ \t\n\u000B\u000C\r]+/;function Js(e){let t=e.split(fr).filter(n=>n!=="").map(n=>n.toUpperCase());switch(t[0]){case"OK":return eo(t)??to(t);case"ERR":return no(t);default:return{kind:"unrelated"}}}function eo(e){let t=new Map,n=new Map,r=1;for(;r<e.length;){let s=e[r++],o;if(s.startsWith("REL1="))o="RELAY_1";else if(s.startsWith("REL2="))o="RELAY_2";else return null;if(t.has(o)||n.has(o))return null;switch(s.slice(5)){case"ON":t.set(o,"ON");break;case"OFF":t.set(o,"OFF");break;case"LCH":n.set(o,{mode:R.LATCH,pulseSeconds:0});break;case"PULSE":if(_r(e[r++])===null)return null;t.set(o,"PULSE");break;case"PLS":{let l=_r(e[r++]);if(l===null)return null;n.set(o,{mode:R.PULSE,pulseSeconds:l});break}default:return null}}return t.size>0&&n.size===0?{kind:"states",values:t}:n.size>0&&t.size===0?{kind:"modes",values:n}:null}function _r(e){if(e===void 0||e.length<2||!e.endsWith("S"))return null;let t=e.slice(0,-1);if(t.length>2||!/^[0-9]+$/.test(t))return null;let n=Number.parseInt(t,10);return n>=1&&n<=60?n:null}function to(e){let t=e[1];if(t===void 0)return{kind:"unrelated"};let n=(r,s)=>r.length>s.length&&r.startsWith(s);return n(t,"STORE=")?{kind:"device",query:B.STATUS}:n(t,"NET=")?{kind:"device",query:B.NETWORK}:n(t,"CLK=")?{kind:"device",query:B.CLOCK}:n(t,"DAT=")?{kind:"device",query:B.DATE}:t==="REB=ACCEPTED"?{kind:"device",query:B.REBOOT}:t==="USR=ADDED"?{kind:"other",confirmation:"USER_ADDED"}:t==="USR=DELETED"?{kind:"other",confirmation:"USER_DELETED"}:t==="USR"&&e[2]!==void 0&&n(e[2],"P=")?{kind:"other",confirmation:"USER_LIST"}:t==="ADM2=SET"?{kind:"other",confirmation:"SECOND_ADMIN_SET"}:t==="OTP=ARMED"?{kind:"other",confirmation:"OTP_ARMED"}:{kind:"unrelated"}}function no(e){let t=e[1];return e.length===2&&t!==void 0&&/^[A-Z_]+$/.test(t)?{kind:"error",code:t}:{kind:"unrelated"}}function pr(e,t){return e.size===t.length&&t.every(n=>e.has(n))}function ro(e,t){switch(e.kind){case"actuation":return t.kind==="states"&&pr(t.values,ne(e))&&[...t.values.values()].every(n=>e.action==="ON"?n==="ON"||n==="PULSE":e.action==="OFF"?n==="OFF":n==="ON"||n==="OFF");case"mode":return t.kind==="modes"&&pr(t.values,ne(e))&&[...t.values.values()].every(n=>n.mode===e.mode&&n.pulseSeconds===e.pulseSeconds);case"device":return t.kind==="device"&&t.query===e.query;default:return t.kind==="other"&&t.confirmation===e.confirmation}}function hr(e){let t=e.trim().split(fr)[0]?.toUpperCase();return t==="OK"||t==="ERR"||t==="OTP"}var Ut="parla.web.state.v1",zt="parla.web.lock.v1",nt=500;function mr(e=Date.now()){return{settings:sr(),relayStates:Ze(),deviceInfo:Xe(),users:[],matcher:new re,logs:[],nextLogId:1,historySeenAtMs:e,handoff:null,controlFeedback:null,registration:null,sequence:null,tab:"control",installHintDismissed:!1}}function $r(e){return!e||typeof e.number!="string"||!/^\+989\d{9}$/.test(e.number)||!oe.includes(e.operator)||!Number.isFinite(e.atMs)?null:{number:e.number,operator:e.operator,atMs:e.atMs}}function so(e){let{handoff:t}=e;return JSON.stringify({...e,matcher:e.matcher.toJSON(),controlFeedback:e.controlFeedback?.request?.id??null,registration:$r(e.registration),handoff:t?{...t,body:void 0}:null})}function Pt(e,t){return t===null?e===null||["string","number","boolean"].includes(typeof e)?e:null:typeof t=="number"?Number.isFinite(e)?e:t:typeof e==typeof t?e:t}function It(e,t){let n={...e};if(!t||typeof t!="object")return n;for(let r of Object.keys(e))r in t&&(n[r]=Pt(t[r],e[r]));return n}function Ae(e,t,n){return t.includes(e)?e:n}function oo(e,t){let n=mr(t),r;try{r=JSON.parse(e)}catch{return n}if(!r||typeof r!="object")return n;let s=It(n.settings,r.settings);s.relay1Mode=Ae(s.relay1Mode,[null,"LATCH","PULSE"],null),s.relay2Mode=Ae(s.relay2Mode,[null,"LATCH","PULSE"],null);for(let p of["relay1","relay2"]){let[f,m]=[`${p}Active`,`${p}StatusAtMs`];typeof s[f]=="boolean"&&Number.isFinite(s[m])||(s[f]=null,s[m]=null)}s.appRole=Ae(s.appRole,["USER","ADMIN"],"USER"),s.operator=Ae(s.operator,[null,...oe],null);let o=Array.isArray(r.logs)?r.logs.filter(p=>p&&Number.isFinite(p.id)&&Number.isFinite(p.timestamp)&&typeof p.isOutgoing=="boolean"&&typeof p.rawText=="string"&&typeof p.summary=="string"):[],l=Array.isArray(r.users)?r.users.filter(p=>p&&typeof p.phone=="string"&&typeof p.role=="string"):[],u=r.handoff&&typeof r.handoff=="object"&&Number.isFinite(r.handoff.atMs)?r.handoff:null,_=io(r.matcher,t,u),d="controlFeedback"in r?r.controlFeedback:r.handoff?.requestId,a=_.requestById(d);function h(p){let f=It(n.relayStates[p],r.relayStates?.[p]);f.lastReplyError!==null&&f.lastErrorAtMs===null&&(f.lastErrorAtMs=f.lastReplyAtMs,f.lastReplyAtMs=null);let m=_.pendingRelay(p);return f.pendingUntilMs=m?.expectation&&Number.isFinite(m.sinceMs)?pe(m):null,f}return{...n,settings:s,relayStates:{RELAY_1:h("RELAY_1"),RELAY_2:h("RELAY_2")},deviceInfo:It(n.deviceInfo,r.deviceInfo),users:l,matcher:_,controlFeedback:a?{request:a}:null,registration:s.setupCompleted?null:$r(r.registration),logs:o,nextLogId:Math.max(Pt(r.nextLogId,1),...o.map(p=>p.id+1)),historySeenAtMs:Pt(r.historySeenAtMs,t),handoff:u,sequence:r.sequence&&typeof r.sequence=="object"&&Number.isFinite(r.sequence.stepStartedAtMs)?r.sequence:null,tab:Ae(r.tab,["control","device","admin","history"],"control"),installHintDismissed:r.installHintDismissed===!0}}function io(e,t,n){try{let r=re.fromJSON(e);if(n&&!n.settled&&!n.dismissed){let s=r.requestById(n.requestId);s?.expectation.kind==="actuation"&&r.holdsAMarker(s)&&(s.manualReply=!0,s.timedOut=!1)}return r.expire(t,tt),r}catch{return new re}}function gr(e=globalThis.localStorage,t=Date.now()){let n=e?.getItem(Ut);return n?oo(n,t):mr(t)}function ao(e,t=globalThis.localStorage){try{t?.setItem(Ut,so(e))}catch{}}function vr(e=globalThis.localStorage){try{return{verifier:null,failedAttempts:0,pausedUntilMs:0,...JSON.parse(e?.getItem(zt)??"null")}}catch{return{verifier:null,failedAttempts:0,pausedUntilMs:0}}}function yr(e,t=globalThis.localStorage){try{t?.setItem(zt,JSON.stringify(e))}catch{}}function rt(e=globalThis.localStorage){e?.removeItem(Ut),e?.removeItem(zt)}function br(e,{persist:t=ao}={}){let n=e,r=new Set,s=new Set;return{get:()=>n,update(o){let l=o(n);if(!(l===n||l===void 0)){n=l,t?.(n);for(let u of r)u(n)}},subscribe(o){return r.add(o),()=>r.delete(o)},emit(o){for(let l of s)l(o)},onMessage(o){return s.add(o),()=>s.delete(o)}}}var Sr={app_name:"پارلا کنترل",nav_control:"کنترل",nav_device:"دستگاه",nav_admin:"کاربران",nav_history:"گزارش",controller_phone:"شماره دستگاه",phone_not_configured:"شماره سیم‌کارت دستگاه تنظیم نشده است! برای تنظیم لمس کنید.",settings_title:"تنظیمات",security_pin:"رمز امنیتی پین (اختیاری)",pin_hint:"رمز ۴ رقمی",save:"ذخیره",cancel:"انصراف",relay_1:"رله ۱",relay_2:"رله ۲",whitelist_title:"کاربران مجاز (لیست سفید)",add_user:"افزودن کاربر",remove_user:"حذف",list_users:"لیست کاربران",phone_number_hint:"شماره همراه (مثلاً 09121234567)",second_admin_title:"مدیر دوم",set_second_admin:"ثبت مدیر دوم",history_title:"گزارش و تاریخچه پیام‌ها",clear_history:"پاک کردن تاریخچه",no_history:"هنوز پیامی ثبت نشده است.",outgoing_sms:"پیامک ارسالی",incoming_sms:"پیامک دریافتی",history_success:"موفق",history_error:"خطا",history_command:"دستور دستگاه",history_both_relays:"هر دو رله",history_relay_on:"روشن کردن %1$s",history_relay_off:"خاموش کردن %1$s",history_relay_status:"بررسی وضعیت %1$s",history_relay_pulse:"تنظیم پالس %1$s روی %2$d ثانیه",history_relay_latch:"تنظیم %1$s روی حالت ماندگار",history_read_clock:"بررسی ساعت دستگاه",history_read_date:"بررسی تاریخ دستگاه",history_network:"بررسی وضعیت شبکهٔ موبایل",history_device_status:"بررسی وضعیت دستگاه",history_otp:"درخواست کد یک‌بارمصرف",history_remove_user:"حذف کاربر",rename_relay:"تغییر نام رله",relay_name_hint:"نام دلخواه رله را وارد کنید",reset_default_name:"پیش‌فرض",device_reboot_confirm_title:"تایید راه‌اندازی مجدد",device_reboot_confirm_msg:"آیا از راه‌اندازی مجدد (ریبوت) دستگاه اطمینان دارید؟ تنظیمات ذخیره‌شده حفظ خواهند شد.",help_title:"راهنما",action_on:"روشن",action_off:"خاموش",pulse_seconds_short:"%1$d ثانیه",mode_chip_pulse:"پالس %1$d ثانیه",mode_chip_latch:"ماندگار",mode_chip_unknown:"حالت نامشخص",swipe_hint:"برای روشن به راست بکشید، برای خاموش به چپ",swipe_a11y:"%1$s: برای روشن به راست و برای خاموش به چپ بکشید",control_remaining:"در انتظار پاسخ، %1$d ثانیه مانده",control_confirmed:"درخواست تأیید شد",control_failed:"درخواست تأیید نشد",control_finish_previous:"پاسخ دستور قبلی را ثبت کنید یا پیگیری آن را ببندید.",fb_no_reply:"پاسخی نیامد. پیش از تکرار، وضعیت را بررسی کنید.",fb_rejected:"دستگاه رد کرد: %1$s",fb_confirmed_on:"روشن، ساعت %1$s",fb_confirmed_off:"خاموش، ساعت %1$s",fb_kept_on:"روشن، %1$s",fb_kept_off:"خاموش، %1$s",fb_unknown:"وضعیت فعلی نامشخص",fb_check:"بررسی",fb_wait_other:"تا رسیدن پاسخ قبلی صبر کنید",add_to_home:"افزودن به صفحه‌ی اصلی",shortcut_which:"کدام دستور؟",shortcut_on_desc:"همیشه «روشن» می‌فرستد",shortcut_off_desc:"همیشه «خاموش» می‌فرستد؛ برای هر دو، دو میان‌بر بسازید",shortcut_name:"نام میان‌بر",shortcut_default_on:"%1$s روشن",shortcut_default_off:"%1$s خاموش",help_swipe_title:"روشن و خاموش کردن",help_swipe_desc:"دستگیره‌ی وسط را به راست بکشید تا روشن شود و به چپ تا خاموش شود. وقتی دایره‌ی مقصد پررنگ شد، رها کنید.",help_pulse_title:"رله‌ی پالسی",help_pulse_desc:"روشن کردن، رله را فقط برای زمان تنظیم‌شده (مثلاً ۳ ثانیه) روشن می‌کند و خودش خاموش می‌شود.",help_state_title:"چرا وضعیت رله نشان داده نمی‌شود؟",help_state_desc:"ممکن است کاربر دیگری رله را تغییر داده باشد. برای دانستن وضعیت فعلی «بررسی» را بزنید؛ یک پیامک ارسال می‌شود.",help_reply_title:"پاسخ دستگاه",help_reply_desc:"هر دستور یک پیامک است. آن را در «پیام‌ها» بفرستید و پاسخ دستگاه را در برنامه بچسبانید. برای دستورهای روشن، خاموش و بررسی رله، چسباندن پاسخ مهلت ندارد. پیش از تکرار دستور، وضعیت رله را بررسی کنید.",help_shortcut_title:"میان‌بر صفحه‌ی اصلی",help_shortcut_desc:"دکمه‌ی سنجاق روی هر رله را بزنید تا راهنمای ساخت میان‌بر «روشن» یا «خاموش» با برنامه‌ی ⁨Shortcuts⁩ آیفون باز شود.",setup_next:"بعدی",setup_back:"قبلی",setup_finish:"شروع",setup_controller_title:"سیم‌کارت دستگاه",setup_phone_label:"شماره‌ی دستگاه",setup_phone_hint:"09123456789",setup_phone_error:"یک شماره‌ی موبایل ایرانی وارد کنید، مثلاً ۰۹۱۲۳۴۵۶۷۸۹",setup_operator_label:"اپراتور",operator_MCI:"همراه اول",operator_IRANCELL:"ایرانسل",operator_RIGHTEL:"رایتل",operator_SHATEL:"شاتل موبایل",setup_pin_label:"رمز مدیر دستگاه (اختیاری)",settings_restart_setup:"اجرای دوباره‌ی راه‌اندازی",setup_role_short_title:"نقش خود را انتخاب کنید",setup_role_user:"کاربر",setup_role_admin:"مدیر",reg_success:"شما با موفقیت به عنوان مدیر اصلی ثبت شدید.",reg_opt_in:"ثبت به عنوان مدیر اصلی",reg_explain:"فقط برای دستگاهی که هنوز مدیر اصلی ندارد. شمارهٔ سیم‌کارتی که پیامک را با آن می‌فرستید، مدیر اصلی می‌شود. در گوشی دو سیم‌کارته، خط ارسال را بررسی کنید.",reg_new_pin:"رمز جدید ۴ رقمی (الزامی)",reg_send:"یک رمز ۴ رقمی انتخاب کنید. پیامک حاوی رمز است. در «پیام‌ها» خودتان «ارسال» را بزنید، سپس پاسخ همین دستگاه را کپی کنید و اینجا بچسبانید.",reg_remaining:"%1$d ثانیه تا پایان مهلت تأیید",reg_waiting:"تأیید ثبت مدیر اصلی",reg_instructions:"باز شدن «پیام‌ها» به معنی ارسال نیست. پس از زدن «ارسال»، فقط پاسخ تازهٔ دستگاه به شمارهٔ ⁦%1$s⁩ را کپی کنید و در کادر زیر بچسبانید. متن پاسخ باید دقیقاً این باشد:",reg_reenter:"برنامه دوباره باز شده است. همان رمز ۴ رقمی را از پیامک ارسالی وارد کنید؛ پیامک را دوباره نفرستید.",reg_sent_pin:"رمز پیامک ارسالی",reg_check_source:"پیامک را فرستادم و بررسی کردم که این پاسخ تازه از همین دستگاه است.",reg_verify:"برنامه نمی‌تواند فرستندهٔ پاسخ را تشخیص دهد. تا تأیید شما تنظیمات جدید ذخیره نمی‌شود.",reg_confirm:"تأیید و ذخیره",reg_cancel_note:"انصراف فقط پیگیری را متوقف می‌کند و پیامک ارسال‌شده را لغو نمی‌کند.",reg_error:"دستگاه خطا داده است. ثبت تأیید نشد. پاسخ و شمارهٔ فرستنده را بررسی کنید یا انصراف دهید.",reg_unmatched:"این پاسخ دقیقاً با پیام تأیید ثبت مطابقت ندارد. پاسخ تازهٔ همین دستگاه را بچسبانید.",reg_expired:"مهلت تأیید تمام شد. تنظیمات جدید ذخیره نشد. پیش از ارسال دوباره، «پیام‌ها» را بررسی کنید. اگر ثبت پذیرفته شده، از راه‌اندازی عادی مدیر با همان رمز استفاده کنید.",dev_health_title:"سلامت دستگاه",dev_storage:"حافظه",dev_ready:"آماده",dev_on:"روشن",dev_off:"خاموش",dev_network_title:"شبکه‌ی موبایل",dev_net_registered:"ثبت‌شده",dev_net_not_registered:"ثبت‌نشده",dev_net_unknown:"نامشخص",dev_signal_excellent:"سیگنال عالی",dev_signal_good:"سیگنال خوب",dev_signal_fair:"سیگنال متوسط",dev_signal_weak:"سیگنال ضعیف",dev_clock_title:"ساعت و تاریخ",dev_clock_note:"با قطع برق صفر می‌شود",dev_controller:"دستگاه",dev_this_phone:"این گوشی",dev_not_set:"تنظیم نشده",dev_sync:"همگام‌سازی با گوشی",dev_behind:"%1$s عقب",dev_ahead:"%1$s جلو",dev_in_sync:"هماهنگ",dev_balance_title:"اعتبار سیم‌کارت",dev_check:"بررسی",dev_reboot_title:"راه‌اندازی مجدد دستگاه",dev_reboot_desc:"نیاز به رمز مدیر؛ تنظیمات حفظ می‌شود",dev_reboot:"ری‌استارت",dev_not_checked:"هنوز بررسی نشده",dev_checked_ago:"%1$s بررسی شد",dev_waiting:"در انتظار پاسخ…",dev_no_reply:"پاسخی از دستگاه در ۶۰ ثانیه نرسید. دوباره امتحان کنید.",dev_reply_error:"پاسخ دستگاه: %1$s",time_just_now:"همین الان",time_minutes_ago:"%1$d دقیقه پیش",time_hours_ago:"%1$d ساعت پیش",time_days_ago:"%1$d روز پیش",time_seconds:"%1$d ثانیه",time_minutes:"%1$d دقیقه",dev_modes_title:"حالت رله‌ها",dev_modes_note:"تغییر حالت، رله را روشن یا خاموش نمی‌کند",dev_mode_latch:"ماندگار",dev_mode_pulse:"پالسی",dev_mode_current_unknown:"فعلی: نامشخص",dev_mode_current_latch:"فعلی: ماندگار",dev_mode_current_pulse:"فعلی: پالس %1$d ثانیه",dev_duration:"مدت",dev_save_mode:"ذخیره روی دستگاه",dev_mode_saved:"روی دستگاه ذخیره شد",dev_decrease:"کم کردن",dev_increase:"زیاد کردن",dev_balance_unsupported:"استعلام اعتبار برای اپراتور این سیم‌کارت پشتیبانی نمی‌شود.",app_lock_title:"قفل ورود",app_lock_unlock_hint:"رمز ورود را وارد کنید",app_lock_verify_title:"رمز فعلی",app_lock_verify_hint:"برای ادامه، رمز ورود فعلی را وارد کنید",app_lock_create_title:"رمز ورود جدید",app_lock_create_hint:"یک رمز %1$d رقمی برای باز کردن برنامه انتخاب کنید",app_lock_confirm_title:"تکرار رمز",app_lock_confirm_hint:"همان رمز را دوباره وارد کنید",app_lock_wrong:"رمز اشتباه است",app_lock_wrong_left:"رمز اشتباه است · %1$d تلاش دیگر تا توقف موقت",app_lock_paused:"تلاش‌های اشتباه زیاد بود؛ %1$s دیگر دوباره امتحان کنید",app_lock_seconds:"%1$d ثانیه",app_lock_minutes:"%1$d دقیقه",app_lock_mismatch:"دو رمز یکی نبود؛ دوباره انتخاب کنید",app_lock_too_simple:"این رمز ساده است (مثل ۱۱۱۱ یا ۱۲۳۴)؛ رمز دیگری انتخاب کنید",app_lock_forgot:"رمز را فراموش کرده‌اید؟",app_lock_delete:"پاک کردن رقم",app_lock_digits_entered:"%1$d از %2$d رقم وارد شده",app_lock_reset_title:"بازنشانی رمز ورود",app_lock_switch:"باز کردن برنامه با رمز",app_lock_change:"تغییر رمز ورود",app_lock_note:"این رمز فقط برنامه را روی همین گوشی باز می‌کند و با رمز امنیتی دستگاه فرق دارد. اگر بیش از %1$s از برنامه بیرون بروید، دوباره پرسیده می‌شود.",app_lock_close:"بستن",app_lock_status_off:"خاموش · ورود با رمز",app_lock_status_on:"روشن · با رمز",unread_replies:"%1$d پاسخ خوانده‌نشده",web_send_failed:"ارسال پیامک ناموفق بود",web_controller_missing:"شماره‌ی سیم‌کارت دستگاه در تنظیمات وارد نشده است.",web_first_set_number:"ابتدا شماره‌ی سیم‌کارت دستگاه را در تنظیمات وارد کنید",handoff_timed_out:"پاسخی ثبت نشد",handoff_ready:"دستور آمادهٔ ارسال است",handoff_reply_unrecorded:"پاسخ ثبت نشده",handoff_confirm_sent:"ارسال کردم",handoff_sent_hint:"ارسال پیامک را تأیید کردید. پاسخ دستگاه را کپی کنید و اینجا بچسبانید.",handoff_end_tracking:"بستن پیگیری دستور",handoff_hint:"پیامک را در «پیام‌ها» بفرستید؛ وقتی پاسخ دستگاه رسید، آن را کپی کنید و اینجا بچسبانید.",handoff_open_messages:"باز کردن پیام‌ها",paste_reply:"چسباندن پاسخ",not_sent:"ارسال نشد",dismiss:"بستن",paste_title:"پاسخ دستگاه",paste_desc:"در «پیام‌ها» روی پاسخ دستگاه انگشت نگه دارید، آن را کپی کنید و اینجا بچسبانید.",paste_placeholder:"مثلاً OK REL1=ON",paste_submit:"ثبت پاسخ",paste_invalid:"این متن پاسخ دستگاه نیست؛ پاسخ دستگاه با OK یا ERR شروع می‌شود.",paste_ok:"پاسخ دستگاه ثبت شد",paste_rejected:"دستگاه خطا داد: %1$s",paste_repeated:"این همان پاسخی است که قبلاً ثبت شده. پاسخ تازه‌ی دستگاه را در «پیام‌ها» کپی کنید؛ اگر همین است، «ثبت پاسخ» را بزنید.",sequence_next_hint:"پاسخ مرحله‌ی اول ثبت شد. برای ادامه، پیامک دوم را بفرستید.",app_lock_handoff_note:"پس از ارسال یک دستور، اگر تا %1$s از «پیام‌ها» برگردید، رمز دوباره پرسیده نمی‌شود.",crash_title:"مشکلی پیش آمد",crash_desc:"برنامه نتوانست این صفحه را نشان دهد. دوباره باز کنید؛ اگر درست نشد، داده‌های برنامه را پاک کنید (تنظیمات و گزارش‌ها هم پاک می‌شوند).",crash_reload:"باز کردن دوباره",nav_label:"بخش‌های برنامه",paste_unmatched:"پاسخ ثبت شد، ولی به درخواستی که منتظرش بودیم نمی‌خورد.",paste_otp:"کد ورود اپراتور ثبت شد (در گزارش پنهان است)",history_add_reply:"افزودن پاسخ دستگاه",chip_not_sent:"ارسال نشد",sequence_next_title:"مرحله‌ی دوم",sequence_next:"ارسال %1$s",sequence_first_failed_silent:"%1$s: پاسخی از دستگاه نرسید؛ %2$s ارسال نشد",sequence_first_failed_error:"%1$s: دستگاه خطا داد؛ %2$s ارسال نشد",sequence_second_failed_silent:"%1$s: پاسخی از دستگاه نرسید",sequence_second_failed_error:"%1$s: دستگاه خطا داد",sequence_clock_done:"ساعت و تاریخ دستگاه تنظیم شد",step_clock:"ساعت",step_date:"تاریخ",step_set_clock:"تنظیم ساعت",step_set_date:"تنظیم تاریخ",install_title:"نصب روی صفحه‌ی اصلی",install_desc:"در ⁨Safari⁩ دکمه‌ی اشتراک‌گذاری را بزنید و «⁨Add to Home Screen⁩» را انتخاب کنید تا برنامه مثل یک اپ باز شود. تنظیمات را پس از نصب، در خود برنامه انجام دهید؛ داده‌های ⁨Safari⁩ ممکن است به برنامه‌ی نصب‌شده منتقل نشود.",balance_web_note:"در آیفون، اعتبار در سایت اپراتور دیده می‌شود: «درخواست کد ورود» را بزنید تا دستگاه کد ورود اپراتور را برای مدیر ۱ بفرستد، سپس سایت اپراتور را باز کنید و با شماره‌ی دستگاه وارد شوید.",balance_arm:"درخواست کد ورود",balance_site:"سایت اپراتور",shortcut_ios_title:"ساخت میان‌بر با برنامه‌ی ⁨Shortcuts⁩",shortcut_ios_step1:"برنامه‌ی ⁨Shortcuts⁩ را باز کنید و + را بزنید.",shortcut_ios_step2:"عمل «⁨Send Message⁩» را اضافه کنید.",shortcut_ios_step3:"متن پیام: %1$s — گیرنده: %2$s",shortcut_ios_step4:"روی «⁨Send Message⁩» بزنید و «⁨Show When Run⁩» را خاموش کنید تا بدون پرسیدن ارسال شود (برای پرسیدن پیش از ارسال، روشن بماند).",shortcut_ios_step_timer:"برای دیدن تایمر، زیر آن عمل «⁨Show Web Page⁩» را اضافه کنید و این نشانی را در آن بچسبانید:",shortcut_ios_step5:"نام «%1$s» را بگذارید و از دکمه‌ی اشتراک‌گذاری، «⁨Add to Home Screen⁩» را بزنید.",shortcut_ios_note:"پاسخ دستگاه به میان‌بر در «پیام‌ها» می‌آید.",copy_command:"کپی دستور",copy_number:"کپی شماره",copy_timer_url:"کپی نشانی تایمر",timer_page_waiting:"پاسخ دستگاه در «پیام‌ها» می‌آید.",timer_page_over:"زمان انتظار تمام شد. پاسخ دستگاه را در «پیام‌ها» ببینید؛ پیش از تکرار، وضعیت را بررسی کنید.",open_shortcuts:"باز کردن ⁨Shortcuts⁩",copied:"کپی شد",copy_failed:"کپی نشد؛ متن را خودتان انتخاب کنید",help_iphone_title:"ارسال پیامک در آیفون",help_iphone_desc:"آیفون اجازه نمی‌دهد برنامه‌ها خودشان پیامک بفرستند یا بخوانند. هر دستور در «پیام‌ها» آماده می‌شود؛ «ارسال» را بزنید، سپس پاسخ دستگاه را کپی کنید و با «چسباندن پاسخ» در برنامه ثبت کنید.",help_back:"بازگشت",lock_web_reset_desc:"رمز برنامه‌ی وب فقط با پاک کردن داده‌های برنامه بازنشانی می‌شود؛ تنظیمات و گزارش‌ها هم پاک می‌شوند.",lock_web_reset_action:"پاک کردن داده‌ها",lock_needs_https:"قفل ورود فقط وقتی کار می‌کند که برنامه از نشانی امن (https) باز شده باشد.",settings_saved:"تنظیمات ذخیره شد",relay_name_saved:"نام رله ذخیره شد",history_cleared:"گزارش پاک شد",fail_add_user:"افزودن کاربر ناموفق بود",fail_remove_user:"حذف کاربر ناموفق بود",fail_list_users:"دریافت فهرست کاربران ناموفق بود",fail_second_admin:"تعیین مدیر ۲ ناموفق بود",fail_reboot:"ری‌استارت ناموفق بود",fail_latch:"تنظیم حالت ماندگار ناموفق بود",fail_pulse:"تنظیم حالت پالسی ناموفق بود",role_ADMIN1:"مدیر ۱",role_ADMIN2:"مدیر ۲",role_USER:"کاربر"},Hi=Object.freeze(Object.keys(Sr)),lo="۰۱۲۳۴۵۶۷۸۹";function Y(e){return String(e).replace(/[0-9]/g,t=>lo[Number(t)])}function i(e,...t){let n=Sr[e];if(n===void 0)throw new Error(`Missing string ${e}`);return n.replace(/%(\d)\$([ds])/g,(r,s,o)=>{let l=t[Number(s)-1];return o==="d"?Y(l):String(l)})}var co=new Intl.DateTimeFormat("fa-IR",{hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),uo=new Intl.DateTimeFormat("fa-IR",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),_o=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{day:"numeric",month:"long",year:"numeric"}),kr=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{year:"numeric",month:"2-digit",day:"2-digit"});function Ht(e){return uo.format(new Date(e))}function wr(e){return`${kr.format(new Date(e))} ${Ht(e)}`}function Er(e,t){return new Date(e).toDateString()===new Date(t).toDateString()}function Ft(e){return co.format(new Date(e))}function st(e){return _o.format(e instanceof Date?e:new Date(e))}function Ar(e){return`${kr.format(new Date(e))} ${Ft(e)}`}function qt(e,t){if(e==null)return i("dev_not_checked");let n=Math.max(0,Math.floor((t-e)/1e3)),r;return n<60?r=i("time_just_now"):n<3600?r=i("time_minutes_ago",Math.floor(n/60)):n<86400?r=i("time_hours_ago",Math.floor(n/3600)):r=i("time_days_ago",Math.floor(n/86400)),i("dev_checked_ago",r)}function ot(e){let t=Math.max(1,Math.ceil(e/1e3));return t<60?i("app_lock_seconds",t):i("app_lock_minutes",Math.ceil(t/60))}function Rr(e){return e?i(`operator_${e}`):"—"}var fo=450,Vt=new Set(["UNLOCK","VERIFY_TO_CHANGE","VERIFY_TO_DISABLE"]),it=class{constructor(){this.config=vr(),this.entered="",this.newCode=null,this.hiddenAt=null,this.graceUntil=0,this.listeners=new Set,this.state={unlocked:!this.config.verifier,flow:null,resetting:!1,digits:0,message:null,rejections:0,rejecting:!1,checking:!1}}get enabled(){return!!this.config.verifier}get step(){return this.state.flow??(this.enabled&&!this.state.unlocked?"UNLOCK":null)}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}set(t){this.state={...this.state,...t};for(let n of this.listeners)n(this.state)}saveConfig(t){this.config=t,yr(t),this.set({})}isPaused(){return this.config.pausedUntilMs>Date.now()}onDigit(t){let n=this.step;!n||this.state.checking||this.entered.length>=4||Vt.has(n)&&this.isPaused()||(this.entered+=t,this.set({digits:this.entered.length,message:null}),this.entered.length===4&&this.submit(n,this.entered))}onDelete(){this.state.checking||!this.entered||(this.entered=this.entered.slice(0,-1),this.set({digits:this.entered.length}))}startFlow(t){this.newCode=null,this.entered="",this.set({flow:t,digits:0,message:null})}startEnable(){this.enabled||this.startFlow("CREATE")}startChange(){this.enabled&&this.startFlow("VERIFY_TO_CHANGE")}startDisable(){this.enabled&&this.startFlow("VERIFY_TO_DISABLE")}cancelFlow(){this.newCode=null,this.entered="",this.set({flow:null,resetting:!1,digits:0,message:null})}onHidden(){this.hiddenAt=Date.now()}allowHandoff(){this.graceUntil=Date.now()+3e5}onShown(){let t=this.hiddenAt;if(this.hiddenAt=null,t===null||!this.enabled||!this.state.unlocked)return;let n=Date.now();Qn(n-t,n,this.graceUntil)&&(this.newCode=null,this.entered="",this.set({unlocked:!1,flow:null,resetting:!1,digits:0,message:null}))}submit(t,n){t==="CREATE"?jn(n)?this.reject({kind:"tooSimple"}):(this.newCode=n,this.entered="",this.set({flow:"CONFIRM",digits:0,message:null})):t==="CONFIRM"?n===this.newCode?this.saveNewCode(n):(this.newCode=null,this.reject({kind:"mismatch"},"CREATE")):this.verify(t,n)}async verify(t,n){let r=this.config.verifier;if(!r)return;let s=this.config.failedAttempts;if(this.set({checking:!0}),await nr(n,r).catch(()=>!1))this.saveConfig({...this.config,failedAttempts:0,pausedUntilMs:0}),this.entered="",this.set({checking:!1,digits:0,message:null}),this.passed(t);else{let l=s+1,u=Wn(l);this.saveConfig({...this.config,failedAttempts:l,pausedUntilMs:u>0?Date.now()+u:this.config.pausedUntilMs});let _=Gn(l);this.reject(_>=1&&_<=2?{kind:"wrongLeft",attempts:_}:{kind:"wrong"})}}passed(t){t==="UNLOCK"?this.set({unlocked:!0,flow:null}):t==="VERIFY_TO_CHANGE"?this.set({flow:"CREATE"}):t==="VERIFY_TO_DISABLE"&&(this.saveConfig({verifier:null,failedAttempts:0,pausedUntilMs:0}),this.set({flow:null,unlocked:!0}))}async saveNewCode(t){this.set({checking:!0});let n=await tr(t);this.saveConfig({verifier:n,failedAttempts:0,pausedUntilMs:0}),this.newCode=null,this.entered="",this.set({checking:!1,digits:0,flow:null,resetting:!1,unlocked:!0,message:null})}reject(t,n=null){this.set({checking:!0,rejecting:!0,message:t,rejections:this.state.rejections+1}),setTimeout(()=>{this.entered="",this.set({checking:!1,rejecting:!1,digits:0,flow:n??this.state.flow})},fo)}};function Ce(e){let[,t]=S(0);return x(()=>e.subscribe(()=>t(n=>n+1)),[e]),e}function xr({lock:e}){Ce(e);let t=e.step,n=e.state,[r,s]=S(Date.now()),[o,l]=S(!1),[u,_]=S(n.rejections),d=Vt.has(t)?e.config.pausedUntilMs:0;x(()=>{if(d<=Date.now())return;let $=setInterval(()=>s(Date.now()),250);return()=>clearInterval($)},[d]),x(()=>_(n.rejections),[n.rejections]),x(()=>{let $=v=>{/^[0-9]$/.test(v.key)?e.onDigit(v.key):v.key==="Backspace"?e.onDelete():v.key==="Escape"&&t!=="UNLOCK"&&e.cancelFlow()};return window.addEventListener("keydown",$),()=>window.removeEventListener("keydown",$)},[e,t]);let a=Math.max(0,d-r),h=a===0,p=null;a>0?p=i("app_lock_paused",ot(a)):n.message&&(p={wrong:()=>i("app_lock_wrong"),wrongLeft:()=>i("app_lock_wrong_left",n.message.attempts),mismatch:()=>i("app_lock_mismatch"),tooSimple:()=>i("app_lock_too_simple")}[n.message.kind]());let m=window.innerHeight<720?{key:62,rowGap:10,colGap:22,badge:64,headerGap:18}:{key:74,rowGap:14,colGap:26,badge:88,headerGap:30},b=t==="UNLOCK"?i("app_name"):t==="CREATE"?i("app_lock_create_title"):t==="CONFIRM"?i("app_lock_confirm_title"):i("app_lock_verify_title"),g=t==="UNLOCK"?i("app_lock_unlock_hint"):t==="CREATE"?i("app_lock_create_hint",4):t==="CONFIRM"?i("app_lock_confirm_hint"):i("app_lock_verify_hint");return c`<div class="lock" style=${`--key:${m.key}px;--row-gap:${m.rowGap}px;--col-gap:${m.colGap}px;--badge:${m.badge}px`}>
        <div class="lock__wash"></div>
        <div class="lock__column">
            <div class="lock__topbar">
                ${t!=="UNLOCK"&&c`<${L} icon="close" label=${i("cancel")} onClick=${()=>e.cancelFlow()} />`}
            </div>
            <div style="flex:0.6"></div>
            ${t==="UNLOCK"?c`<div class="lock__badge"><img src="img/app/logo.png" alt="" /></div>`:c`<div class="lock__badge lock__badge--round">
                      <${E} name=${Vt.has(t)?"lock":"password"} size=${Math.round(m.badge*.46)} />
                  </div>`}
            <h1 class="lock__title">${b}</h1>
            <p class="lock__hint">${g}</p>
            <div style=${`height:${m.headerGap}px`}></div>
            <div
                key=${u}
                class=${`dots ${n.rejections>0&&n.rejecting?"dots--shake":""}`}
                role="status"
                aria-label=${i("app_lock_digits_entered",n.digits,4)}
            >
                ${Array.from({length:4},($,v)=>{let k=n.rejecting?"dot dot--rejecting":v<n.digits?"dot dot--filled":"dot";return c`<span key=${v} class=${k}></span>`})}
            </div>
            <p class="lock__message" aria-live="polite">${p??""}</p>
            <div class="spacer"></div>
            <div class="pad">
                ${["1","2","3","4","5","6","7","8","9"].map($=>c`<button type="button" key=${$} class="pad__key" disabled=${!h} onClick=${()=>e.onDigit($)}>${Y($)}</button>`)}
                <span></span>
                <button type="button" class="pad__key" disabled=${!h} onClick=${()=>e.onDigit("0")}>${Y("0")}</button>
                ${n.digits>0&&!n.rejecting?c`<button type="button" class="pad__key pad__key--icon" aria-label=${i("app_lock_delete")} onClick=${()=>e.onDelete()}>
                          <${E} name="backspace" size=${Math.round(m.key*.36)} />
                      </button>`:c`<span></span>`}
            </div>
            <div class="lock__forgot">
                ${t==="UNLOCK"&&c`<${w} variant="text" onClick=${()=>l(!0)}>${i("app_lock_forgot")}<//>`}
            </div>
        </div>
        ${o&&c`<${V}
            title=${i("app_lock_reset_title")}
            onDismiss=${()=>l(!1)}
            actions=${c`<${w} variant="text" onClick=${()=>l(!1)}>${i("cancel")}<//>
                <${w}
                    variant="danger"
                    onClick=${()=>{rt(),location.reload()}}
                >
                    ${i("lock_web_reset_action")}
                <//>`}
        >
            <p style="margin:0">${i("lock_web_reset_desc")}</p>
        <//>`}
    </div>`}function Mr({lock:e,onClick:t}){return Ce(e),c`<button
        type="button"
        onClick=${t}
        style="display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border-radius:16px;background:var(--primary-soft);text-align:start"
    >
        <${E} name="lock" color="var(--primary)" />
        <span style="flex:1">
            <span style="display:block;font-weight:700;color:var(--ink)">${i("app_lock_title")}</span>
            <span class="t-body-small muted">${e.enabled?i("app_lock_status_on"):i("app_lock_status_off")}</span>
        </span>
        <${E} name="keyboard_arrow_right" color="var(--muted)" />
    </button>`}function Tr({lock:e,onDismiss:t}){Ce(e);let n=Jn();return c`<${V}
        title=${i("app_lock_title")}
        icon="lock"
        onDismiss=${t}
        actions=${c`<${w} variant="text" onClick=${t}>${i("app_lock_close")}<//>`}
    >
        <div style="display:flex;align-items:center;gap:12px;padding:8px 0">
            <span style=${`flex:1;font-weight:600;color:${n?"var(--ink)":"var(--faint)"}`}>${i("app_lock_switch")}</span>
            <${We}
                checked=${e.enabled}
                disabled=${!n}
                label=${i("app_lock_switch")}
                onChange=${r=>r?e.startEnable():e.startDisable()}
            />
        </div>
        ${e.enabled&&c`<${w} variant="text" icon="password" style="align-self:flex-start" onClick=${()=>e.startChange()}>${i("app_lock_change")}<//>`}
        <p class="t-body-small muted" style="margin:4px 0 0">
            ${n?`${i("app_lock_note",ot(3e4))} ${i("app_lock_handoff_note",ot(3e5))}`:i("lock_needs_https")}
        </p>
    <//>`}var ho=10,Me=28,Te=50,Lr=9,K=3.3,xe=.8,mo=.09,$o=.76,go=[63,6,91,79,102,109,125,7,127,111],Q=K+xe,at=Me-K,Dr=Te-K,fe=Te/2,vo=[[Q,K,Me-Q,K],[at,Q,at,fe-xe],[at,fe+xe,at,Te-Q],[Q,Dr,Me-Q,Dr],[K,fe+xe,K,Te-Q],[K,Q,K,fe-xe],[Q,fe,Me-Q,fe]];function yo([e,t,n,r],s){let[o,l]=t===r?[K,0]:[0,K];return`M${[[e,t],[e+o-l,t+l-o],[n-o-l,r-l-o],[n,r],[n-o+l,r-l+o],[e+o+l,t+l+o]].map(([d,a])=>{let h=a-Te/2;return`${(s+d-mo*h).toFixed(2)} ${h.toFixed(2)}`}).join("L")}Z`}function bo(e,t){let n=String(e).padStart(t>=100?3:2),r=Me+Lr,s={lit:"",unlit:""};return[...n].forEach((o,l)=>{let u=o===" "?0:go[Number(o)],_=(Lr-r*n.length)/2+r*l;vo.forEach((d,a)=>{s[u>>a&1?"lit":"unlit"]+=yo(d,_)})}),s}function Le({seconds:e,totalSeconds:t,label:n=i("control_remaining",e)}){let{lit:r,unlit:s}=Se(()=>bo(e,t),[e,t]),o=t>=100?`scale(${$o})`:void 0,l=100*(1-(e-1)/t);return c`<div class=${`countdown ${e<=ho?"countdown--low":""}`} role="timer" aria-label=${n}>
        <svg viewBox="-60 -60 120 120" aria-hidden="true">
            <circle class="countdown__track" r="53" />
            <circle class="countdown__ring" r="53" pathLength="100" stroke-dasharray="100" stroke-dashoffset=${l} transform="rotate(-90)" />
            <path class="countdown__unlit" d=${s} transform=${o} />
            <path class="countdown__lit" d=${r} transform=${o} />
        </svg>
    </div>`}function De(e,t,n){let r=Math.min(e+t-n,t);return r>0?{seconds:Math.ceil(r/1e3),totalSeconds:t/1e3}:null}function Or(e,t,n=location.href){return new URL(`./?timer=REL${e}-${t}`,n).href}function Nr(e,t=Date.now()){let n=new URL(e),r=/^REL([12])-(ON|OFF)$/.exec(n.searchParams.get("timer")??"");if(!r)return null;let s=Number(n.searchParams.get("at")),o=s>0&&s<=t?s:t;return n.searchParams.set("at",String(o)),{channel:Number(r[1]),on:r[2]==="ON",sinceMs:o,href:n.href}}function Ir({timer:e}){let t=J(e.sinceMs),n=De(e.sinceMs,H,t),r=e.channel===1?i("relay_1"):i("relay_2");return c`<main class="timer-page">
        <h1 class="t-headline">${e.on?i("shortcut_default_on",r):i("shortcut_default_off",r)}</h1>
        ${n&&c`<div class="timer-page__face"><${Le} ...${n} /></div>`}
        <p role="status">${n?i("timer_page_waiting"):i("timer_page_over")}</p>
    </main>`}function Ur({settings:e,lock:t,onDismiss:n,onSave:r,onRestartSetup:s,onOpenLock:o}){let[l,u]=S(e.devicePhoneNumber),[_,d]=S(D(e.securityPin,!0)??""),[a,h]=S(!1),p=a&&z(l)===null,f=a&&_!==""&&D(_)===null,m=()=>{r(l,_).ok?n():h(!0)};return c`<${V}
        title=${i("settings_title")}
        onDismiss=${n}
        actions=${c`<${w} variant="text" onClick=${n}>${i("cancel")}<//>
            <${w} onClick=${m}>${i("save")}<//>`}
    >
        <${N}
            label=${i("controller_phone")}
            placeholder=${i("phone_number_hint")}
            value=${l}
            onInput=${u}
            ltr
            inputMode="tel"
            error=${p?i("setup_phone_error"):null}
        />
        ${e.appRole===M.ADMIN&&c`<${N}
            label=${i("security_pin")}
            placeholder=${i("pin_hint")}
            value=${_}
            onInput=${b=>{let g=D(b,!0);g!==null&&d(g)}}
            type="password"
            inputMode="numeric"
            ltr
            error=${f?i("pin_hint"):null}
        />`}
        <${Mr} lock=${t} onClick=${o} />
        <${w}
            variant="text"
            className="btn--block"
            onClick=${()=>{n(),s()}}
        >
            ${i("settings_restart_setup")}
        <//>
    <//>`}function zr({currentCustomName:e,defaultName:t,onDismiss:n,onSave:r}){let[s,o]=S(e.trim()?e:t);return c`<${V}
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
    <//>`}function Hr({onDismiss:e}){let t=[["ic_tile_message","help_iphone_title","help_iphone_desc"],["ic_tile_swipe","help_swipe_title","help_swipe_desc"],["ic_tile_pulse","help_pulse_title","help_pulse_desc"],["ic_tile_question","help_state_title","help_state_desc"],["ic_tile_message","help_reply_title","help_reply_desc"],["ic_tile_home","help_shortcut_title","help_shortcut_desc"]];return c`<div class="page" role="dialog" aria-modal="true" aria-label=${i("help_title")}>
        <div class="page__inner">
            <div class="page__header">
                <${L} icon="arrow_back" label=${i("help_back")} onClick=${e} />
                <h1 class="t-headline" style="font-weight:700;margin:0">${i("help_title")}</h1>
            </div>
            ${t.map(([n,r,s])=>c`<section class="help-card" key=${r}>
                    <${W} name=${n} size=${42} />
                    <div>
                        <div class="help-card__title">${i(r)}</div>
                        <p class="help-card__text">${i(s)}</p>
                    </div>
                </section>`)}
        </div>
    </div>`}function Fr({relayId:e,relayName:t,controllerNumber:n,store:r,onDismiss:s}){let o=i("shortcut_default_on",t),l=i("shortcut_default_off",t),[u,_]=S("ON"),[d,a]=S(o),[h,p]=S(!1),f=u==="ON",m=`CMD REL${Ct(e)} ${f?"ON":"OFF"}`,b=d.trim()||(f?o:l),g=v=>{_(v),h||a(v==="ON"?o:l)},$=async v=>{r.emit({text:await Qe(v)?i("copied"):i("copy_failed")})};return c`<${zn} onDismiss=${s} label=${i("add_to_home")}>
        <h2 class="t-title-large" style="margin:0">${i("add_to_home")}</h2>
        <div class="preview-row">
            <div class="preview-row__icon" style=${`background:${f?"var(--on-soft)":"var(--off-soft)"};color:${f?"var(--on-deep)":"var(--off)"}`}>
                <${E} name=${f?"power_settings_new":"power_settings_new_off"} />
            </div>
            <div style="flex:1;min-width:0">
                <div style="font-weight:700">${b}</div>
                <div class="t-body-small muted ltr" style="text-align:right">${m}</div>
            </div>
        </div>
        <div class="t-label-large muted">${i("shortcut_which")}</div>
        <${Pr} selected=${f} title=${i("action_on")} description=${i("shortcut_on_desc")} onClick=${()=>g("ON")} />
        <${Pr} selected=${!f} title=${i("action_off")} description=${i("shortcut_off_desc")} onClick=${()=>g("OFF")} />
        <${N}
            label=${i("shortcut_name")}
            value=${d}
            onInput=${v=>{a(v),p(!0)}}
        />
        <div class="t-title-medium">${i("shortcut_ios_title")}</div>
        <ol class="steps">
            <li>${i("shortcut_ios_step1")}</li>
            <li>${i("shortcut_ios_step2")}</li>
            <li>
                ${i("shortcut_ios_step3","\0","").split(/(\u0000|\u0001)/).map(v=>v==="\0"?c`<span class="code">${m}</span>`:v===""?c`<span class="code">${n||"—"}</span>`:v)}
            </li>
            <li>${i("shortcut_ios_step4")}</li>
            <li>
                ${i("shortcut_ios_step_timer")}
                <${w} variant="tonal" icon="content_copy" onClick=${()=>$(Or(Ct(e),u))}>${i("copy_timer_url")}<//>
            </li>
            <li>${i("shortcut_ios_step5",b)}</li>
        </ol>
        <p class="t-body-small muted" style="margin:0">${i("shortcut_ios_note")}</p>
        <div class="button-row">
            <${w} variant="tonal" icon="content_copy" onClick=${()=>$(m)}>${i("copy_command")}<//>
            <${w} variant="tonal" icon="content_copy" onClick=${()=>$(n)} disabled=${!n}>${i("copy_number")}<//>
        </div>
        <div class="button-row">
            <a class="btn btn--filled" href="shortcuts://create-shortcut" style="flex:1;text-decoration:none">
                <${E} name="open_in_new" size=${18} />${i("open_shortcuts")}
            </a>
            <${w} variant="outlined" onClick=${s}>${i("cancel")}<//>
        </div>
    <//>`}function Pr({selected:e,title:t,description:n,onClick:r}){return c`<button type="button" class=${`option ${e?"option--selected":""}`} onClick=${r} aria-pressed=${e}>
        <${Un} checked=${e} />
        <span>
            <span style="display:block;font-weight:600">${t}</span>
            <span class="t-body-small muted">${n}</span>
        </span>
    </button>`}function qr({clipboardText:e,isRepeated:t,onDismiss:n,onSubmit:r}){let[s,o]=S(""),[l,u]=S(null),[_,d]=S(null),a=(h=s)=>{r(h)==="invalid"?u(i("paste_invalid")):n()};return x(()=>{let h=!0;return e?.then(p=>{!h||!p||!p.trim()||(o(p),t(p)?d(i("paste_repeated")):a(p))}),()=>{h=!1}},[e]),c`<${V}
        title=${i("paste_title")}
        onDismiss=${n}
        actions=${c`<${w} variant="text" onClick=${n}>${i("cancel")}<//>
            <${w} onClick=${()=>a()} disabled=${!s.trim()}>${i("paste_submit")}<//>`}
    >
        <p style="margin:0">${i("paste_desc")}</p>
        ${_&&c`<p class="notice" role="status">${_}</p>`}
        <${N}
            value=${s}
            onInput=${h=>{o(h),u(null),d(null)}}
            placeholder=${i("paste_placeholder")}
            multiline
            ltr
            error=${l}
        />
    <//>`}var So=6e4,ko=12e4,Vr=2e3;function lt(e,t){return e.isPending?e.pendingUntilMs!=null?t<e.pendingUntilMs:e.pendingSinceMs===null||t-e.pendingSinceMs<H:!1}function wo(e,t){return e.pending!==null&&(e.pendingSinceMs===null||t-e.pendingSinceMs<H)}function Oe(e,t){return wo(e.deviceInfo,t)||we.some(n=>lt(e.relayStates[n],t))||Br(e.handoff,t)!==null}function he(e){return e==="RELAY_1"?i("relay_1"):i("relay_2")}function Eo(e,t){return e===R.PULSE&&t>0?{kind:"pulse",seconds:t}:e===R.LATCH?{kind:"latch"}:{kind:"unknown"}}function Bt(e,t){return i("control_remaining",Math.max(0,Math.ceil((e-t)/1e3)))}function Br(e,t){return!e||e.settled||e.dismissed?null:De(e.atMs,H,t)}function Ao(e,t){let n=e?.atMs;return n===void 0||t<n||t>=n+Vr?null:{success:e.success===!0}}function Yr({state:e}){let t=me(e),n=Br(e.handoff,t);if(n)return c`<div class="control-indicator"><${Le} ...${n} /></div>`;let r=Ao(e.controlFeedback,t);if(!r)return null;let{success:s}=r;return c`<div class="control-indicator" role="status">
        <span class=${`control-indicator__result ${s?"control-indicator__result--ok":""}`}>
            <${E} name=${s?"check":"close"} size=${56} />
        </span>
        <span class="sr-only">${s?i("control_confirmed"):i("control_failed")}</span>
    </div>`}function me({controlFeedback:e,handoff:t}){let n=e?.atMs;return J(n!==void 0&&Date.now()<n+Vr?n:t?.atMs)}function Kr({state:e,actions:t}){let{settings:n,relayStates:r,matcher:s}=e,o=me(e),[l,u]=S(null),[_,d]=S(null),a=Oe(e,o),h=!n.devicePhoneNumber.trim();return c`<main class="screen screen--control">
        ${h&&c`<button type="button" class="warning-card" onClick=${t.openSettings}>
            <${E} name="info" />
            <span>${i("phone_not_configured")}</span>
        </button>`}
        ${we.map(p=>{let f=r[p],m=lt(f,o),g=s.pendingRelay(p)?.expectation.kind==="actuation";return c`<${Ro}
                key=${p}
                name=${_e(n,p,he(p))}
                relay=${f}
                keptStatus=${ir(n,p,o)}
                mode=${xt(n,p)}
                pulseSeconds=${or(n,p)}
                now=${o}
                otherAwaiting=${a&&!m}
                controlsEnabled=${!a&&!h}
                waiting=${m&&!g?Bt(f.pendingUntilMs??o+H,o):null}
                manualReply=${g}
                onTurnOn=${()=>t.turnOn(p)}
                onTurnOff=${()=>t.turnOff(p)}
                onCheckStatus=${()=>t.checkStatus(p)}
                onRename=${()=>d(p)}
                onPin=${()=>u(p)}
            />`})}
        ${l&&c`<${Fr}
            relayId=${l}
            relayName=${_e(n,l,he(l))}
            controllerNumber=${n.devicePhoneNumber}
            store=${t.store}
            onDismiss=${()=>u(null)}
        />`}
        ${_&&c`<${zr}
            currentCustomName=${_==="RELAY_1"?n.relay1CustomName:n.relay2CustomName}
            defaultName=${he(_)}
            onDismiss=${()=>d(null)}
            onSave=${p=>t.renameRelay(_,p)}
        />`}
    </main>`}function Ro({name:e,relay:t,keptStatus:n,mode:r,pulseSeconds:s,now:o,otherAwaiting:l,controlsEnabled:u,waiting:_,manualReply:d,onTurnOn:a,onTurnOff:h,onCheckStatus:p,onRename:f,onPin:m}){let b=Eo(r,s),g=b.kind==="pulse"?"ic_tile_pulse":b.kind==="latch"?"ic_tile_latch":"ic_tile_relay",$=b.kind==="pulse",v=b.kind==="pulse"?i("mode_chip_pulse",b.seconds):b.kind==="latch"?i("mode_chip_latch"):i("mode_chip_unknown");return c`<section class="card relay-card">
        <div class="relay-card__header">
            <${W} name=${g} size=${46} />
            <button type="button" class="relay-card__name" onClick=${f} aria-label=${`${i("rename_relay")}: ${e}`}>
                <span class="relay-card__name-text">${e}</span>
                <span class=${`mode-chip ${$?"mode-chip--pulse":""}`}>
                    ${$&&c`<${E} name="bolt" size=${13} />`}
                    ${v}
                </span>
            </button>
            <button type="button" class="pin-button" onClick=${m} aria-label=${i("add_to_home")} title=${i("add_to_home")}>
                <${E} name="push_pin" size=${19} />
            </button>
        </div>
        <${Kn}
            onLabel=${i("action_on")}
            offLabel=${i("action_off")}
            a11yLabel=${i("swipe_a11y",e)}
            enabled=${u}
            pendingSide=${null}
            showCenterSpinner=${_!==null}
            onTurnOn=${a}
            onTurnOff=${h}
        />
        ${u&&c`<p class="swipe-hint">${i("swipe_hint")}</p>`}
        <${Co}
            relay=${t}
            keptStatus=${n}
            now=${o}
            waiting=${_}
            manualReply=${d}
            otherAwaiting=${l}
            checkEnabled=${u}
            onCheckStatus=${p}
        />
    </section>`}function Co({relay:e,keptStatus:t,now:n,waiting:r,manualReply:s,otherAwaiting:o,checkEnabled:l,onCheckStatus:u}){let _=e.lastReplyAtMs,d=e.lastErrorAtMs,a=_!==null&&n-_<So?{isActive:e.isActive,atMs:_}:t;if(s)return c`<${ae}
            background="var(--surface-muted)"
            color="var(--muted)"
            icon="sms"
            text=${i("handoff_reply_unrecorded")}
            onCheck=${l?u:null}
        />`;if(r)return c`<${ae}
            background="var(--warn-soft)"
            color="var(--warn-deep)"
            leading=${c`<${G} size=${14} stroke=${2} color="var(--warn-deep)" />`}
            text=${r}
        />`;if(o)return c`<${ae} background="var(--surface-muted)" color="var(--muted)" icon="schedule" text=${i("fb_wait_other")} />`;if(e.isPending)return c`<${ae}
            background="var(--surface-muted)"
            color="var(--off)"
            icon="error_outline"
            text=${i("fb_no_reply")}
            onCheck=${l?u:null}
        />`;if(e.lastReplyError!==null&&d!==null&&n-d<ko)return c`<${ae}
            background="var(--danger-soft)"
            color="var(--danger-deep)"
            icon="error_outline"
            text=${i("fb_rejected",e.lastReplyError)}
            onCheck=${l?u:null}
        />`;if(a){let h=Er(a.atMs,n)?i(a.isActive?"fb_confirmed_on":"fb_confirmed_off",Ht(a.atMs)):i(a.isActive?"fb_kept_on":"fb_kept_off",wr(a.atMs));return c`<${ae}
            background="var(--on-soft)"
            color="var(--on-deep)"
            icon="check_circle"
            text=${h}
            onCheck=${l?u:null}
        />`}return c`<${ae}
        background="var(--surface-muted)"
        color="var(--muted)"
        icon="help_outline"
        text=${i("fb_unknown")}
        onCheck=${l?u:null}
    />`}function ae({background:e,color:t,text:n,icon:r,leading:s,onCheck:o}){return c`<div class="feedback" style=${`background:${e};color:${t}`}>
        ${s??(r&&c`<${E} name=${r} size=${16} />`)}
        <span class="feedback__text">${n}</span>
        ${o&&c`<button type="button" class="feedback__check" onClick=${o}>
            <${E} name="refresh" size=${15} />
            ${i("fb_check")}
        </button>`}
    </div>`}function Gr({state:e,actions:t}){let n=me(e),{deviceInfo:r,settings:s,relayStates:o,sequence:l}=e,u=Oe(e,n),[_,d]=S(!1),a=_e(s,"RELAY_1",he("RELAY_1")),h=_e(s,"RELAY_2",he("RELAY_2")),p=zo(r.clock,r.clockAtMs),f=s.operator,m=f!==null&&Ee[f]?.balanceSupported===!0;return c`<main class="screen screen--device">
        <section class="card">
            <${Yt}
                icon="ic_tile_chip"
                title=${i("dev_health_title")}
                subtitle=${qt(r.statusAtMs,n)}
                waiting=${ut(r,n,"STATUS")}
                enabled=${!u}
                onRefresh=${t.refreshStatus}
            />
            <${Ne} icon="ic_tile_storage" label=${i("dev_storage")}>
                ${r.storage===null?c`<${dt} />`:r.storage==="READY"?c`<${ct} text=${i("dev_ready")} color="var(--on)" background="var(--on-soft)" icon="check" />`:c`<${ct} text=${r.storage} color="var(--warn-deep)" background="var(--warn-soft)" icon="warning_amber" />`}
            <//>
            <div class="row-divider"></div>
            <${Ne} icon="ic_tile_relay" label=${a}><${Wr} on=${r.statusRelay1On} /><//>
            <div class="row-divider"></div>
            <${Ne} icon="ic_tile_relay" label=${h}><${Wr} on=${r.statusRelay2On} /><//>
            <${Ie} info=${r} query="STATUS" now=${n} />
        </section>

        <section class="card">
            <div class="card-header" style="padding-bottom:4px">
                <${W} name="ic_tile_modes" size=${40} />
                <div class="card-header__text">
                    <div class="card-title">${i("dev_modes_title")}</div>
                    <div class="card-subtitle">${i("dev_modes_note")}</div>
                </div>
            </div>
            <${jr}
                relayId="RELAY_1"
                name=${a}
                currentMode=${s.relay1Mode}
                currentPulseSeconds=${s.relay1PulseSeconds}
                relay=${o.RELAY_1}
                now=${n}
                busy=${u}
                actions=${t}
            />
            <div class="row-divider"></div>
            <${jr}
                relayId="RELAY_2"
                name=${h}
                currentMode=${s.relay2Mode}
                currentPulseSeconds=${s.relay2PulseSeconds}
                relay=${o.RELAY_2}
                now=${n}
                busy=${u}
                actions=${t}
            />
        </section>

        <section class="card">
            <${Yt}
                icon="ic_tile_network"
                title=${i("dev_network_title")}
                subtitle=${qt(r.networkAtMs,n)}
                waiting=${ut(r,n,"NETWORK")}
                enabled=${!u}
                onRefresh=${t.refreshNetwork}
            />
            <div style="display:flex;align-items:center;gap:10px;padding-top:6px">
                <${To} filled=${Do(r.rssi)} />
                <div style="flex:1;display:flex;align-items:center;min-width:0">
                    ${xo(r)}
                </div>
                <span class="ltr" style="font-weight:800;font-size:17px">
                    ${r.rssi!==null?`−${Math.abs(r.rssi)} dBm`:r.networkAtMs!==null?"NA":""}
                </span>
            </div>
            <${Ie} info=${r} query="NETWORK" now=${n} />
        </section>

        <section class="card">
            <${Yt}
                icon="ic_tile_clock"
                title=${i("dev_clock_title")}
                subtitle=${i("dev_clock_note")}
                waiting=${ut(r,n,"CLOCK","DATE")}
                enabled=${!u&&!l?.awaitingSecond}
                onRefresh=${t.refreshClock}
            />
            <${Ne} label=${i("dev_controller")}>
                ${(()=>{let b=Uo(r,n,i("dev_not_set"));return b===null?c`<${dt} />`:c`<span style="font-weight:700">${b}</span>`})()}
            <//>
            <div class="row-divider"></div>
            <${Ne} label=${i("dev_this_phone")}>
                <span style="font-weight:700">${`${Ft(n)}، ${st(n)}`}</span>
            <//>
            <div style="display:flex;align-items:center;padding-top:10px;gap:8px">
                ${p!==null&&(Math.abs(p)<=60?c`<${ct} text=${i("dev_in_sync")} color="var(--on)" background="var(--on-soft)" icon="check" />`:c`<${ct}
                          text=${i(p<0?"dev_behind":"dev_ahead",No(Math.abs(p)))}
                          color="var(--warn-deep)"
                          background="var(--warn-soft)"
                          icon="warning_amber"
                      />`)}
                <span class="spacer"></span>
                <${w} className="btn--square" icon="sync" onClick=${t.syncClock} disabled=${u||!!l?.awaitingSecond}>
                    ${i("dev_sync")}
                <//>
            </div>
            <${Ie} info=${r} query="CLOCK" now=${n} />
            <${Ie} info=${r} query="DATE" now=${n} />
        </section>

        <section class="card">
            <div class="card-header" style="padding-bottom:0">
                <${W} name="ic_tile_sim" size=${40} />
                <div class="card-header__text">
                    <div class="card-title">${i("dev_balance_title")}</div>
                    <div class="card-subtitle">${Rr(f)}</div>
                </div>
            </div>
            ${m?c`<p class="note muted">${i("balance_web_note")}</p>
                      <div class="button-row" style="margin-top:10px">
                          <${w} variant="tonal" className="btn--square" icon="sms" onClick=${t.armOtp} disabled=${u}>
                              ${i("balance_arm")}
                          <//>
                          <a
                              class="btn btn--outlined btn--square"
                              style="flex:1;text-decoration:none"
                              href=${Ee[f].website}
                              target="_blank"
                              rel="noopener noreferrer"
                          >
                              <${E} name="open_in_new" size=${18} />${i("balance_site")}
                          </a>
                      </div>`:c`<p class="note muted">${i("dev_balance_unsupported")}</p>`}
        </section>

        <section class="card">
            <div style="display:flex;align-items:center;gap:8px">
                <div style="flex:1">
                    <div class="card-title">${i("dev_reboot_title")}</div>
                    <div class="card-subtitle">${i("dev_reboot_desc")}</div>
                </div>
                ${ut(r,n,"REBOOT")?c`<${G} color="var(--danger)" />`:c`<${w} variant="danger-outlined" className="btn--square" icon="restart_alt" onClick=${()=>d(!0)} disabled=${u}>
                          ${i("dev_reboot")}
                      <//>`}
            </div>
            <${Ie} info=${r} query="REBOOT" now=${n} />
        </section>

        ${_&&c`<${Mo}
            storedPin=${s.securityPin}
            onDismiss=${()=>d(!1)}
            onReboot=${b=>{d(!1),t.reboot(b)}}
        />`}
    </main>`}function xo(e){let t=e.network?.toUpperCase()??null;if(t===null)return c`<${dt} />`;let n=t==="REGISTERED"?i("dev_net_registered"):t==="NOT_REGISTERED"?i("dev_net_not_registered"):i("dev_net_unknown"),r=Oo(e.rssi);return c`<span style="font-weight:700;font-size:17px">${n}</span>
        ${r&&c`<span class="muted" style="font-size:16px">${`، ${i(r)}`}</span>`}`}function Mo({storedPin:e,onDismiss:t,onReboot:n}){let[r,s]=S(D(e,!0)??""),o=D(r);return c`<${V}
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
            onInput=${l=>{let u=D(l,!0);u!==null&&s(u)}}
            type="password"
            inputMode="numeric"
            ltr
        />
    <//>`}function jr({relayId:e,name:t,currentMode:n,currentPulseSeconds:r,relay:s,now:o,busy:l,actions:u}){let _=r>=1&&r<=60?r:3,[d,a]=S(n??R.LATCH),[h,p]=S(_);x(()=>a(n??R.LATCH),[n]),x(()=>p(_),[r]);let f=s?lt(s,o):!1,m=n!==null&&d===n&&(d===R.LATCH||h===r),b=n===R.PULSE&&r>0?i("dev_mode_current_pulse",r):n===R.LATCH?i("dev_mode_current_latch"):i("dev_mode_current_unknown"),g=null,$=s?.lastReplyError,v=s?.lastErrorAtMs,k=s?.modeSavedAtMs;return f?g=c`<span class="t-body-small" style="color:var(--warn-deep)">${i("dev_waiting")}</span>`:$&&v!==null&&o-v<12e4?g=c`<span class="t-body-small" style="color:var(--danger)">${i("dev_reply_error",$)}</span>`:m&&k!==null&&k!==void 0&&o-k<6e4&&(g=c`<span class="t-body-small" style="color:var(--on)">${i("dev_mode_saved")}</span>`),c`<div class="mode-editor">
        <div style="display:flex;align-items:center;gap:8px">
            <${W} name="ic_tile_relay" size=${24} />
            <span style="flex:1;font-weight:700">${t}</span>
            <span class="t-body-small muted">${b}</span>
        </div>
        <div class="segmented" role="radiogroup">
            ${[[R.LATCH,"dev_mode_latch","toggle_on"],[R.PULSE,"dev_mode_pulse","bolt"]].map(([y,C,I])=>c`<button
                    type="button"
                    key=${y}
                    role="radio"
                    aria-checked=${d===y}
                    class=${`segmented__option ${d===y?"segmented__option--selected":""}`}
                    disabled=${l}
                    onClick=${()=>a(y)}
                >
                    <${E} name=${I} size=${18} />${i(C)}
                </button>`)}
        </div>
        ${d===R.PULSE&&c`<div class="stepper">
            <span class="muted" style="flex:1">${i("dev_duration")}</span>
            <${L} icon="remove" label=${i("dev_decrease")} disabled=${l||h<=1} onClick=${()=>p(Math.max(1,h-1))} />
            <span class="stepper__value">${i("pulse_seconds_short",h)}</span>
            <${L} icon="add" label=${i("dev_increase")} disabled=${l||h>=60} onClick=${()=>p(Math.min(60,h+1))} />
        </div>`}
        <div style="display:flex;align-items:center;gap:8px">
            ${g}
            <span class="spacer"></span>
            ${f?c`<${G} />`:c`<${w}
                      className="btn--square"
                      disabled=${l||m}
                      onClick=${()=>d===R.LATCH?u.configureLatch(e):u.configurePulse(e,h)}
                  >
                      ${i("dev_save_mode")}
                  <//>`}
        </div>
    </div>`}function Yt({icon:e,title:t,subtitle:n,waiting:r,enabled:s,onRefresh:o}){return c`<div class="card-header">
        <${W} name=${e} size=${40} />
        <div class="card-header__text">
            <div class="card-title">${t}</div>
            <div class=${`card-subtitle ${r?"card-subtitle--waiting":""}`}>${r?i("dev_waiting"):n}</div>
        </div>
        ${r?c`<span style="padding:13px"><${G} /></span>`:c`<${L} icon="refresh" label=${i("dev_check")} disabled=${!s} onClick=${o} />`}
    </div>`}function Ne({label:e,icon:t,children:n}){return c`<div class="value-row">
        ${t&&c`<${W} name=${t} size=${24} />`}
        <span class="value-row__label">${e}</span>
        ${n}
    </div>`}function dt(){return c`<span class="dash">—</span>`}function Wr({on:e}){return e==null?c`<${dt} />`:e?c`<span style="color:var(--on);font-weight:800">${i("dev_on")}</span>`:c`<span style="font-weight:800">${i("dev_off")}</span>`}function ct({text:e,color:t,background:n,icon:r}){return c`<span class="status-chip" style=${`color:${t};background:${n}`}>
        <${E} name=${r} size=${14} />${e}
    </span>`}function To({filled:e}){return c`<span class="signal-bars" aria-hidden="true">
        ${[6,9,12,15,18].map((t,n)=>c`<span key=${n} class=${n<e?"on":""} style=${`height:${t}px`}></span>`)}
    </span>`}function Ie({info:e,query:t,now:n}){if(Lo(e,t,n))return c`<p class="error-line">${i("dev_no_reply")}</p>`;let r=e.lastErrorAtMs;return e.lastErrorQuery===t&&e.lastError!==null&&r!==null&&n-r<12e4?c`<p class="error-line">${i("dev_reply_error",e.lastError)}</p>`:null}function ut(e,t,...n){let r=e.pendingSinceMs;return e.pending!==null&&n.includes(e.pending)&&(r===null||t-r<H)}function Lo(e,t,n){let r=e.pendingSinceMs;return e.pending===t&&r!==null&&n-r>=H}function Do(e){return e===null?0:e>=-60?5:e>=-70?4:e>=-85?3:e>=-100?2:1}function Oo(e){return e===null?null:e>=-60?"dev_signal_excellent":e>=-70?"dev_signal_good":e>=-85?"dev_signal_fair":"dev_signal_weak"}function No(e){return e<120?i("time_seconds",e):i("time_minutes",Math.floor(e/60))}function Qr(e){let t=/^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(e??"");if(!t)return null;let[n,r,s]=[Number(t[1]),Number(t[2]),Number(t[3]??0)];return n>23||r>59||s>59?null:n*3600+r*60+s}function Io(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e??"");if(!t)return null;let n=new Date(Number(t[1]),Number(t[2])-1,Number(t[3]),12);return n.getMonth()===Number(t[2])-1?n:null}function Po(e){let t=(e%86400+86400)%86400,n=r=>String(r).padStart(2,"0");return`${n(Math.floor(t/3600))}:${n(Math.floor(t%3600/60))}:${n(t%60)}`}function Uo(e,t,n){if(e.clock===null&&e.date===null)return null;let r=e.clock!=="NA"?Qr(e.clock):null,s=e.date!=="NA"?Io(e.date):null,o=e.clockAtMs!==null?Math.max(0,Math.floor((t-e.clockAtMs)/1e3)):0,l=null;e.clock!==null&&(r===null?l=e.clock==="NA"?n:Y(e.clock):l=Y(Po(r+o)));let u=null;if(e.date!==null)if(s===null)u=e.date==="NA"?n:Y(e.date);else if(r!==null){let _=Math.floor((r+o)/86400),d=new Date(s);d.setDate(d.getDate()+_),u=st(d)}else u=st(s);return[l,u].filter(_=>_!==null).join("، ")}function zo(e,t){if(e===null||e==="NA"||t===null||!/^\d+:\d+:\d+$/.test(e))return null;let n=Qr(e);if(n===null)return null;let r=new Date(t),s=r.getHours()*3600+r.getMinutes()*60+r.getSeconds(),o=n-s;return o>43200&&(o-=86400),o<-43200&&(o+=86400),o}function Zr({state:e,actions:t}){let[n,r]=S(""),[s,o]=S(""),l=Oe(e,me(e));return c`<main class="screen screen--padded">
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
                    disabled=${l}
                    onClick=${()=>{n.trim()&&t.addUser(n)&&r("")}}
                >
                    ${i("add_user")}
                <//>
                <${w} variant="outlined" icon="sync" disabled=${l} onClick=${t.listUsers}>${i("list_users")}<//>
            </div>
        </div>

        ${e.users.map(u=>c`<div class="user-row" key=${u.phone}>
                <div>
                    <div class="ltr" style="font-weight:700;text-align:right">${u.phone}</div>
                    <span class="suggestion-chip">${i(`role_${u.role}`)}</span>
                </div>
                <${L} icon="delete" label=${i("remove_user")} color="var(--danger)" disabled=${l} onClick=${()=>t.removeUser(u.phone)} />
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
                disabled=${l}
                onClick=${()=>{s.trim()&&t.setSecondAdmin(s)&&o("")}}
            >
                ${i("set_second_admin")}
            <//>
        </div>
    </main>`}function Kt(e){return{isSuccess:!1,commandId:null,errorCode:null,message:null,relayStates:[],usersList:[],rawText:"",isConfigResponse:!1,userStatus:null,secondAdminStatus:null,clockTime:null,deviceDate:null,networkStatus:null,rssi:null,firmwareVersion:null,rebootStatus:null,resetStatus:null,...e}}var Ho={FORMAT:"Invalid token count or command syntax",TARGET:"Unsupported target",ACTION:"Unsupported action",MODE:"Action conflicts with configured mode",PARAM:"Invalid parameter or range",BUSY:"Device currently cannot execute the request",STORAGE:"Configuration or access-list could not be committed",AUTH:"Unauthorized access",CAPACITY:"User storage capacity reached"};function Xr(e){return Ho[e.toUpperCase()]??e}var es="(PULSE(?:\\s+\\d+S?)?|PLS(?:\\s+\\d+S?)?|LCH|ON|OFF)",Fo=new RegExp(`(?:REL1|R1)=${es}`,"i"),qo=new RegExp(`(?:REL2|R2)=${es}`,"i");function ts(e){let t=e.trim(),n=t.toUpperCase(),r=n.startsWith("OK"),s=n.startsWith("ERR");if(!r&&!s)return Kt({isSuccess:!1,message:t,rawText:e});let o=null,l=t.indexOf("MSG=");if(l!==-1&&(o=t.slice(l+4).trim()),s){let $,v;if(n.startsWith("ERROR CODE=")){let k=t.indexOf("CODE=");$=(k===-1?t:t.slice(k+5)).split(/[ \n]/)[0].trim().toUpperCase(),v=o??Xr($)}else{let y=t.replace(/^ERR(OR)?\s*/i,"").trim().split(/\s+/);$=y.length>0&&y[0].trim()!==""?y[0].toUpperCase():"UNKNOWN";let C=Xr($),I=y.length>1?y.slice(1).join(" "):"";v=o??(I?`${C} (${I})`:C)}return Kt({isSuccess:!1,errorCode:$,message:v,rawText:e})}let u=null,_=t.indexOf("COMMAND=CMD-");if(_!==-1){let $=Number.parseInt(t.slice(_+12,_+15),10);u=Number.isNaN($)?null:$}let d=[],a={16:["RELAY_1",!0],17:["RELAY_1",!1],18:["RELAY_2",!0],19:["RELAY_2",!1]}[u];a&&d.push(F(a[0],{isActive:a[1]}));let h=/=(?:LCH|PLS)/i.test(t);for(let[$,v]of[["RELAY_1",Fo],["RELAY_2",qo]]){let k=v.exec(t);if(k){let y=Vo($,k[1].toUpperCase(),t);d=d.filter(C=>C.id!==$),d.push(y)}}let p=[],f=/USR=LIST/i.test(t);if(u===12||t.includes(" P=")||f){let $=t;if(f){let k=/USR=LIST/i.exec(t)[0];$=t.slice(t.indexOf(k)+k.length).trim()}let v=$.split(/[\s,]+/).filter(k=>k.trim()!=="");for(let k of v){let y=k.toUpperCase();if(k.includes(":")&&!y.startsWith("COMMAND")&&!y.startsWith("CLK")){let C=k.split(":");if(C.length===2&&C[0]!==""){let I=C[1].toUpperCase(),ge=I==="A1"||I==="ADMIN1"?"ADMIN1":I==="A2"||I==="ADMIN2"?"ADMIN2":"USER";p.push({phone:C[0],role:ge})}}else k.replace(/\D/g,"").length>=7&&p.push({phone:k,role:"USER"})}}let m=$=>{let v=$.exec(t);return v?v[1]:null},b=m(/USR=([A-Za-z0-9_]+)/i)?.toUpperCase()??null;b==="LIST"&&(b=null);let g=m(/RSSI=(-?\d+)/i);return Kt({isSuccess:!0,commandId:u,message:o,relayStates:d,usersList:p,rawText:e,isConfigResponse:h,userStatus:b,secondAdminStatus:m(/ADM2=([A-Za-z0-9_]+)/i)?.toUpperCase()??null,clockTime:m(/CLK=([0-9:]+)/i),deviceDate:m(/DAT=([0-9-]+)/i),networkStatus:m(/NET=([A-Za-z0-9_]+)/i)?.toUpperCase()??null,rssi:g===null?null:Number.parseInt(g,10),firmwareVersion:m(/FW=([A-Za-z0-9._-]+)/i),rebootStatus:m(/REB=([A-Za-z0-9_]+)/i)?.toUpperCase()??null,resetStatus:m(/RST=([A-Za-z0-9_]+)/i)?.toUpperCase()??null})}function Vo(e,t,n){if(t.startsWith("ON")){let r=/MODE=PULSE/i.test(n);return F(e,{isActive:!0,mode:r?R.PULSE:R.LATCH})}return t.startsWith("OFF")?F(e,{isActive:!1}):t.startsWith("PULSE")?F(e,{isActive:!0,mode:R.PULSE,pulseSeconds:Jr(t)}):t.startsWith("PLS")?F(e,{isActive:!1,mode:R.PULSE,pulseSeconds:Jr(t)}):t.startsWith("LCH")?F(e,{isActive:!1,mode:R.LATCH}):F(e,{isActive:!1})}function Jr(e){let t=/\d+/.exec(e);return t?Number.parseInt(t[0],10):5}var Bo=/^\s*OTP\s+(\d{4,8})\s*$/i;function jt(e){let t=Bo.exec(e);return t?t[1]:null}var _t="••••",ns="[ \\t\\n\\u000B\\u000C\\r]",Wt="[^ \\t\\n\\u000B\\u000C\\r]",Yo="[ \\t]",rs="(^|[^A-Za-z0-9_])",Ko="[A-Za-z_][A-Za-z0-9_]*=",jo=new RegExp(`${rs}(DEV${ns}+(?:REB|RST)${ns}+)${Wt}[^\\n\\r]*`,"gi"),Wo=new RegExp(`${rs}((?:PIN|NEW)=)${Wt}+(?:${Yo}+(?!${Ko})${Wt}+)*`,"gi");function $e(e){return e.replace(jo,(n,r,s)=>r+s+_t).replace(Wo,(n,r,s)=>r+s+_t)}var Go={AddUser:"fail_add_user",RemoveUser:"fail_remove_user",ListUsers:"fail_list_users",SetSecondAdmin:"fail_second_admin",DeviceReboot:"fail_reboot",ConfigureLatch:"fail_latch",ConfigurePulse:"fail_pulse"};function ss(e,t,n){if(t===null)return i("setup_phone_error");if(!n.devicePhoneNumber.trim())return i("web_controller_missing");let r=i(Go[t.type]??"web_send_failed");if(!(e instanceof ee)||e.kind!=="argument")return r;switch(t.type){case"AddUser":case"RemoveUser":return i("setup_phone_error");case"DeviceReboot":return i("pin_hint");case"SetSecondAdmin":try{return Dt(T.addUser(t.phone),n),i("pin_hint")}catch{return i("setup_phone_error")}default:return r}}function ft(e,t){try{return e(t)}catch{return null}}function Pe(e,t,n=Date.now()){let{settings:r,controlFeedback:s}=e.get(),o=r.devicePhoneNumber.trim();if(!t)return{ok:!1,error:ss(null,null,r)};if(s?.request?.manualReply)return{ok:!1,error:i("control_finish_previous")};let l=Nt(t),u=a=>(l?.kind==="actuation"&&e.update(h=>({...h,controlFeedback:{success:!1,atMs:n}})),{ok:!1,error:a});if(!o)return u(i("web_controller_missing"));let _;try{_=Dt(t,r)}catch(a){if(a instanceof ee)return u(ss(a,t,r));throw a}let d=$e(ur(t));return e.update(a=>{let h=a.matcher,p=h.track(t,n,{manualReply:l?.kind==="actuation"}),f=p?.expectation.kind==="device"&&a.sequence&&!a.sequence.awaitingSecond,{relayStates:m,deviceInfo:b}=a;if(p){let $=ne(p.expectation);$.length>0&&(m=Zo(m,$,p)),p.expectation.kind==="device"&&(b=_s(b,h.pendingDevice()))}let g={id:a.nextLogId,timestamp:p?.sinceMs??n,isOutgoing:!0,rawText:$e(_),summary:d,isSuccess:!0,phoneNumber:o,handedOff:!0};return{...a,controlFeedback:{request:p},sequence:f?null:a.sequence,relayStates:m,deviceInfo:b,logs:[g,...a.logs].slice(0,nt),nextLogId:a.nextLogId+1,handoff:{requestId:p?.id??null,expectationKey:l?te(l):null,logId:g.id,summary:d,number:o,body:_,atMs:n,settled:!1,rejection:null,dismissed:!1}}}),{ok:!0,number:o,body:_}}function Gt(e,t=Date.now()){cs(e,t,!0)}function as(e,t=Date.now()){cs(e,t,!1)}function ls(e){e.update(t=>{let n=t.handoff;if(!n||n.settled||n.dismissed||n.sentByUser)return t;let r=t.logs.map(s=>s.id===n.logId?{...s,sentByUser:!0}:s);return{...t,handoff:{...n,sentByUser:!0},logs:r}})}function cs(e,t,n){e.update(r=>{let s=r.handoff;if(!s||s.settled)return r;let o=r.matcher,{relayStates:l,deviceInfo:u}=r,_=s.requestId!==null?o.requestById(s.requestId):null;if(!n&&!_?.manualReply)return{...r,handoff:{...s,dismissed:!0}};if(_){o.expire(t),o.withdraw(_);let p=ne(_.expectation);p.length>0&&(l=Xo(l,p,f=>o.pendingRelay(f))),_.expectation.kind==="device"&&(u=_s(u,o.pendingDevice()))}let d=n?r.logs.map(p=>p.id===s.logId?{...p,isSuccess:!1,handedOff:!1}:p):r.logs,a=_?.manualReply||r.sequence?.awaitingSecond?r.sequence:null,h=_&&_===r.controlFeedback?.request?n?{success:!1,atMs:t}:null:r.controlFeedback;return{...r,relayStates:l,deviceInfo:u,logs:d,handoff:null,sequence:a,controlFeedback:h}})}function us(e,t,n=Date.now()){let r=String(t??"").replace(/\r\n?/g,`
`).trim();if(!r||!hr(r))return{kind:"invalid"};let s=e.get().settings.devicePhoneNumber;if(jt(r)!==null)return e.update(_=>({..._,logs:[os(_,`OTP ${_t}`,"Operator login code forwarded",!0,s,n),..._.logs].slice(0,nt),nextLogId:_.nextLogId+1})),{kind:"otp"};let o=ts(r),l=[],u=null;e.update(_=>{let d=_.matcher;d.expire(n,tt);let a=d.onReply(r,!1),h=ti(_.deviceInfo,r,o,n,a,d),p=Jo(_.relayStates,o,a,n,k=>d.isAwaiting(k)),f=_.settings;for(let k of ei(o,a))f=ni(f,k.id,k.mode,k.pulseSeconds);if(!o.isConfigResponse)for(let k of o.relayStates)f=ri(f,k.id,k.isActive,n);let m=o.usersList.length>0?o.usersList:_.users,b=os(_,r,Qo(o),o.isSuccess,s,n),g=_.handoff;g&&!g.settled&&a.answered.some(k=>k.id===g.requestId)&&(g={...g,settled:!0,rejection:a.rejection,body:void 0});let{controlFeedback:$}=_;$?.request&&a.answered.includes($.request)&&($={success:o.isSuccess&&a.rejection===null,atMs:n});let v=_.sequence;if(v&&!v.awaitingSecond&&a.releasesDevice&&!d.isAwaitingDevice()){let k=h.lastErrorAtMs!==null&&h.lastErrorAtMs>=v.stepStartedAtMs,y=ps(v.kind);v.step===1?k?(l.push({text:i("sequence_first_failed_error",y.first,y.second)}),v=null):v={...v,awaitingSecond:!0}:(k?l.push({text:i("sequence_second_failed_error",y.second)}):v.kind==="sync"&&l.push({text:i("sequence_clock_done")}),v=null)}return u={kind:"reply",settled:a.settled.length>0,rejection:a.rejection,isSuccess:o.isSuccess,errorCode:o.errorCode},{..._,settings:f,deviceInfo:h,relayStates:p,users:m,handoff:g,controlFeedback:$,sequence:v,logs:[b,..._.logs].slice(0,nt),nextLogId:_.nextLogId+1}});for(let _ of l)e.emit(_);return u}function ds(e,t){let n=String(t??"").replace(/\r\n?/g,`
`).trim();if(!n||jt(n)!==null)return!1;let r=ht(e).find(s=>!s.isOutgoing);return r!==void 0&&r.rawText===$e(n)}function os(e,t,n,r,s,o){return{id:e.nextLogId,timestamp:o,isOutgoing:!1,rawText:$e(t),summary:$e(n),isSuccess:r,phoneNumber:s}}function Qo(e){let t=[];if(e.clockTime!==null&&t.push(`CLK=${e.clockTime}`),e.deviceDate!==null&&t.push(`DAT=${e.deviceDate}`),e.networkStatus!==null||e.rssi!==null){let n=e.networkStatus??"",r=e.rssi!==null?`RSSI=${e.rssi}`:"";t.push(`ANT: ${n} ${r}`.trim())}return e.firmwareVersion!==null&&t.push(`FW=${e.firmwareVersion}`),e.rebootStatus!==null&&t.push(`REB=${e.rebootStatus}`),e.resetStatus!==null&&t.push(`RST=${e.resetStatus}`),e.userStatus!==null&&t.push(`USR=${e.userStatus}`),e.secondAdminStatus!==null&&t.push(`ADM2=${e.secondAdminStatus}`),e.isSuccess&&e.relayStates.length>0?`Confirmed: ${e.isConfigResponse?e.relayStates.map(r=>`${r.id}=${r.mode===R.PULSE?`PLS ${r.pulseSeconds}S`:"LCH"}`).join(", "):e.relayStates.map(r=>{let s=r.mode===R.PULSE?` (Pulse ${r.pulseSeconds}s)`:"";return`${r.id}: ${r.isActive?"ON":"OFF"}${s}`}).join(", ")}`:e.isSuccess&&t.length>0?`Confirmed: ${t.join(" ")}`:e.isSuccess&&e.usersList.length>0?`Confirmed: ${e.usersList.length} users`:e.isSuccess&&e.message!==null?`Confirmed: ${e.message}`:e.isSuccess?"Command Succeeded":e.errorCode!==null?`Error: ${e.errorCode} - ${e.message??""}`:"Incoming Response"}function pt(e){return{isPending:!!e,pendingSinceMs:e?.sinceMs??null,pendingUntilMs:e?pe(e):null}}function Zo(e,t,n){let r={...e};for(let s of t){let o=r[s]??F(s);r[s]={...o,...pt(n),lastReplyError:null,lastErrorAtMs:null}}return r}function Xo(e,t,n){let r={...e};for(let s of t)r[s]&&(r[s]={...r[s],...pt(n(s))});return r}function _s(e,t){return{...e,pending:t?.query??null,pendingSinceMs:t?.sinceMs??null}}function Jo(e,t,n,r,s=()=>!1){let o={...e};for(let l of t.relayStates){let u=o[l.id];t.isConfigResponse&&u?o[l.id]={...u,mode:l.mode,pulseSeconds:l.pulseSeconds}:o[l.id]={...l,isPending:u?.isPending??!1,pendingSinceMs:u?.pendingSinceMs??null,pendingUntilMs:u?.pendingUntilMs??null,lastReplyAtMs:r,lastReplyError:null,lastErrorAtMs:null,modeSavedAtMs:u?.modeSavedAtMs??null}}if(n.rejection===null){for(let l of n.settled)if(l.kind==="mode")for(let u of ne(l))o[u]&&(o[u]={...o[u],modeSavedAtMs:r})}for(let l of n.releasedRelays){let u=o[l];!u||s(l)||(o[l]=n.rejection!==null?{...u,...pt(null),lastReplyError:n.rejection,lastErrorAtMs:r}:{...u,...pt(null)})}return o}function ei(e,t){let n=new Set;if(t.rejection===null){for(let r of t.settled)if(r.kind==="actuation"&&r.action==="ON")for(let s of ne(r))n.add(s)}return e.relayStates.filter(r=>e.isConfigResponse||r.mode===R.PULSE||r.isActive&&n.has(r.id))}function ti(e,t,n,r,s,o){let l=/STORE=([A-Za-z_]+)/i.exec(t),u=l?l[1].toUpperCase():null,_=e,d=e.pending;u!==null&&(_={..._,storage:u,statusRelay1On:n.relayStates.find(h=>h.id==="RELAY_1")?.isActive??_.statusRelay1On,statusRelay2On:n.relayStates.find(h=>h.id==="RELAY_2")?.isActive??_.statusRelay2On,statusAtMs:r}),n.networkStatus!==null||n.rssi!==null?_={..._,network:n.networkStatus,rssi:n.rssi,networkAtMs:r}:d==="NETWORK"&&n.isSuccess&&/RSSI=NA/i.test(t)&&(_={..._,rssi:null,networkAtMs:r});let a=s.releasesDevice&&e.pendingSinceMs!==null?e.pendingSinceMs:r;return(n.clockTime!==null||n.isSuccess&&/CLK=NA/i.test(t))&&(_={..._,clock:n.clockTime??"NA",clockAtMs:d==="CLOCK"?a:r}),(n.deviceDate!==null||n.isSuccess&&/DAT=NA/i.test(t))&&(_={..._,date:n.deviceDate??"NA",dateAtMs:d==="DATE"?a:r}),d!==null&&s.releasesDevice&&!o.isAwaitingDevice()&&(s.rejection!==null&&(_={..._,lastError:`ERR ${s.rejection}`,lastErrorQuery:d,lastErrorAtMs:r}),_={..._,pending:null,pendingSinceMs:null}),_}function ni(e,t,n,r){return t==="RELAY_1"?{...e,relay1Mode:n,relay1PulseSeconds:r}:{...e,relay2Mode:n,relay2PulseSeconds:r}}function ri(e,t,n,r){return t==="RELAY_1"?{...e,relay1Active:n,relay1StatusAtMs:r}:{...e,relay2Active:n,relay2StatusAtMs:r}}function ps(e){return e==="sync"?{first:i("step_set_clock"),second:i("step_set_date")}:{first:i("step_clock"),second:i("step_date")}}function fs(e){return ps(e.kind).second}function Qt(e,t,n=Date.now()){if(!e.get().settings.devicePhoneNumber.trim())return{ok:!1,error:i("web_first_set_number")};let r=new Date(n),s=t==="sync"?T.setDeviceClock(r.getHours(),r.getMinutes(),r.getSeconds()):T.queryDeviceClock(),o=Pe(e,s,n);return o.ok&&e.update(l=>({...l,sequence:{kind:t,step:1,stepStartedAtMs:n,awaitingSecond:!1}})),o}function hs(e,t=Date.now()){let n=e.get().sequence;if(!n?.awaitingSecond)return{ok:!1,error:i("web_send_failed")};let r=new Date(t),s=n.kind==="sync"?T.setDeviceDate(r.getFullYear(),r.getMonth()+1,r.getDate()):T.queryDeviceDate(),o=Pe(e,s,t);return o.ok&&e.update(l=>({...l,sequence:{...n,step:2,stepStartedAtMs:t,awaitingSecond:!1}})),o}function ms(e){e.update(t=>t.sequence?{...t,sequence:null}:t)}function is(e){return z(e)??String(e??"").trim()}function $s(e,t){e.update(n=>is(n.settings.devicePhoneNumber)!==is(t.devicePhoneNumber)?{...n,registration:null,settings:{...t,relay1Mode:null,relay1PulseSeconds:0,relay2Mode:null,relay2PulseSeconds:0,relay1Active:null,relay1StatusAtMs:null,relay2Active:null,relay2StatusAtMs:null},matcher:new re,relayStates:Ze(),deviceInfo:Xe(),users:[],handoff:null,controlFeedback:null,sequence:null}:{...n,settings:t,registration:null})}var Zt="OK REG=ACCEPTED",Xt=12e4;function gs(e,t,n,r,s=Date.now()){let o=e.get();if(o.settings.setupCompleted||o.registration||!oe.includes(n))return{ok:!1,error:i("web_send_failed")};let l=z(t),u=D(r);if(l===null)return{ok:!1,error:i("setup_phone_error")};if(u===null)return{ok:!1,error:i("pin_hint")};let _=cr(u);return e.update(d=>({...d,registration:{number:l,operator:n,atMs:s}})),{ok:!0,number:l,body:_}}function Jt(e,t){e.update(n=>n.registration===t?{...n,registration:null}:n)}function en(e,t=Date.now()){return t<e.atMs||t-e.atMs>=Xt}function vs(e,t,{reply:n,sourceChecked:r,pin:s},o=Date.now()){if(!t||t!==e.get().registration||en(t,o))return{ok:!1,error:i("reg_expired")};if(r!==!0)return{ok:!1,error:i("reg_check_source")};if(n!==Zt)return{ok:!1,error:/^ERR(?: |$)/.test(n)?i("reg_error"):i("reg_unmatched")};let l=D(s);return l===null?{ok:!1,error:i("pin_hint")}:tn(e,M.ADMIN,t.number,t.operator,l)}function tn(e,t,n,r,s){let o=z(n),l=t!==M.ADMIN||!s.trim()?"":D(s);if(o===null||l===null)return{ok:!1,error:o===null?i("setup_phone_error"):i("pin_hint")};let u=e.get().settings;return $s(e,{...u,setupCompleted:!0,appRole:t,devicePhoneNumber:o,operator:t===M.ADMIN?r:u.operator,securityPin:t===M.ADMIN?l:u.securityPin}),e.update(_=>({..._,tab:"control"})),{ok:!0}}function ys(e){e.update(t=>({...t,settings:{...t.settings,setupCompleted:!1}}))}function bs(e,t,n){let r=e.get().settings,s=z(t),o=r.securityPin;return r.appRole===M.ADMIN&&(o=n.trim()===""?"":D(n)),s===null||o===null?{ok:!1,error:s===null?i("setup_phone_error"):i("pin_hint")}:($s(e,{...r,devicePhoneNumber:s,securityPin:o}),e.emit({text:i("settings_saved")}),{ok:!0})}function Ss(e,t,n){let r=t==="RELAY_1"?"relay1CustomName":"relay2CustomName";e.update(s=>({...s,settings:{...s.settings,[r]:n.trim()}})),e.emit({text:i("relay_name_saved")})}function ht(e){let t=e.settings.devicePhoneNumber.trim();return t?e.logs.filter(n=>lr(n.phoneNumber,t)):e.logs}function ks(e){return e.tab==="history"||e.historySeenAtMs===null?0:ht(e).filter(t=>!t.isOutgoing&&t.timestamp>e.historySeenAtMs).length}function ws(e,t=Date.now()){e.update(n=>({...n,historySeenAtMs:t}))}function Es(e){e.update(t=>({...t,logs:[]})),e.emit({text:i("history_cleared")})}function As(e,t){e.update(n=>n.tab===t?n:{...n,tab:t})}var oi=new Map([["DEV CLK STATUS","history_read_clock"],["DEV DAT STATUS","history_read_date"],["DEV ANT STATUS","history_network"],["DEV STATUS","history_device_status"],["DEV REB","dev_reboot_title"],["DEV OTP","history_otp"],["SET USR ADD","add_user"],["SET USR DEL","history_remove_user"],["SET USR LIST","list_users"],["SET ADM2","set_second_admin"]]),ii=new Map([["CMD ON","history_relay_on"],["CMD OFF","history_relay_off"],["CMD STATUS","history_relay_status"],["SET PLS","history_relay_pulse"],["SET LCH","history_relay_latch"]]);function ai(e){let t=e.trim().toUpperCase().replace(/\s+/g," "),n=/^(CMD|SET) REL([12X]) (ON|OFF|STATUS|LCH|PLS)(?: (\d+)S)?$/.exec(t);if(n){let[,s,o,l,u]=n,_=ii.get(`${s} ${l}`);if(_&&l==="PLS"==(u!==void 0)){let d=i(o==="X"?"history_both_relays":`relay_${o}`);return i(_,d,u)}}if(/^DEV CLK \d{2} \d{2} \d{2}$/.test(t))return i("step_set_clock");if(/^DEV DAT \d{2} \d{2} \d{2}$/.test(t))return i("step_set_date");let r=t.replace(/^(SET (?:USR (?:ADD|DEL)|ADM2)) \+?\d+$/,"$1");return i(oi.get(r)??"history_command")}function Rs({state:e,actions:t}){let n=ht(e);return c`<main class="screen screen--padded" style="gap:12px">
        <div class="history-header">
            <h2 class="section-title">${i("history_title")}</h2>
            <div style="display:flex">
                <${L} icon="content_paste" label=${i("history_add_reply")} onClick=${t.pasteReply} />
                ${n.length>0&&c`<${L} icon="delete" label=${i("clear_history")} color="var(--danger)" onClick=${t.clearHistory} />`}
            </div>
        </div>
        ${n.length===0?c`<div class="empty">${i("no_history")}</div>`:c`<div class="history-list">${n.map(r=>c`<${li} key=${r.id} log=${r} />`)}</div>`}
    </main>`}function li({log:e}){let t=e.isOutgoing?e.isSuccess?{text:ai(e.summary),color:"var(--primary)"}:{text:i("chip_not_sent"),color:"var(--danger)"}:e.isSuccess?{text:i("history_success"),color:"var(--on)"}:{text:i("history_error"),color:"var(--danger)"};return c`<article class=${`log-card ${e.isOutgoing?"":"log-card--incoming"}`}>
        <div class="log-card__head">
            <span class="log-card__kind">
                <${E}
                    name=${e.isOutgoing?"send":"call_received"}
                    size=${16}
                    color=${e.isOutgoing?"var(--primary)":"var(--on)"}
                />
                ${e.isOutgoing?i("outgoing_sms"):i("incoming_sms")}
            </span>
            <span class="log-card__time">${Ar(e.timestamp)}</span>
        </div>
        <pre class="log-card__raw" dir="ltr">${e.rawText}</pre>
        <div class="log-card__foot">
            <span class="suggestion-chip" style=${`color:${t.color}`}>${t.text}</span>
        </div>
    </article>`}function xs({initial:e,pending:t,onFinish:n,onRegister:r,onConfirm:s,onCancel:o}){let[l,u]=S(t?2:1),_=e.setupCompleted||e.operator!==null?e.appRole:M.USER,[d,a]=S(t?M.ADMIN:_),[h,p]=S(t?.number??e.devicePhoneNumber),[f,m]=S(t?.operator??e.operator??"MCI"),[b,g]=S(D(e.securityPin,!0)??""),[$,v]=S(t?"":null),[k,y]=S(!1),C=d===M.ADMIN&&$!==null;if(t)return c`<${di}
            pending=${t}
            chosenPin=${$}
            onConfirm=${s}
            onCancel=${()=>{v(""),y(!1),o()}}
        />`;let I=j=>{v(j?"":null),y(!1)},ge=j=>{let P=D(j,!0);P!==null&&g(P)},mt=()=>{let j=z(h),P="";if(C?P=D($):d===M.ADMIN&&b!==""&&(P=D(b)),j===null||P===null){y(!0);return}C?r(j,f,P):n(d,j,f,P)},$t=()=>{I(!1),u(1)};return c`<div class="setup">
        <div class="step-progress" aria-hidden="true">
            <span class="on"></span>
            <span class=${l>=2?"on":""}></span>
        </div>
        <div class="setup__content">
            ${l===1?c`<${ci} role=${d} onRoleChange=${a} />`:c`<${ui}
                      role=${d}
                      phone=${h}
                      onPhoneChange=${p}
                      operator=${f}
                      onOperatorChange=${m}
                      registering=${C}
                      onModeChange=${I}
                      pin=${C?$:b}
                      onPinChange=${C?v:ge}
                      showErrors=${k}
                  />`}
        </div>
        <div class="setup__footer">
            ${l===1?c`<${w} className="btn--large btn--block" onClick=${()=>u(2)}>${i("setup_next")}<//>`:c`<${w} className="btn--large" style="flex:1" onClick=${mt}>
                          ${C?i("handoff_open_messages"):i("setup_finish")}
                      <//>
                      <${w} variant="text" style="min-height:56px;color:var(--muted)" onClick=${$t}>${i("setup_back")}<//>`}
        </div>
    </div>`}function ci({role:e,onRoleChange:t}){return c`
        ${ke()&&!Ge()&&c`<div class="install-hint">
            <${E} name="ios_share" />
            <div>
                <div style="font-weight:700;color:var(--ink)">${i("install_title")}</div>
                ${i("install_desc")}
            </div>
        </div>`}
        <h1 class="t-headline" style="margin:0">${i("setup_role_short_title")}</h1>
        <div style="display:flex;gap:14px;margin-top:8px">
            <${Cs} selected=${e===M.USER} icon="ic_role_user" label=${i("setup_role_user")} onClick=${()=>t(M.USER)} />
            <${Cs} selected=${e===M.ADMIN} icon="ic_role_admin" label=${i("setup_role_admin")} onClick=${()=>t(M.ADMIN)} />
        </div>
    `}function Cs({selected:e,icon:t,label:n,onClick:r}){return c`<button type="button" class=${`choice-card role-card ${e?"choice-card--selected":""}`} onClick=${r} aria-pressed=${e}>
        <img src=${`img/tiles/${t}.svg`} width="96" height="96" alt="" />
        <span class="role-card__label">${n}</span>
        ${e&&c`<${Ms} style="top:12px;inset-inline-start:12px" />`}
    </button>`}function Ms({style:e}){return c`<span class="check-badge" style=${e}><${E} name="check" size=${17} /></span>`}function ui({role:e,phone:t,onPhoneChange:n,operator:r,onOperatorChange:s,registering:o,onModeChange:l,pin:u,onPinChange:_,showErrors:d}){let a=d&&z(t)===null,h=d&&(o||u!=="")&&D(u)===null,p=Ee[r].balanceSupported;return c`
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
            error=${a?i("setup_phone_error"):null}
        />
        ${e===M.ADMIN&&c`
            <div class="t-label-large muted" style="font-weight:700">${i("setup_operator_label")}</div>
            <div class="operator-grid">
                ${oe.map(f=>c`<button
                        type="button"
                        key=${f}
                        class=${`choice-card operator-card ${f===r?"choice-card--selected":""}`}
                        onClick=${()=>s(f)}
                        aria-pressed=${f===r}
                    >
                        <img class="operator-card__logo" src=${`img/operators/${f.toLowerCase()}.png`} alt=${i(`operator_${f}`)} />
                        <span class="operator-card__name">${i(`operator_${f}`)}</span>
                        ${f===r&&c`<${Ms} style="bottom:8px;inset-inline-start:8px" />`}
                    </button>`)}
            </div>
            <p class="t-body-small" style=${`margin:0;color:${p?"var(--muted)":"var(--warn-deep)"}`}>
                ${p?i("balance_web_note"):i("dev_balance_unsupported")}
            </p>
            <div class="value-row">
                <span class="t-title-medium spacer">${i("reg_opt_in")}</span>
                <${We} label=${i("reg_opt_in")} checked=${o} onChange=${l} />
            </div>
            ${o&&c`<p class="notice">${i("reg_explain")}</p>`}
            <${N}
                key=${o?"new":"existing"}
                label=${o?i("reg_new_pin"):i("setup_pin_label")}
                value=${u}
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
    `}function di({pending:e,chosenPin:t,onConfirm:n,onCancel:r}){let s=J(e.atMs),[o,l]=S(""),[u,_]=S(!1),[d,a]=S(""),[h,p]=S(null),f=en(e,s),m=De(e.atMs,Xt,s),b=()=>{let g=n({reply:o,sourceChecked:u,pin:t||d});g.ok||p(g.error)};return c`<div class="setup">
        <div class="setup__content">
            <h1 class="t-headline" style="margin:0">${i("reg_waiting")}</h1>
            ${f?c`<p class="notice" role="alert">${i("reg_expired")}</p>`:c`
                <div>${i("reg_instructions",e.number)}</div>
                <strong class="ltr">${Zt}</strong>
                ${m&&c`<div class="setup__countdown">
                    <${Le} ...${m} label=${i("reg_remaining",m.seconds)} />
                </div>`}
                <${N}
                    label=${i("paste_title")}
                    value=${o}
                    onInput=${g=>{l(g),_(!1),p(null)}}
                    multiline
                    ltr
                />
                ${!t&&c`
                    <p class="notice">${i("reg_reenter")}</p>
                    <${N}
                        label=${i("reg_sent_pin")}
                        value=${d}
                        onInput=${g=>{a(g),p(null)}}
                        type="password"
                        inputMode="numeric"
                        ltr
                    />
                `}
                <div class="t-body-medium muted">${i("reg_verify")}</div>
                <label class="value-row t-body-medium">
                    <input type="checkbox" checked=${u} disabled=${!o}
                        onChange=${g=>_(g.currentTarget.checked)} />
                    ${i("reg_check_source")}
                </label>
                ${h&&c`<p class="notice" role="alert">${h}</p>`}
                <div class="t-body-small muted">${i("reg_cancel_note")}</div>
            `}
        </div>
        <div class="setup__footer">
            ${!f&&c`<${w} className="btn--large" style="flex:1" onClick=${b} disabled=${!o||!u}>
                ${i("reg_confirm")}
            <//>`}
            <${w} variant="text" onClick=${r}>${f?i("setup_back"):i("cancel")}<//>
        </div>
    </div>`}var Ts=[{id:"control",label:"nav_control",icon:"power_settings_new"},{id:"device",label:"nav_device",icon:"developer_board"},{id:"admin",label:"nav_admin",icon:"people_alt"},{id:"history",label:"nav_history",icon:"receipt_long"}];function _i(e){let[t,n]=S(e.get());return x(()=>e.subscribe(n),[e]),t}function Ls({store:e,lock:t}){let n=_i(e);Ce(t);let[r,s]=S(null);x(()=>{let p=()=>document.visibilityState==="hidden"?t.onHidden():t.onShown();return document.addEventListener("visibilitychange",p),()=>document.removeEventListener("visibilitychange",p)},[t]);let o=Se(()=>mi(e,s,t),[e,t]);if(t.step)return c`<${xr} lock=${t} />`;if(!n.settings.setupCompleted)return c`<${xs}
                initial=${n.settings}
                pending=${n.registration}
                onRegister=${o.registerAdmin}
                onCancel=${()=>Jt(e,n.registration)}
                onConfirm=${p=>{let f=vs(e,n.registration,p);return f.ok&&s({kind:"registered"}),f}}
                onFinish=${o.finishSetup}
            />
            <${Et} store=${e} low />`;let u=n.settings.appRole===M.ADMIN,_=u?Ts.find(p=>p.id===n.tab):null,d=_?.id??"control",a=d==="control"?i("app_name"):i(_.label),h=nn(n.handoff)||!!n.sequence?.awaitingSecond;return c`<div class=${`app ${u?"":"app--user"} ${h?"app--handoff":""}`}>
        <header class="topbar">
            <h1 class="topbar__title">${a}</h1>
            <${L} icon="help_outline" label=${i("help_title")} onClick=${()=>s({kind:"help"})} />
            <${L} icon="settings" label=${i("settings_title")} onClick=${()=>s({kind:"settings"})} />
        </header>

        ${d==="control"&&ke()&&!Ge()&&!n.installHintDismissed&&c`<div style="max-width:560px;width:100%;margin:0 auto;padding:0 14px">
            <div class="install-hint">
                <${E} name="ios_share" />
                <div style="flex:1">
                    <div style="font-weight:700;color:var(--ink)">${i("install_title")}</div>
                    ${i("install_desc")}
                </div>
                <${L}
                    icon="close"
                    label=${i("dismiss")}
                    color="var(--muted)"
                    onClick=${()=>e.update(p=>({...p,installHintDismissed:!0}))}
                />
            </div>
        </div>`}

        ${d!=="history"&&c`<${Yr} state=${n} />`}
        ${d==="control"&&c`<${Kr} state=${n} actions=${o} />`}
        ${d==="device"&&c`<${Gr} state=${n} actions=${o} />`}
        ${d==="admin"&&c`<${Zr} state=${n} actions=${o} />`}
        ${d==="history"&&c`<${pi} store=${e} state=${n} actions=${o} />`}

        <${hi}
            handoff=${n.handoff}
            request=${nn(n.handoff)?n.matcher.requestById(n.handoff.requestId):null}
            sequence=${n.sequence}
            actions=${o}
        />
        ${u?c`<${fi} current=${d} unread=${ks({...n,tab:d})} onSelect=${p=>As(e,p)} />`:c`<footer class="company-footer" dir="ltr">
                <img src="img/app/logo.png" width="32" height="20" alt="" />
                <span>ParlaSazan</span>
            </footer>`}
        <${Et} store=${e} />

        ${r?.kind==="registered"&&c`<${V}
            title=${i("reg_opt_in")}
            onDismiss=${()=>s(null)}
            actions=${c`<${w} onClick=${()=>s(null)}>${i("dismiss")}<//>`}
        >${i("reg_success")}<//>`}
        ${r?.kind==="settings"&&c`<${Ur}
            settings=${n.settings}
            lock=${t}
            onDismiss=${()=>s(null)}
            onSave=${(p,f)=>{let m=bs(e,p,f);return m.ok||e.emit({text:m.error}),m}}
            onRestartSetup=${()=>ys(e)}
            onOpenLock=${()=>s({kind:"lock"})}
        />`}
        ${r?.kind==="lock"&&c`<${Tr} lock=${t} onDismiss=${()=>s(null)} />`}
        ${r?.kind==="help"&&c`<${Hr} onDismiss=${()=>s(null)} />`}
        ${r?.kind==="paste"&&c`<${qr}
            clipboardText=${r.clipboardText}
            isRepeated=${p=>ds(e.get(),p)}
            onDismiss=${()=>s(null)}
            onSubmit=${p=>o.submitReply(p)}
        />`}
    </div>`}function nn(e){return!!(e&&!e.settled&&!e.dismissed)}function pi({store:e,state:t,actions:n}){return x(()=>{ws(e)},[e,t.logs.length]),c`<${Rs} state=${t} actions=${n} />`}function fi({current:e,unread:t,onSelect:n}){return c`<nav class="tabbar" aria-label=${i("nav_label")}>
        <div class="tabbar__pill">
            ${Ts.map(r=>{let s=r.id===e,o=r.id==="history"?t:0;return c`<button
                    type="button"
                    key=${r.id}
                    aria-current=${s?"page":void 0}
                    class=${`tab ${s?"tab--selected":""}`}
                    onClick=${()=>n(r.id)}
                >
                    <span class="tab__icon">
                        <${E} name=${s?r.icon:`${r.icon}_outlined`} size=${27} />
                        ${o>0&&c`<span class="badge" aria-label=${i("unread_replies",o)}>${o>99?`${Y(99)}+`:Y(o)}</span>`}
                    </span>
                    <span class="tab__label">${i(r.label)}</span>
                </button>`})}
        </div>
    </nav>`}function hi({handoff:e,request:t,sequence:n,actions:r}){let s=J(e?.atMs);if(nn(e)){let o=t?pe(t):e.atMs+H,l=s>=o,u=t?.manualReply===!0,_=u?i(e.sentByUser?"handoff_reply_unrecorded":"handoff_ready"):l?i("handoff_timed_out"):Bt(o,s);return c`<div class="handoff" role="region" aria-label=${i("paste_title")}>
            <div class=${`handoff__card ${u||l?"handoff__card--idle":""}`}>
                <div class="handoff__row">
                    ${u&&e.body&&!e.sentByUser?c`<${L}
                            class="icon-button handoff__icon" icon="sms" size=${18} label=${i("handoff_open_messages")}
                            onClick=${()=>r.reopenMessages(e)}
                        />`:u||l?c`<${E} name=${u?"sms":"schedule"} size=${18} />`:c`<${G} size=${16} stroke=${2} color="var(--warn-deep)" />`}
                    <span class="handoff__title">${_}</span>
                    ${e.body?c`<button type="button" class="handoff__command ltr" onClick=${()=>r.copyCommand(e.body)} aria-label=${i("copy_command")}>
                              ${e.summary}<${E} name="content_copy" size=${14} />
                          </button>`:c`<span class="handoff__command ltr">${e.summary}</span>`}
                    ${u&&c`<${L}
                        class="icon-button handoff__icon" icon="close" size=${18} label=${i("handoff_end_tracking")} onClick=${r.dismissHandoff}
                    />`}
                </div>
                <p class="handoff__hint">${u&&e.sentByUser?i("handoff_sent_hint"):i("handoff_hint")}</p>
                <div class="handoff__actions">
                    <${w} icon="content_paste" onClick=${r.pasteReply}>${i("paste_reply")}<//>
                    ${u?!e.sentByUser&&c`
                            <${w} variant="text" onClick=${r.confirmSent}>${i("handoff_confirm_sent")}<//>
                            <${w} variant="text" onClick=${r.notSent}>${i("not_sent")}<//>
                        `:c`
                            ${!l&&e.body&&c`<${w} variant="text" onClick=${()=>r.reopenMessages(e)}>${i("handoff_open_messages")}<//>`}
                            <span class="spacer"></span>
                            ${l?c`<${w} variant="text" onClick=${r.dismissHandoff}>${i("dismiss")}<//>`:c`<${w} variant="text" style="color:var(--danger)" onClick=${r.notSent}>${i("not_sent")}<//>`}
                        `}
                </div>
            </div>
        </div>`}return n?.awaitingSecond?c`<div class="handoff" role="region" aria-label=${i("sequence_next_title")}>
            <div class="handoff__card handoff__card--next">
                <div class="handoff__row">
                    <${E} name="sms" size=${18} />
                    <span class="handoff__title">${i("sequence_next_title")}</span>
                </div>
                <p class="handoff__hint">${i("sequence_next_hint")}</p>
                <div class="handoff__actions">
                    <${w} icon="send" onClick=${r.continueClock}>
                        ${i("sequence_next",fs(n))}
                    <//>
                    <span class="spacer"></span>
                    <${w} variant="text" onClick=${r.cancelSequence}>${i("cancel")}<//>
                </div>
            </div>
        </div>`:null}function mi(e,t,n){let r=d=>d.ok?(n.allowHandoff(),Vn(qn(d.number,d.body)),!0):(e.emit({text:d.error}),!1),s=d=>r(Pe(e,d)),o=(d,a)=>{try{return r(d)}catch{return d.ok&&e.get().handoff===a&&Gt(e),e.emit({text:i("web_send_failed")}),!1}},l=d=>{let a=Pe(e,d);return o(a,e.get().handoff)},u=()=>e.get().settings.devicePhoneNumber.trim()?!0:(e.emit({text:i("web_first_set_number")}),!1);return{store:e,openSettings:()=>t({kind:"settings"}),registerAdmin(d,a,h){let p=gs(e,d,a,h);try{return r(p)}catch{return Jt(e,e.get().registration),e.emit({text:i("web_send_failed")}),!1}},finishSetup(d,a,h,p){let f=tn(e,d,a,h,p);if(!f.ok){e.emit({text:f.error});return}d===M.USER&&l(T.queryStatus("RELX"))},turnOn:d=>l(T.turnOn(de(d))),turnOff:d=>l(T.turnOff(de(d))),checkStatus:d=>l(T.queryStatus(de(d))),renameRelay:(d,a)=>Ss(e,d,a),refreshStatus:()=>u()&&s(T.queryDeviceStatus()),refreshNetwork:()=>u()&&s(T.queryAntennaStatus()),refreshClock:()=>r(Qt(e,"read")),syncClock:()=>r(Qt(e,"sync")),continueClock:()=>r(hs(e)),cancelSequence:()=>ms(e),configureLatch:d=>s(T.configureLatch(de(d))),configurePulse:(d,a)=>s(T.configurePulse(de(d),a)),reboot:d=>s(T.deviceReboot(d)),armOtp:()=>u()&&s(T.armOtp()),addUser:d=>s(ft(T.addUser,d)),removeUser:d=>s(ft(T.removeUser,d)),listUsers:()=>s(T.listUsers()),setSecondAdmin:d=>s(ft(T.setSecondAdmin,d)),clearHistory:()=>Es(e),confirmSent:()=>ls(e),notSent:()=>Gt(e),dismissHandoff:()=>as(e),reopenMessages(d){let a=e.get();if(d!==a.handoff||d.settled)return!1;let h={ok:!0,number:d.number,body:d.body};return a.controlFeedback?.request?.id===d.requestId?o(h,d):r(h)},copyCommand:async d=>e.emit({text:await Qe(d)?i("copied"):i("copy_failed")}),submitReply:d=>{let a=us(e,d);return a.kind==="invalid"?"invalid":(a.kind==="otp"?e.emit({text:i("paste_otp")}):a.rejection?e.emit({text:i("paste_rejected",`ERR ${a.rejection}`)}):a.settled?e.emit({text:i("paste_ok")}):e.emit({text:i("paste_unmatched")}),a.kind)},pasteReply:()=>t({kind:"paste",clipboardText:Bn()})}}function $i({store:e,lock:t}){let[n]=On();return n?c`<main class="crash" role="alert">
            <h1 class="t-headline">${i("crash_title")}</h1>
            <p>${i("crash_desc")}</p>
            <button type="button" class="btn btn--filled btn--block" onClick=${()=>location.reload()}>${i("crash_reload")}</button>
            <button
                type="button"
                class="btn btn--text btn--block"
                style="color:var(--danger)"
                onClick=${()=>{rt(),location.reload()}}
            >
                ${i("lock_web_reset_action")}
            </button>
        </main>`:c`<${Ls} store=${e} lock=${t} />`}var rn=Nr(location.href);if(rn)history.replaceState(null,"",rn.href),kt(c`<${Ir} timer=${rn} />`,document.getElementById("app"));else{let e=br(gr()),t=new it;kt(c`<${$i} store=${e} lock=${t} />`,document.getElementById("app"))}"serviceWorker"in navigator&&window.isSecureContext&&window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});navigator.storage?.persist?.().catch(()=>{});
