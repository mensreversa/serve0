// @ts-check
/** @type {import("@docusaurus/plugin-content-docs").SidebarsConfig} */
const typedocSidebar = {
  items: [
    {
      type: "category",
      label: "Classes",
      items: [
        {
          type: "doc",
          id: "../api/classes/FileCertificateManager",
          label: "FileCertificateManager"
        },
        {
          type: "doc",
          id: "../api/classes/HttpChallengeHandler",
          label: "HttpChallengeHandler"
        },
        {
          type: "doc",
          id: "../api/classes/Serve0",
          label: "Serve0"
        }
      ]
    },
    {
      type: "category",
      label: "Interfaces",
      items: [
        {
          type: "doc",
          id: "../api/interfaces/CertificateManager",
          label: "CertificateManager"
        },
        {
          type: "doc",
          id: "../api/interfaces/DNSProvider",
          label: "DNSProvider"
        },
        {
          type: "doc",
          id: "../api/interfaces/Logger",
          label: "Logger"
        },
        {
          type: "doc",
          id: "../api/interfaces/Metrics",
          label: "Metrics"
        },
        {
          type: "doc",
          id: "../api/interfaces/ProxyContext",
          label: "ProxyContext"
        },
        {
          type: "doc",
          id: "../api/interfaces/ProxyPlugin",
          label: "ProxyPlugin"
        },
        {
          type: "doc",
          id: "../api/interfaces/ProxyRouter",
          label: "ProxyRouter"
        },
        {
          type: "doc",
          id: "../api/interfaces/RequestContext",
          label: "RequestContext"
        },
        {
          type: "doc",
          id: "../api/interfaces/ServeOptions",
          label: "ServeOptions"
        },
        {
          type: "doc",
          id: "../api/interfaces/SiteConfig",
          label: "SiteConfig"
        },
        {
          type: "doc",
          id: "../api/interfaces/TlsConfig",
          label: "TlsConfig"
        },
        {
          type: "doc",
          id: "../api/interfaces/WebSocketConfig",
          label: "WebSocketConfig"
        },
        {
          type: "doc",
          id: "../api/interfaces/WebSocketConnection",
          label: "WebSocketConnection"
        },
        {
          type: "doc",
          id: "../api/interfaces/WebSocketHandler",
          label: "WebSocketHandler"
        }
      ]
    },
    {
      type: "category",
      label: "Type Aliases",
      items: [
        {
          type: "doc",
          id: "../api/type-aliases/Middleware",
          label: "Middleware"
        }
      ]
    },
    {
      type: "category",
      label: "Variables",
      items: [
        {
          type: "doc",
          id: "../api/variables/WS_CLOSED",
          label: "WS_CLOSED"
        },
        {
          type: "doc",
          id: "../api/variables/WS_CLOSING",
          label: "WS_CLOSING"
        },
        {
          type: "doc",
          id: "../api/variables/WS_READY",
          label: "WS_READY"
        }
      ]
    },
    {
      type: "category",
      label: "Functions",
      items: [
        {
          type: "doc",
          id: "../api/functions/createWebSocketHandler",
          label: "createWebSocketHandler"
        },
        {
          type: "doc",
          id: "../api/functions/proxyWebSocket",
          label: "proxyWebSocket"
        },
        {
          type: "doc",
          id: "../api/functions/serve0",
          label: "serve0"
        }
      ]
    }
  ]
};
module.exports = typedocSidebar.items;