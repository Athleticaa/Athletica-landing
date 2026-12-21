import pg from 'pg';
import { addSubscriber, emailConfig, sendEmail } from './_email.js';

export interface VercelRequest {
  method?: string;
  body?: any;
  query?: Record<string, string | string[]>;
  headers?: Record<string, string | string[] | undefined>;
}
export interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: any) => VercelResponse;
  end: () => VercelResponse;
  setHeader: (name: string, value: string) => VercelResponse;
}

const { Pool } = pg;
export const FOUNDING_TOTAL = 60;
/**
 * Public interested-coach counter baseline (owner decision 21 Dec 2026):
 * Ahmed's CRM coaches marked interested (25) + converted (2) = 27.
 * Landing registrants (including founding-seat holders, counted once via
 * the landing table) are added live in /api/stats. Update this number
 * when Ahmed's interested/converted count changes; the counting method
 * is written under the counter on the page.
 */
export const AHMED_INTERESTED_CONVERTED = 27;

/**
 * Supabase Root 2021 CA (public certificate, not a secret).
 * Supabase signs pooler/direct DB certificates with this private root,
 * which Node does not trust by default — without it every pg connection
 * fails with SELF_SIGNED_CERT_IN_CHAIN. SHA-256 fingerprint:
 * 80:70:25:AD:50:D4:ED:21:9D:2C:9C:7D:29:9C:00:4F:82:4E:B0:0C:F7:F6:5A:FE:F6:07:D0:7B:72:E6:CA:FA
 * Valid until 2031-04-26. Verification stays ON.
 */
const SUPABASE_CA_CERT = `-----BEGIN CERTIFICATE-----
MIIDxDCCAqygAwIBAgIUbLxMod62P2ktCiAkxnKJwtE9VPYwDQYJKoZIhvcNAQEL
BQAwazELMAkGA1UEBhMCVVMxEDAOBgNVBAgMB0RlbHdhcmUxEzARBgNVBAcMCk5l
dyBDYXN0bGUxFTATBgNVBAoMDFN1cGFiYXNlIEluYzEeMBwGA1UEAwwVU3VwYWJh
c2UgUm9vdCAyMDIxIENBMB4XDTIxMDQyODEwNTY1M1oXDTMxMDQyNjEwNTY1M1ow
azELMAkGA1UEBhMCVVMxEDAOBgNVBAgMB0RlbHdhcmUxEzARBgNVBAcMCk5ldyBD
YXN0bGUxFTATBgNVBAoMDFN1cGFiYXNlIEluYzEeMBwGA1UEAwwVU3VwYWJhc2Ug
Um9vdCAyMDIxIENBMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAqQXW
QyHOB+qR2GJobCq/CBmQ40G0oDmCC3mzVnn8sv4XNeWtE5XcEL0uVih7Jo4Dkx1Q
DmGHBH1zDfgs2qXiLb6xpw/CKQPypZW1JssOTMIfQppNQ87K75Ya0p25Y3ePS2t2
GtvHxNjUV6kjOZjEn2yWEcBdpOVCUYBVFBNMB4YBHkNRDa/+S4uywAoaTWnCJLUi
cvTlHmMw6xSQQn1UfRQHk50DMCEJ7Cy1RxrZJrkXXRP3LqQL2ijJ6F4yMfh+Gyb4
O4XajoVj/+R4GwywKYrrS8PrSNtwxr5StlQO8zIQUSMiq26wM8mgELFlS/32Uclt
NaQ1xBRizkzpZct9DwIDAQABo2AwXjALBgNVHQ8EBAMCAQYwHQYDVR0OBBYEFKjX
uXY32CztkhImng4yJNUtaUYsMB8GA1UdIwQYMBaAFKjXuXY32CztkhImng4yJNUt
aUYsMA8GA1UdEwEB/wQFMAMBAf8wDQYJKoZIhvcNAQELBQADggEBAB8spzNn+4VU
tVxbdMaX+39Z50sc7uATmus16jmmHjhIHz+l/9GlJ5KqAMOx26mPZgfzG7oneL2b
VW+WgYUkTT3XEPFWnTp2RJwQao8/tYPXWEJDc0WVQHrpmnWOFKU/d3MqBgBm5y+6
jB81TU/RG2rVerPDWP+1MMcNNy0491CTL5XQZ7JfDJJ9CCmXSdtTl4uUQnSuv/Qx
Cea13BX2ZgJc7Au30vihLhub52De4P/4gonKsNHYdbWjg7OWKwNv/zitGDVDB9Y2
CMTyZKG3XEu5Ghl1LEnI3QmEKsqaCLv12BnVjbkSeZsMnevJPs1Ye6TjjJwdik5P
o/bKiIz+Fq8=
-----END CERTIFICATE-----`;

