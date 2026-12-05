// ==========================================================
// BRAIN FORGE • Authentication, Profile & Admin Dashboard
// ==========================================================

(function () {
  const authEls = {
    avatar: document.getElementById("profile-avatar"),
    displayName: document.getElementById("profile-display-name"),
    roleBadge: document.getElementById("profile-role-badge"),
    syncBadge: document.getElementById("profile-sync-badge"),
    usernameSub: document.getElementById("profile-username-sub"),
    btnOpenAdmin: document.getElementById("btn-open-admin"),
    btnOpenLogin: document.getElementById("btn-open-login"),
    btnLogout: document.getElementById("btn-logout"),

    modalLogin: document.getElementById("modal-login"),
    btnCloseLogin: document.getElementById("btn-close-login"),
    formLogin: document.getElementById("form-login"),
    loginUsername: document.getElementById("login-username"),
    loginPassword: document.getElementById("login-password"),
    loginError: document.getElementById("login-error"),

    modalAdmin: document.getElementById("modal-admin"),
    btnCloseAdmin: document.getElementById("btn-close-admin"),
    formAdminRegister: document.getElementById("form-admin-register"),
    regDisplayName: document.getElementById("reg-display-name"),
    regUsername: document.getElementById("reg-username"),
    regPassword: document.getElementById("reg-password"),
    adminRegStatus: document.getElementById("admin-reg-status"),
    btnRefreshRoster: document.getElementById("btn-refresh-roster"),
    adminRosterList: document.getElementById("admin-roster-list")
  };

  let currentUser = null;
  let currentProfile = {
    display_name: "Belum Login",
    username: "guest",
    role: "guest"
  };
  let syncTimer = null;

  function toAuthEmail(username) {
    const trimmed = username.trim().toLowerCase();
    if (trimmed.includes("@")) return trimmed;
    const clean = trimmed.replace(/[^a-z0-9._-]/g, ".");
    return `${clean}@brainforge.app`;
  }

  function getInitials(name) {
    return (name || "BF")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  function hasSupabase() {
    return typeof window.isSupabaseConfigured === "function" && window.isSupabaseConfigured();
  }

  function getSb() {
    return typeof window.getSupabaseClient === "function" ? window.getSupabaseClient() : null;
  }

  function renderProfileBar() {
    if (!authEls.displayName) return;
    const isLoggedIn = Boolean(currentUser);
    authEls.avatar.textContent = isLoggedIn ? getInitials(currentProfile.display_name) : "?";
    authEls.displayName.textContent = isLoggedIn ? currentProfile.display_name : "Belum Login";
    authEls.usernameSub.textContent = isLoggedIn
      ? `@${currentProfile.username}`
      : "Silakan login terlebih dahulu";

    const isAdmin = isLoggedIn && currentProfile.role === "admin";
    authEls.roleBadge.textContent = !isLoggedIn ? "GUEST" : isAdmin ? "ADMIN" : "SISWA";
    authEls.roleBadge.classList.toggle("admin", isAdmin);
    authEls.btnOpenAdmin.classList.toggle("hidden", !isAdmin);

    authEls.btnLogout.classList.toggle("hidden", !isLoggedIn);
    authEls.btnOpenLogin.textContent = isLoggedIn ? "Ganti Akun" : "Login Akun";
    authEls.btnCloseLogin.classList.toggle("hidden", !isLoggedIn);

    if (!isLoggedIn) {
      authEls.modalLogin.classList.remove("hidden");
    } else {
      authEls.modalLogin.classList.add("hidden");
    }

    if (hasSupabase() && isLoggedIn) {
      authEls.syncBadge.textContent = "Cloud Synced";
      authEls.syncBadge.classList.add("synced");
    } else if (isLoggedIn) {
      authEls.syncBadge.textContent = "Local Mode";
      authEls.syncBadge.classList.remove("synced");
    } else {
      authEls.syncBadge.textContent = "Offline";
      authEls.syncBadge.classList.remove("synced");
    }
  }

  window.onBrainForgeSaveUpdated = function onBrainForgeSaveUpdated(saveData) {
    if (!currentUser || !hasSupabase()) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
      const sb = getSb();
      if (!sb) return;
      await sb.from("player_progress").upsert({
        user_id: currentUser.id,
        save_data: saveData,
        updated_at: new Date().toISOString()
      });
    }, 600);
  };

  async function loadCloudUser(user) {
    const sb = getSb();
    if (!sb || !user) return;
    currentUser = user;

    const { data: prof } = await sb
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (prof) {
      currentProfile = prof;
    } else {
      const emailName = (user.email || "user").split("@")[0];
      currentProfile = {
        display_name: emailName === "admin" ? "Admin Tutor" : emailName,
        username: emailName,
        role: emailName === "admin" ? "admin" : "student"
      };
      await sb.from("profiles").upsert({
        id: user.id,
        username: currentProfile.username,
        display_name: currentProfile.display_name,
        role: currentProfile.role
      });
    }

    const { data: prog } = await sb
      .from("player_progress")
      .select("save_data")
      .eq("user_id", user.id)
      .maybeSingle();

    const hasExistingProgress =
      prog && prog.save_data && Object.keys(prog.save_data).length > 0 &&
      (currentProfile.username !== "hasta.pradana" || (prog.save_data.xp || 0) > 0 || prog.save_data.seededInformatika);

    if (hasExistingProgress) {
      if (typeof window.applyExternalSave === "function") {
        window.applyExternalSave(prog.save_data);
      }
    } else if (
      currentProfile.username === "hasta.pradana" &&
      typeof window.createInitialSeedSave === "function"
    ) {
      const seeded = window.createInitialSeedSave();
      if (typeof window.applyExternalSave === "function") {
        window.applyExternalSave(seeded);
      }
      await sb.from("player_progress").upsert({
        user_id: user.id,
        save_data: seeded,
        updated_at: new Date().toISOString()
      });
    } else if (typeof window.applyExternalSave === "function" && typeof window.createCleanSave === "function") {
      window.applyExternalSave(window.createCleanSave());
    }
    renderProfileBar();
  }

  async function handleLogin(e) {
    e.preventDefault();
    authEls.loginError.classList.add("hidden");

    const username = authEls.loginUsername.value.trim();
    const password = authEls.loginPassword.value;

    if (!hasSupabase()) {
      // Fallback local check for Hasta Pradana
      if (
        (username.toLowerCase() === "hasta pradana" || username.toLowerCase() === "hasta.pradana") &&
        password === "HastaAP1112"
      ) {
        currentUser = { id: "local-hasta" };
        currentProfile = { display_name: "Hasta Pradana", username: "hasta.pradana", role: "student" };
        if (typeof window.applyExternalSave === "function" && typeof window.createInitialSeedSave === "function") {
          window.applyExternalSave(window.createInitialSeedSave());
        }
        authEls.modalLogin.classList.add("hidden");
        renderProfileBar();
        return;
      }
      authEls.loginError.textContent =
        "Supabase belum aktif/terpasang di server ini (supabase-config.js tidak ditemukan).";
      authEls.loginError.classList.remove("hidden");
      return;
    }

    try {
      const sb = getSb();
      const email = toAuthEmail(username);
      const { data, error } = await sb.auth.signInWithPassword({ email, password });

      if (error) {
        authEls.loginError.textContent = `Login gagal: ${error.message}`;
        authEls.loginError.classList.remove("hidden");
        return;
      }

      await loadCloudUser(data.user);
      authEls.modalLogin.classList.add("hidden");
      authEls.formLogin.reset();
    } catch (err) {
      authEls.loginError.textContent = `Terjadi error koneksi: ${err?.message || err}`;
      authEls.loginError.classList.remove("hidden");
    }
  }

  async function handleAdminRegister(e) {
    e.preventDefault();
    authEls.adminRegStatus.classList.add("hidden");

    const sb = getSb();
    if (!sb) return;

    const displayName = authEls.regDisplayName.value.trim();
    const username = authEls.regUsername.value.trim();
    const password = authEls.regPassword.value;
    const email = toAuthEmail(username);

    const { data, error } = await sb.auth.signUp({ email, password });
    if (error || !data.user) {
      authEls.adminRegStatus.textContent = `Gagal mendaftarkan: ${error?.message || "Unknown error"}`;
      authEls.adminRegStatus.classList.remove("hidden");
      return;
    }

    const cleanUsername = username.toLowerCase().replace(/\s+/g, ".");
    await sb.from("profiles").insert({
      id: data.user.id,
      username: cleanUsername,
      display_name: displayName,
      role: "student"
    });

    const initialSaveData =
      cleanUsername === "hasta.pradana" && typeof window.createInitialSeedSave === "function"
        ? window.createInitialSeedSave()
        : typeof window.createCleanSave === "function"
          ? window.createCleanSave()
          : {};

    await sb.from("player_progress").insert({
      user_id: data.user.id,
      save_data: initialSaveData
    });

    authEls.adminRegStatus.textContent = `Siswa "${displayName}" berhasil didaftarkan!`;
    authEls.adminRegStatus.classList.remove("hidden");
    authEls.formAdminRegister.reset();
    loadAdminRoster();
  }

  async function loadAdminRoster() {
    const sb = getSb();
    if (!sb) return;

    authEls.adminRosterList.innerHTML = "<p style='color:#94a3b8;font-size:0.85rem;'>Memuat daftar siswa...</p>";
    const { data: profiles } = await sb.from("profiles").select("*").order("created_at", { ascending: false });
    const { data: progresses } = await sb.from("player_progress").select("user_id, save_data");

    const progMap = {};
    (progresses || []).forEach((p) => {
      progMap[p.user_id] = p.save_data || {};
    });

    authEls.adminRosterList.innerHTML = "";
    (profiles || []).forEach((p) => {
      const s = progMap[p.id] || {};
      const xp = s.xp || 0;
      const mastered = Array.isArray(s.masteredIds) ? s.masteredIds.length : 0;
      const row = document.createElement("div");
      row.className = "roster-row";
      row.innerHTML = `
        <div>
          <strong>${p.display_name}</strong>
          <div style="font-size:0.78rem;color:#94a3b8;">@${p.username} • ${p.role.toUpperCase()}</div>
        </div>
        <div class="roster-stats">
          <span>${xp.toLocaleString("id-ID")} XP</span>
          <span>${mastered} Soal Dikuasai</span>
        </div>
      `;
      authEls.adminRosterList.appendChild(row);
    });
  }

  // Event Listeners
  authEls.btnOpenLogin?.addEventListener("click", () => {
    authEls.loginError.classList.add("hidden");
    authEls.modalLogin.classList.remove("hidden");
  });
  authEls.btnCloseLogin?.addEventListener("click", () => authEls.modalLogin.classList.add("hidden"));
  authEls.formLogin?.addEventListener("submit", handleLogin);

  authEls.btnLogout?.addEventListener("click", async () => {
    const sb = getSb();
    if (sb) await sb.auth.signOut();
    currentUser = null;
    currentProfile = { display_name: "Belum Login", username: "guest", role: "guest" };
    if (typeof window.applyExternalSave === "function" && typeof window.createCleanSave === "function") {
      window.applyExternalSave(window.createCleanSave());
    }
    renderProfileBar();
  });

  authEls.btnOpenAdmin?.addEventListener("click", () => {
    authEls.modalAdmin.classList.remove("hidden");
    loadAdminRoster();
  });
  authEls.btnCloseAdmin?.addEventListener("click", () => authEls.modalAdmin.classList.add("hidden"));
  authEls.formAdminRegister?.addEventListener("submit", handleAdminRegister);
  authEls.btnRefreshRoster?.addEventListener("click", loadAdminRoster);

  // Init session if Supabase configured
  (async function initAuth() {
    renderProfileBar();
    const sb = getSb();
    if (!sb) return;
    try {
      const { data } = await sb.auth.getSession();
      if (data?.session?.user) {
        await loadCloudUser(data.session.user);
      }
    } catch (e) {
      // ignore session init error
    }
  })();
})();
