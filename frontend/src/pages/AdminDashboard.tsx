import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useContent } from "@/hooks/useContent";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut, Plus, Trash2, Image as ImageIcon, Layout } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { toast } from "react-hot-toast";

/* ================= CMS HELPERS ================= */

const CMSSection = ({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) => (
  <div className="space-y-4 border-b pb-10 mb-10 last:border-0">
    <div className="flex flex-col gap-1">
      <h3 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
        <div className="w-1.5 h-6 bg-[#5B3DF5] rounded-full" /> {title}
      </h3>
      <p className="text-sm text-neutral-500 max-w-2xl">{desc}</p>
    </div>
    <div className="pt-2">{children}</div>
  </div>
);

const ImageEditor = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) => (
  <div className="space-y-3 p-4 rounded-xl border bg-neutral-50/50 border-dashed border-neutral-300">
    <Label className="text-xs font-bold uppercase tracking-wider text-neutral-500">{label}</Label>
    <div className="flex gap-4 items-start">
      <div className="flex-1 space-y-2">
        <Input 
          placeholder="Paste Image URL (e.g. /dashboard.png or https://...)" 
          value={value} 
          onChange={(e) => onChange(e.target.value)} 
          className="bg-white"
        />
        <p className="text-[10px] text-neutral-400">Recommended: Use clear PNG or SVG files for logos.</p>
      </div>
      <div className="w-20 h-20 rounded-lg border bg-white flex items-center justify-center overflow-hidden shrink-0">
        {value ? (
          <img src={value} alt="Preview" className="w-full h-full object-contain p-1" />
        ) : (
          <ImageIcon className="text-neutral-300 w-6 h-6" />
        )}
      </div>
    </div>
  </div>
);