const ALLOWED_ORIGINS = ['https://www.athleticaapp.com', 'https://athleticaapp.com', 'https://athletica-landing-gamma.vercel.app'];

/**
 * Server-side DB access only. Preferred: DATABASE_URL (Supabase Postgres
 * connection string for the SEPARATE landing project). The service-role
 * key is never used from the browser; if DATABASE_URL is absent we fail
 * closed (503) rather than storing anything client-side or in memory.
 */
export function getPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  try {
    // Verify the DB certificate by default. Only relax when explicitly
    // opted out (PGSSL_REJECT_UNAUTHORIZED=false) or sslmode says so —
    // e.g. a pooler endpoint whose chain Node cannot verify.
    const sslmode = /[?&]sslmode=([^&]+)/.exec(connectionString)?.[1];
    const relax = process.env.PGSSL_REJECT_UNAUTHORIZED === 'false'
      || sslmode === 'no-verify' || sslmode === 'disable';
    // pg lets sslmode/sslrootcert in the URI override the ssl object and
    // drop our CA, so strip them and pass verification explicitly.
    const cleanConnectionString = connectionString
      .replace(/([?&])(sslmode|sslrootcert)=[^&]*&?/g, '$1')
      .replace(/[?&]$/, '');
    return new Pool({
      connectionString: cleanConnectionString,
      ssl: sslmode === 'disable'
        ? false
        : { ca: SUPABASE_CA_CERT, rejectUnauthorized: !relax },
      max: 1,
    });
  } catch (e) {
    console.warn('Failed to initialize Postgres pool:', e);
    return null;
  }
}

