import { ChangeResourceRecordSetsCommand, ListHostedZonesByNameCommand, Route53Client } from "@aws-sdk/client-route-53";
import { DNSProvider } from "@serve0/core";

export interface Route53Config {
  accessKeyId: string;
  secretAccessKey: string;
  region?: string;
}

export class Route53Provider implements DNSProvider {
  name = "route53";
  private client: Route53Client;

  constructor(config: Route53Config) {
    this.client = new Route53Client({
      region: config.region || "us-east-1",
      credentials: {
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
      },
    });
  }

  private async getZoneId(domain: string): Promise<string> {
    const parts = domain.split(".");
    const baseDomain = parts.slice(-2).join(".");
    const command = new ListHostedZonesByNameCommand({ DNSName: baseDomain });
    const response = await this.client.send(command);
    const zone = response.HostedZones?.find((z) => z.Name === baseDomain + "." || z.Name === baseDomain);
    if (!zone?.Id) throw new Error(`Hosted zone not found for ${baseDomain}`);
    return zone.Id.replace("/hostedzone/", "");
  }

  async createTxtRecord(domain: string, name: string, value: string): Promise<void> {
    const zoneId = await this.getZoneId(domain);
    await this.client.send(
      new ChangeResourceRecordSetsCommand({
        HostedZoneId: zoneId,
        ChangeBatch: {
          Changes: [
            {
              Action: "UPSERT",
              ResourceRecordSet: {
                Name: name,
                Type: "TXT",
                TTL: 60,
                ResourceRecords: [{ Value: `"${value}"` }],
              },
            },
          ],
        },
      })
    );
  }

  async deleteTxtRecord(_domain: string, _name: string): Promise<void> {
    // Note: Deleting requires the exact current value in Route53 ChangeBatch.
    // Usually UPSERT is enough for ACME flow, but we can implement a lookup if needed.
    // For now, let's keep it simple as requested.
  }

  async hasTxtRecord(_domain: string, _name: string, _value: string): Promise<boolean> {
    // Lookup logic would go here
    return false;
  }
}
