import { Component } from '@angular/core';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import {
  lucideCode,
  lucideCpu,
  lucideGlobe,
  lucideLayers,
  lucideLock,
  lucideShield,
  lucideUnlock,
  lucideZap,
} from '@ng-icons/lucide';
import { CodeComponent } from '../shared/components/code.component';

@Component({
  selector: 'app-features',
  standalone: true,
  template: `
    <section id="features" class="relative z-10 py-20 px-6 bg-black">
      <div class="container mx-auto">
        <div class="border-l-4 border-white/20 pl-6 mb-16">
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold font-mono break-words">
            <span class="text-white">&gt; WHY_<wbr />CHOOSE_<wbr />SERVE0</span>
          </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-1 max-w-6xl mx-auto mb-12">
          <div class="sq-panel hover:bg-white/5 transition">
            <div class="sq-panel-header">
              <h3 class="sq-panel-title">[EDGE_<wbr />NATIVE]</h3>
            </div>
            <div class="sq-panel-body">
              <div class="w-12 h-12 mb-4 border border-white/20 flex items-center justify-center">
                <ng-icon name="lucideGlobe" size="24" class="text-white" />
              </div>
              <p class="text-white/60 text-xs font-mono leading-relaxed">
                Designed for global distribution. Low-latency request routing and edge-side
                processing.
              </p>
            </div>
          </div>

          <div class="sq-panel hover:bg-white/5 transition">
            <div class="sq-panel-header">
              <h3 class="sq-panel-title">[TS_<wbr />MIDDLEWARE]</h3>
            </div>
            <div class="sq-panel-body">
              <div class="w-12 h-12 mb-4 border border-white/20 flex items-center justify-center">
                <ng-icon name="lucideCode" size="24" class="text-white" />
              </div>
              <p class="text-white/60 text-xs font-mono leading-relaxed">
                Write your proxy logic in TypeScript. Full type safety for requests, headers, and
                bodies.
              </p>
            </div>
          </div>

          <div class="sq-panel hover:bg-white/5 transition">
            <div class="sq-panel-header">
              <h3 class="sq-panel-title">[ZERO_<wbr />TRUST]</h3>
            </div>
            <div class="sq-panel-body">
              <div class="w-12 h-12 mb-4 border border-white/20 flex items-center justify-center">
                <ng-icon name="lucideLock" size="24" class="text-white" />
              </div>
              <p class="text-white/60 text-xs font-mono leading-relaxed">
                Advanced security by default. OIDC, API Keys, and mTLS built directly into the
                gateway.
              </p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-1 max-w-6xl mx-auto mb-12">
          <app-code title="[AUTH_STRATEGIES]" [code]="authCode" language="typescript" />
          <app-code title="[CORE_PACKAGES]" [code]="supportedPackagesCode" language="bash" />
          <app-code title="[PROXY_MIDDLEWARE]" [code]="middlewareCode" language="typescript" />
        </div>

        <p class="text-white/50 text-xs font-mono text-center mb-10">
          // more plugins and protocols coming
        </p>

        <div class="text-center">
          <div class="max-w-3xl mx-auto">
            <app-code title="[INSTALLATION]" [code]="installCode" language="bash" />
          </div>
        </div>
      </div>
    </section>
  `,
  imports: [NgIconComponent, CodeComponent],
  providers: [
    provideIcons({
      lucideZap,
      lucideCode,
      lucideUnlock,
      lucideShield,
      lucideCpu,
      lucideLayers,
      lucideGlobe,
      lucideLock,
    }),
  ],
})
export class FeaturesComponent {
  protected readonly installCode = `$ npm install @serve0/core @serve0/auth @serve0/logger @serve0/metrics`;

  protected readonly authCode = `enum AuthStrategy {
  BEARER = "bearer",
  BASIC = "basic",
  API_KEY = "apikey",
  OIDC = "oidc",
  MTLS = "mtls"
}`;

  protected readonly middlewareCode = `async function rateLimit(req, res, next) {
  const limit = await redis.incr(req.ip);
  if (limit > 100) return res.status(429);
  return next();
}`;

  protected readonly supportedPackagesCode = `@serve0/core
@serve0/auth
@serve0/logger
@serve0/metrics
@serve0/ratelimit
@serve0/security
@serve0/balancer
@serve0/cors
@serve0/health`;
}
