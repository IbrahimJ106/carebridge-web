import test from "node:test";
import assert from "node:assert/strict";
import { App } from "../script.js";
import { AssistantMount } from "../site.js";

test("getState returns directory, carePlan, and today", () => {
  const state = App.page.getState();
  assert.ok(Array.isArray(state.directory));
  assert.ok(state.directory.length >= 6);
  assert.equal(typeof state.carePlan.version, "number");
  assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(state.today.date));
});

test("addToCarePlan and updateCarePlan mutate state and increment version", () => {
  const before = App.page.getState().carePlan.version;
  const added = App.page.addToCarePlan("lagos-crescent-clinic");
  assert.equal(added.ok, true);
  assert.equal(added.carePlan.version, before + 1);
  assert.equal(added.carePlan.centers.length, 1);

  const updated = App.page.updateCarePlan({
    checklistUpdates: [{ id: "photo-id", done: true }]
  });
  assert.equal(updated.ok, true);
  assert.equal(updated.carePlan.checklist.find((i) => i.id === "photo-id").done, true);

  const removed = App.page.updateCarePlan({
    removeCenterIds: ["lagos-crescent-clinic"]
  });
  assert.equal(removed.ok, true);
  assert.equal(removed.carePlan.centers.length, 0);
});

test("requestAppointment validates inputs, refuses stale version, and confirms valid request", () => {
  const bad = App.page.requestAppointment({
    centerId: "does-not-exist",
    visitorName: "Amina",
    visitType: "general_consultation",
    preferredDate: App.today().date,
    preferredSlot: "09:00-11:00",
    expectedVersion: App.page.getState().carePlan.version
  });
  assert.equal(bad.ok, false);

  const stale = App.page.requestAppointment({
    centerId: "lagos-crescent-clinic",
    visitorName: "Amina",
    visitType: "general_consultation",
    preferredDate: App.today().date,
    preferredSlot: "09:00-11:00",
    expectedVersion: 9999
  });
  assert.equal(stale.ok, false);
  assert.equal(stale.field, "expectedVersion");

  const version = App.page.getState().carePlan.version;
  const dialog = AssistantMount.reviewDetails("request_demo_appointment", {
    centerId: "lagos-crescent-clinic",
    visitorName: "Amina Bello",
    visitType: "general_consultation",
    preferredDate: App.today().date,
    preferredSlot: "09:00-11:00",
    notes: "Wheelchair entrance",
    expectedVersion: version
  });
  assert.equal(dialog["Visitor Name"], "Amina Bello");
  assert.ok(dialog["Community Center"].includes("Crescent Community Health Clinic"));

  const ok = App.page.requestAppointment({
    centerId: "lagos-crescent-clinic",
    visitorName: "Amina Bello",
    visitType: "general_consultation",
    preferredDate: App.today().date,
    preferredSlot: "09:00-11:00",
    notes: "Wheelchair entrance",
    expectedVersion: version
  });
  assert.equal(ok.ok, true);
  assert.ok(ok.referenceCode.startsWith("CB-"));
});