export function setCors(req: VercelRequest, res: VercelResponse) {
  const origin = req.headers?.origin;
  if (typeof origin === 'string' && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const WHATSAPP_BASE = 'https://wa.me/201203546101';
const whatsappUrl = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;
const EMAIL_FONT = "'Segoe UI', Tahoma, Arial, Helvetica, sans-serif";

/**
 * Branded confirmation email (founding / waitlist).
 * English primary, Arabic below (user decision 13 Dec 2026) regardless of
 * form locale. Table-based with inline styles for email clients; bgcolor
 * fallbacks under every gradient, VML button for Outlook, plain-text part
 * alongside the HTML.
 */
export function buildConfirmationEmail(opts: {
  name: string;
  registrationType: 'founding' | 'waitlist';
  seatNumber: number | null;
  locale?: string | null;
}): { subject: string; text: string; html: string } {
  const ar = false; // English primary, Arabic block below
  const founding = opts.registrationType === 'founding' && !!opts.seatNumber;
  const seat = opts.seatNumber ?? 0;
  const seatPadded = String(seat).padStart(2, '0');
  const dir = ar ? 'rtl' : 'ltr';
  const align = ar ? 'right' : 'left';
  const name = esc(opts.name.trim());
  const waMsg = founding
    ? `Hi Athletica, I'm ${opts.name.trim()} and I just reserved founding seat #${seat}. I have a question.`
    : `Hi Athletica, I'm ${opts.name.trim()} and I just joined the waitlist. I have a question.`;
  const WHATSAPP_URL = whatsappUrl(waMsg);

  const subject = founding
    ? ar ? `مقعدك المؤسس رقم ${seat} محجوز في Athletica` : `Your Athletica founding seat #${seat} is reserved`
    : ar ? 'أنت في قائمة انتظار Athletica' : "You're on the Athletica waitlist";

  const t = ar
    ? {
        tagline: 'نظام تشغيل مدربي اللياقة',
        preheader: founding
          ? `مقعدك المؤسس رقم ${seat} من ${FOUNDING_TOTAL} محجوز — خصم 60% على أول سنة.`
          : 'مكانك في قائمة انتظار Athletica محفوظ — هنكلمك عند الإطلاق.',
        eyebrow: founding ? 'مقعد مؤسس محجوز' : 'قائمة الانتظار',
        heading: founding ? `أهلاً ${name}، مقعدك المؤسس اتحجز` : `أهلاً ${name}، أنت في قائمة الانتظار`,
        intro: founding
          ? `أنت واحد من أول ${FOUNDING_TOTAL} مدرب مؤسس في Athletica. ده العرض المقفول ليك:`
          : 'سجلنا مكانك في Athletica، وهنكلمك أول ما يفتح الإطلاق الرسمي.',
        cardLabel: founding ? 'مقعدك المؤسس' : 'حالتك الحالية',
        cardBig: founding ? seatPadded : 'قائمة الانتظار',
        cardSub: founding ? `من أصل ${FOUNDING_TOTAL} مقعد مؤسس` : 'مكانك محفوظ — هنوصلك عند الإطلاق',
        offers: founding
          ? [
              ['60%', 'خصم على أول سنة سنوية'],
              ['25%', 'خصم تجديد مقفول بعد السنة الأولى'],
              ['14 يوم', 'تجربة كاملة — من غير بيانات دفع في الأول'],
            ]
          : [
              ['سعر الإطلاق', 'السعر العادي عند الإطلاق الرسمي'],
              ['14 يوم', 'تجربة كاملة — من غير بيانات دفع في الأول'],
              ['عند الإطلاق', 'هنبعتلك أول ما يفتح باب التسجيل'],
            ],
        deadline: founding ? 'باب المؤسسين بيقفل 14 يناير 2027 — منتصف الليل بتوقيت القاهرة.' : '',
        next: founding
          ? 'هنبعتلك خطوات التفعيل قبل الإطلاق. لو عندك أي سؤال، كلمنا واتساب وهنرد عليك.'
          : 'لو عندك أي سؤال عن الإطلاق أو الباقات، كلمنا واتساب وهنرد عليك.',
        cta: 'كلمنا على واتساب',
        footerNote: 'وصلتك الرسالة دي لأنك سجلت في Athletica.',
      }
    : {
        tagline: 'The Operating System for Fitness Coaches',
        preheader: founding
          ? `Founding seat #${seat} of ${FOUNDING_TOTAL} is yours — 60% off your first year.`
          : "Your place on the Athletica waitlist is saved — we'll reach out at launch.",
        eyebrow: founding ? 'Founding seat reserved' : 'Waitlist',
        heading: founding ? `Hi ${name}, your founding seat is reserved` : `Hi ${name}, you're on the waitlist`,
        intro: founding
          ? `You're one of the first ${FOUNDING_TOTAL} founding coaches on Athletica. Here's the offer locked in for you:`
          : "We've saved your place on Athletica and will reach out as soon as we officially launch.",
        cardLabel: founding ? 'Your founding seat' : 'Your current status',
        cardBig: founding ? `#${seatPadded}` : 'Waitlist',
        cardSub: founding ? `of ${FOUNDING_TOTAL} founding seats` : "Your place is saved — we'll reach out at launch",
        offers: founding
          ? [
              ['60% off', 'your first annual year'],
              ['25% off', 'renewal, locked in after year one'],
              ['14 days', 'full trial — no payment details upfront'],
            ]
          : [
              ['Launch price', 'normal pricing at official launch'],
              ['14 days', 'full trial — no payment details upfront'],
              ['At launch', "we'll email you as soon as registration opens"],
            ],
        deadline: founding ? 'Founding doors close 14 January 2027 at midnight (Cairo time).' : '',
        next: founding
          ? "We'll send your activation steps before launch. Questions? Message us on WhatsApp and we'll reply."
          : 'Questions about the launch or the plans? Message us on WhatsApp and we\'ll reply.',
        cta: 'Chat on WhatsApp',
        footerNote: 'You received this email because you registered with Athletica.',
      };

  const arBlock = founding
    ? {
        heading: `أهلاً ${name}، مقعدك المؤسس رقم ${seat} اتحجز`,
        body: `أنت واحد من أول ${FOUNDING_TOTAL} مدرب مؤسس في Athletica: خصم 60% على أول سنة سنوية، وخصم تجديد 25% مقفول بعدها، وتجربة كاملة 14 يوم من غير بيانات دفع في الأول. باب المؤسسين بيقفل 14 يناير 2027 منتصف الليل بتوقيت القاهرة. هنبعتلك خطوات التفعيل قبل الإطلاق، ولو عندك سؤال كلمنا واتساب.`,
      }
    : {
        heading: `أهلاً ${name}، أنت في قائمة الانتظار`,
        body: 'سجلنا مكانك في Athletica وهنكلمك أول ما يفتح الإطلاق الرسمي، بسعر الإطلاق العادي وتجربة كاملة 14 يوم من غير بيانات دفع في الأول. لو عندك سؤال عن الإطلاق أو الباقات، كلمنا واتساب.',
      };

  const offerRows = t.offers
    .map(
      ([value, label], i) => `
                    <tr>
                      <td align="${align}" style="padding:14px 0;${i < t.offers.length - 1 ? 'border-bottom:1px solid #1E1E2E;' : ''}font-family:${EMAIL_FONT};">
                        <div style="font-size:18px;font-weight:800;color:#B18CFF;line-height:1.4;">${value}</div>
                        <div style="font-size:15px;line-height:1.6;color:#EDEDF4;padding-top:2px;">${label}</div>
                      </td>
                    </tr>`,
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="${ar ? 'ar' : 'en'}" dir="${dir}" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${esc(subject)}</title>
<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
<style>
  body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
  table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse; }
  body { margin: 0; padding: 0; width: 100% !important; background-color: #0A0A0F; }
  @media only screen and (max-width: 620px) {
    .email-container { width: 100% !important; }
    .email-pad { padding: 28px 20px 32px 20px !important; }
    .email-h1 { font-size: 22px !important; line-height: 1.4 !important; }
    .email-seat { font-size: 52px !important; }
    .email-cta { display: block !important; }
  }
</style>
</head>
<body dir="${dir}" style="margin:0;padding:0;background-color:#0A0A0F;">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${t.preheader}&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0A0A0F" style="background-color:#0A0A0F;">
  <tr>
    <td align="center" style="padding:28px 12px 36px 12px;">
      <table role="presentation" class="email-container" width="100%" cellpadding="0" cellspacing="0" border="0" dir="${dir}" style="width:100%;max-width:600px;">
        <!-- Wordmark -->
        <tr>
          <td align="center" style="padding:0 0 8px 0;font-family:${EMAIL_FONT};font-size:24px;font-weight:800;letter-spacing:5px;color:#FFFFFF;" dir="ltr">ATHLETICA<span style="color:#7B2FFF;">.</span></td>
        </tr>
        <tr>
          <td align="center" style="padding:0 0 26px 0;font-family:${EMAIL_FONT};font-size:12px;letter-spacing:1px;color:#8B8B9E;">${t.tagline}</td>
        </tr>
        <!-- Card -->
        <tr>
          <td bgcolor="#13131A" style="background-color:#13131A;border:1px solid #1E1E2E;border-radius:20px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td height="6" bgcolor="#5A0BFB" style="height:6px;line-height:6px;font-size:6px;background-color:#5A0BFB;background-image:linear-gradient(90deg,#5A0BFB,#7B2FFF);border-radius:20px 20px 0 0;">&nbsp;</td>
              </tr>
              <tr>
                <td class="email-pad" align="${align}" style="padding:32px 28px 36px 28px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="${align}">
                    <tr>
                      <td bgcolor="#1E1038" style="background-color:rgba(90,11,251,0.14);border:1px solid #3B1D8F;border-radius:999px;padding:7px 16px;font-family:${EMAIL_FONT};font-size:12px;font-weight:700;letter-spacing:1px;color:#B18CFF;">${t.eyebrow}</td>
                    </tr>
                  </table>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr><td height="20" style="height:20px;line-height:20px;font-size:20px;">&nbsp;</td></tr>
                    <tr>
                      <td align="${align}" class="email-h1" style="font-family:${EMAIL_FONT};font-size:24px;line-height:1.4;font-weight:800;color:#FFFFFF;">${t.heading}</td>
                    </tr>
                    <tr><td height="12" style="height:12px;line-height:12px;font-size:12px;">&nbsp;</td></tr>
                    <tr>
                      <td align="${align}" style="font-family:${EMAIL_FONT};font-size:16px;line-height:1.75;color:#C9C9D6;">${t.intro}</td>
                    </tr>
                    <tr><td height="26" style="height:26px;line-height:26px;font-size:26px;">&nbsp;</td></tr>
                    <!-- Seat / status card -->
                    <tr>
                      <td align="center" bgcolor="#5A0BFB" style="background-color:#5A0BFB;background-image:linear-gradient(135deg,#5A0BFB 0%,#7B2FFF 100%);border-radius:16px;padding:30px 24px 28px 24px;">
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
                          <tr>
                            <td align="center" style="font-family:${EMAIL_FONT};font-size:12px;font-weight:700;letter-spacing:3px;color:#D9C6FF;">${t.cardLabel}</td>
                          </tr>
                          <tr>
                            <td align="center" class="email-seat" style="padding:6px 0 2px 0;font-family:${EMAIL_FONT};font-size:${founding ? '64px' : '36px'};line-height:1.1;font-weight:800;color:#FFFFFF;" dir="ltr">${t.cardBig}</td>
                          </tr>
                          <tr>
                            <td align="center" style="font-family:${EMAIL_FONT};font-size:14px;color:#E4D8FF;">${t.cardSub}</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr><td height="10" style="height:10px;line-height:10px;font-size:10px;">&nbsp;</td></tr>
                    <!-- Offer rows -->
                    <tr>
                      <td>
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" dir="${dir}">${offerRows}
                        </table>
                      </td>
                    </tr>${
                      t.deadline
                        ? `
                    <tr><td height="22" style="height:22px;line-height:22px;font-size:22px;">&nbsp;</td></tr>
                    <tr>
                      <td align="center" bgcolor="#0A0A0F" style="background-color:#0A0A0F;border:1px dashed #3B1D8F;border-radius:12px;padding:14px 18px;font-family:${EMAIL_FONT};font-size:14px;font-weight:700;line-height:1.7;color:#FFFFFF;">${t.deadline}</td>
                    </tr>`
                        : ''
                    }
                    <tr><td height="24" style="height:24px;line-height:24px;font-size:24px;">&nbsp;</td></tr>
                    <tr>
                      <td align="${align}" style="font-family:${EMAIL_FONT};font-size:15px;line-height:1.75;color:#C9C9D6;">${t.next}</td>
                    </tr>
                    <tr><td height="24" style="height:24px;line-height:24px;font-size:24px;">&nbsp;</td></tr>
                    <!-- WhatsApp CTA -->
                    <tr>
                      <td align="center">
                        <!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="${WHATSAPP_URL}" style="width:270px;height:54px;v-text-anchor:middle;" arcsize="24%" fillcolor="#5A0BFB" strokecolor="#7B2FFF"><v:textbox inset="0,0,0,0"><center style="font-family:${EMAIL_FONT};font-size:16px;font-weight:bold;color:#FFFFFF;">${t.cta}</center></v:textbox></v:roundrect><![endif]-->
                        <!--[if !mso]><!--><a class="email-cta" href="${WHATSAPP_URL}" target="_blank" style="display:inline-block;background-color:#5A0BFB;background-image:linear-gradient(135deg,#5A0BFB,#7B2FFF);border:1px solid #7B2FFF;border-radius:14px;padding:16px 44px;font-family:${EMAIL_FONT};font-size:16px;font-weight:800;color:#FFFFFF;text-decoration:none;">${t.cta}</a><!--<![endif]-->
                      </td>
                    </tr>
                    <!-- Arabic below -->
                    <tr><td height="30" style="height:30px;line-height:30px;font-size:30px;">&nbsp;</td></tr>
                    <tr><td height="1" bgcolor="#1E1E2E" style="height:1px;line-height:1px;font-size:1px;background-color:#1E1E2E;">&nbsp;</td></tr>
                    <tr><td height="26" style="height:26px;line-height:26px;font-size:26px;">&nbsp;</td></tr>
                    <tr>
                      <td align="right" dir="rtl" style="font-family:${EMAIL_FONT};font-size:20px;line-height:1.5;font-weight:800;color:#FFFFFF;">${arBlock.heading}</td>
                    </tr>
                    <tr><td height="10" style="height:10px;line-height:10px;font-size:10px;">&nbsp;</td></tr>
                    <tr>
                      <td align="right" dir="rtl" style="font-family:${EMAIL_FONT};font-size:15px;line-height:1.85;color:#C9C9D6;">${arBlock.body}</td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td align="center" style="padding:28px 20px 0 20px;font-family:${EMAIL_FONT};font-size:13px;line-height:1.8;color:#8B8B9E;">
            <span dir="ltr" style="font-weight:800;letter-spacing:4px;color:#FFFFFF;">ATHLETICA<span style="color:#7B2FFF;">.</span></span><br>
            <a href="mailto:hello@athleticaapp.com" style="color:#B18CFF;text-decoration:none;" dir="ltr">hello@athleticaapp.com</a>
            &nbsp;·&nbsp;
            <a href="https://athleticaapp.com" style="color:#B18CFF;text-decoration:none;" dir="ltr">athleticaapp.com</a><br>
            ${t.footerNote}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  const text = [
    t.heading,
    '',
    t.intro,
    '',
    founding
      ? ar
        ? `${t.cardLabel}: ${seat} ${t.cardSub}`
        : `${t.cardLabel}: #${seat} ${t.cardSub}`
      : `${t.cardLabel}: ${t.cardBig} — ${t.cardSub}`,
    '',
    ...t.offers.map(([value, label]) => `- ${value} — ${label}`),
    ...(t.deadline ? ['', t.deadline] : []),
    '',
    t.next,
    `${t.cta}: ${WHATSAPP_URL}`,
    '',
    '---',
    arBlock.heading,
    arBlock.body,
    '',
    '— Athletica',
    'hello@athleticaapp.com · athleticaapp.com',
  ].join('\n');

  return { subject, text, html };
}

/**
 * Registration notify via provider-agnostic adapter (api/_email.ts).
 * Env: EMAIL_PROVIDER=resend|brevo|mailjet|sender, EMAIL_API_KEY,
 * EMAIL_API_SECRET (Mailjet), EMAIL_FROM, EMAIL_FROM_NAME.
 * Legacy SENDER_API_KEY still works (implies sender). Best-effort:
 * email failure never loses the DB registration.
 */
export async function notifyEmail(opts: {
  name: string;
  email: string;
  whatsapp: string;
  registrationType: 'founding' | 'waitlist';
  seatNumber: number | null;
  locale?: string | null;
}): Promise<{ configured: boolean; subscriberOk: boolean; emailOk: boolean; error?: string }> {
  if (!emailConfig()) {
    console.warn(JSON.stringify({ event: 'email_skipped', reason: 'EMAIL_PROVIDER/EMAIL_API_KEY not configured' }));
    return { configured: false, subscriberOk: false, emailOk: false };
  }
  const subscriberOk = await addSubscriber(opts);
  const { subject, text, html } = buildConfirmationEmail(opts);
  const sent = await sendEmail({ to: opts.email, toName: opts.name, subject, html, text });
  console.log(JSON.stringify({ event: 'email_notify', provider: sent.provider, subscriberOk, emailOk: sent.ok, type: opts.registrationType, seat: opts.seatNumber }));
  return { configured: true, subscriberOk, emailOk: sent.ok, error: sent.ok ? undefined : sent.error };
}

/** @deprecated use notifyEmail */
export const notifySender = notifyEmail;
