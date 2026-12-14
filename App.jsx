//NIDEN uygulamasının menü yapısı
(function () {
  if (!window.React || !window.ReactDOM)
        return;
  const h = React.createElement;
  const roots = {};
  function mount(id, element) {
    if (!roots[id]) {
      const node = document.getElementById(id);
      node.replaceChildren();
      roots[id] = ReactDOM.createRoot(node);
    }
    ReactDOM.flushSync(() => roots[id].render(element));
  }
  const labels = {
    0: 'Ana Sayfa',
    1: 'Niden',
    2: 'Sağlık',
    9: 'Ailem',
    8: 'Dünyam'
  };
  function Icon({ index }) {
    return h('span', {
      style: {
        display: 'contents'
      },
      dangerouslySetInnerHTML: {
        __html: icons[index]
      }
    });
  }
  function NavButton({ index, current, dock }) {
    if (index === -1)
            return h('button', {
      className: 'add',
      'aria-label': 'Yeni kayıt ekle',
      onClick: () => quick(true)
    }, '+');
    return h('button', {
      className: pages[index] === current ? 'active' : '',
      onClick: () => go(pages[index])
    }, h(Icon, {
      index
    }), h('span', null, dock && index === 1 ? 'Profil' : labels[index] || pages[index]));
  }
  function Navigation({ current, dock = false }) {
    return h(React.Fragment, null, (dock ? [
      0,
      2,
      -1,
      8,
      1
    ] : [
      1,
      2,
      4,
      9,
      6,
      3,
      5,
      8,
      7,
      0
    ]).map(index => h(NavButton, {
      key: index,
      index,
      current,
      dock
    })));
  }
  function QuickMenu() {
    return h(React.Fragment, null, [
      [
        2,
        'İlaç ekle',
        'İlaç'
      ],
      [
        2,
        'Aşı ekle',
        'Aşı'
      ],
      [
        3,
        'Öğün ekle',
        ''
      ],
      [
        4,
        'Anı ekle',
        ''
      ],
      [
        8,
        'Gönderi ekle',
        ''
      ]
    ].map(([index, title, type]) => h('button', {
      key: title,
      onClick: () => quickGo(index, type)
    }, h(Icon, {
      index
    }), title)));
  }
  window.NidenReact = {
    navigation(current) {
      mount('nav', h(Navigation, {
        current
      }));
      mount('dock', h(Navigation, {
        current,
        dock: true
      }));
    },
    quickMenu() {
      mount('quickitems', h(QuickMenu));
    }
  };
  renderNav();
})();
