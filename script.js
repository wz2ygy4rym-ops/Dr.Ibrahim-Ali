const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const day = document.getElementById("day").value.trim() || "غير محدد";
  const notes = document.getElementById("notes").value.trim() || "لا توجد";

  if (!name || !phone) {
    alert("من فضلك اكتب الاسم ورقم الهاتف.");
    return;
  }

  const message =
    `طلب حجز جديد - عيادات الدكتور إبراهيم علي\n` +
    `الاسم: ${name}\n` +
    `رقم الهاتف: ${phone}\n` +
    `الخدمة: ${service}\n` +
    `اليوم المناسب: ${day}\n` +
    `ملاحظات: ${notes}`;

  const whatsappUrl =
    "https://wa.me/201020066732?text=" +
    encodeURIComponent(message);

  window.open(whatsappUrl, "_blank", "noopener");
});
