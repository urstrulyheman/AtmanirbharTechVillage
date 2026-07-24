"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { VillageRecord, villageApi } from "./api-client";
import { moduleLabel as label, moduleResources as resources, ModuleResource } from "./module-catalog";
const emptyForm = { name: "", status: "active", village: "Atmanirbhar Gram", ward: "", data: "{}" };

export default function CrudConsole({ close, initialResource = resources[0], embedded = false }: { close?: () => void; initialResource?: ModuleResource; embedded?: boolean }) {
  const [resource, setResource] = useState<string>(initialResource);
  const [records, setRecords] = useState<VillageRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editing, setEditing] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const result = await villageApi.list(resource, `?q=${encodeURIComponent(query)}&limit=100`);
      setRecords(result.items); setTotal(result.total);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "डेटा लोड नहीं हुआ"); }
    finally { setLoading(false); }
  }, [resource, query]);

  useEffect(() => { const timer = window.setTimeout(load, 250); return () => window.clearTimeout(timer); }, [load]);
  useEffect(() => { setEditing(null); setForm(emptyForm); setSuccess(""); }, [resource]);

  function beginEdit(record: VillageRecord) {
    setEditing(record.id);
    setForm({ name: record.name, status: record.status, village: record.village, ward: record.ward || "", data: JSON.stringify(record.data, null, 2) });
  }

  async function submit(event: FormEvent) {
    event.preventDefault(); setError(""); setSuccess(""); setSaving(true);
    try {
      const data = JSON.parse(form.data || "{}");
      if (!data || Array.isArray(data) || typeof data !== "object") throw new Error("अतिरिक्त डेटा valid JSON object होना चाहिए");
      const body = { name: form.name.trim(), status: form.status.trim(), village: form.village.trim(), ward: form.ward.trim() || null, data };
      if (!body.name || !body.status || !body.village) throw new Error("नाम, स्थिति और गाँव आवश्यक हैं");
      if (editing) await villageApi.update(resource, editing, body);
      else await villageApi.create(resource, body);
      setSuccess(editing ? "रिकॉर्ड सफलतापूर्वक अपडेट हुआ" : "रिकॉर्ड सफलतापूर्वक बनाया गया");
      setEditing(null); setForm(emptyForm); await load();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "रिकॉर्ड सेव नहीं हुआ"); }
    finally { setSaving(false); }
  }

  async function remove(record: VillageRecord) {
    if (!window.confirm(`“${record.name}” हटाएँ?`)) return;
    setError(""); setSuccess("");
    try { await villageApi.remove(resource, record.id); setSuccess("रिकॉर्ड हटा दिया गया"); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "रिकॉर्ड हट नहीं पाया"); }
  }

  return <div className={embedded ? "crudEmbedded" : "crudOverlay"} role={embedded ? undefined : "dialog"} aria-modal={embedded ? undefined : "true"} aria-labelledby="crud-title">
    <section className="crudConsole">
      <header className="crudHead"><div><small>Next.js ↔ FastAPI</small><h2 id="crud-title">ग्राम डेटा CRUD प्रबंधन</h2><p>सभी {resources.length} modules में create, read, update और delete</p></div>{close && <button onClick={close} aria-label="डेटा प्रबंधन बंद करें">×</button>}</header>
      <div className="crudBody">
        <aside aria-label="डेटा modules"><strong>Modules ({resources.length})</strong>{resources.map(item => embedded ? <a className={item === resource ? "active" : ""} key={item} href={`/modules/${item}`}>{label(item)}</a> : <button className={item === resource ? "active" : ""} key={item} onClick={()=>setResource(item)}>{label(item)}</button>)}</aside>
        <main>
          <div className="crudToolbar"><div><h3>{label(resource)}</h3><span>{total} रिकॉर्ड</span></div><label><span className="srOnly">रिकॉर्ड खोजें</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="नाम, गाँव या डेटा खोजें…" /></label><button onClick={load}>↻ Refresh</button></div>
          {error && <div className="crudAlert error" role="alert">{error}</div>}{success && <div className="crudAlert success" role="status">{success}</div>}
          <div className="crudWorkspace">
            <div className="crudTableWrap">{loading ? <div className="crudState" aria-live="polite">डेटा लोड हो रहा है…</div> : records.length === 0 ? <div className="crudState">कोई रिकॉर्ड नहीं मिला। दाईं ओर से पहला रिकॉर्ड बनाएँ।</div> : <table><thead><tr><th>नाम</th><th>स्थिति</th><th>गाँव / वार्ड</th><th>अपडेट</th><th>कार्रवाई</th></tr></thead><tbody>{records.map(record => <tr key={record.id}><td><b>{record.name}</b><small>#{record.id}</small></td><td><span className="crudStatus">{record.status}</span></td><td>{record.village}<small>{record.ward || "वार्ड नहीं"}</small></td><td>{new Date(record.updated_at).toLocaleDateString("hi-IN")}</td><td><button onClick={()=>beginEdit(record)}>संपादित</button><button className="danger" onClick={()=>remove(record)}>हटाएँ</button></td></tr>)}</tbody></table>}</div>
            <form className="crudForm" onSubmit={submit}><h3>{editing ? `रिकॉर्ड #${editing} संपादित करें` : "नया रिकॉर्ड"}</h3><label>नाम *<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>स्थिति *<input required value={form.status} onChange={e=>setForm({...form,status:e.target.value})}/></label><label>गाँव *<input required value={form.village} onChange={e=>setForm({...form,village:e.target.value})}/></label><label>वार्ड<input value={form.ward} onChange={e=>setForm({...form,ward:e.target.value})}/></label><label>अतिरिक्त डेटा (JSON)<textarea rows={7} spellCheck={false} value={form.data} onChange={e=>setForm({...form,data:e.target.value})}/></label><div><button className="crudSave" disabled={saving}>{saving ? "सेव हो रहा है…" : editing ? "अपडेट करें" : "बनाएँ"}</button>{editing && <button type="button" onClick={()=>{setEditing(null);setForm(emptyForm)}}>रद्द करें</button>}</div></form>
          </div>
        </main>
      </div>
    </section>
  </div>;
}
