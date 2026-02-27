"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [campaigns, setCampaigns] = useState<any[]>([]);

  useEffect(() => {
    // Check session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push("/login");
      } else {
        setUser(session.user);
        fetchCampaigns(session.user.id);
      }
    });
  }, [router]);

  const fetchCampaigns = async (userId: string) => {
    const { data, error } = await supabase
      .from("campaigns")
      .select("*")
      .eq("user_id", userId);
    if (!error) setCampaigns(data || []);
  };

  const createCampaign = async () => {
    const name = prompt("Campaign Name (e.g., 'Tech CEOs in SF')");
    const keyword = prompt("Search Keyword (e.g., 'software ceo san francisco')");
    
    if (name && keyword && user) {
      const { data, error } = await supabase
        .from("campaigns")
        .insert([{ user_id: user.id, name, keyword, status: "active" }])
        .select();

      if (error) {
        alert("Error creating campaign: " + error.message);
      } else {
        setCampaigns([...campaigns, ...data]);
      }
    }
  };

  if (!user) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.email}</p>
        </div>
        <Button onClick={createCampaign}>+ New Campaign</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {campaigns.length === 0 ? (
          <p className="text-muted-foreground col-span-full">No active campaigns. Create one to start finding leads.</p>
        ) : (
          campaigns.map((c) => (
            <div key={c.id} className="border p-4 rounded-lg shadow-sm bg-card">
              <h3 className="font-semibold text-lg">{c.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">Keyword: {c.keyword}</p>
              <span className={`inline-block px-2 py-1 rounded text-xs ${c.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100'}`}>
                {c.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
