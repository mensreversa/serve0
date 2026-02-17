import { Component } from '@angular/core';
import { CodeComponent } from '../shared/components/code.component';

@Component({
  selector: 'app-demo',
  standalone: true,
  template: `
    <section id="demo" class="relative z-10 py-20 px-6 bg-black">
      <div class="container mx-auto">
        <div class="border-l-4 border-white/20 pl-6 mb-4">
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold font-mono break-words">
            <span class="text-white">&gt; MIDDLEWARE_<wbr />EXAMPLES</span>
          </h2>
        </div>
        <p class="text-white/60 mb-12 max-w-2xl font-mono text-xs sm:text-sm pl-6">
          // Clean, reusable middleware for your gateway.<br />// Built with TypeScript first.
        </p>

        <div class="grid md:grid-cols-2 md:auto-rows-fr gap-1 max-w-6xl mx-auto">
          <app-code title="[CUSTOM_AUTH_STRATEGY]" [code]="authCode" language="typescript" />
          <app-code title="[RATE_LIMIT_RULE]" [code]="limitCode" language="typescript" />
        </div>
      </div>
    </section>
  `,
  imports: [CodeComponent],
})
export class DemoComponent {
  protected readonly authCode = `import { AuthStrategy } from "@serve0/auth";

export class CustomStrategy extends AuthStrategy {
  async authenticate(req) {
    const token = req.headers.get("X-Custom-Token");
    if (token === "valid") return { user: "admin" };
    throw new Error("Unauthorized");
  }
}`;

  protected readonly limitCode = `import { RateLimit } from "@serve0/ratelimit";

const rule = new RateLimit({
  window: "1m",
  limit: 60,
  by: (req) => req.headers.get("X-API-Key")
});

server.use(rule);`;
}
