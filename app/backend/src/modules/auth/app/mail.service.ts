import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly mailerSendToken = process.env.MAILERSEND_API_TOKEN;

  constructor() {
    if (!this.mailerSendToken) {
      this.logger.warn('MAILERSEND_API_TOKEN not set — emails will fail');
    }
  }

  async sendVerificationEmail(email: string, token: string) {
    if (!this.mailerSendToken) {
      this.logger.warn('MAILERSEND_API_TOKEN not set — skipping email send');
      return;
    }

    const frontend = process.env.FRONTEND_URL;
    const verificationUrl = `${frontend}/auth/verify-email?token=${encodeURIComponent(token)}`;
    const fromEmail = process.env.EMAIL_FROM ?? 'no-reply@zafirasolidaire.org';
    const fromName = process.env.EMAIL_FROM_NAME ?? 'Zafira Solidaire';
    const replyToEmail = process.env.EMAIL_REPLY_TO;

    const payload = {
      from: {
        email: fromEmail,
        name: fromName,
      },
      to: [
        {
          email,
        },
      ],
      subject: 'Vérifiez votre adresse e-mail',
      template_id: 'pq3enl6drwmg2vwr',
      personalization: [
        {
          email,
          data: {
            verification_url: verificationUrl,
          },
        },
      ],
      reply_to: replyToEmail
        ? {
            email: replyToEmail,
          }
        : undefined,
    };

    try {
      await this.sendMailerSendRequest(payload);
      this.logger.log(`Verification mail sent to ${email}`);
    } catch (err) {
      this.logger.error('MailerSend error');
      throw err;
    }
  }

  async sendPasswordResetEmail(email: string, token: string) {
    if (!this.mailerSendToken) {
      this.logger.warn('MAILERSEND_API_TOKEN not set — skipping email send');
      return;
    }

    const frontend = process.env.FRONTEND_URL;
    const resetUrl = `${frontend}/auth/reset-password?token=${encodeURIComponent(token)}`;
    const fromEmail = process.env.EMAIL_FROM ?? 'no-reply@zafirasolidaire.org';
    const fromName = process.env.EMAIL_FROM_NAME ?? 'Zafira Solidaire';
    const replyToEmail = process.env.EMAIL_REPLY_TO;

    const html = `
      <p>Bonjour,</p>
      <p>Vous avez demandé la réinitialisation de votre mot de passe.</p>
      <p>
        Cliquez sur ce lien pour choisir un nouveau mot de passe :
        <a href="${resetUrl}">Réinitialiser mon mot de passe</a>
      </p>
      <p>Si vous n'êtes pas à l'origine de cette demande, ignorez cet e-mail.</p>
    `;

    const payload = {
      from: {
        email: fromEmail,
        name: fromName,
      },
      to: [
        {
          email,
        },
      ],
      subject: 'Réinitialisation de votre mot de passe',
      html,
      reply_to: replyToEmail
        ? {
            email: replyToEmail,
          }
        : undefined,
    };

    try {
      await this.sendMailerSendRequest(payload);
      this.logger.log(`Password reset mail sent to ${email}`);
    } catch (err) {
      this.logger.error('MailerSend error');
      throw err;
    }
  }

  private async sendMailerSendRequest(payload: Record<string, unknown>) {
    const url = 'https://api.mailersend.com/v1/email';
    const headers = {
      Authorization: `Bearer ${this.mailerSendToken}`,
      'Content-Type': 'application/json',
    };

    if (typeof fetch === 'function') {
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const bodyText = await response.text();
        this.logger.error(
          `MailerSend response error ${response.status} ${response.statusText}: ${bodyText}`,
        );
        throw new Error(`MailerSend request failed with ${response.status}`);
      }

      return;
    }

    try {
      await axios.post(url, payload, { headers });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const body: unknown = error.response?.data;
        const bodyText =
          typeof body === 'string' ? body : JSON.stringify(body ?? '');
        this.logger.error(
          `MailerSend response error ${status ?? 'unknown'}: ${bodyText}`,
        );
      } else {
        const message =
          error instanceof Error ? error.message : 'unknown error';
        this.logger.error(`MailerSend request failed: ${message}`);
      }
      throw error;
    }
  }
}
