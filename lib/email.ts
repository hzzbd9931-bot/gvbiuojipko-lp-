import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const fromEmail = process.env.EMAIL_FROM || 'noreply@medresearch.pro';

// قالب البريد الأساسي
function getEmailTemplate(content: string, title: string) {
  return `
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0a0a0f; color: #ffffff;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 40px;">
      <h1 style="font-size: 28px; margin: 0;">
        <span style="color: #ffffff;">Med</span><span style="color: #14b8a6;">Research</span>
        <span style="background: linear-gradient(to right, #f59e0b, #f97316); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-size: 14px; margin-right: 8px;">PRO</span>
      </h1>
    </div>
    
    <!-- Content -->
    <div style="background-color: rgba(255, 255, 255, 0.05); border-radius: 16px; padding: 32px; border: 1px solid rgba(255, 255, 255, 0.1);">
      ${content}
    </div>
    
    <!-- Footer -->
    <div style="text-align: center; margin-top: 40px; color: #64748b; font-size: 12px;">
      <p>© ${new Date().getFullYear()} MedResearch PRO. جميع الحقوق محفوظة.</p>
      <p style="margin-top: 8px;">هذه الرسالة آلية، يرجى عدم الرد عليها.</p>
    </div>
  </div>
</body>
</html>
  `;
}

// إرسال رمز التحقق
export async function sendVerificationCode(email: string, code: string) {
  const content = `
    <h2 style="color: #ffffff; font-size: 24px; margin: 0 0 16px 0;">رمز التحقق</h2>
    <p style="color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
      استخدم الرمز التالي للتحقق من حسابك:
    </p>
    <div style="background: linear-gradient(to right, rgba(20, 184, 166, 0.2), rgba(16, 185, 129, 0.2)); border-radius: 12px; padding: 24px; text-align: center; margin: 24px 0;">
      <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #14b8a6;">${code}</span>
    </div>
    <p style="color: #64748b; font-size: 14px; margin: 24px 0 0 0;">
      هذا الرمز صالح لمدة 10 دقائق فقط.
    </p>
  `;

  try {
    await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: 'رمز التحقق - MedResearch PRO',
      html: getEmailTemplate(content, 'رمز التحقق'),
    });
    return { success: true };
  } catch (error) {
    console.error('Error sending verification email:', error);
    return { success: false, error };
  }
}

// إرسال رابط إعادة تعيين كلمة المرور
export async function sendPasswordResetEmail(email: string, resetUrl: string) {
  const content = `
    <h2 style="color: #ffffff; font-size: 24px; margin: 0 0 16px 0;">إعادة تعيين كلمة المرور</h2>
    <p style="color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
      لقد طلبت إعادة تعيين كلمة المرور الخاصة بك. اضغط على الزر أدناه لإنشاء كلمة مرور جديدة:
    </p>
    <div style="text-align: center; margin: 32px 0;">
      <a href="${resetUrl}" style="display: inline-block; background: linear-gradient(to right, #14b8a6, #10b981); color: #ffffff; text-decoration: none; padding: 16px 32px; border-radius: 12px; font-weight: bold; font-size: 16px;">
        إعادة تعيين كلمة المرور
      </a>
    </div>
    <p style="color: #64748b; font-size: 14px; margin: 24px 0 0 0;">
      هذا الرابط صالح لمدة ساعة واحدة فقط. إذا لم تطلب إعادة تعيين كلمة المرور، يمكنك تجاهل هذه الرسالة.
    </p>
  `;

  try {
    await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: 'إعادة تعيين كلمة المرور - MedResearch PRO',
      html: getEmailTemplate(content, 'إعادة تعيين كلمة المرور'),
    });
    return { success: true };
  } catch (error) {
    console.error('Error sending reset email:', error);
    return { success: false, error };
  }
}

// إرسال رسالة الترحيب
export async function sendWelcomeEmail(email: string, name: string) {
  const content = `
    <h2 style="color: #ffffff; font-size: 24px; margin: 0 0 16px 0;">مرحباً ${name}! 👋</h2>
    <p style="color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
      شكراً لانضمامك إلى MedResearch PRO! نحن سعداء بوجودك معنا.
    </p>
    <p style="color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
      يمكنك الآن البدء في إنشاء أبحاث طبية احترافية باستخدام الذكاء الاصطناعي.
    </p>
    <div style="text-align: center; margin: 32px 0;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL}" style="display: inline-block; background: linear-gradient(to right, #14b8a6, #10b981); color: #ffffff; text-decoration: none; padding: 16px 32px; border-radius: 12px; font-weight: bold; font-size: 16px;">
        ابدأ الآن
      </a>
    </div>
  `;

  try {
    await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: 'مرحباً بك في MedResearch PRO! 🎉',
      html: getEmailTemplate(content, 'مرحباً بك'),
    });
    return { success: true };
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return { success: false, error };
  }
}

// إرسال إشعار نجاح الدفع
export async function sendPaymentSuccessEmail(
  email: string,
  name: string,
  plan: string,
  amount: number,
  currency: string
) {
  const content = `
    <h2 style="color: #ffffff; font-size: 24px; margin: 0 0 16px 0;">تم الدفع بنجاح! ✅</h2>
    <p style="color: #94a3b8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
      شكراً لك ${name}! تم تفعيل اشتراكك بنجاح.
    </p>
    <div style="background-color: rgba(255, 255, 255, 0.05); border-radius: 12px; padding: 20px; margin: 24px 0;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="color: #64748b; padding: 8px 0;">الخطة:</td>
          <td style="color: #ffffff; text-align: left; padding: 8px 0; font-weight: bold;">${plan}</td>
        </tr>
        <tr>
          <td style="color: #64748b; padding: 8px 0;">المبلغ:</td>
          <td style="color: #14b8a6; text-align: left; padding: 8px 0; font-weight: bold;">${amount} ${currency}</td>
        </tr>
        <tr>
          <td style="color: #64748b; padding: 8px 0;">التاريخ:</td>
          <td style="color: #ffffff; text-align: left; padding: 8px 0;">${new Date().toLocaleDateString('ar-SA')}</td>
        </tr>
      </table>
    </div>
    <div style="text-align: center; margin: 32px 0;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" style="display: inline-block; background: linear-gradient(to right, #14b8a6, #10b981); color: #ffffff; text-decoration: none; padding: 16px 32px; border-radius: 12px; font-weight: bold; font-size: 16px;">
        الذهاب للوحة التحكم
      </a>
    </div>
  `;

  try {
    await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: 'تم الدفع بنجاح - MedResearch PRO',
      html: getEmailTemplate(content, 'تم الدفع بنجاح'),
    });
    return { success: true };
  } catch (error) {
    console.error('Error sending payment email:', error);
    return { success: false, error };
  }
}
