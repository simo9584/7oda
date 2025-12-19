// Email utility functions for sending notifications

export async function sendFileApprovedEmail(to: string, fileTitle: string): Promise<void> {
  try {
    const response = await fetch("/api/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to,
        subject: "تمت الموافقة على ملفك - منصة الطلاب",
        html: `
          <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb;">
            <div style="background-color: white; border-radius: 8px; padding: 30px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <div style="text-align: center; margin-bottom: 30px;">
                <div style="display: inline-block; background-color: #10b981; color: white; padding: 15px; border-radius: 50%; font-size: 40px; margin-bottom: 20px;">
                  ✓
                </div>
                <h1 style="color: #10b981; margin: 0; font-size: 24px;">تمت الموافقة على ملفك!</h1>
              </div>
              
              <p style="color: #374151; font-size: 16px; line-height: 1.6;">
                نحن سعداء بإخبارك أن ملفك قد تمت الموافقة عليه ونشره على المنصة.
              </p>
              
              <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 0; color: #6b7280; font-size: 14px; margin-bottom: 5px;">عنوان الملف:</p>
                <p style="margin: 0; color: #111827; font-size: 18px; font-weight: bold;">${fileTitle}</p>
              </div>
              
              <p style="color: #374151; font-size: 16px; line-height: 1.6;">
                شكراً لمساهمتك في إثراء محتوى المنصة ومساعدة زملائك الطلاب!
              </p>
              
              <div style="text-align: center; margin-top: 30px;">
                <p style="color: #9ca3af; font-size: 14px;">
                  منصة الطلاب - مكتبتك الرقمية للتميز الأكاديمي
                </p>
              </div>
            </div>
          </div>
        `,
        text: `تمت الموافقة على ملفك: ${fileTitle}. شكراً لمساهمتك في إثراء محتوى المنصة!`,
      }),
    })

    if (!response.ok) {
      console.error("Failed to send approval email")
    }
  } catch (error) {
    console.error("Error sending approval email:", error)
  }
}

export async function sendFileRejectedEmail(to: string, fileTitle: string, reason?: string): Promise<void> {
  try {
    const response = await fetch("/api/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to,
        subject: "ملاحظة بخصوص ملفك - منصة الطلاب",
        html: `
          <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb;">
            <div style="background-color: white; border-radius: 8px; padding: 30px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <div style="text-align: center; margin-bottom: 30px;">
                <div style="display: inline-block; background-color: #ef4444; color: white; padding: 15px; border-radius: 50%; font-size: 40px; margin-bottom: 20px;">
                  ✕
                </div>
                <h1 style="color: #ef4444; margin: 0; font-size: 24px;">ملاحظة بخصوص ملفك</h1>
              </div>
              
              <p style="color: #374151; font-size: 16px; line-height: 1.6;">
                نأسف لإخبارك أن ملفك لم يتم قبوله في الوقت الحالي.
              </p>
              
              <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 0; color: #6b7280; font-size: 14px; margin-bottom: 5px;">عنوان الملف:</p>
                <p style="margin: 0; color: #111827; font-size: 18px; font-weight: bold; margin-bottom: 15px;">${fileTitle}</p>
                
                ${
                  reason
                    ? `
                  <p style="margin: 0; color: #6b7280; font-size: 14px; margin-bottom: 5px;">السبب:</p>
                  <p style="margin: 0; color: #111827; font-size: 16px;">${reason}</p>
                `
                    : ""
                }
              </div>
              
              <p style="color: #374151; font-size: 16px; line-height: 1.6;">
                يمكنك تحسين الملف وإعادة رفعه مرة أخرى. نحن نقدر جهودك ونتطلع لمساهماتك المستقبلية!
              </p>
              
              <div style="text-align: center; margin-top: 30px;">
                <p style="color: #9ca3af; font-size: 14px;">
                  منصة الطلاب - مكتبتك الرقمية للتميز الأكاديمي
                </p>
              </div>
            </div>
          </div>
        `,
        text: `لم يتم قبول ملفك: ${fileTitle}.${reason ? ` السبب: ${reason}` : ""} يمكنك تحسين الملف وإعادة رفعه مرة أخرى.`,
      }),
    })

    if (!response.ok) {
      console.error("Failed to send rejection email")
    }
  } catch (error) {
    console.error("Error sending rejection email:", error)
  }
}
