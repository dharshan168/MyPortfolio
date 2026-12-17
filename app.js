/* ==========================================================================
   app.js — AngularJS 1.8 application
   Structure:  1) module + helpers   2) directives   3) services
               4) MainCtrl (public site)   5) AdminCtrl (hidden dashboard)
   ========================================================================== */
(function () {
  'use strict';

  var CFG = window.PORTFOLIO_CONFIG;
  var app = angular.module('portfolioApp', []);

  /* ---- Feather-style inline SVG icon paths ------------------------------ */
  var ICONS = {
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'
  };

  /* ======================================================================
     DIRECTIVES
     ====================================================================== */

  /* <ic n="code"> — inline SVG icon (name may be interpolated) */
  app.directive('ic', function () {
    return {
      restrict: 'E',
      link: function (scope, el, attrs) {
        attrs.$observe('n', function (n) {
          el.html('<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>');
        });
      }
    };
  });

  /* reveal — fades/slides an element in when it enters the viewport */
  app.directive('reveal', function () {
    return {
      restrict: 'A',
      link: function (scope, el) {
        var node = el[0];
        node.classList.add('reveal');
        if (!('IntersectionObserver' in window)) { node.classList.add('in'); return; }
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { node.classList.add('in'); io.disconnect(); }
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        io.observe(node);
        scope.$on('$destroy', function () { io.disconnect(); });
      }
    };
  });

  /* file-input="ad.file" — binds a chosen File object to scope (ng-model can't) */
  app.directive('fileInput', ['$parse', function ($parse) {
    return {
      restrict: 'A',
      link: function (scope, el, attrs) {
        var setter = $parse(attrs.fileInput).assign;
        el.on('change', function () {
          scope.$apply(function () { setter(scope, el[0].files[0] || null); });
        });
        scope.$watch(attrs.fileInput, function (v) { if (!v) { el[0].value = ''; } });
      }
    };
  }]);

  /* ======================================================================
     SERVICES
     ====================================================================== */

  /* Toasts + confirm dialog are stored on $rootScope so every view can use them */
  app.factory('Notify', ['$rootScope', '$timeout', function ($rs, $timeout) {
    $rs.toastList = [];
    return {
      toast: function (text, type) {
        var t = { text: text, type: type || 'ok' };
        $rs.toastList.push(t);
        $timeout(function () { var i = $rs.toastList.indexOf(t); if (i > -1) $rs.toastList.splice(i, 1); }, 3500);
      }
    };
  }]);

  /* Supabase client (null when config.js still has placeholders) */
  app.factory('Supa', function () {
    var c = CFG.supabase, ok = c.url && c.url.indexOf('YOUR_') !== 0 && c.anonKey && c.anonKey.indexOf('YOUR_') !== 0;
    var client = null;
    if (ok && window.supabase) { client = window.supabase.createClient(c.url, c.anonKey); }
    return { client: client, ready: !!client, bucket: c.bucket, ttl: c.signedUrlSeconds || 3600 };
  });

  /* Certificates data layer — all Supabase calls live here */
  app.factory('CertService', ['Supa', function (Supa) {
    var sb = Supa.client;

    /* attach short-lived signed URLs (bucket is private) */
    function sign(rows) {
      var withFile = rows.filter(function (r) { return r.file_path; });
      if (!withFile.length) return Promise.resolve(rows);
      return sb.storage.from(Supa.bucket).createSignedUrls(withFile.map(function (r) { return r.file_path; }), Supa.ttl)
        .then(function (res) {
          var map = {};
          (res.data || []).forEach(function (d) { if (d.path) map[d.path] = d.signedUrl; });
          rows.forEach(function (r) { r.url = map[r.file_path] || ''; });
          return rows;
        });
    }

    return {
      /* public: RLS only returns published rows; admin: RLS returns everything */
      list: function (publishedOnly) {
        if (!sb) return Promise.resolve(CFG.sampleCertificates.slice());
        var q = sb.from('certificates').select('*').order('issue_date', { ascending: false });
        if (publishedOnly) q = q.eq('is_published', true);
        return q.then(function (r) { if (r.error) throw r.error; return sign(r.data || []); });
      },
      upload: function (file) {
        var ext = (file.name.split('.').pop() || 'bin').toLowerCase();
        var path = Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
        return sb.storage.from(Supa.bucket).upload(path, file, { contentType: file.type, upsert: false })
          .then(function (r) { if (r.error) throw r.error; return path; });
      },
      removeFile: function (path) { return path ? sb.storage.from(Supa.bucket).remove([path]) : Promise.resolve(); },
      insert: function (row) { return sb.from('certificates').insert(row).select().single().then(unwrap); },
      update: function (id, row) { return sb.from('certificates').update(row).eq('id', id).select().single().then(unwrap); },
      remove: function (id) { return sb.from('certificates').delete().eq('id', id).then(unwrap); }
    };
    function unwrap(r) { if (r.error) throw r.error; return r.data; }
  }]);

  /* Contact — swap the body of send() to move off mailto later:
       EmailJS  : emailjs.send(serviceId, templateId, data)
       Resend   : POST to your own proxy / Supabase Edge Function
       Edge Fn  : sb.functions.invoke('send-contact', { body: data })          */
  app.factory('ContactService', ['$window', function ($window) {
    return {
      send: function (data) {
        switch (CFG.contact.provider) {
          default: // 'mailto'
            var subject = encodeURIComponent('Portfolio enquiry from ' + data.name);
            var body = encodeURIComponent(data.message + '\n\n— ' + data.name + ' (' + data.email + ')');
            $window.location.href = 'mailto:' + CFG.contact.email + '?subject=' + subject + '&body=' + body;
            return Promise.resolve();
        }
      }
    };
  }]);

  /* ======================================================================
     MAIN CONTROLLER — public site + routing between site / admin
     ====================================================================== */
  app.controller('MainCtrl', ['$scope', '$window', '$rootScope', '$sce', '$interval', 'CertService', 'ContactService', 'Notify',
    function ($scope, $window, $rootScope, $sce, $interval, CertService, ContactService, Notify) {
      var vm = this;
      vm.cfg = CFG;
      vm.year = new Date().getFullYear();
      vm.sections = [
        { id: 'about', label: 'About' }, { id: 'education', label: 'Education' }, { id: 'skills', label: 'Skills' },
        { id: 'projects', label: 'Projects' }, { id: 'achievements', label: 'Achievements' },
        { id: 'certificates', label: 'Certificates' }, { id: 'contact', label: 'Contact' }
      ];
      vm.active = ''; vm.scrolled = false; vm.menuOpen = false;
      vm.msg = {}; vm.preview = null; vm.dialog = null;
      vm.q = ''; vm.cat = '';
      vm.certs = []; vm.certLoading = true; vm.certError = '';
      vm.toasts = $rootScope.toastList;

      /* ---- hidden admin route ---- */
      function checkRoute() { vm.isAdmin = $window.location.hash === CFG.adminRoute; }
      checkRoute();
      $window.addEventListener('hashchange', function () { $scope.$evalAsync(checkRoute); });

      /* ---- rotating role text ---- */
      var ri = 0; vm.role = CFG.profile.roles[0];
      $interval(function () { ri = (ri + 1) % CFG.profile.roles.length; vm.role = CFG.profile.roles[ri]; }, 2400);

      /* ---- scroll state + active section ---- */
      var ticking = false;
      function onScroll() {
        if (ticking) return; ticking = true;
        $window.requestAnimationFrame(function () {
          ticking = false;
          var y = $window.scrollY, cur = '';
          vm.sections.forEach(function (s) {
            var el = document.getElementById(s.id);
            if (el && el.getBoundingClientRect().top <= 140) cur = s.id;
          });
          $scope.$evalAsync(function () { vm.scrolled = y > 20; vm.active = cur; });
        });
      }
      $window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

      /* ---- certificates (published only) ---- */
      vm.loadCerts = function () {
        vm.certLoading = true; vm.certError = '';
        CertService.list(true).then(function (rows) { $scope.$evalAsync(function () { vm.certs = rows; vm.certLoading = false; }); })
          .catch(function () { $scope.$evalAsync(function () { vm.certLoading = false; vm.certError = 'Could not load certificates right now.'; }); });
      };
      vm.loadCerts();
      $rootScope.$on('certs:changed', vm.loadCerts);

      vm.categories = function () {
        var seen = {}; return vm.certs.map(function (c) { return c.category; }).filter(function (c) { return c && !seen[c] && (seen[c] = 1); });
      };
      vm.certFilter = function (c) {
        if (vm.cat && c.category !== vm.cat) return false;
        var q = (vm.q || '').toLowerCase().trim();
        return !q || [c.title, c.issuer, c.category, c.description].join(' ').toLowerCase().indexOf(q) > -1;
      };
      vm.openPreview = function (c) { vm.preview = c; };
      vm.trust = function (u) { return $sce.trustAsResourceUrl(u); };
      $window.addEventListener('keydown', function (e) { if (e.key === 'Escape') $scope.$evalAsync(function () { vm.preview = null; vm.dialog = null; }); });

      /* ---- contact form ---- */
      vm.sendMessage = function (form) {
        if (form.$invalid) return;
        ContactService.send(vm.msg).then(function () {
          Notify.toast('Opening your email app…');
          vm.msg = {}; form.$setPristine(); form.$setUntouched();
        });
      };

      /* expose dialog helper for child controllers */
      $rootScope.askConfirm = function (opts) {
        vm.dialog = { title: opts.title, text: opts.text, okLabel: opts.okLabel, ok: function () { vm.dialog = null; opts.onOk(); } };
      };
    }]);

  /* ======================================================================
     ADMIN CONTROLLER — login + certificate CRUD
     ====================================================================== */
  app.controller('AdminCtrl', ['$scope', '$rootScope', '$interval', 'Supa', 'CertService', 'Notify',
    function ($scope, $rootScope, $interval, Supa, CertService, Notify) {
      var ad = this, sb = Supa.client;
      var MAX = 10 * 1024 * 1024, OK_TYPES = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'];

      ad.ready = Supa.ready; ad.user = null; ad.error = ''; ad.busy = false; ad.loading = false;
      ad.items = []; ad.form = null; ad.file = null; ad.progress = 0;
      ad.cats = CFG.certificateCategories;

      function apply(fn) { $scope.$evalAsync(fn); }
      function msg(e) { return (e && e.message) || 'Something went wrong.'; }

      /* restore existing session */
      if (sb) {
        sb.auth.getSession().then(function (r) { apply(function () { ad.user = r.data.session ? r.data.session.user : null; if (ad.user) ad.reload(); }); });
      }

      ad.login = function () {
        ad.error = ''; if (!ad.email || !ad.password) { ad.error = 'Enter email and password.'; return; }
        ad.busy = true;
        sb.auth.signInWithPassword({ email: ad.email, password: ad.password }).then(function (r) {
          apply(function () {
            ad.busy = false;
            if (r.error) { ad.error = 'Invalid credentials.'; return; }
            ad.user = r.data.user; ad.password = ''; ad.reload(); Notify.toast('Welcome back!');
          });
        });
      };
      ad.logout = function () { sb.auth.signOut().then(function () { apply(function () { ad.user = null; ad.items = []; ad.form = null; Notify.toast('Signed out.'); }); }); };

      ad.reload = function () {
        ad.loading = true;
        CertService.list(false).then(function (rows) { apply(function () { ad.items = rows; ad.loading = false; }); })
          .catch(function (e) { apply(function () { ad.loading = false; Notify.toast(msg(e), 'err'); }); });
      };

      ad.startNew = function () { ad.error = ''; ad.file = null; ad.form = { title: '', issuer: '', category: ad.cats[0], issue_date: null, description: '', is_published: false }; };
      ad.edit = function (c) {
        ad.error = ''; ad.file = null;
        ad.form = angular.extend({}, c, { issue_date: new Date(c.issue_date + 'T00:00:00') });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      function fmtDate(d) { var x = new Date(d); return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }

      ad.save = function (form) {
        ad.error = '';
        var f = ad.form, isNew = !f.id;
        if (form.$invalid) { ad.error = 'Please fill the required fields.'; return; }
        if (isNew && !ad.file) { ad.error = 'Please choose a file.'; return; }
        if (ad.file && (OK_TYPES.indexOf(ad.file.type) < 0 || ad.file.size > MAX)) { ad.error = 'File must be PDF/PNG/JPG/WEBP under 10 MB.'; return; }

        ad.busy = true; ad.progress = 8;
        /* supabase-js has no upload progress event, so we animate towards 90% while waiting */
        var tick = $interval(function () { if (ad.progress < 90) ad.progress += 6; }, 250);

        var row = { title: f.title.trim(), issuer: f.issuer.trim(), category: f.category, issue_date: fmtDate(f.issue_date), description: (f.description || '').trim(), is_published: !!f.is_published };
        var oldPath = f.file_path;
        var step = ad.file ? CertService.upload(ad.file).then(function (p) { row.file_path = p; row.file_type = ad.file.type === 'application/pdf' ? 'pdf' : 'image'; }) : Promise.resolve();

        step.then(function () { return isNew ? CertService.insert(row) : CertService.update(f.id, row); })
          .then(function () { if (!isNew && ad.file && oldPath) return CertService.removeFile(oldPath); })
          .then(function () {
            apply(function () { ad.progress = 100; Notify.toast(isNew ? 'Certificate added.' : 'Certificate updated.'); ad.form = null; ad.file = null; ad.reload(); $rootScope.$broadcast('certs:changed'); });
          })
          .catch(function (e) { apply(function () { ad.error = msg(e); Notify.toast('Save failed.', 'err'); }); })
          .then(function () { $interval.cancel(tick); apply(function () { ad.busy = false; }); });
      };

      ad.togglePublish = function (c) {
        CertService.update(c.id, { is_published: !c.is_published }).then(function () {
          apply(function () { c.is_published = !c.is_published; Notify.toast(c.is_published ? 'Published.' : 'Moved to drafts.'); $rootScope.$broadcast('certs:changed'); });
        }).catch(function (e) { apply(function () { Notify.toast(msg(e), 'err'); }); });
      };

      ad.confirmDelete = function (c) {
        $rootScope.askConfirm({
          title: 'Delete certificate?', text: '“' + c.title + '” and its file will be permanently removed.', okLabel: 'Delete',
          onOk: function () {
            CertService.remove(c.id).then(function () { return CertService.removeFile(c.file_path); })
              .then(function () { apply(function () { Notify.toast('Deleted.'); ad.reload(); $rootScope.$broadcast('certs:changed'); }); })
              .catch(function (e) { apply(function () { Notify.toast(msg(e), 'err'); }); });
          }
        });
      };
    }]);
})();
