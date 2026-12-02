/* dc-lite: renders a Design Component template (holes, sc-for, sc-if, events, refs)
   into a live page and patches it on setState. Uses morphdom (MIT) for patching. */
(function (global) {
  'use strict';

  function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  }
  DCLogic.prototype.setState = function (patch) {
    if (typeof patch === 'function') patch = patch(this.state);
    this.state = Object.assign({}, this.state, patch);
    if (this.__mount) this.__mount.schedule();
  };
  global.DCLogic = DCLogic;

  var HOLE = /\{\{\s*([A-Za-z_$][\w$]*(?:\.[\w$]+)*)\s*\}\}/g;
  var ONLY_HOLE = /^\s*\{\{\s*([A-Za-z_$][\w$]*(?:\.[\w$]+)*)\s*\}\}\s*$/;
  var EVENTS = { onclick: 'click', onmouseenter: 'mouseenter', onmouseleave: 'mouseleave', onfocus: 'focus', onblur: 'blur',
    oninput: 'input', onchange: 'change', onkeydown: 'keydown', onpointerdown: 'pointerdown', onpointerup: 'pointerup', onscroll: 'scroll' };

  function lookup(scopes, path) {
    var parts = path.split('.');
    for (var i = scopes.length - 1; i >= 0; i--) {
      var s = scopes[i];
      if (s && Object.prototype.hasOwnProperty.call(s, parts[0])) {
        var v = s[parts[0]];
        for (var k = 1; k < parts.length; k++) { if (v == null) return undefined; v = v[parts[k]]; }
        return v;
      }
    }
    return undefined;
  }
  function str(v) { return v == null || v === false ? '' : String(v); }
  function interp(text, scopes) { return text.replace(HOLE, function (_, p) { return str(lookup(scopes, p)); }); }

  function build(tpl, scopes, ctx, out) {
    for (var n = tpl.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) { out.appendChild(document.createTextNode(interp(n.nodeValue, scopes))); continue; }
      if (n.nodeType !== 1) continue;
      var tag = n.tagName.toLowerCase();
      if (tag === 'sc-for') {
        var m = ONLY_HOLE.exec(n.getAttribute('list') || '');
        var list = m ? lookup(scopes, m[1]) : null;
        var as = n.getAttribute('as') || 'item';
        (list || []).forEach(function (item, idx) {
          var sc = {}; sc[as] = item; sc[as + 'Index'] = idx;
          build(n, scopes.concat([sc]), ctx, out);
        });
        continue;
      }
      if (tag === 'sc-if') {
        var mv = ONLY_HOLE.exec(n.getAttribute('value') || '');
        if (mv && lookup(scopes, mv[1])) build(n, scopes, ctx, out);
        continue;
      }
      var el = n.namespaceURI === 'http://www.w3.org/2000/svg' ? document.createElementNS(n.namespaceURI, n.tagName) : document.createElement(tag);
      for (var a = 0; a < n.attributes.length; a++) {
        var at = n.attributes[a], name = at.name, val = at.value, lname = name.toLowerCase();
        if (lname.indexOf('hint-') === 0) continue;
        var only = ONLY_HOLE.exec(val);
        if (EVENTS[lname]) {
          var fn = only ? lookup(scopes, only[1]) : null;
          if (typeof fn === 'function') { var id = ctx.handlers.length; ctx.handlers.push(fn); el.setAttribute('data-on-' + EVENTS[lname], id); }
          continue;
        }
        if (lname === 'ref') {
          var rf = only ? lookup(scopes, only[1]) : null;
          if (typeof rf === 'function') { var rid = ctx.refs.length; ctx.refs.push(rf); el.setAttribute('data-ref', rid); }
          continue;
        }
        el.setAttribute(name, interp(val, scopes));
      }
      build(n, scopes, ctx, el);
      out.appendChild(el);
    }
  }

  function mount(Component, props, host, templateEl) {
    var inst = new Component(props);
    var handlers = [], refs = [], first = true, queued = false;
    var listenersOn = new WeakMap();

    function bind(el) {
      var have = listenersOn.get(el) || {};
      for (var a = 0; a < el.attributes.length; a++) {
        var nm = el.attributes[a].name;
        if (nm.indexOf('data-on-') !== 0) continue;
        var type = nm.slice(8);
        if (have[type]) continue;
        have[type] = true;
        (function (type) {
          el.addEventListener(type, function (ev) {
            var id = el.getAttribute('data-on-' + type);
            var fn = id != null ? handlers[+id] : null;
            if (fn) fn.call(inst, ev);
          });
        })(type);
      }
      listenersOn.set(el, have);
    }

    function render() {
      queued = false;
      var vals = inst.renderVals();
      var ctx = { handlers: [], refs: [] };
      var frag = document.createElement('div');
      build(templateEl.content || templateEl, [vals], ctx, frag);
      handlers = ctx.handlers; refs = ctx.refs;
      if (first) {
        while (frag.firstChild) host.appendChild(frag.firstChild);
      } else {
        morphdom(host, frag, {
          childrenOnly: true,
          onBeforeElUpdated: function (from, to) {
            // keep live canvas pixels and focus; attributes still update
            // slots filled by home/figs.js keep their drawing
            if (from.getAttribute && from.getAttribute('data-fig') && from.getAttribute('data-fig') === to.getAttribute('data-fig')) return false;
            if (from.isEqualNode(to)) return false;
            return true;
          }
        });
      }
      var all = host.querySelectorAll('*');
      for (var i = 0; i < all.length; i++) {
        var el = all[i];
        if (el.hasAttribute('data-ref')) { var rf = refs[+el.getAttribute('data-ref')]; if (rf) rf.call(inst, el); }
        bind(el);
      }
      if (first) { first = false; if (inst.componentDidMount) inst.componentDidMount(); }
      else if (inst.componentDidUpdate) inst.componentDidUpdate();
    }
    inst.__mount = { schedule: function () { if (!queued) { queued = true; Promise.resolve().then(render); } } };
    render();
    return inst;
  }
  global.dcLiteMount = mount;
})(window);
