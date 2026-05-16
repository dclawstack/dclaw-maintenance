# DClaw Maintenance — v1.2 Feature Roadmap

> 📘 **REVISED PRD v2.3 available:** See `REVISED-PRD.md` for complete gap analysis, current state, and full feature roadmap.


> Based on: Y Combinator vertical SaaS principles, trending GitHub repos (maintenance-management), AI product research (Fiix, UpKeep, MaintainX, Limble)

## Pre-Flight Checklist

- [ ] `frontend/package-lock.json` committed after any `npm install` / dependency change
- [ ] `frontend/next-env.d.ts` exists and is committed
- [ ] `docker-compose.yml` healthchecks correct
- [ ] `frontend/Dockerfile` declares `ARG NEXT_PUBLIC_API_URL` before `RUN npm run build`

## v1.0 Feature Inventory (Current)

- [ ] Asset/equipment registry
- [ ] Work order management
- [ ] Maintenance scheduling
- [ ] Technician assignment
- [ ] Real backend CRUD (no mocks)
- [ ] Docker + Helm deployment
- [ ] Alembic migrations
- [ ] Backend tests

---

## v1.2 Roadmap

### P0 — Must Have (Ship in v1.0, demo-ready)

#### 1. AI Maintenance Copilot (Reliability Advisor)
**Description:** AI assistant that monitors asset health, predicts failures, and suggests maintenance actions. "When should I service Compressor #3?"
- **AI Angle:** Predictive maintenance model + RAG over maintenance manuals. LLM recommendations.
- **Backend:** `/api/v1/ai/maintenance-chat` endpoint. Sensor data ingestion.
- **Frontend:** AI panel with asset health scores and recommended actions.
- **Files:** `backend/app/services/maintenance_ai.py`, `frontend/src/components/maintenance-copilot.tsx`

#### 2. Work Order Management
**Description:** Create, assign, track, and close work orders. Mobile-first for technicians.
- **Backend:** Work order lifecycle workflow. Priority engine.
- **Frontend:** Work order board (Kanban). Mobile work order detail view.
- **Files:** `backend/app/services/work_orders.py`, `frontend/src/app/work-orders/`

#### 3. Preventive Maintenance Scheduling
**Description:** Calendar-based PM schedules based on time, usage, or condition. Auto-generate work orders.
- **Backend:** Scheduling engine with recurrence rules.
- **Frontend:** PM calendar. Schedule editor with triggers.
- **Files:** `backend/app/services/pm_scheduler.py`

#### 4. Asset Registry & Hierarchy
**Description:** Hierarchical asset tree with specs, manuals, warranty info, and service history.
- **Backend:** Asset tree model. Document association.
- **Frontend:** Asset explorer with tree view. Asset detail page.
- **Files:** `backend/app/services/assets.py`

### P1 — Should Have (v1.1–1.2)

#### 5. Predictive Maintenance (AI)
**Description:** AI predicts equipment failures before they happen using sensor data and maintenance history.
- **AI Angle:** Anomaly detection + survival analysis (Weibull/LSTM).
- **Backend:** ML pipeline for failure prediction.
- **Frontend:** Risk heatmap. Predicted failure timeline.

#### 6. Parts & Inventory Integration
**Description:** Track spare parts inventory. Auto-reserve parts for scheduled work orders.
- **Backend:** Parts inventory API. Reservation engine.
- **Frontend:** Parts catalog. Low stock alerts.

#### 7. Technician Mobile App
**Description:** Offline-capable mobile app for technicians: receive jobs, log time, upload photos, close jobs.
- **Backend:** Sync API for offline support.
- **Frontend:** Mobile-first technician interface.

#### 8. Maintenance Reporting & KPIs
**Description:** MTBF, MTTR, downtime analysis, cost per asset, compliance reports.
- **Backend:** Analytics aggregation.
- **Frontend:** Executive dashboard with KPI cards.

### P2 — Could Have (v1.3+)

#### 9. AI-Generated Maintenance Procedures
**Description:** AI writes step-by-step maintenance procedures from equipment manuals and historical data.

#### 10. Vibration & Thermal Analysis
**Description:** Integrate IoT sensors for condition monitoring with AI-driven anomaly alerts.

#### 11. Vendor & Contractor Management
**Description:** Track third-party maintenance providers, contracts, and performance.

#### 12. 3D Equipment Visualization
**Description:** Interactive 3D models of equipment with hotspot annotations for components and procedures.

---

## Implementation Priority

1. **Week 1–2:** AI Maintenance Copilot (P0.1) + Work Orders (P0.2)
2. **Week 3–4:** PM Scheduling (P0.3) + Asset Registry (P0.4)
3. **Week 5–6:** Predictive Maintenance (P1.5) + Parts Inventory (P1.6)
4. **Week 7–8:** Technician Mobile (P1.7) + Reporting (P1.8)
