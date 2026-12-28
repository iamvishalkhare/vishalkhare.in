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

// The backend applies the same limits.
const limits: Record<string, number> = { name: 100, email: 254, query: 5000 };
const address = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d-]+(\.[a-z\d-]+)+$/i;

const problem = (field: Field) => {
  const value = field.value.trim();
  if (!value) return missing[field.name];
  if (value.length > limits[field.name])
    return `Please keep this under ${limits[field.name].toLocaleString("en")} characters.`;
  if (field.name === "email" && !address.test(value)) return "Please check this email address.";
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
  const [name, email, query] = fields.map((f) => f.value.trim());
  const topic = (form.elements.namedItem("topic") as HTMLInputElement).value;
  try {
    const response = await fetch(form.dataset.endpoint!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: { sender_name: name, from: email, body: query }, topic }),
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
