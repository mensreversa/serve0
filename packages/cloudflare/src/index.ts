import { DNSProvider } from "@serve0/core";

export interface CloudflareConfig {
  apiToken: string;
  zoneId?: string;
}

export class CloudflareProvider implements DNSProvider {
  name = "cloudflare";
  private config: CloudflareConfig;

  constructor(config: CloudflareConfig) {
    this.config = config;
  }

  private async fetchCF(endpoint: string, method: string = "GET", body?: unknown) {
    if (!this.config.zoneId) throw new Error("Cloudflare zoneId is required");
    const res = await fetch(`https://api.cloudflare.com/client/v4/zones/${this.config.zoneId}${endpoint}`, {
      method,
      headers: {
        Authorization: `Bearer ${this.config.apiToken}`,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = (await res.json()) as { success: boolean; errors: unknown[]; result: Record<string, unknown>[] };
    if (!res.ok || !data.success) {
      throw new Error(`Cloudflare API error: ${JSON.stringify(data.errors)}`);
    }
    return data;
  }

  async createTxtRecord(domain: string, name: string, value: string): Promise<void> {
    await this.fetchCF(`/dns_records`, "POST", {
      type: "TXT",
      name: name,
      content: value,
      ttl: 60,
    });
  }

  async deleteTxtRecord(domain: string, name: string): Promise<void> {
    const records = await this.fetchCF(`/dns_records?type=TXT&name=${name}`);
    for (const record of records.result || []) {
      await this.fetchCF(`/dns_records/${record.id}`, "DELETE");
    }
  }

  async hasTxtRecord(domain: string, name: string, value: string): Promise<boolean> {
    const records = await this.fetchCF(`/dns_records?type=TXT&name=${name}`);
    for (const record of records.result || []) {
      if (record.content === value || record.content === `"${value}"`) {
        return true;
      }
    }
    return false;
  }
}
