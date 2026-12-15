import { buildId } from './pendo-build.js';

(function (apiKey) {
    if (apiKey === 'YOUR_PENDO_API_KEY') {
        console.info('[middle-earth-sandbox] Pendo API key not set; skipping Pendo install.');
        return;
    }

    (function (p, e, n, d, o) {
        var v, w, x, y, z;
        o = p[d] = p[d] || {};
        o._q = o._q || [];
        v = ['initialize', 'identify', 'updateOptions', 'pageLoad', 'track', 'trackAgent'];
        for (w = 0, x = v.length; w < x; ++w)
            (function (m) {
                o[m] =
                    o[m] ||
                    function () {
                        o._q[m === v[0] ? 'unshift' : 'push']([m].concat([].slice.call(arguments, 0)));
                    };
            })(v[w]);
        y = e.createElement(n);
        y.async = !0;
        y.src = 'https://cdn.pendo-dev.pendo-dev.com/agent/static/' + apiKey + '/pendo.js';
        z = e.getElementsByTagName(n)[0];
        z.parentNode.insertBefore(y, z);
    })(window, document, 'script', 'pendo');

    pendo.initialize({
        buildId,
        visitor: {
            id: 'frodo_baggins',
            email: 'frodo@bagend.shire',
            full_name: 'Frodo Baggins'
        },
        account: {
            id: 'the-fellowship',
            name: 'The Fellowship of the Ring'
        }
    });
})('4b2edab8-c3c9-4b0b-ae25-7e14b80c1b62');
