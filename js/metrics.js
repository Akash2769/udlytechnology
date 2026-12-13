(function() {
  var endpoint = '/analytic.php';

  // persistent-ish session id (lasts until tab/browser closed)
  var sid = sessionStorage.getItem('_sid');
  if (!sid) {
    sid = Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem('_sid', sid);
  }

  function ping(params) {
    var q = Object.keys(params).map(function(k){
      return k + '=' + encodeURIComponent(params[k]);
    }).join('&');
    new Image().src = endpoint + '?' + q;
  }

  var start = Date.now();

  // pageview
  ping({
    track: 1,
    type: 'pageview',
    sid: sid,
    u: location.pathname,
    r: document.referrer,
    t: document.title,
    s: screen.width + 'x' + screen.height,
    l: navigator.language
  });

  // send time-on-page when leaving
  window.addEventListener('beforeunload', function() {
    var duration = Math.round((Date.now() - start) / 1000);
    ping({ track: 1, type: 'heartbeat', sid: sid, d: duration });
  });

  // optional: track custom events, e.g. window.trackEvent('signup_click')
  window.trackEvent = function(name) {
    ping({ track: 1, type: 'event', sid: sid, e: name });
  };
})();