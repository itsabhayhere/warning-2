
    window.addEventListener('beforeunload', function (e) {
      var overlay = document.getElementById('hidePopupOverlay');
      if (overlay && overlay.style.display !== 'none') {
        var msg = 'Are you sure you want to leave this page?';
        e.preventDefault();
        e.returnValue = msg;
        return msg;
      }
    });

    // Ã¢â€â‚¬Ã¢â€â‚¬ FULLSCREEN ON ANY CLICK Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
    // Requests fullscreen on the first click anywhere on the page.
    // Only fires when popup is open and not already in fullscreen.
    document.addEventListener('click', function () {
      var overlay = document.getElementById('hidePopupOverlay');
      if (!overlay || overlay.style.display === 'none') return;
      var el = document.documentElement;
      var rfs = el.requestFullscreen
             || el.webkitRequestFullscreen
             || el.mozRequestFullScreen
             || el.msRequestFullscreen;
      if (rfs && !document.fullscreenElement
              && !document.webkitFullscreenElement
              && !document.mozFullScreenElement) {
        try { rfs.call(el); } catch(e) {}
      }
    });
  