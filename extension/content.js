// Content script to detect wallet addresses on web pages
(function() {
  const walletAddressRegex = /0x[a-fA-F0-9]{40}/g;

  function highlightAddresses() {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );

    const textNodes = [];
    let node;
    while (node = walker.nextNode()) {
      if (walletAddressRegex.test(node.textContent)) {
        textNodes.push(node);
      }
    }

    textNodes.forEach(textNode => {
      const parent = textNode.parentNode;
      if (parent && parent.tagName !== 'SCRIPT' && parent.tagName !== 'STYLE') {
        const text = textNode.textContent;
        const highlighted = text.replace(walletAddressRegex, (match) => {
          return `<span style="background: yellow; cursor: pointer;" data-wallet="${match}">${match}</span>`;
        });
        
        if (highlighted !== text) {
          const wrapper = document.createElement('span');
          wrapper.innerHTML = highlighted;
          parent.replaceChild(wrapper, textNode);
          
          // Add click handler
          wrapper.querySelectorAll('[data-wallet]').forEach(span => {
            span.addEventListener('click', () => {
              const address = span.getAttribute('data-wallet');
              chrome.runtime.sendMessage({
                action: 'checkWallet',
                address: address
              });
            });
          });
        }
      }
    });
  }

  // Run on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', highlightAddresses);
  } else {
    highlightAddresses();
  }
})();

