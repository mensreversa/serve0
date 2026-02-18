import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/blog',
    component: ComponentCreator('/blog', 'ea6'),
    exact: true
  },
  {
    path: '/blog/archive',
    component: ComponentCreator('/blog/archive', '182'),
    exact: true
  },
  {
    path: '/blog/authors',
    component: ComponentCreator('/blog/authors', '0b7'),
    exact: true
  },
  {
    path: '/blog/serverless-inference',
    component: ComponentCreator('/blog/serverless-inference', 'a20'),
    exact: true
  },
  {
    path: '/blog/tags',
    component: ComponentCreator('/blog/tags', '287'),
    exact: true
  },
  {
    path: '/blog/tags/ai',
    component: ComponentCreator('/blog/tags/ai', '89c'),
    exact: true
  },
  {
    path: '/blog/tags/inference',
    component: ComponentCreator('/blog/tags/inference', '4b6'),
    exact: true
  },
  {
    path: '/blog/tags/serverless',
    component: ComponentCreator('/blog/tags/serverless', 'c95'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', '6b2'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', '004'),
        routes: [
          {
            path: '/',
            component: ComponentCreator('/', '78d'),
            routes: [
              {
                path: '/architecture',
                component: ComponentCreator('/architecture', 'c5a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/types/',
                component: ComponentCreator('/types/', '349'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/classes/FileCertificateManager',
                component: ComponentCreator('/types/classes/FileCertificateManager', '46d'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/classes/HttpChallengeHandler',
                component: ComponentCreator('/types/classes/HttpChallengeHandler', '047'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/classes/Serve0',
                component: ComponentCreator('/types/classes/Serve0', '235'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/functions/createWebSocketHandler',
                component: ComponentCreator('/types/functions/createWebSocketHandler', '8db'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/functions/proxyWebSocket',
                component: ComponentCreator('/types/functions/proxyWebSocket', 'cc7'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/functions/serve0',
                component: ComponentCreator('/types/functions/serve0', '4b3'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/CertificateManager',
                component: ComponentCreator('/types/interfaces/CertificateManager', 'e8c'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/DNSProvider',
                component: ComponentCreator('/types/interfaces/DNSProvider', '5f3'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/Logger',
                component: ComponentCreator('/types/interfaces/Logger', '896'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/Metrics',
                component: ComponentCreator('/types/interfaces/Metrics', '1ec'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/ProxyContext',
                component: ComponentCreator('/types/interfaces/ProxyContext', '499'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/ProxyPlugin',
                component: ComponentCreator('/types/interfaces/ProxyPlugin', 'cfd'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/ProxyRouter',
                component: ComponentCreator('/types/interfaces/ProxyRouter', '7f4'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/RequestContext',
                component: ComponentCreator('/types/interfaces/RequestContext', '00d'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/ServeOptions',
                component: ComponentCreator('/types/interfaces/ServeOptions', '3eb'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/SiteConfig',
                component: ComponentCreator('/types/interfaces/SiteConfig', 'ec5'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/TlsConfig',
                component: ComponentCreator('/types/interfaces/TlsConfig', '0e9'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/WebSocketConfig',
                component: ComponentCreator('/types/interfaces/WebSocketConfig', '7d5'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/WebSocketConnection',
                component: ComponentCreator('/types/interfaces/WebSocketConnection', '29f'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/interfaces/WebSocketHandler',
                component: ComponentCreator('/types/interfaces/WebSocketHandler', '290'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/type-aliases/Middleware',
                component: ComponentCreator('/types/type-aliases/Middleware', '77a'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/variables/WS_CLOSED',
                component: ComponentCreator('/types/variables/WS_CLOSED', 'e74'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/variables/WS_CLOSING',
                component: ComponentCreator('/types/variables/WS_CLOSING', '1b1'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/types/variables/WS_READY',
                component: ComponentCreator('/types/variables/WS_READY', 'fda'),
                exact: true,
                sidebar: "apiSidebar"
              },
              {
                path: '/usage',
                component: ComponentCreator('/usage', '8ee'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/',
                component: ComponentCreator('/', 'fc9'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
