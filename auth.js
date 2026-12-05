// ==========================================================
// BRAIN FORGE • Authentication, Profile, Cloud Sync & Admin
// ==========================================================

(function () {
  const SAVE_STORAGE_KEY = "brain_forge_save_v2";
  const SYNC_META_KEY = "brain_forge_sync_meta_v1";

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
  let retryTimer = null;
  let retryDelayMs = 4000;
  let isSyncing = false;
  let pendingSyncPayload = null; // { userId, saveData, updatedAt }
  let syncState = "idle"; // "idle" | "syncing" | "synced" | "error"
  let isHandlingAuth = false;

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

  function createEphemeralSupabaseClient() {
    const cfg = window.BRAIN_FORGE_SUPABASE_CONFIG;
    if (!window.supabase || !cfg?.url || !cfg?.anonKey) return null;
    return window.supabase.createClient(cfg.url, cfg.anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false
      }
    });
  }

  function cloneSave(data) {
    try {
      return JSON.parse(JSON.stringify(data));
    } catch (e) {
      return data;
    }
  }

  function readLocalSaveRaw() {
    try {
      const raw = localStorage.getItem(SAVE_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function readSyncMeta() {
    try {
      const raw = localStorage.getItem(SYNC_META_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeSyncMeta(meta) {
    try {
      localStorage.setItem(SYNC_META_KEY, JSON.stringify(meta));
    } catch (e) {
      // ignore storage errors
    }
  }

  function clearSyncMeta() {
    try {
      localStorage.removeItem(SYNC_META_KEY);
    } catch (e) {
      // ignore storage errors
    }
  }

  function renderSyncBadge() {
    if (!authEls.syncBadge) return;
    const isLoggedIn = Boolean(currentUser);
    authEls.syncBadge.classList.remove("synced", "syncing", "error");

    if (!isLoggedIn) {
      authEls.syncBadge.textContent = "Offline";
      return;
    }

    if (!hasSupabase()) {
      authEls.syncBadge.textContent = "Local Mode";
      return;
    }

    if (syncState === "syncing") {
      authEls.syncBadge.textContent = "Syncing...";
      authEls.syncBadge.classList.add("syncing");
    } else if (syncState === "error") {
      authEls.syncBadge.textContent = "Sync Error";
      authEls.syncBadge.classList.add("error");
    } else {
      authEls.syncBadge.textContent = "Cloud Synced";
      authEls.syncBadge.classList.add("synced");
    }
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

    renderSyncBadge();
  }

  function cancelPendingSyncTimers() {
    clearTimeout(syncTimer);
    clearTimeout(retryTimer);
    syncTimer = null;
    retryTimer = null;
  }

  function scheduleRetry() {
    clearTimeout(retryTimer);
    if (!currentUser || !hasSupabase()) return;
    retryTimer = setTimeout(() => {
      flushPendingSync();
    }, retryDelayMs);
    retryDelayMs = Math.min(retryDelayMs * 2, 30000);
  }

  async function executeCloudUpsert(payload) {
    const sb = getSb();
    if (!sb || !payload || !payload.userId) return false;

    isSyncing = true;
    syncState = "syncing";
    renderSyncBadge();

    try {
      const { error } = await sb.from("player_progress").upsert(
        {
          user_id: payload.userId,
          save_data: payload.saveData,
          updated_at: payload.updatedAt
        },
        { onConflict: "user_id" }
      );

      if (error) {
        throw error;
      }

      retryDelayMs = 4000;
      const latestPending = pendingSyncPayload;
      if (latestPending && latestPending.userId === payload.userId && latestPending.updatedAt === payload.updatedAt) {
        pendingSyncPayload = null;
        writeSyncMeta({
          userId: payload.userId,
          updatedAt: payload.updatedAt,
          dirty: false
        });
        syncState = "synced";
        renderSyncBadge();
      } else if (latestPending && currentUser && latestPending.userId === currentUser.id) {
        // Newer changes arrived while this request was in flight
        isSyncing = false;
        return executeCloudUpsert(latestPending);
      } else {
        syncState = "synced";
        renderSyncBadge();
      }
      return true;
    } catch (err) {
      console.warn("[BrainForge] Cloud sync failed:", err?.message || err);
      syncState = "error";
      renderSyncBadge();
      scheduleRetry();
      return false;
    } finally {
      isSyncing = false;
    }
  }

  async function flushPendingSync() {
    clearTimeout(syncTimer);
    syncTimer = null;

    if (!currentUser || !hasSupabase()) return false;

    let payload = pendingSyncPayload;
    if (!payload) {
      const meta = readSyncMeta();
      if (meta && meta.userId === currentUser.id && meta.dirty) {
        const localSave = readLocalSaveRaw();
        if (localSave) {
          payload = {
            userId: currentUser.id,
            saveData: localSave,
            updatedAt: meta.updatedAt || new Date().toISOString()
          };
          pendingSyncPayload = payload;
        }
      }
    }

    if (!payload || payload.userId !== currentUser.id) return true;
    if (isSyncing) return false;

    return executeCloudUpsert(payload);
  }

  window.onBrainForgeSaveUpdated = function onBrainForgeSaveUpdated(saveData) {
    if (!currentUser || !hasSupabase()) return;

    const nowIso = new Date().toISOString();
    const snapshot = cloneSave(saveData);
    pendingSyncPayload = {
      userId: currentUser.id,
      saveData: snapshot,
      updatedAt: nowIso
    };
    writeSyncMeta({
      userId: currentUser.id,
      updatedAt: nowIso,
      dirty: true
    });

    clearTimeout(syncTimer);
    clearTimeout(retryTimer);
    syncState = "syncing";
    renderSyncBadge();

    syncTimer = setTimeout(() => {
      flushPendingSync();
    }, 500);
  };

  async function loadCloudUser(user) {
    const sb = getSb();
    if (!sb || !user) return;
    currentUser = user;

    // 1. Load profile
    const { data: prof, error: profError } = await sb
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (!profError && prof) {
      currentProfile = prof;
    } else {
      const emailName = (user.email || "user").split("@")[0];
      currentProfile = {
        display_name: emailName === "admin" ? "Admin Tutor" : emailName,
        username: emailName,
        role: emailName === "admin" ? "admin" : "student"
      };
      if (!profError && !prof) {
        await sb.from("profiles").upsert({
          id: user.id,
          username: currentProfile.username,
          display_name: currentProfile.display_name,
          role: currentProfile.role
        });
      }
    }

    // 2. Load cloud progress
    const { data: prog, error: progError } = await sb
      .from("player_progress")
      .select("save_data, updated_at")
      .eq("user_id", user.id)
      .maybeSingle();

    if (progError) {
      // Do NOT overwrite local progress when cloud fetch fails
      console.warn("[BrainForge] Failed to fetch cloud progress:", progError.message);
      syncState = "error";
      renderProfileBar();
      const meta = readSyncMeta();
      if (meta && meta.userId === user.id && meta.dirty) {
        scheduleRetry();
      }
      return;
    }

    const localMeta = readSyncMeta();
    const hasUnsyncedLocal =
      Boolean(localMeta && localMeta.userId === user.id && localMeta.dirty && readLocalSaveRaw());

    const cloudUpdatedMs = prog?.updated_at ? Date.parse(prog.updated_at) : 0;
    const localUpdatedMs = localMeta?.updatedAt ? Date.parse(localMeta.updatedAt) : 0;

    if (hasUnsyncedLocal && (!prog?.updated_at || localUpdatedMs >= cloudUpdatedMs)) {
      // Local save is newer than cloud (e.g. closed tab before debounce finished or offline play)
      const localSave = readLocalSaveRaw();
      if (typeof window.applyExternalSave === "function") {
        window.applyExternalSave(localSave);
      }
      pendingSyncPayload = {
        userId: user.id,
        saveData: cloneSave(localSave),
        updatedAt: localMeta.updatedAt || new Date().toISOString()
      };
      syncState = "syncing";
      renderProfileBar();
      await flushPendingSync();
      return;
    }

    const hasExistingProgress =
      prog &&
      prog.save_data &&
      Object.keys(prog.save_data).length > 0 &&
      (currentProfile.username !== "hasta.pradana" ||
        (prog.save_data.xp || 0) > 0 ||
        prog.save_data.seededInformatika);

    if (hasExistingProgress) {
      if (typeof window.applyExternalSave === "function") {
        window.applyExternalSave(prog.save_data);
      }
      writeSyncMeta({
        userId: user.id,
        updatedAt: prog.updated_at || new Date().toISOString(),
        dirty: false
      });
      syncState = "synced";
    } else if (
      currentProfile.username === "hasta.pradana" &&
      typeof window.createInitialSeedSave === "function"
    ) {
      const seeded = window.createInitialSeedSave();
      const nowIso = new Date().toISOString();
      if (typeof window.applyExternalSave === "function") {
        window.applyExternalSave(seeded);
      }
      const { error: seedErr } = await sb.from("player_progress").upsert(
        {
          user_id: user.id,
          save_data: seeded,
          updated_at: nowIso
        },
        { onConflict: "user_id" }
      );
      writeSyncMeta({ userId: user.id, updatedAt: nowIso, dirty: Boolean(seedErr) });
      syncState = seedErr ? "error" : "synced";
    } else if (typeof window.applyExternalSave === "function" && typeof window.createCleanSave === "function") {
      const clean = window.createCleanSave();
      const nowIso = new Date().toISOString();
      window.applyExternalSave(clean);
      const { error: initErr } = await sb.from("player_progress").upsert(
        {
          user_id: user.id,
          save_data: clean,
          updated_at: nowIso
        },
        { onConflict: "user_id" }
      );
      writeSyncMeta({ userId: user.id, updatedAt: nowIso, dirty: Boolean(initErr) });
      syncState = initErr ? "error" : "synced";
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
      isHandlingAuth = true;
      // Flush any unsaved changes for previous user before switching accounts
      if (currentUser) {
        await flushPendingSync();
        cancelPendingSyncTimers();
        pendingSyncPayload = null;
      }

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
    } finally {
      isHandlingAuth = false;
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

    // Use an ephemeral client so signUp does NOT overwrite the admin's active session
    const signupClient = createEphemeralSupabaseClient() || sb;
    const { data, error } = await signupClient.auth.signUp({ email, password });
    if (error || !data.user) {
      authEls.adminRegStatus.textContent = `Gagal mendaftarkan: ${error?.message || "Unknown error"}`;
      authEls.adminRegStatus.classList.remove("hidden");
      return;
    }

    const cleanUsername = username.toLowerCase().replace(/\s+/g, ".");
    const { error: profErr } = await sb.from("profiles").insert({
      id: data.user.id,
      username: cleanUsername,
      display_name: displayName,
      role: "student"
    });

    if (profErr) {
      authEls.adminRegStatus.textContent = `Akun dibuat, tetapi gagal menyimpan profil: ${profErr.message}`;
      authEls.adminRegStatus.classList.remove("hidden");
      return;
    }

    const initialSaveData =
      cleanUsername === "hasta.pradana" && typeof window.createInitialSeedSave === "function"
        ? window.createInitialSeedSave()
        : typeof window.createCleanSave === "function"
          ? window.createCleanSave()
          : {};

    const { error: progErr } = await sb.from("player_progress").insert({
      user_id: data.user.id,
      save_data: initialSaveData,
      updated_at: new Date().toISOString()
    });

    if (progErr) {
      authEls.adminRegStatus.textContent = `Profil disimpan, tetapi gagal inisialisasi progress: ${progErr.message}`;
      authEls.adminRegStatus.classList.remove("hidden");
      return;
    }

    authEls.adminRegStatus.textContent = `Siswa "${displayName}" berhasil didaftarkan!`;
    authEls.adminRegStatus.classList.remove("hidden");
    authEls.formAdminRegister.reset();
    loadAdminRoster();
  }

  async function loadAdminRoster() {
    const sb = getSb();
    if (!sb) return;

    authEls.adminRosterList.innerHTML = "<p style='color:#94a3b8;font-size:0.85rem;'>Memuat daftar siswa...</p>";
    const [{ data: profiles, error: profErr }, { data: progresses, error: progErr }] = await Promise.all([
      sb.from("profiles").select("*").order("created_at", { ascending: false }),
      sb.from("player_progress").select("user_id, save_data")
    ]);

    if (profErr || progErr) {
      const msg = profErr?.message || progErr?.message || "Gagal memuat data";
      authEls.adminRosterList.innerHTML = `<p style='color:#f87171;font-size:0.85rem;'>Error: ${msg}</p>`;
      return;
    }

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

      const info = document.createElement("div");
      const nameEl = document.createElement("strong");
      nameEl.textContent = p.display_name || p.username;
      const subEl = document.createElement("div");
      subEl.style.fontSize = "0.78rem";
      subEl.style.color = "#94a3b8";
      subEl.textContent = `@${p.username} • ${(p.role || "student").toUpperCase()}`;
      info.appendChild(nameEl);
      info.appendChild(subEl);

      const stats = document.createElement("div");
      stats.className = "roster-stats";
      const xpSpan = document.createElement("span");
      xpSpan.textContent = `${xp.toLocaleString("id-ID")} XP`;
      const masteredSpan = document.createElement("span");
      masteredSpan.textContent = `${mastered} Soal Dikuasai`;
      stats.appendChild(xpSpan);
      stats.appendChild(masteredSpan);

      row.appendChild(info);
      row.appendChild(stats);
      authEls.adminRosterList.appendChild(row);
    });
  }

  function resetToGuestState() {
    cancelPendingSyncTimers();
    pendingSyncPayload = null;
    clearSyncMeta();
    currentUser = null;
    syncState = "idle";
    currentProfile = { display_name: "Belum Login", username: "guest", role: "guest" };
    if (typeof window.applyExternalSave === "function" && typeof window.createCleanSave === "function") {
      window.applyExternalSave(window.createCleanSave());
    }
    renderProfileBar();
  }

  // Event Listeners
  authEls.btnOpenLogin?.addEventListener("click", () => {
    authEls.loginError.classList.add("hidden");
    authEls.modalLogin.classList.remove("hidden");
  });
  authEls.btnCloseLogin?.addEventListener("click", () => authEls.modalLogin.classList.add("hidden"));
  authEls.formLogin?.addEventListener("submit", handleLogin);

  authEls.btnLogout?.addEventListener("click", async () => {
    isHandlingAuth = true;
    try {
      await flushPendingSync();
      const sb = getSb();
      if (sb) await sb.auth.signOut();
    } finally {
      isHandlingAuth = false;
    }
    resetToGuestState();
  });

  authEls.btnOpenAdmin?.addEventListener("click", () => {
    authEls.modalAdmin.classList.remove("hidden");
    loadAdminRoster();
  });
  authEls.btnCloseAdmin?.addEventListener("click", () => authEls.modalAdmin.classList.add("hidden"));
  authEls.formAdminRegister?.addEventListener("submit", handleAdminRegister);
  authEls.btnRefreshRoster?.addEventListener("click", loadAdminRoster);

  // Flush pending cloud sync when tab is hidden, closed, or back online
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flushPendingSync();
    }
  });
  window.addEventListener("pagehide", () => {
    flushPendingSync();
  });
  window.addEventListener("online", () => {
    if (currentUser && hasSupabase()) {
      flushPendingSync();
    }
  });

  // Init session if Supabase configured
  (async function initAuth() {
    renderProfileBar();
    const sb = getSb();
    if (!sb) return;

    sb.auth.onAuthStateChange((event) => {
      if (isHandlingAuth) return;
      if (event === "SIGNED_OUT" && currentUser) {
        resetToGuestState();
      } else if (event === "TOKEN_REFRESHED" && currentUser) {
        flushPendingSync();
      }
    });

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
