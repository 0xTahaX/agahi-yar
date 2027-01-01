"use client";

import { useEffect, useState } from "react";

const KEY = "agahi-yar:profile";
const fields = [
  ["skills", "مهارت‌ها"],
  ["portfolio", "نمونه‌کارها"],
  ["minBudget", "حداقل بودجه (تومان)"],
  ["refusals", "کارهایی که قبول نمی‌کنم"],
] as const;

export default function ProfilePage() {
  const [profile, setProfile] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");

  useEffect(() => {
    try {
      setProfile(JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {});
    } catch {
      // ذخیره‌ی مرورگر در دسترس نیست یا داده خراب است.
    }
  }, []);

  function save(event: React.FormEvent) {
    event.preventDefault();
    try {
      localStorage.setItem(KEY, JSON.stringify(profile));
      setStatus("ذخیره شد.");
    } catch {
      setStatus("ذخیره نشد؛ حافظه‌ی مرورگر در دسترس نیست.");
    }
  }

  return (
    <form onSubmit={save} className="card space-y-4">
      <h1 className="text-lg font-bold">پروفایل مهارت</h1>
      <p className="text-sm text-neutral-500">فعلاً فقط در همین مرورگر ذخیره می‌شود.</p>
      {fields.map(([name, label]) => (
        <label key={name} className="block space-y-1">
          <span>{label}</span>
          <textarea
            className="field"
            rows={name === "minBudget" ? 1 : 3}
            value={profile[name] ?? ""}
            onChange={(e) => { setProfile({ ...profile, [name]: e.target.value }); setStatus(""); }}
          />
        </label>
      ))}
      <button className="btn">ذخیره</button>
      <span role="status" className="ms-3">{status}</span>
    </form>
  );
}
