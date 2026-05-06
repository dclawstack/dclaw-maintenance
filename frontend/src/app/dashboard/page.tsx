"use client";

import React, { useState } from "react";
import { Wrench, AlertTriangle } from "lucide-react";
import { api, MaintenancePrediction, ScheduleItem } from "@/lib/api";

export default function DashboardPage() {
  const [assetId, setAssetId] = useState("");
  const [prediction, setPrediction] = useState<MaintenancePrediction | null>(null);
  const [schedule, setSchedule] = useState<ScheduleItem[] | null>(null);
  const [loading, setLoading] = useState(false);

  async function handlePredict(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSchedule(null);
    try {
      const result = await api<MaintenancePrediction>("/predictions", {
        method: "POST",
        body: JSON.stringify({ asset_id: assetId }),
      });
      setPrediction(result);
      const sched = await api<ScheduleItem[]>(`/predictions/${result.id}/schedule`);
      setSchedule(sched);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white px-6 py-4 flex items-center gap-3">
        <Wrench className="h-6 w-6" style={{ color: "#4B5563" }} />
        <h1 className="text-xl font-bold" style={{ color: "#4B5563" }}>
          DClaw Maintenance
        </h1>
      </header>

      <section className="mx-auto max-w-2xl px-6 py-10">
        <h2 className="mb-6 text-2xl font-semibold text-slate-800">Dashboard</h2>

        <form onSubmit={handlePredict} className="mb-8 rounded-xl border bg-white p-6 shadow-sm">
          <div className="mb-6">
            <label htmlFor="asset" className="mb-1 block text-sm font-medium text-slate-700">
              Asset ID
            </label>
            <input
              id="asset"
              type="text"
              value={assetId}
              onChange={(e) => setAssetId(e.target.value)}
              placeholder="ASSET-001"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#4B5563] focus:ring-1 focus:ring-[#4B5563]"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            style={{ backgroundColor: "#4B5563" }}
          >
            <AlertTriangle className="h-4 w-4" />
            {loading ? "Predicting..." : "Predict Failure"}
          </button>
        </form>

        {prediction && (
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-slate-800">Maintenance Prediction</h3>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Health score</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">{prediction.health_score}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Time to failure</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">{prediction.time_to_failure_hours} h</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Recommended maintenance</dt>
                <dd className="mt-1 text-sm text-slate-900">{prediction.recommended_maintenance}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Spare parts needed</dt>
                <dd className="mt-1 text-sm text-slate-900">{prediction.spare_parts_needed.join(", ")}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Prediction ID</dt>
                <dd className="mt-1 text-sm font-mono text-slate-900">{prediction.id}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Created at</dt>
                <dd className="mt-1 text-sm text-slate-900">{prediction.created_at}</dd>
              </div>
            </dl>

            {schedule && schedule.length > 0 && (
              <div className="mt-6">
                <h4 className="mb-3 text-sm font-semibold text-slate-700">Maintenance Schedule</h4>
                <div className="space-y-2">
                  {schedule.map((s, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                      <div className="text-sm font-medium text-slate-900">{s.task}</div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500">Due in {s.due_in_hours}h</span>
                        <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-700">{s.priority}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
