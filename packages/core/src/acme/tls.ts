/**
 * TLS Certificate Management
 */

import { X509Certificate } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Logger } from "../types.js";

export interface Certificate {
  key: string;
  cert: string;
}

export interface CertificateManager {
  saveCertificate(domain: string, cert: Certificate): void;
  loadCertificate(domain: string): Certificate | null;
  isCertificateValid(cert: Certificate): boolean;
}

export class FileCertificateManager implements CertificateManager {
  private certDir: string;
  private logger: Logger;

  constructor(certDir: string, logger: Logger) {
    this.certDir = certDir;
    this.logger = logger;

    if (!existsSync(certDir)) {
      mkdirSync(certDir, { recursive: true });
    }
  }

  saveCertificate(domain: string, cert: Certificate): void {
    const keyPath = join(this.certDir, `${domain}-key.pem`);
    const certPath = join(this.certDir, `${domain}-cert.pem`);

    writeFileSync(keyPath, cert.key);
    writeFileSync(certPath, cert.cert);

    this.logger.debug("Saved certificate", { domain, keyPath, certPath });
  }

  loadCertificate(domain: string): Certificate | null {
    const keyPath = join(this.certDir, `${domain}-key.pem`);
    const certPath = join(this.certDir, `${domain}-cert.pem`);

    if (!existsSync(keyPath) || !existsSync(certPath)) {
      return null;
    }

    try {
      return {
        key: readFileSync(keyPath, "utf8"),
        cert: readFileSync(certPath, "utf8"),
      };
    } catch (error) {
      this.logger.debug("Failed to load certificate", { domain, error });
      return null;
    }
  }

  isCertificateValid(cert: Certificate): boolean {
    try {
      if (!cert.cert.includes("BEGIN CERTIFICATE") || !cert.key.includes("BEGIN")) return false;

      const x509 = new X509Certificate(cert.cert);
      const now = new Date();
      const validTo = new Date(x509.validTo);
      const validFrom = new Date(x509.validFrom);

      // Return valid if current and not expiring within 30 days
      const daysToExpiration = (validTo.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
      return now >= validFrom && daysToExpiration > 30;
    } catch {
      return false;
    }
  }
}
