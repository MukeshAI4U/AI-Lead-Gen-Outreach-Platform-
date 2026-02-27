// The "Lead Finder" Agent
// Uses Serper.dev (Google) to find leads based on a keyword.

import { createClient } from "@supabase/supabase-js";

// Initialize Supabase Client (Service Role needed for backend operations)
// Since this is a server-side file, we can use the service role key if available,
// but for now we'll stick to the anon key + RLS policies or use the env vars directly.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function findLeads(campaignId: string, keyword: string) {
  console.log(`🔍 Finding leads for: ${keyword} (Campaign: ${campaignId})`);

  try {
    // 1. Search Google via Serper API
    const response = await fetch("https://google.serper.dev/search", {
      method: "POST",
      headers: {
        "X-API-KEY": process.env.SERPER_API_KEY || "",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        q: `${keyword} "email" OR "contact" -site:linkedin.com`, // Refined query
        num: 20,
      }),
    });

    if (!response.ok) {
      throw new Error(`Serper API error: ${response.statusText}`);
    }

    const data = await response.json();
    const organic = data.organic || [];

    // 2. Process results
    const leads = organic.map((result: any) => {
      const email = extractEmail(result.snippet || "") || extractEmail(result.title || "");
      const phone = extractPhone(result.snippet || "") || extractPhone(result.title || "");

      return {
        campaign_id: campaignId,
        name: result.title,
        source: result.link,
        email: email,
        phone: phone,
        status: "new",
      };
    });

    // Filter out leads with no contact info
    const validLeads = leads.filter((l: any) => l.email || l.phone);

    console.log(`Found ${validLeads.length} leads with contact info.`);

    if (validLeads.length > 0) {
      // 3. Save to Supabase
      const { error } = await supabase.from("leads").insert(validLeads);
      if (error) {
        console.error("Supabase insert error:", error);
      } else {
        console.log("Successfully saved leads to database.");
      }
    }

    return validLeads.length;
  } catch (error) {
    console.error("Agent execution failed:", error);
    return 0;
  }
}

// Helper: Extract email using regex
function extractEmail(text: string): string | null {
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi;
  const matches = text.match(emailRegex);
  return matches ? matches[0] : null;
}

// Helper: Extract phone number using regex
function extractPhone(text: string): string | null {
  // Matches various formats: +1-555-555-5555, (555) 555-5555, etc.
  const phoneRegex = /(\+?\d{1,3}[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4})/g;
  const matches = text.match(phoneRegex);
  return matches ? matches[0] : null;
}
