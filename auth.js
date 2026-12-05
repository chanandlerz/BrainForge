// ==========================================================
// BRAIN FORGE • Authentication, Profile, Cloud Sync & Admin
// ==========================================================

(function () {
  const SYNC_META_PREFIX = "brainforge_sync_meta_";
  const SAVE_STORAGE_PREFIX = "brainforge_progress_";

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
  let activeSyncPromise = null;
  let pendingSyncPayload = null; // { userId, saveData, updatedAt }
  let syncState = "idle"; // "idle" | "syncing" | "synced" | "error"
  let lastSyncError = "";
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

  function getSaveStorageKey(userId) {
    if (typeof window.getProgressStorageKey === "function") {
      return window.getProgressStorageKey(userId);
    }
    const safeId = userId ? String(userId).trim() : "guest";
    return `${SAVE_STORAGE_PREFIX}${safeId || "guest"}`;
  }

  function getSyncMetaKey(userId) {
    const safeId = userId ? String(userId).trim() : "guest";
    return `${SYNC_META_PREFIX}${safeId || "guest"}`;
  }

  function readLocalSaveRaw(userId) {
    if (!userId) return null;
    try {
      const raw = localStorage.getItem(getSaveStorageKey(userId));
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function readSyncMeta(userId) {
    if (!userId) return null;
    try {
      const raw = localStorage.getItem(getSyncMetaKey(userId));
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeSyncMeta(userId, meta) {
    if (!userId) return;
    try {
      localStorage.setItem(getSyncMetaKey(userId), JSON.stringify(meta));
    } catch (e) {
      // ignore storage errors
    }
  }

  function clearSyncMeta(userId) {
    if (!userId) return;
    try {
      localStorage.removeItem(getSyncMetaKey(userId));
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
      authEls.syncBadge.title = "Belum login";
      return;
    }

    if (!hasSupabase()) {
      authEls.syncBadge.textContent = "Local Mode";
      authEls.syncBadge.title = "Supabase belum dikonfigurasi";
      return;
    }

    if (syncState === "syncing") {
      authEls.syncBadge.textContent = "Syncing...";
      authEls.syncBadge.classList.add("syncing");
      authEls.syncBadge.title = "Menyimpan progress ke Supabase...";
    } else if (syncState === "error") {
      authEls.syncBadge.textContent = lastSyncError ? `Sync Error (${lastSyncError.slice(0, 32)})` : "Sync Error";
      authEls.syncBadge.classList.add("error");
      authEls.syncBadge.title = lastSyncError || "Gagal sinkronisasi ke Supabase (lihat Console)";
    } else {
      authEls.syncBadge.textContent = "Synced";
      authEls.syncBadge.classList.add("synced");
      authEls.syncBadge.title = "Progress tersinkronisasi dengan Supabase";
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
    authEls.btnOpenLogin.classList.toggle("hidden", isLoggedIn);
    authEls.btnOpenLogin.textContent = "Login Akun";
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
    if (!currentUser || currentUser.id !== payload.userId) return false;

    isSyncing = true;
    syncState = "syncing";
    lastSyncError = "";
    renderSyncBadge();

    const run = (async () => {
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
        lastSyncError = "";
        const latestPending = pendingSyncPayload;
        if (latestPending && latestPending.userId === payload.userId && latestPending.updatedAt === payload.updatedAt) {
          pendingSyncPayload = null;
          writeSyncMeta(payload.userId, {
            userId: payload.userId,
            updatedAt: payload.updatedAt,
            dirty: false
          });
          syncState = "synced";
          renderSyncBadge();
        } else if (latestPending && currentUser && latestPending.userId === currentUser.id) {
          // Newer changes arrived while this request was in flight
          isSyncing = false;
          activeSyncPromise = null;
          return executeCloudUpsert(latestPending);
        } else {
          syncState = "synced";
          renderSyncBadge();
        }
        return true;
      } catch (err) {
        const errMsg = err?.message || String(err);
        lastSyncError = errMsg;
        console.error("[BrainForge] Cloud sync failed (upsert player_progress):", {
          userId: payload.userId,
          code: err?.code,
          message: errMsg,
          details: err?.details,
          hint: err?.hint
        });
        syncState = "error";
        renderSyncBadge();
        scheduleRetry();
        return false;
      } finally {
        isSyncing = false;
        activeSyncPromise = null;
      }
    })();

    activeSyncPromise = run;
    return run;
  }

  async function flushPendingSync() {
    clearTimeout(syncTimer);
    syncTimer = null;

    if (!currentUser || !hasSupabase()) return false;

    if (activeSyncPromise) {
      await activeSyncPromise;
    }

    if (!currentUser) return false;

    let payload = pendingSyncPayload;
    if (!payload) {
      const meta = readSyncMeta(currentUser.id);
      if (meta && meta.userId === currentUser.id && meta.dirty) {
        const localSave = readLocalSaveRaw(currentUser.id);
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

  window.onBrainForgeSaveUpdated = function onBrainForgeSaveUpdated(saveData, targetUserId) {
    if (!currentUser || !hasSupabase()) return;
    if (targetUserId && targetUserId !== currentUser.id) return;

    const nowIso = new Date().toISOString();
    const snapshot = cloneSave(saveData);
    pendingSyncPayload = {
      userId: currentUser.id,
      saveData: snapshot,
      updatedAt: nowIso
    };
    writeSyncMeta(currentUser.id, {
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

  function isHastaUsername(username) {
    const clean = String(username || "").trim().toLowerCase();
    return clean === "hasta.pradana" || clean === "hasta";
  }

  async function loadCloudUser(user) {
    const sb = getSb();
    if (!sb || !user) return;

    // Always clear previous in-memory state & timers before loading the new user
    cancelPendingSyncTimers();
    pendingSyncPayload = null;
    lastSyncError = "";
    if (typeof window.resetAppState === "function") {
      window.resetAppState(user.id);
    }
    currentUser = user;

    // 1. Load profile
    const { data: prof, error: profError } = await sb
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (profError) {
      console.error("[BrainForge] Failed to load profile from Supabase:", {
        userId: user.id,
        code: profError.code,
        message: profError.message,
        details: profError.details,
        hint: profError.hint
      });
    }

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
        const { error: profUpsertErr } = await sb.from("profiles").upsert(
          {
            id: user.id,
            username: currentProfile.username,
            display_name: currentProfile.display_name,
            role: currentProfile.role
          },
          { onConflict: "id" }
        );
        if (profUpsertErr) {
          console.error("[BrainForge] Failed to create missing profile:", {
            userId: user.id,
            code: profUpsertErr.code,
            message: profUpsertErr.message,
            details: profUpsertErr.details,
            hint: profUpsertErr.hint
          });
        }
      }
    }

    // 2. Load cloud progress (Source of Truth)
    const { data: prog, error: progError } = await sb
      .from("player_progress")
      .select("save_data, updated_at")
      .eq("user_id", user.id)
      .maybeSingle();

    if (progError) {
      lastSyncError = progError.message || "Gagal memuat progress dari Supabase";
      console.error("[BrainForge] Failed to fetch cloud progress:", {
        userId: user.id,
        code: progError.code,
        message: progError.message,
        details: progError.details,
        hint: progError.hint
      });
      syncState = "error";

      // Load only this user's own namespaced localStorage (never another user's data)
      const userLocalSave = readLocalSaveRaw(user.id);
      if (userLocalSave && typeof window.applyExternalSave === "function") {
        window.applyExternalSave(userLocalSave, user.id);
      }
      renderProfileBar();
      const meta = readSyncMeta(user.id);
      if (meta && meta.userId === user.id && meta.dirty) {
        scheduleRetry();
      }
      return;
    }

    const localMeta = readSyncMeta(user.id);
    const localSave = readLocalSaveRaw(user.id);
    const hasUnsyncedLocal = Boolean(localMeta && localMeta.userId === user.id && localMeta.dirty && localSave);

    const cloudUpdatedMs = prog?.updated_at ? Date.parse(prog.updated_at) : 0;
    const localUpdatedMs = localMeta?.updatedAt ? Date.parse(localMeta.updatedAt) : 0;

    if (hasUnsyncedLocal && (!prog?.updated_at || localUpdatedMs > cloudUpdatedMs)) {
      // Same user's local save is newer than cloud (e.g. closed tab before debounce finished)
      if (typeof window.applyExternalSave === "function") {
        window.applyExternalSave(localSave, user.id);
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

    const isHasta = isHastaUsername(currentProfile.username);
    const hasRecord = Boolean(prog && prog.save_data && Object.keys(prog.save_data).length > 0);
    const hasExistingProgress =
      hasRecord &&
      (!isHasta || (prog.save_data.xp || 0) > 0 || prog.save_data.seededInformatika);

    if (hasExistingProgress) {
      if (typeof window.applyExternalSave === "function") {
        window.applyExternalSave(prog.save_data, user.id);
      }
      writeSyncMeta(user.id, {
        userId: user.id,
        updatedAt: prog.updated_at || new Date().toISOString(),
        dirty: false
      });
      lastSyncError = "";
      syncState = "synced";
    } else if (isHasta && typeof window.createInitialSeedSave === "function") {
      const seeded = window.createInitialSeedSave();
      const nowIso = new Date().toISOString();
      if (typeof window.applyExternalSave === "function") {
        window.applyExternalSave(seeded, user.id);
      }
      const { error: seedErr } = await sb.from("player_progress").upsert(
        {
          user_id: user.id,
          save_data: seeded,
          updated_at: nowIso
        },
        { onConflict: "user_id" }
      );
      if (seedErr) {
        lastSyncError = seedErr.message || "Gagal menyimpan seed progress";
        console.error("[BrainForge] Failed to upsert initial seed save:", {
          userId: user.id,
          code: seedErr.code,
          message: seedErr.message,
          details: seedErr.details,
          hint: seedErr.hint
        });
      } else {
        lastSyncError = "";
      }
      writeSyncMeta(user.id, { userId: user.id, updatedAt: nowIso, dirty: Boolean(seedErr) });
      syncState = seedErr ? "error" : "synced";
    } else if (typeof window.applyExternalSave === "function" && typeof window.createCleanSave === "function") {
      const clean = window.createCleanSave();
      const nowIso = new Date().toISOString();
      window.applyExternalSave(clean, user.id);
      const { error: initErr } = await sb.from("player_progress").upsert(
        {
          user_id: user.id,
          save_data: clean,
          updated_at: nowIso
        },
        { onConflict: "user_id" }
      );
      if (initErr) {
        lastSyncError = initErr.message || "Gagal inisialisasi progress";
        console.error("[BrainForge] Failed to upsert initial clean save:", {
          userId: user.id,
          code: initErr.code,
          message: initErr.message,
          details: initErr.details,
          hint: initErr.hint
        });
      } else {
        lastSyncError = "";
      }
      writeSyncMeta(user.id, { userId: user.id, updatedAt: nowIso, dirty: Boolean(initErr) });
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
        if (typeof window.resetAppState === "function") {
          window.resetAppState("local-hasta");
        }
        currentUser = { id: "local-hasta" };
        currentProfile = { display_name: "Hasta Pradana", username: "hasta.pradana", role: "student" };
        if (typeof window.applyExternalSave === "function" && typeof window.createInitialSeedSave === "function") {
          window.applyExternalSave(window.createInitialSeedSave(), "local-hasta");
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
      // Flush any unsaved changes for previous user, then reset state before switching accounts
      if (currentUser) {
        await flushPendingSync();
        resetToGuestState();
      }

      const sb = getSb();
      const email = toAuthEmail(username);
      const { data, error } = await sb.auth.signInWithPassword({ email, password });

      if (error) {
        console.error("[BrainForge] Login failed:", {
          email,
          code: error.code,
          message: error.message
        });
        authEls.loginError.textContent = `Login gagal: ${error.message}`;
        authEls.loginError.classList.remove("hidden");
        return;
      }

      await loadCloudUser(data.user);
      authEls.modalLogin.classList.add("hidden");
      authEls.formLogin.reset();
    } catch (err) {
      console.error("[BrainForge] Unexpected login error:", err);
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
      isHastaUsername(cleanUsername) && typeof window.createInitialSeedSave === "function"
        ? window.createInitialSeedSave()
        : typeof window.createCleanSave === "function"
          ? window.createCleanSave()
          : {};

    const { error: progErr } = await sb.from("player_progress").upsert(
      {
        user_id: data.user.id,
        save_data: initialSaveData,
        updated_at: new Date().toISOString()
      },
      { onConflict: "user_id" }
    );

    if (progErr) {
      console.error("[BrainForge] Failed to initialize student progress:", progErr);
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
    lastSyncError = "";
    currentUser = null;
    syncState = "idle";
    currentProfile = { display_name: "Belum Login", username: "guest", role: "guest" };
    if (typeof window.resetAppState === "function") {
      window.resetAppState("guest");
    } else if (typeof window.applyExternalSave === "function" && typeof window.createCleanSave === "function") {
      window.applyExternalSave(window.createCleanSave(), "guest");
    }
    authEls.modalAdmin?.classList.add("hidden");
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

    sb.auth.onAuthStateChange(async (event, session) => {
      if (isHandlingAuth) return;
      if (event === "SIGNED_OUT") {
        resetToGuestState();
      } else if (event === "SIGNED_IN" && session?.user) {
        if (!currentUser || currentUser.id !== session.user.id) {
          isHandlingAuth = true;
          try {
            await loadCloudUser(session.user);
          } finally {
            isHandlingAuth = false;
          }
        }
      } else if (event === "TOKEN_REFRESHED" && currentUser) {
        flushPendingSync();
      }
    });

    try {
      const { data, error } = await sb.auth.getSession();
      if (error) {
        console.error("[BrainForge] Session init error:", error);
      }
      if (data?.session?.user) {
        await loadCloudUser(data.session.user);
      }
    } catch (e) {
      console.error("[BrainForge] Unexpected session init error:", e);
    }
  })();
})();
