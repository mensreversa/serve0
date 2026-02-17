import { Component } from '@angular/core';
import { CodeComponent } from '../shared/components/code.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section
      class="relative z-10 min-h-screen flex items-center justify-center px-6 terminal-grid pt-20"
    >
      <div class="text-center max-w-5xl mx-auto">
        <!-- Terminal Header -->
        <div class="border border-white/20 mb-8 p-1 inline-block">
          <div class="border border-white/10 px-4 py-2">
            <span class="text-white/40 text-xs font-mono">[GATEWAY_CONNECTED]</span>
          </div>
        </div>

        <h1
          class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 font-mono break-words"
        >
          <span class="text-white">&gt; SERVE0_<wbr />EDGE_<wbr />GATEWAY</span><br />
          <span class="text-white/70">&gt; PROGRAMMABLE_<wbr />PROXY</span>
        </h1>

        <div class="border-l-2 border-white/20 pl-6 mb-12">
          <p
            class="text-sm sm:text-base md:text-lg text-white/60 max-w-2xl mx-auto text-left font-mono"
          >
            // Programmable edge gateway written in TypeScript.<br />
            // Modular middleware architecture.<br />
            // Native support for Auth, RateLimit, Cache.<br />
            // Cloud-native, edge-ready.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="https://github.com/mensreversa/serve0"
            target="_blank"
            rel="noopener"
            class="bg-white text-black px-8 py-4 text-sm font-bold hover:bg-white/90 transition border-2 border-white text-center uppercase tracking-widest"
          >
            &gt; GET_<wbr />STARTED
          </a>
          <a
            href="https://docs.serve0.com"
            class="bg-black text-white px-8 py-4 text-sm font-bold hover:bg-white/10 transition border-2 border-white/20 text-center uppercase tracking-widest"
            >&gt; VIEW_<wbr />DOCS</a
          >
        </div>

        <!-- Execution Protocol Example -->
        <div class="max-w-3xl mx-auto">
          <app-code title="[GATEWAY_CONFIGURATION]" [code]="proxyCode" language="typescript" />
        </div>
      </div>
    </section>
  `,
  imports: [CodeComponent],
})
export class HeroComponent {
  protected readonly proxyCode = `import { Serve0 } from "@serve0/core";
import { AuthMiddleware } from "@serve0/auth";

const server = new Serve0();

server.use(new AuthMiddleware({
  strategy: "bearer",
  source: "header"
}));

server.on("/api/*", async (req, res) => {
  return proxy("https://backend.internal");
});

await server.listen(8080);`;
}
