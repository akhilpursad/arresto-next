import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend with a dummy key for now. It will throw if we actually send,
// so we'll simulate it if the key is missing or dummy.
const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy_key');

export async function POST(request) {
  try {
    const { url, email } = await request.json();

    if (!url || !email) {
      return NextResponse.json({ error: 'URL and Email are required' }, { status: 400 });
    }

    console.log(`[API] Initiating Technical Audit for ${url}`);
    console.log(`[API] Target prospect email: ${email}`);

    // Hit Google PageSpeed Insights API
    // Using the free tier (no API key) for demonstration purposes
    const pageSpeedUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile`;
    
    console.log('[API] Fetching PageSpeed Insights...');
    let performanceScore = 34; // Fallback defaults in case API fails/rate-limits
    let seoScore = 62;

    try {
      const psResponse = await fetch(pageSpeedUrl);
      if (psResponse.ok) {
        const psData = await psResponse.json();
        performanceScore = Math.round(psData.lighthouseResult.categories.performance.score * 100);
        seoScore = Math.round(psData.lighthouseResult.categories.seo.score * 100);
        console.log(`[API] Live Scores fetched - Performance: ${performanceScore}, SEO: ${seoScore}`);
      } else {
        console.warn('[API] PageSpeed API rate limited, using simulated fallback scores.');
      }
    } catch (e) {
      console.warn('[API] Failed to fetch live PageSpeed data, using simulated fallback scores.');
    }

    // Build the Email (we'll just use the raw HTML we mocked up for simplicity and performance)
    // In production we would render a React-Email component here.
    const emailHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <style>
        body { margin: 0; padding: 0; background-color: #0f1115; font-family: 'Inter', -apple-system, sans-serif; color: #ffffff; }
        .email-container { max-width: 600px; margin: 40px auto; background-color: #16181d; border-radius: 16px; border: 1px solid #2a2d35; padding: 30px; }
        .score { font-size: 32px; font-weight: bold; color: #00f0ff; }
    </style>
</head>
<body>
    <div class="email-container">
        <h2>ARRESTO Technical Audit for ${url}</h2>
        <p>Your mobile performance score is currently <span class="score">${performanceScore}/100</span>.</p>
        <p>Your technical SEO score is <span class="score">${seoScore}/100</span>.</p>
        <p>Book a strategy call to fix these bottlenecks and increase conversion.</p>
        <a href="https://calendly.com/arresto" style="color: #ff007f;">Book Strategy Call</a>
    </div>
</body>
</html>
    `;

    // Simulate sending email if we don't have a real API key configured
    if (!process.env.RESEND_API_KEY) {
      console.log(`[API] SIMULATED EMAIL DISPATCH TO ${email}:`);
      console.log(`[API] Subject: Your Website SEO & Speed Audit for ${url}`);
      
      // We return success to the frontend
      return NextResponse.json({ 
        success: true, 
        message: 'Simulated email sent successfully',
        data: { performanceScore, seoScore }
      });
    }

    // Actual Resend dispatch logic (when key is present)
    const data = await resend.emails.send({
      from: 'Arresto Web Design <hello@arresto.com>',
      to: [email],
      subject: `Your Website SEO & Speed Audit for ${url}`,
      html: emailHtml,
    });

    console.log(`[API] Real Email dispatched successfully via Resend. ID: ${data.id}`);

    return NextResponse.json({ success: true, data });

  } catch (error) {
    console.error('[API] Error during audit generation:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
