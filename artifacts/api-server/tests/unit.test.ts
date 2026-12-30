import { test } from "node:test";
import assert from "node:assert/strict";
import { QUESTIONS, score } from "../src/lib/diagnostic";
import { csvCell } from "../src/lib/csv";
import { newLeadEmail } from "../src/lib/mail-templates";
import { hashPassword, temporaryPassword, verifyPassword } from "../src/lib/password";
import { validateContent, validateSettings } from "../src/lib/validate";

const answers = (v: number) => Object.fromEntries(QUESTIONS.map((q) => [q.id, v]));

test("diagnostic score bounds and levels", () => {
  assert.equal(QUESTIONS.length, 12);
  assert.deepEqual([0, 1, 2, 3, 4].map((v) => score("x", answers(v)).score), [0, 25, 50, 75, 100]);
  assert.deepEqual([0, 1, 2, 3, 4].map((v) => score("x", answers(v)).level), ["Initial", "En développement", "Structuré", "Avancé", "Optimisé"]);
  assert.equal(score("x", answers(4)).recommendations.length, 0);
  assert.throws(() => score("x", {}), RangeError);
});

test("csv cells neutralise formulas and quote", () => {
  for (const v of ["=1+1", "+33", "-2", "@cmd"]) assert.ok(csvCell(v).startsWith(`"'`), v);
  assert.equal(csvCell('a"b'), '"a""b"');
});

test("partner status requires documentation; settings links require https", () => {
  const base = { type: "partner", slug: "x", title: "X", status: "published" };
  assert.ok(validateContent({ ...base, data: { relationship: "partenaire-certifie" } }, ["partner"]));
  assert.equal(validateContent({ ...base, data: { relationship: "maitrisee" } }, ["partner"]), null);
  assert.ok(validateSettings({ contactEmail: "", linkedinUrl: "javascript:alert(1)", bookingUrl: "", founderPhotoUrl: "", retentionMonths: 36 }));
});

test("passwords: Argon2id, verification, temporary password", async () => {
  const encoded = await hashPassword("un-mot-de-passe-long");
  assert.match(encoded, /^\$argon2id\$v=19\$m=19456,t=2,p=1\$/);
  assert.equal(await verifyPassword(encoded, "un-mot-de-passe-long"), true);
  assert.equal(await verifyPassword(encoded, "autre"), false);
  assert.equal(await verifyPassword("illisible", "autre"), false);
  assert.match(temporaryPassword(), /^[A-HJ-NP-Za-km-z2-9]{20}$/);
});

test("mail templates escape visitor input and keep subjects on one line", () => {
  const lead = { id: 1, firstName: "<script>", lastName: "X", email: "x@example.com", company: "A\r\nBcc: y@example.com", phone: "", expertise: "", budget: "", timeline: "", message: "<img src=x>" };
  const mail = newLeadEmail(lead);
  assert.ok(!mail.html.includes("<script>") && !mail.html.includes("<img"));
  assert.ok(!/[\r\n]/.test(mail.subject));
  assert.ok(mail.text.includes("<img src=x>"));
});
