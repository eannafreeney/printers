import { Resend } from "resend";
import {
  formatOptionDetailsHtml,
  formatOptionDetailsText,
  type OptionQuoteRequest,
} from "../features/options/components/OptionSummary.js";

type SendQuoteRequestEmailInput = {
  to: string;
  printerName: string;
  projectTitle: string;
  options: OptionQuoteRequest[];
  notes?: string;
};

const normalizeBaseUrl = () => {
  const fallbackPort = process.env.PORT ?? "3000";
  const raw = process.env.APP_URL ?? `http://localhost:${fallbackPort}`;
  return raw.replace(/\/$/, "");
};

const createResendClient = () => {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return null;
  }

  return new Resend(apiKey);
};

export const getAppBaseUrl = () => normalizeBaseUrl();

export const sendQuoteRequestEmail = async ({
  to,
  printerName,
  projectTitle,
  options,
  notes,
}: SendQuoteRequestEmailInput) => {
  const resend = createResendClient();
  if (!resend) {
    console.warn(
      "Resend is not configured (RESEND_API_KEY). Skipping email send.",
    );
    return false;
  }

  const from = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";

  const textBlocks = options.map((option, index) => {
    const header = `--- Option ${index + 1}: ${option.name} ---`;
    return [
      header,
      formatOptionDetailsText(option),
      "",
      `Submit quote: ${option.quoteUrl}`,
    ].join("\n");
  });

  const textLines = [
    `Hi ${printerName},`,
    "",
    `Please provide quotes for project "${projectTitle}".`,
    "",
    "Option details and submission links:",
    "",
    ...textBlocks,
  ];

  const htmlBlocks = options
    .map(
      (option, index) => `
        <div style="margin-bottom:24px;padding-bottom:16px;border-bottom:1px solid #e2e8f0">
          <h3 style="margin:0 0 8px;font-size:16px">Option ${index + 1}: ${option.name}</h3>
          ${formatOptionDetailsHtml(option)}
          <p style="margin:8px 0 0">
            <a href="${option.quoteUrl}">Submit quote for this option</a>
          </p>
        </div>
      `,
    )
    .join("");

  const { error } = await resend.emails.send({
    from,
    to,
    subject: `Quote request: ${projectTitle}`,
    text: textLines.join("\n"),
    html: `
      <p>Hi ${printerName},</p>
      <p>Please provide quotes for project <strong>${projectTitle}</strong>.</p>
      <p>Each option is listed below with full specifications. Use the link under each option to upload a PDF and enter your price.</p>
      ${htmlBlocks}
      ${notes ? `<p>Notes: ${notes}</p>` : ""}
    `,
  });

  if (error) {
    throw error;
  }

  return true;
};
