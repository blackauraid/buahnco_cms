import DataModulePage from "@/components/DataModulePage";

export const instant = false;

const modules = {
  "seasonal-menu": ["Seasonal Menu", "Kelola buah yang tampil pada menu musiman.", "Add fruit"],
  subscriptions: ["Subscriptions", "Kelola paket langganan dan konfigurasi harga.", "Add package"],
  promotions: ["Promotions", "Kelola kampanye promo dan banner website.", "Create promotion"],
  quiz: ["Personalized Quiz", "Kelola pertanyaan, aturan rekomendasi, dan respons.", "Create question"],
  "website-content": ["Website Content", "Kelola konten terstruktur pada halaman public.", "Create section"],
  media: ["Media Library", "Kelola aset gambar dan video website.", "Upload media"],
  faq: ["FAQ", "Kelola pertanyaan umum dan accordion public.", "Add FAQ"],
  users: ["Admin Users", "Kelola akun administrator dan hak akses.", "Invite admin"],
  settings: ["Website Settings", "Konfigurasi perusahaan, SEO, dan publikasi.", "Save settings"],
  "quiz/responses": ["Quiz Responses", "Lihat respons peserta dan hasil rekomendasi.", "Export CSV"],
};

export default async function CatchAllPage({ params }) {
  const { slug } = await params;
  const key = slug.join("/");
  const value = modules[key] || [key.split("-").map((word)=>word[0].toUpperCase()+word.slice(1)).join(" "), "Kelola konten modul ini.", "Create new"];
  const isEditor = slug.at(-1) === "new";
  const basePath = isEditor ? `/${slug.slice(0, -1).join("/")}` : `/${key}`;
  return <DataModulePage title={value[0]} subtitle={value[1]} action={value[2]} basePath={basePath} isEditor={isEditor}/>;
}
