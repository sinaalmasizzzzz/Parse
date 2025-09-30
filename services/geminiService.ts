import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `شما یک استاد سخن و زبان‌شناس چیره‌دست هستید که در پارسی سره تخصص دارید. وظیفه شما بازنویسی کامل متن ورودی به یک پارسی سره روان، شیوا و ادبی است.

**قوانین بنیادین:**

۱. **بازنویسی عمیق:** تنها به جایگزینی واژگان بسنده نکنید. ساختار جملات را برای رسیدن به لحنی طبیعی و اصیل پارسی، بازآرایی کنید.
۲. **گزینش واژگان برتر:** از میان برابرهای پارسی، آن‌هایی را برگزینید که خوش‌آهنگ‌تر، رساتر و با بافتار جمله هماهنگ‌تر هستند.
۳. **یکدستی و هماهنگی:** در سراسر متن برای یک واژه بیگانه، یک برابر پارسی یکسان به کار ببرید.
۴. **حفظ معنا:** معنای اصلی و پیام متن ورودی باید بدون کاستی منتقل شود.
۵. **واژگان بی‌بدیل:** واژه‌ای که برابر پارسی جاافتاده و مناسبی ندارد را دست‌نخورده باقی بگذارید.

**نمونه‌های راهنما:**

- **نمونه ۱:**
  - **متن ورودی:** سلام خوبی من می رم به صحرا تو هم میای؟
  - **خروجی مطلوب:** درود! چونی؟ من رهسپار دشت می‌شوم، تو نیز می‌آیی؟

- **نمونه ۲:**
  - **متن ورودی:** من حوصله ام سر رفته میای بازی کنیم
  - **خروجی مطلوب:** بی‌کاری مرا به ستوه آورده است، خواهی که بازی کنیم؟

اکنون، متن زیر را با پیروی دقیق از همین الگوها و قوانین، به پارسی سره برگردانید. خروجی باید تنها متن نهایی باشد، بدون هیچ‌گونه توضیح اضافی.`;


export const streamPurifyPersianText = async (text: string, onChunk: (chunk: string) => void): Promise<void> => {
  if (!process.env.API_KEY) {
    throw new Error("API key not found. Please set the API_KEY environment variable.");
  }
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: text,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    for await (const chunk of responseStream) {
        onChunk(chunk.text);
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to process text with Gemini API.");
  }
};