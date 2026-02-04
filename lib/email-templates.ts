import nodemailer from 'nodemailer';

// إنشاء ناقل البريد الإلكتروني
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: process.env.EMAIL_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailOptions) {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@medresearch.com',
      to,
      subject,
      html,
    });

    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
}

// قوالب البريد الإلكتروني
export const emailTemplates = {
  paymentSuccess: (name: string, plan: string, amount: number, currency: string) => `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #14b8a6 0%, #10b981 100%); color: white; padding: 30px; text-align: center; }
        .content { padding: 30px; }
        .success-icon { width: 80px; height: 80px; background: white; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; font-size: 40px; }
        .button { display: inline-block; background: linear-gradient(135deg, #14b8a6 0%, #10b981 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin-top: 20px; }
        .details { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="success-icon">✓</div>
          <h1 style="margin: 0;">تم الدفع بنجاح!</h1>
        </div>
        <div class="content">
          <p>مرحباً <strong>${name}</strong>،</p>
          <p>شكراً لك على اشتراكك في MedResearch PRO! تم تفعيل حسابك بنجاح.</p>
          
          <div class="details">
            <h3 style="margin-top: 0;">تفاصيل الاشتراك:</h3>
            <p><strong>الخطة:</strong> ${plan}</p>
            <p><strong>المبلغ المدفوع:</strong> ${amount} ${currency}</p>
            <p><strong>التاريخ:</strong> ${new Date().toLocaleDateString('ar-SA')}</p>
          </div>
          
          <p>يمكنك الآن الاستفادة من جميع المميزات المتقدمة:</p>
          <ul>
            <li>أبحاث طبية غير محدودة</li>
            <li>الوصول لأكثر من 50 تخصص طبي</li>
            <li>تصدير بصيغة PDF و Word</li>
            <li>أولوية في الدعم الفني</li>
          </ul>
          
          <div style="text-align: center;">
            <a href="${process.env.NEXTAUTH_URL}/dashboard" class="button">انتقل إلى لوحة التحكم</a>
          </div>
        </div>
        <div class="footer">
          <p>© 2026 MedResearch PRO. جميع الحقوق محفوظة.</p>
          <p>إذا كان لديك أي استفسار، تواصل معنا على <a href="mailto:support@medresearch.com">support@medresearch.com</a></p>
        </div>
      </div>
    </body>
    </html>
  `,

  paymentFailed: (name: string, reason?: string) => `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; padding: 30px; text-align: center; }
        .content { padding: 30px; }
        .error-icon { width: 80px; height: 80px; background: white; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; font-size: 40px; }
        .button { display: inline-block; background: linear-gradient(135deg, #14b8a6 0%, #10b981 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin-top: 20px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="error-icon">✗</div>
          <h1 style="margin: 0;">فشلت عملية الدفع</h1>
        </div>
        <div class="content">
          <p>مرحباً <strong>${name}</strong>،</p>
          <p>نأسف لإبلاغك بأن عملية الدفع لم تكتمل بنجاح.</p>
          
          ${reason ? `<p><strong>السبب:</strong> ${reason}</p>` : ''}
          
          <p>يرجى المحاولة مرة أخرى أو التواصل معنا إذا استمرت المشكلة.</p>
          
          <div style="text-align: center;">
            <a href="${process.env.NEXTAUTH_URL}/pricing" class="button">إعادة المحاولة</a>
          </div>
        </div>
        <div class="footer">
          <p>© 2026 MedResearch PRO. جميع الحقوق محفوظة.</p>
          <p>إذا كان لديك أي استفسار، تواصل معنا على <a href="mailto:support@medresearch.com">support@medresearch.com</a></p>
        </div>
      </div>
    </body>
    </html>
  `,
};
