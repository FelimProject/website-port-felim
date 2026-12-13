// Minimal ambient types for nodemailer (the package ships without its own
// typings and @types/nodemailer is not installed in this project).
declare module "nodemailer" {
  export type TransporterOptions = {
    host: string;
    port: number;
    secure?: boolean;
    auth?: { user: string; pass: string };
  };

  export type SendMailOptions = {
    from?: string;
    to?: string;
    replyTo?: string;
    subject?: string;
    text?: string;
    html?: string;
  };

  export type Transporter = {
    sendMail(options: SendMailOptions): Promise<{ messageId: string }>;
  };

  export function createTransport(
    options: TransporterOptions,
  ): Transporter;

  const nodemailer: {
    createTransport(options: TransporterOptions): Transporter;
  };

  export default nodemailer;
}