export default function AdminDashboard() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  // Content Hooks
  const hero = useContent("hero");
  const cards = useContent("cards");
  const pricing = useContent("pricing");
  const features = useContent("features");
  const support = useContent("support");

  const [saving, setSaving] = useState<string | null>(null);

  // Unified State for all pages (simple, beginner-friendly shapes)
  const [cmsData, setCmsData] = useState<any>({
    home: {
      hero: {},
      cards: {
        partner_logos: [],
        effortless_features: [],
        smart_hr_features: [],
        pricing_plans: [],
        stats: [],
        faqs: [],
      },
    },
    features: {
      heroTitle: "",
      heroDescription: "",
      features_blocks: [],
      faqs: [],
      cta_text: "",
      cta_image: "",
    },
    pricing: {
      heroTitle: "",
      heroDesc: "",
      pricing_sections: [],
      faqs: [],
      cta_title: "",
      cta_description: "",
      cta_button_text: "",
      cta_image: "",
    },
    support: {
      heroTitle: "",
      heroDesc: "",
      form_fields: [],
      employeeRanges: [],
      faqs: [],
      cta_title: "",
      cta_description: "",
      cta_button_text: "",
    },
  });

  useEffect(() => {
    if (!loading && !user) navigate("/admin");

    setCmsData((prev: any) => ({
      home: {
        hero: hero.content?.content || prev.home.hero,
        cards: cards.content?.content || prev.home.cards,
      },
      features: features.content?.content || prev.features,
      pricing: pricing.content?.content || prev.pricing,
      support: support.content?.content || prev.support,
    }));
  }, [loading, user, hero.content, cards.content, pricing.content, features.content, support.content, navigate]);

  const onSave = async (page: string, updateFn: any) => {
    console.log(`[AdminDashboard] 💾 Saving ${page} page...`);
    setSaving(page);
    const res = await updateFn(cmsData[page]);
    setSaving(null);
    
    if (res.success) {
      console.log(`[AdminDashboard] ✅ Successfully saved ${page}`);
      toast.success(`${page.toUpperCase()} updated!`);
      
      // Force refetch all content hooks to ensure UI updates
      console.log(`[AdminDashboard] 🔄 Refetching all content hooks...`);
      await Promise.all([
        hero.refetch(),
        cards.refetch(),
        pricing.refetch(),
        features.refetch(),
        support.refetch(),
      ]);
      console.log(`[AdminDashboard] ✅ All hooks refetched`);
    } else {
      console.error(`[AdminDashboard] ❌ Failed to save ${page}:`, res.error);
      toast.error("Failed to save.");
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center font-jakarta">Loading CMS...</div>;

  return (
    <div className="min-h-screen bg-[#F4F4F5] font-jakarta pb-20">
      {/* Top Header */}
      <header className="bg-white border-b border-neutral-200 px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-[#5B3DF5] p-2 rounded-lg">
            <Layout className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-900">HR Nexus CMS</h1>
        </div>
        <Button variant="outline" size="sm" onClick={signOut} className="text-neutral-500 font-medium">
          <LogOut className="w-4 h-4 mr-2" /> Sign Out
        </Button>
      </header>

      <main className="max-w-6xl mx-auto mt-10 px-6">
        <Tabs defaultValue="home" className="space-y-6">
          <TabsList className="bg-white p-1 h-12 border shadow-sm rounded-xl">
            <TabsTrigger value="home" className="px-10 rounded-lg">Home Page</TabsTrigger>
            <TabsTrigger value="features" className="px-10 rounded-lg">Features</TabsTrigger>
            <TabsTrigger value="pricing" className="px-10 rounded-lg">Pricing</TabsTrigger>
            <TabsTrigger value="support" className="px-10 rounded-lg">Support</TabsTrigger>
          </TabsList>

          {/* ================= HOME PAGE TAB ================= */}
          <TabsContent value="home">
            <Card className="border-none shadow-xl rounded-[24px]">
              <CardHeader className="border-b">
                <CardTitle>Home Page Editor</CardTitle>
                <CardDescription>
                  Manage your main landing page hero, logos, feature highlights, pricing preview, stats, and FAQs. This
                  does not change the layout or design, only the visible text, lists, and images.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-10">
                <CMSSection
                  title="Edit Hero Section"
                  desc="This controls the hero badge, main headline, subtitle, and primary call-to-action button on the Home page."
                >
                  <div className="grid gap-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Badge Text</Label>
                        <Input
                          value={cmsData.home.hero?.badge_text || ""}
                          onChange={(e) =>
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                hero: { ...cmsData.home.hero, badge_text: e.target.value },
                              },
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Button Text</Label>
                        <Input
                          value={cmsData.home.hero?.cta_button_text || ""}
                          onChange={(e) =>
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                hero: { ...cmsData.home.hero, cta_button_text: e.target.value },
                              },
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Main Title</Label>
                      <Textarea
                        value={cmsData.home.hero?.title || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            home: {
                              ...cmsData.home,
                              hero: { ...cmsData.home.hero, title: e.target.value },
                            },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Subtitle</Label>
                      <Textarea
                        value={cmsData.home.hero?.subtitle || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            home: {
                              ...cmsData.home,
                              hero: { ...cmsData.home.hero, subtitle: e.target.value },
                            },
                          })
                        }
                      />
                    </div>
                    <ImageEditor
                      label="Hero Image URL"
                      value={cmsData.home.hero?.hero_image_url || ""}
                      onChange={(val) =>
                        setCmsData({
                          ...cmsData,
                          home: {
                            ...cmsData.home,
                            hero: { ...cmsData.home.hero, hero_image_url: val },
                          },
                        })
                      }
                    />
                  </div>
                </CMSSection>

                <CMSSection
                  title="Partner Logos Row"
                  desc="Logos shown in the 'Trusted by fast-growing companies' section. Add, edit, or remove logo images."
                >
                  <div className="space-y-4">
                    {cmsData.home.cards.partner_logos?.map((logo: string, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center gap-4 p-3 rounded-xl border bg-white relative group"
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const logos = [...(cmsData.home.cards.partner_logos || [])];
                            logos.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, partner_logos: logos },
                              },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <div className="w-20 h-12 rounded-md border bg-neutral-50 overflow-hidden flex items-center justify-center">
                          {logo ? (
                            <img src={logo} alt="Logo" className="w-full h-full object-contain p-1" />
                          ) : (
                            <ImageIcon className="w-5 h-5 text-neutral-300" />
                          )}
                        </div>
                        <Input
                          placeholder="Logo Image URL"
                          value={logo}
                          onChange={(e) => {
                            const logos = [...(cmsData.home.cards.partner_logos || [])];
                            logos[idx] = e.target.value;
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, partner_logos: logos },
                              },
                            });
                          }}
                        />
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          home: {
                            ...cmsData.home,
                            cards: {
                              ...cmsData.home.cards,
                              partner_logos: [...(cmsData.home.cards.partner_logos || []), ""],
                            },
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add Logo
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Effortless HR Feature Tiles"
                  desc="The small cards in the 'Make HR Effortless, for Everyone' section. Only the titles are editable; icons stay the same."
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cmsData.home.cards.effortless_features?.map((feat: any, idx: number) => (
                      <div key={idx} className="p-4 border rounded-xl bg-white space-y-2 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const list = [...(cmsData.home.cards.effortless_features || [])];
                            list.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, effortless_features: list },
                              },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <Input
                          placeholder="Feature Title"
                          value={feat.title || ""}
                          onChange={(e) => {
                            const list = [...(cmsData.home.cards.effortless_features || [])];
                            list[idx] = { ...list[idx], title: e.target.value };
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, effortless_features: list },
                              },
                            });
                          }}
                        />
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="h-full border-dashed min-h-[120px]"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          home: {
                            ...cmsData.home,
                            cards: {
                              ...cmsData.home.cards,
                              effortless_features: [
                                ...(cmsData.home.cards.effortless_features || []),
                                { title: "" },
                              ],
                            },
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add Effortless Feature
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Smart HR Feature List"
                  desc="The bullet points under 'Smart HR, Simplified' (title and description for each capability)."
                >
                  <div className="space-y-4">
                    {cmsData.home.cards.smart_hr_features?.map((item: any, idx: number) => (
                      <div key={idx} className="p-4 border rounded-xl bg-white space-y-3 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const list = [...(cmsData.home.cards.smart_hr_features || [])];
                            list.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, smart_hr_features: list },
                              },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <Input
                          placeholder="Feature Title"
                          value={item.title || ""}
                          onChange={(e) => {
                            const list = [...(cmsData.home.cards.smart_hr_features || [])];
                            list[idx] = { ...list[idx], title: e.target.value };
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, smart_hr_features: list },
                              },
                            });
                          }}
                        />
                        <Textarea
                          placeholder="Short description"
                          className="h-20"
                          value={item.desc || ""}
                          onChange={(e) => {
                            const list = [...(cmsData.home.cards.smart_hr_features || [])];
                            list[idx] = { ...list[idx], desc: e.target.value };
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, smart_hr_features: list },
                              },
                            });
                          }}
                        />
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          home: {
                            ...cmsData.home,
                            cards: {
                              ...cmsData.home.cards,
                              smart_hr_features: [
                                ...(cmsData.home.cards.smart_hr_features || []),
                                { title: "", desc: "" },
                              ],
                            },
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add Smart HR Feature
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Pricing Preview Cards"
                  desc="The three pricing boxes shown on the Home page. You can edit plan names, prices, descriptions, highlights, and included features."
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {cmsData.home.cards.pricing_plans?.map((plan: any, idx: number) => (
                      <div key={idx} className="p-4 border rounded-2xl bg-white space-y-3 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const plans = [...(cmsData.home.cards.pricing_plans || [])];
                            plans.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, pricing_plans: plans },
                              },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <div className="space-y-2">
                          <Input
                            placeholder="Plan Name"
                            value={plan.name || ""}
                            onChange={(e) => {
                              const plans = [...(cmsData.home.cards.pricing_plans || [])];
                              plans[idx] = { ...plans[idx], name: e.target.value };
                              setCmsData({
                                ...cmsData,
                                home: {
                                  ...cmsData.home,
                                  cards: { ...cmsData.home.cards, pricing_plans: plans },
                                },
                              });
                            }}
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <Input
                              placeholder="Current Price"
                              value={plan.price || ""}
                              onChange={(e) => {
                                const plans = [...(cmsData.home.cards.pricing_plans || [])];
                                plans[idx] = { ...plans[idx], price: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  home: {
                                    ...cmsData.home,
                                    cards: { ...cmsData.home.cards, pricing_plans: plans },
                                  },
                                });
                              }}
                            />
                            <Input
                              placeholder="Old Price"
                              value={plan.oldPrice || ""}
                              onChange={(e) => {
                                const plans = [...(cmsData.home.cards.pricing_plans || [])];
                                plans[idx] = { ...plans[idx], oldPrice: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  home: {
                                    ...cmsData.home,
                                    cards: { ...cmsData.home.cards, pricing_plans: plans },
                                  },
                                });
                              }}
                            />
                          </div>
                          <Textarea
                            placeholder="Short plan description"
                            className="h-20"
                            value={plan.desc || ""}
                            onChange={(e) => {
                              const plans = [...(cmsData.home.cards.pricing_plans || [])];
                              plans[idx] = { ...plans[idx], desc: e.target.value };
                              setCmsData({
                                ...cmsData,
                                home: {
                                  ...cmsData.home,
                                  cards: { ...cmsData.home.cards, pricing_plans: plans },
                                },
                              });
                            }}
                          />
                          <div className="flex items-center justify-between rounded-lg border px-3 py-2 bg-neutral-50">
                            <span className="text-xs font-medium text-neutral-600">Highlight as &quot;Best Value&quot;</span>
                            <Switch
                              checked={!!plan.highlight}
                              onCheckedChange={(checked) => {
                                const plans = [...(cmsData.home.cards.pricing_plans || [])];
                                plans[idx] = { ...plans[idx], highlight: checked };
                                setCmsData({
                                  ...cmsData,
                                  home: {
                                    ...cmsData.home,
                                    cards: { ...cmsData.home.cards, pricing_plans: plans },
                                  },
                                });
                              }}
                            />
                          </div>
                          <div className="space-y-2 pt-2">
                            <Label className="text-xs text-neutral-500">Included Features</Label>
                            {(plan.features || []).map((feat: string, fIdx: number) => (
                              <div key={fIdx} className="flex gap-2 items-center">
                                <Input
                                  placeholder="Feature text"
                                  value={feat}
                                  onChange={(e) => {
                                    const plans = [...(cmsData.home.cards.pricing_plans || [])];
                                    const feats = [...(plans[idx].features || [])];
                                    feats[fIdx] = e.target.value;
                                    plans[idx] = { ...plans[idx], features: feats };
                                    setCmsData({
                                      ...cmsData,
                                      home: {
                                        ...cmsData.home,
                                        cards: { ...cmsData.home.cards, pricing_plans: plans },
                                      },
                                    });
                                  }}
                                />
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => {
                                    const plans = [...(cmsData.home.cards.pricing_plans || [])];
                                    const feats = [...(plans[idx].features || [])];
                                    feats.splice(fIdx, 1);
                                    plans[idx] = { ...plans[idx], features: feats };
                                    setCmsData({
                                      ...cmsData,
                                      home: {
                                        ...cmsData.home,
                                        cards: { ...cmsData.home.cards, pricing_plans: plans },
                                      },
                                    });
                                  }}
                                >
                                  <Trash2 className="w-4 h-4 text-red-400" />
                                </Button>
                              </div>
                            ))}
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full border-dashed"
                              onClick={() => {
                                const plans = [...(cmsData.home.cards.pricing_plans || [])];
                                const feats = [...(plans[idx].features || [])];
                                feats.push("");
                                plans[idx] = { ...plans[idx], features: feats };
                                setCmsData({
                                  ...cmsData,
                                  home: {
                                    ...cmsData.home,
                                    cards: { ...cmsData.home.cards, pricing_plans: plans },
                                  },
                                });
                              }}
                            >
                              <Plus className="w-4 h-4 mr-1" /> Add Feature
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="h-full border-dashed min-h-[220px]"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          home: {
                            ...cmsData.home,
                            cards: {
                              ...cmsData.home.cards,
                              pricing_plans: [
                                ...(cmsData.home.cards.pricing_plans || []),
                                { name: "", price: "", oldPrice: "", desc: "", highlight: false, features: [] },
                              ],
                            },
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add Pricing Plan
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Stats Section"
                  desc="The three statistics in the purple background section (value, label, and supporting text)."
                >
                  <div className="space-y-4">
                    {cmsData.home.cards.stats?.map((stat: any, idx: number) => (
                      <div key={idx} className="p-4 border rounded-xl bg-white space-y-3 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const list = [...(cmsData.home.cards.stats || [])];
                            list.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, stats: list },
                              },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <Label className="text-xs text-neutral-500">Value</Label>
                            <Input
                              value={stat.value || ""}
                              onChange={(e) => {
                                const list = [...(cmsData.home.cards.stats || [])];
                                list[idx] = { ...list[idx], value: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  home: {
                                    ...cmsData.home,
                                    cards: { ...cmsData.home.cards, stats: list },
                                  },
                                });
                              }}
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-neutral-500">Label</Label>
                            <Input
                              value={stat.label || ""}
                              onChange={(e) => {
                                const list = [...(cmsData.home.cards.stats || [])];
                                list[idx] = { ...list[idx], label: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  home: {
                                    ...cmsData.home,
                                    cards: { ...cmsData.home.cards, stats: list },
                                  },
                                });
                              }}
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-neutral-500">Sublabel</Label>
                            <Input
                              value={stat.sublabel || ""}
                              onChange={(e) => {
                                const list = [...(cmsData.home.cards.stats || [])];
                                list[idx] = { ...list[idx], sublabel: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  home: {
                                    ...cmsData.home,
                                    cards: { ...cmsData.home.cards, stats: list },
                                  },
                                });
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          home: {
                            ...cmsData.home,
                            cards: {
                              ...cmsData.home.cards,
                              stats: [...(cmsData.home.cards.stats || []), { value: "", label: "", sublabel: "" }],
                            },
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add Stat
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="FAQ List"
                  desc="Short questions shown in the FAQ grid on the Home page. Only the question text is editable here."
                >
                  <div className="space-y-3">
                    {cmsData.home.cards.faqs?.map((q: string, idx: number) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <Input
                          placeholder="FAQ question"
                          value={q}
                          onChange={(e) => {
                            const list = [...(cmsData.home.cards.faqs || [])];
                            list[idx] = e.target.value;
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, faqs: list },
                              },
                            });
                          }}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            const list = [...(cmsData.home.cards.faqs || [])];
                            list.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              home: {
                                ...cmsData.home,
                                cards: { ...cmsData.home.cards, faqs: list },
                              },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          home: {
                            ...cmsData.home,
                            cards: {
                              ...cmsData.home.cards,
                              faqs: [...(cmsData.home.cards.faqs || []), ""],
                            },
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add FAQ
                    </Button>
                  </div>
                </CMSSection>

                <Button
                  onClick={() =>
                    onSave("home", async (homeData: any) => {
                      const heroRes = await hero.updateContent(homeData.hero || {});
                      const cardsRes = await cards.updateContent(homeData.cards || {});
                      return { success: heroRes.success && cardsRes.success };
                    })
                  }
                  className="w-full bg-[#5B3DF5] h-14 text-lg font-bold"
                >
                  {saving === "home" ? "Syncing Home Content..." : "Save Home Page Content"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ================= FEATURES PAGE TAB ================= */}
          <TabsContent value="features">
            <Card className="rounded-[24px]">
              <CardHeader className="border-b">
                <CardTitle>Features Page Editor</CardTitle>
                <CardDescription>
                  Control the hero copy, alternating feature sections, CTA text, dashboard image, and FAQs on the
                  Features page. Layout and spacing remain exactly the same.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-10 space-y-10">
                <CMSSection
                  title="Edit Hero Section"
                  desc="This controls the headline and supporting description at the top of the Features page."
                >
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Hero Title</Label>
                      <Textarea
                        value={cmsData.features.heroTitle || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            features: { ...cmsData.features, heroTitle: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Hero Description</Label>
                      <Textarea
                        value={cmsData.features.heroDescription || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            features: { ...cmsData.features, heroDescription: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Alternating Feature Sections"
                  desc="Each block represents a major feature (e.g. HR & Attendance, Payroll & Finance) with background, image, description, and tag chips."
                >
                  <div className="space-y-6">
                    {cmsData.features.features_blocks?.map((feat: any, idx: number) => (
                      <div key={idx} className="p-6 border rounded-2xl bg-neutral-50/50 space-y-4 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const list = [...(cmsData.features.features_blocks || [])];
                            list.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              features: { ...cmsData.features, features_blocks: list },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <Label className="text-xs text-neutral-500">Feature Title</Label>
                            <Input
                              value={feat.title || ""}
                              onChange={(e) => {
                                const list = [...(cmsData.features.features_blocks || [])];
                                list[idx] = { ...list[idx], title: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  features: { ...cmsData.features, features_blocks: list },
                                });
                              }}
                            />
                            <Label className="text-xs text-neutral-500">Short Description</Label>
                            <Textarea
                              value={feat.description || ""}
                              onChange={(e) => {
                                const list = [...(cmsData.features.features_blocks || [])];
                                list[idx] = { ...list[idx], description: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  features: { ...cmsData.features, features_blocks: list },
                                });
                              }}
                            />
                          </div>
                          <div className="space-y-3">
                            <ImageEditor
                              label="Section Image URL"
                              value={feat.image || ""}
                              onChange={(val) => {
                                const list = [...(cmsData.features.features_blocks || [])];
                                list[idx] = { ...list[idx], image: val };
                                setCmsData({
                                  ...cmsData,
                                  features: { ...cmsData.features, features_blocks: list },
                                });
                              }}
                            />
                            <div className="space-y-2 p-3 rounded-xl border bg-white">
                              <Label className="text-xs text-neutral-500">Background Color Class</Label>
                              <Input
                                placeholder='e.g. "bg-neutral-100"'
                                value={feat.bgColor || ""}
                                onChange={(e) => {
                                  const list = [...(cmsData.features.features_blocks || [])];
                                  list[idx] = { ...list[idx], bgColor: e.target.value };
                                  setCmsData({
                                    ...cmsData,
                                    features: { ...cmsData.features, features_blocks: list },
                                  });
                                }}
                              />
                              <div className="flex gap-2 text-[11px] text-neutral-400">
                                <span>Use Tailwind background classes like bg-neutral-100 or bg-neutral-200.</span>
                              </div>
                            </div>
                            <div className="space-y-2 p-3 rounded-xl border bg-white">
                              <Label className="text-xs text-neutral-500">Layout</Label>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant={feat.reversed ? "outline" : "default"}
                                  className={!feat.reversed ? "bg-[#5B3DF5]" : ""}
                                  onClick={() => {
                                    const list = [...(cmsData.features.features_blocks || [])];
                                    list[idx] = { ...list[idx], reversed: false };
                                    setCmsData({
                                      ...cmsData,
                                      features: { ...cmsData.features, features_blocks: list },
                                    });
                                  }}
                                >
                                  Image Right
                                </Button>
                                <Button
                                  size="sm"
                                  variant={feat.reversed ? "default" : "outline"}
                                  className={feat.reversed ? "bg-[#5B3DF5]" : ""}
                                  onClick={() => {
                                    const list = [...(cmsData.features.features_blocks || [])];
                                    list[idx] = { ...list[idx], reversed: true };
                                    setCmsData({
                                      ...cmsData,
                                      features: { ...cmsData.features, features_blocks: list },
                                    });
                                  }}
                                >
                                  Image Left
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs text-neutral-500">Tag Chips</Label>
                          {(feat.tags || []).map((tag: string, tIdx: number) => (
                            <div key={tIdx} className="flex gap-2 items-center mb-2">
                              <Input
                                placeholder="Tag text"
                                value={tag}
                                onChange={(e) => {
                                  const list = [...(cmsData.features.features_blocks || [])];
                                  const tags = [...(list[idx].tags || [])];
                                  tags[tIdx] = e.target.value;
                                  list[idx] = { ...list[idx], tags };
                                  setCmsData({
                                    ...cmsData,
                                    features: { ...cmsData.features, features_blocks: list },
                                  });
                                }}
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  const list = [...(cmsData.features.features_blocks || [])];
                                  const tags = [...(list[idx].tags || [])];
                                  tags.splice(tIdx, 1);
                                  list[idx] = { ...list[idx], tags };
                                  setCmsData({
                                    ...cmsData,
                                    features: { ...cmsData.features, features_blocks: list },
                                  });
                                }}
                              >
                                <Trash2 className="w-4 h-4 text-red-400" />
                              </Button>
                            </div>
                          ))}
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full border-dashed"
                            onClick={() => {
                              const list = [...(cmsData.features.features_blocks || [])];
                              const tags = [...(list[idx].tags || [])];
                              tags.push("");
                              list[idx] = { ...list[idx], tags };
                              setCmsData({
                                ...cmsData,
                                features: { ...cmsData.features, features_blocks: list },
                              });
                            }}
                          >
                            <Plus className="w-4 h-4 mr-1" /> Add Tag
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed h-16"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          features: {
                            ...cmsData.features,
                            features_blocks: [
                              ...(cmsData.features.features_blocks || []),
                              {
                                title: "",
                                description: "",
                                image: "",
                                bgColor: "bg-neutral-100",
                                reversed: false,
                                tags: [],
                              },
                            ],
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add Feature Block
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="CTA Section"
                  desc="This controls the purple CTA block near the bottom of the Features page (left text and right dashboard image)."
                >
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>CTA Text</Label>
                      <Textarea
                        value={cmsData.features.cta_text || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            features: { ...cmsData.features, cta_text: e.target.value },
                          })
                        }
                      />
                    </div>
                    <ImageEditor
                      label="CTA Dashboard Image URL"
                      value={cmsData.features.cta_image || ""}
                      onChange={(val) =>
                        setCmsData({
                          ...cmsData,
                          features: { ...cmsData.features, cta_image: val },
                        })
                      }
                    />
                  </div>
                </CMSSection>

                <CMSSection
                  title="FAQ List"
                  desc="Questions shown in the Features page FAQ section. The last highlighted FAQ has an additional answer text."
                >
                  <div className="space-y-4">
                    {cmsData.features.faqs?.map((faq: any, idx: number) => (
                      <div key={idx} className="p-4 border rounded-xl bg-white space-y-3 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const list = [...(cmsData.features.faqs || [])];
                            list.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              features: { ...cmsData.features, faqs: list },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <Input
                          placeholder="Question"
                          value={faq.question || ""}
                          onChange={(e) => {
                            const list = [...(cmsData.features.faqs || [])];
                            list[idx] = { ...list[idx], question: e.target.value };
                            setCmsData({
                              ...cmsData,
                              features: { ...cmsData.features, faqs: list },
                            });
                          }}
                        />
                        <Textarea
                          placeholder="Optional answer (leave empty for simple FAQ)"
                          value={faq.answer || ""}
                          onChange={(e) => {
                            const list = [...(cmsData.features.faqs || [])];
                            list[idx] = { ...list[idx], answer: e.target.value };
                            setCmsData({
                              ...cmsData,
                              features: { ...cmsData.features, faqs: list },
                            });
                          }}
                        />
                        <div className="flex items-center justify-between rounded-lg border px-3 py-2 bg-neutral-50">
                          <span className="text-xs font-medium text-neutral-600">
                            Highlight this FAQ (special styling and arrow)
                          </span>
                          <Switch
                            checked={!!faq.highlight}
                            onCheckedChange={(checked) => {
                              const list = [...(cmsData.features.faqs || [])];
                              list[idx] = { ...list[idx], highlight: checked };
                              setCmsData({
                                ...cmsData,
                                features: { ...cmsData.features, faqs: list },
                              });
                            }}
                          />
                        </div>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          features: {
                            ...cmsData.features,
                            faqs: [
                              ...(cmsData.features.faqs || []),
                              { question: "", answer: "", highlight: false },
                            ],
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add FAQ
                    </Button>
                  </div>
                </CMSSection>

                <Button
                  onClick={() => onSave("features", features.updateContent)}
                  className="w-full bg-[#5B3DF5] h-14 text-lg font-bold"
                >
                  {saving === "features" ? "Syncing Features..." : "Save Features Page"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ================= PRICING PAGE TAB ================= */}
          <TabsContent value="pricing">
            <Card className="rounded-[24px]">
              <CardHeader className="border-b">
                <CardTitle>Pricing Page Editor</CardTitle>
                <CardDescription>
                  Manage the pricing hero copy, comparison table sections, FAQs, and final CTA on the Pricing page.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-10 space-y-10">
                <CMSSection
                  title="Edit Hero Section"
                  desc="This controls the main heading and description at the top of the Pricing page."
                >
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Hero Title</Label>
                      <Textarea
                        value={cmsData.pricing.heroTitle || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            pricing: { ...cmsData.pricing, heroTitle: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Hero Description</Label>
                      <Textarea
                        value={cmsData.pricing.heroDesc || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            pricing: { ...cmsData.pricing, heroDesc: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Pricing Comparison Sections"
                  desc="Each section groups related features (e.g. Compliance & Security) and controls which plans include each item."
                >
                  <div className="space-y-6">
                    {cmsData.pricing.pricing_sections?.map((section: any, sIdx: number) => (
                      <div key={sIdx} className="p-5 border rounded-2xl bg-neutral-50/50 space-y-4 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const list = [...(cmsData.pricing.pricing_sections || [])];
                            list.splice(sIdx, 1);
                            setCmsData({
                              ...cmsData,
                              pricing: { ...cmsData.pricing, pricing_sections: list },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <div className="space-y-2">
                          <Label className="text-xs text-neutral-500">Section Title</Label>
                          <Input
                            value={section.category || ""}
                            onChange={(e) => {
                              const list = [...(cmsData.pricing.pricing_sections || [])];
                              list[sIdx] = { ...list[sIdx], category: e.target.value };
                              setCmsData({
                                ...cmsData,
                                pricing: { ...cmsData.pricing, pricing_sections: list },
                              });
                            }}
                          />
                        </div>
                        <div className="space-y-3">
                          <Label className="text-xs text-neutral-500">Rows</Label>
                          {(section.features || []).map((row: any, rIdx: number) => (
                            <div key={rIdx} className="p-3 rounded-xl border bg-white space-y-3">
                              <div className="flex gap-2 items-center">
                                <Input
                                  className="flex-1"
                                  placeholder="Row label (e.g. GDPR Certified)"
                                  value={row.label || ""}
                                  onChange={(e) => {
                                    const list = [...(cmsData.pricing.pricing_sections || [])];
                                    const rows = [...(list[sIdx].features || [])];
                                    rows[rIdx] = { ...rows[rIdx], label: e.target.value };
                                    list[sIdx] = { ...list[sIdx], features: rows };
                                    setCmsData({
                                      ...cmsData,
                                      pricing: { ...cmsData.pricing, pricing_sections: list },
                                    });
                                  }}
                                />
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => {
                                    const list = [...(cmsData.pricing.pricing_sections || [])];
                                    const rows = [...(list[sIdx].features || [])];
                                    rows.splice(rIdx, 1);
                                    list[sIdx] = { ...list[sIdx], features: rows };
                                    setCmsData({
                                      ...cmsData,
                                      pricing: { ...cmsData.pricing, pricing_sections: list },
                                    });
                                  }}
                                >
                                  <Trash2 className="w-4 h-4 text-red-400" />
                                </Button>
                              </div>
                              <div className="grid grid-cols-3 gap-2 text-xs text-neutral-600">
                                {["Startup Suite", "Business Suite", "Enterprise Suite"].map((plan, pIdx) => (
                                  <label
                                    key={plan}
                                    className="flex items-center gap-2 rounded-lg border px-2 py-1 bg-neutral-50 cursor-pointer"
                                  >
                                    <input
                                      type="checkbox"
                                      className="accent-[#5B3DF5]"
                                      checked={(row.plans || [])[pIdx] || false}
                                      onChange={(e) => {
                                        const list = [...(cmsData.pricing.pricing_sections || [])];
                                        const rows = [...(list[sIdx].features || [])];
                                        const plansArr = [...((rows[rIdx].plans as boolean[]) || [false, false, false])];
                                        plansArr[pIdx] = e.target.checked;
                                        rows[rIdx] = { ...rows[rIdx], plans: plansArr };
                                        list[sIdx] = { ...list[sIdx], features: rows };
                                        setCmsData({
                                          ...cmsData,
                                          pricing: { ...cmsData.pricing, pricing_sections: list },
                                        });
                                      }}
                                    />
                                    <span>{plan}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          ))}
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full border-dashed"
                            onClick={() => {
                              const list = [...(cmsData.pricing.pricing_sections || [])];
                              const rows = [...(list[sIdx].features || [])];
                              rows.push({ label: "", plans: [true, true, true] });
                              list[sIdx] = { ...list[sIdx], features: rows };
                              setCmsData({
                                ...cmsData,
                                pricing: { ...cmsData.pricing, pricing_sections: list },
                              });
                            }}
                          >
                            <Plus className="w-4 h-4 mr-1" /> Add Row
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed h-16"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          pricing: {
                            ...cmsData.pricing,
                            pricing_sections: [
                              ...(cmsData.pricing.pricing_sections || []),
                              { category: "", features: [] },
                            ],
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add Pricing Section
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Pricing FAQs"
                  desc="Questions and answers shown in the Pricing page FAQ section."
                >
                  <div className="space-y-4">
                    {cmsData.pricing.faqs?.map((faq: any, idx: number) => (
                      <div key={idx} className="p-4 border rounded-xl bg-white space-y-3 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const list = [...(cmsData.pricing.faqs || [])];
                            list.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              pricing: { ...cmsData.pricing, faqs: list },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <Input
                          placeholder="Question"
                          value={faq.question || ""}
                          onChange={(e) => {
                            const list = [...(cmsData.pricing.faqs || [])];
                            list[idx] = { ...list[idx], question: e.target.value };
                            setCmsData({
                              ...cmsData,
                              pricing: { ...cmsData.pricing, faqs: list },
                            });
                          }}
                        />
                        <Textarea
                          placeholder="Optional answer"
                          value={faq.answer || ""}
                          onChange={(e) => {
                            const list = [...(cmsData.pricing.faqs || [])];
                            list[idx] = { ...list[idx], answer: e.target.value };
                            setCmsData({
                              ...cmsData,
                              pricing: { ...cmsData.pricing, faqs: list },
                            });
                          }}
                        />
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          pricing: {
                            ...cmsData.pricing,
                            faqs: [
                              ...(cmsData.pricing.faqs || []),
                              { question: "", answer: "" },
                            ],
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add FAQ
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Final CTA Section"
                  desc="Controls the purple CTA block at the bottom of the Pricing page (title, description, button text, and image)."
                >
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>CTA Title</Label>
                      <Textarea
                        value={cmsData.pricing.cta_title || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            pricing: { ...cmsData.pricing, cta_title: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>CTA Description</Label>
                      <Textarea
                        value={cmsData.pricing.cta_description || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            pricing: { ...cmsData.pricing, cta_description: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Button Text</Label>
                      <Input
                        value={cmsData.pricing.cta_button_text || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            pricing: { ...cmsData.pricing, cta_button_text: e.target.value },
                          })
                        }
                      />
                    </div>
                    <ImageEditor
                      label="CTA Dashboard Image URL"
                      value={cmsData.pricing.cta_image || ""}
                      onChange={(val) =>
                        setCmsData({
                          ...cmsData,
                          pricing: { ...cmsData.pricing, cta_image: val },
                        })
                      }
                    />
                  </div>
                </CMSSection>

                <Button
                  onClick={() => onSave("pricing", pricing.updateContent)}
                  className="w-full bg-[#5B3DF5] h-14 text-lg font-bold"
                >
                  {saving === "pricing" ? "Syncing Pricing..." : "Save Pricing Page"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ================= SUPPORT PAGE TAB ================= */}
          <TabsContent value="support">
            <Card className="rounded-[24px]">
              <CardHeader className="border-b">
                <CardTitle>Support Page Editor</CardTitle>
                <CardDescription>
                  Control the hero text, contact form fields, employee range dropdown, FAQs, and final CTA on the
                  Support page.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-10 space-y-10">
                <CMSSection
                  title="Edit Hero Section"
                  desc="This controls the big headline and supporting paragraph at the top of the Support page."
                >
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Hero Title</Label>
                      <Textarea
                        value={cmsData.support.heroTitle || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            support: { ...cmsData.support, heroTitle: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Hero Description</Label>
                      <Textarea
                        value={cmsData.support.heroDesc || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            support: { ...cmsData.support, heroDesc: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Contact Form Fields"
                  desc="Add, edit, or remove fields in the support contact form. This changes labels, input types, and placeholders."
                >
                  <div className="space-y-4">
                    {cmsData.support.form_fields?.map((field: any, idx: number) => (
                      <div key={idx} className="p-4 border rounded-xl bg-white space-y-3 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const list = [...(cmsData.support.form_fields || [])];
                            list.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              support: { ...cmsData.support, form_fields: list },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <Label className="text-xs text-neutral-500">Label</Label>
                            <Input
                              value={field.label || ""}
                              onChange={(e) => {
                                const list = [...(cmsData.support.form_fields || [])];
                                list[idx] = { ...list[idx], label: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  support: { ...cmsData.support, form_fields: list },
                                });
                              }}
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-neutral-500">Field Name (no spaces)</Label>
                            <Input
                              value={field.name || ""}
                              onChange={(e) => {
                                const list = [...(cmsData.support.form_fields || [])];
                                list[idx] = { ...list[idx], name: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  support: { ...cmsData.support, form_fields: list },
                                });
                              }}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <Label className="text-xs text-neutral-500">Input Type</Label>
                            <Input
                              placeholder='e.g. "text", "email", "tel"'
                              value={field.type || ""}
                              onChange={(e) => {
                                const list = [...(cmsData.support.form_fields || [])];
                                list[idx] = { ...list[idx], type: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  support: { ...cmsData.support, form_fields: list },
                                });
                              }}
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-neutral-500">Placeholder</Label>
                            <Input
                              value={field.placeholder || ""}
                              onChange={(e) => {
                                const list = [...(cmsData.support.form_fields || [])];
                                list[idx] = { ...list[idx], placeholder: e.target.value };
                                setCmsData({
                                  ...cmsData,
                                  support: { ...cmsData.support, form_fields: list },
                                });
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          support: {
                            ...cmsData.support,
                            form_fields: [
                              ...(cmsData.support.form_fields || []),
                              { label: "", name: "", type: "text", placeholder: "" },
                            ],
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add Form Field
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Employee Range Dropdown"
                  desc="Controls the options available in the 'No. of Employees' dropdown."
                >
                  <div className="space-y-3">
                    {cmsData.support.employeeRanges?.map((range: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Input
                          placeholder="Range label (e.g. 1-10)"
                          value={range}
                          onChange={(e) => {
                            const list = [...(cmsData.support.employeeRanges || [])];
                            list[idx] = e.target.value;
                            setCmsData({
                              ...cmsData,
                              support: { ...cmsData.support, employeeRanges: list },
                            });
                          }}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            const list = [...(cmsData.support.employeeRanges || [])];
                            list.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              support: { ...cmsData.support, employeeRanges: list },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          support: {
                            ...cmsData.support,
                            employeeRanges: [...(cmsData.support.employeeRanges || []), ""],
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add Range
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Support FAQs"
                  desc="Questions and answers displayed in the Support page FAQ section. You can highlight a key FAQ."
                >
                  <div className="space-y-4">
                    {cmsData.support.faqs?.map((faq: any, idx: number) => (
                      <div key={idx} className="p-4 border rounded-xl bg-white space-y-3 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const list = [...(cmsData.support.faqs || [])];
                            list.splice(idx, 1);
                            setCmsData({
                              ...cmsData,
                              support: { ...cmsData.support, faqs: list },
                            });
                          }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </Button>
                        <Input
                          placeholder="Question"
                          value={faq.question || ""}
                          onChange={(e) => {
                            const list = [...(cmsData.support.faqs || [])];
                            list[idx] = { ...list[idx], question: e.target.value };
                            setCmsData({
                              ...cmsData,
                              support: { ...cmsData.support, faqs: list },
                            });
                          }}
                        />
                        <Textarea
                          placeholder="Optional answer"
                          value={faq.answer || ""}
                          onChange={(e) => {
                            const list = [...(cmsData.support.faqs || [])];
                            list[idx] = { ...list[idx], answer: e.target.value };
                            setCmsData({
                              ...cmsData,
                              support: { ...cmsData.support, faqs: list },
                            });
                          }}
                        />
                        <div className="flex items-center justify-between rounded-lg border px-3 py-2 bg-neutral-50">
                          <span className="text-xs font-medium text-neutral-600">
                            Highlight this FAQ (special styling and arrow)
                          </span>
                          <Switch
                            checked={!!faq.highlight}
                            onCheckedChange={(checked) => {
                              const list = [...(cmsData.support.faqs || [])];
                              list[idx] = { ...list[idx], highlight: checked };
                              setCmsData({
                                ...cmsData,
                                support: { ...cmsData.support, faqs: list },
                              });
                            }}
                          />
                        </div>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed"
                      onClick={() =>
                        setCmsData({
                          ...cmsData,
                          support: {
                            ...cmsData.support,
                            faqs: [
                              ...(cmsData.support.faqs || []),
                              { question: "", answer: "", highlight: false },
                            ],
                          },
                        })
                      }
                    >
                      <Plus className="mr-2" /> Add FAQ
                    </Button>
                  </div>
                </CMSSection>

                <CMSSection
                  title="Final CTA Section"
                  desc="Controls the final purple CTA block on the Support page (title, description, and button text)."
                >
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>CTA Title</Label>
                      <Textarea
                        value={cmsData.support.cta_title || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            support: { ...cmsData.support, cta_title: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>CTA Description</Label>
                      <Textarea
                        value={cmsData.support.cta_description || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            support: { ...cmsData.support, cta_description: e.target.value },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Button Text</Label>
                      <Input
                        value={cmsData.support.cta_button_text || ""}
                        onChange={(e) =>
                          setCmsData({
                            ...cmsData,
                            support: { ...cmsData.support, cta_button_text: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>
                </CMSSection>

                <Button
                  onClick={() => onSave("support", support.updateContent)}
                  className="w-full bg-[#5B3DF5] h-14 text-lg font-bold"
                >
                  {saving === "support" ? "Syncing Support..." : "Save Support Page"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}