// ================= NAVBAR =================
async function loadNavbar() {
    try {
        const res = await fetch("components/navbar.html");
        const data = await res.text();

        document.getElementById("navbar").innerHTML = data;

        initNavbar(); // ✅ attach events AFTER load

    } catch (err) {
        console.error("Navbar load failed:", err);
    }
}

loadNavbar();


// ================= INIT NAVBAR =================
function initNavbar() {
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    if (!menuBtn || !mobileMenu) return;

    const lines = menuBtn.querySelectorAll("span");

    function setIcon(isOpen) {
        if (isOpen) {
            lines[0].style.transform = "rotate(45deg)";
            lines[0].style.top = "16px";

            lines[1].style.opacity = "0";

            lines[2].style.transform = "rotate(-45deg)";
            lines[2].style.top = "16px";
        } else {
            lines[0].style.transform = "rotate(0)";
            lines[0].style.top = "8px";

            lines[1].style.opacity = "1";

            lines[2].style.transform = "rotate(0)";
            lines[2].style.top = "24px";
        }
    }

    // Toggle on button click
    menuBtn.addEventListener("click", () => {
        const isOpen = mobileMenu.classList.toggle("hidden") === false;
        setIcon(isOpen);
    });

    // Close on link click
    document.querySelectorAll("#mobileMenu a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.add("hidden");
            setIcon(false);
        });
    });

    // Close on outside click
    document.addEventListener("click", (e) => {
        if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            mobileMenu.classList.add("hidden");
            setIcon(false);
        }
    });
}