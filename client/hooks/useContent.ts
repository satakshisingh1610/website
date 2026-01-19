import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { WebsiteContent } from "@shared/types";

export function useContent(section: string) {
  const [content, setContent] = useState<WebsiteContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchContent = async () => {
    console.log(`[useContent] 🔍 Fetching content for section: "${section}"`);
    setLoading(true);
    try {
      const { data, error: fetchError } = await supabase
        .from("website_content")
        .select("*")
        .eq("section", section)
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (fetchError) {
        console.error(`[useContent] ❌ Error fetching "${section}":`, fetchError);
        throw fetchError;
      }

      console.log(`[useContent] ✅ Fetched "${section}":`, data ? "Found data" : "No data found");
      if (data) {
        console.log(`[useContent] 📦 Content data:`, JSON.stringify(data.content, null, 2));
      }

      setContent(data || null);
      setError(null);
    } catch (err: any) {
      console.error(`[useContent] ❌ Exception fetching "${section}":`, err);
      setError(err.message);
      setContent(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section]);

  const updateContent = async (contentData: Record<string, any>) => {
    console.log(`[useContent] 💾 Updating content for section: "${section}"`);
    console.log(`[useContent] 📝 Content to save:`, JSON.stringify(contentData, null, 2));
    try {
      // Use upsert with onConflict to ensure proper conflict resolution
      const { data, error: updateError } = await supabase
        .from("website_content")
        .upsert(
          {
            section,
            content: contentData,
            updated_at: new Date().toISOString(),
          },
          {
            onConflict: "section",
          }
        )
        .select()
        .single();

      if (updateError) {
        console.error(`[useContent] ❌ Error updating "${section}":`, updateError);
        throw updateError;
      }

      console.log(`[useContent] ✅ Successfully updated "${section}"`);
      console.log(`[useContent] 📦 Updated data:`, JSON.stringify(data, null, 2));

      // Update local state
      setContent(data);
      
      // IMPORTANT: Refetch to ensure all components see the update
      await fetchContent();

      return { success: true };
    } catch (err: any) {
      console.error(`[useContent] ❌ Exception updating "${section}":`, err);
      return { success: false, error: err.message };
    }
  };

  return { content, loading, error, updateContent, refetch: fetchContent };
}
