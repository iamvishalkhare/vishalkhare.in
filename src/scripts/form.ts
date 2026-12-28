export {};

type Field = HTMLInputElement | HTMLTextAreaElement;

const form = document.querySelector<HTMLFormElement>(".form")!;
const status = form.querySelector<HTMLElement>(".status")!;
const button = form.querySelector("button")!;
const fields = ["name", "email", "query"].map((n) => form.elements.namedItem(n) as Field);
const missing: Record<string, string> = {
  name: "Please add your name.",
  email: "Please add your email.",
  query: "Please write your query.",
};

const problem = (field: Field) => {
  const value = field.value.trim();
  if (!value) return missing[field.name];
  if (field.name === "email" && !/^\S+@\S+\.\S+$/.test(value))
    return "Please check this email address.";
  return "";
};
const check = (field: Field) => {
  const text = problem(field);
  document.getElementById(`${field.id}-error`)!.textContent = text;
  if (text) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
  return !text;
};

for (const field of fields) {
  field.addEventListener("blur", () => {
    if (field.value.trim()) check(field);
  });
  field.addEventListener("input", () => {
    if (field.hasAttribute("aria-invalid")) check(field);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const wrong = fields.filter((f) => !check(f));
  if (wrong.length) return wrong[0].focus();
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    const response = await fetch(form.dataset.endpoint!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]))),
    });
    if (!response.ok) throw new Error(String(response.status));
    form.reset();
    status.textContent = "Thank you. Your message is on its way.";
  } catch {
    status.textContent = "That didn’t send. Your message is still here, so please try again.";
  } finally {
    button.disabled = false;
  }
});
