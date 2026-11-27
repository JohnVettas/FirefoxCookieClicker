var pageMessagingProxy = function (window, common) {
  // Module for bi-directional messaging between embedding page and extension.
  // This module defines the messaging proxy.

  // Proxing messages from embedding page
  var proxy = function (event) {
    // Copy the request into a plain object: in Firefox, page data seen from a
    // content script is wrapped and may not be cloneable by sendMessage.
    var request = JSON.parse(JSON.stringify(event.data.request));
    chrome.runtime.sendMessage(request, function (response) {
      common.postMessage(common.FROM_EXTENSION, response);
    });
  };

  // Proxing messages from extension
  var proxyHandler = function (request, sender, sendResponse) {
    if (!request || !request.cmd || !_.isString(request.cmd))
      return;
    if (request.args && request.cmd == common.PROXY_COMMAND)
      common.postMessage(common.FROM_EXTENSION, request.args);
  };

  return {
    // Call this in the content script.
    contentInitialize: function () {
      window.addEventListener(
        'message',
        common.makeDispatcher(common.FROM_PAGE, proxy),
        false
      );
      chrome.runtime.onMessage.addListener(proxyHandler);
    },
  };

}(window, pageMessagingCommon);
