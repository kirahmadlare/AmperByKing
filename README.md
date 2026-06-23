# AMPER by King

A browser-only application for reviewing Aircraft Maintenance Programme task effectiveness.
It scores uploaded task data across four adjustable airline scorecard dimensions:

- Reliability: TDR, TIR, IFSD, MTBUR versus OEM target.
- Task effectiveness: finding rate, significant finding rate, repeat defect rate, no-fault-found rate.
- Cost efficiency: scheduled cost share, cost per flight hour, maintenance man-hours per flight hour, man-hour variance.
- Operational impact: AOG events/hours, cancellations, and escalation success.

Compliance and execution quality are still included as risk penalties through task
slippage and records traceability.

Most columns are optional. The model only scores KPIs whose required source
fields are available, then re-normalizes the selected category weights around
the available KPI groups. The `Data` column shows how much of the full scorecard
was populated for that task. Scores below 35% data coverage are marked as
preliminary instead of treated as fully supported AMP decisions.

Rows with the same `task_id` are grouped into a single task result. This lets one
task card be reviewed across multiple aircraft or work orders instead of treating
each execution as a separate AMP decision.

Open `index.html` in a browser or serve this folder with a small static web server.
Use the `Guide` button in the header for end-user explanations, threshold
definitions, the scorecard model, optional-data behavior, and a worked example
with simple category charts.

The header includes light and dark design options. The selected theme is saved
locally in the browser.

## Input

Use CSV, TSV, or JSON. The app includes a template download with these columns:

```text
task_id, task_title, ata, aircraft, mandatory, ad_sb, criticality,
due_hours, completed_hours, due_cycles, completed_cycles, due_date, completed_date,
flights, technical_delays, departures, technical_events,
engine_flight_hours, engine_shutdowns, flight_hours, unscheduled_removals, qpa, oem_mtbur,
task_performed, tasks_with_findings, findings, significant_findings, no_fault_found,
total_defects, repeat_defects, standard_mh, actual_mh, maintenance_manhours,
planned_downtime_hours, actual_downtime_hours, scheduled_maintenance_cost,
unscheduled_maintenance_cost, maintenance_errors, reopened_work_orders,
post_check_defects, aog_events, cancellations, in_service_failures,
escalated_task, post_escalation_failures, signature, cert_number, work_order
```

The score is intended for maintenance programme review and reliability discussion. It does not replace the approved AMP, competent authority approval, or CAMO procedures.

## Review logic

The default weighting is 40% reliability, 30% task effectiveness, 20% cost, and
10% operational impact.
Use the sliders and thresholds to model your CAMO or quality team's appetite for
risk, dispatch reliability, repeat defects, no-fault-found rates, significant
finding rates, slippage, and AOG impact.

Typical interpretation:

- High score: retain the task and continue monitoring.
- Middle score: monitor in the next reliability review.
- Low reliability: investigate MTBUR, technical events, IFSD, and delay drivers.
- Low task effectiveness: review interval, task wording, significant findings, and repeat defects.
- Low cost with weak findings: clarify or optimize the task to reduce over-maintenance.
- Low operational impact score: reduce AOG, cancellation, or post-escalation failure effects.
