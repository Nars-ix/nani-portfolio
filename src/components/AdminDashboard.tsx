import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  FolderPlus,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { ADMIN_EMAIL, supabase } from '../lib/supabase';
import type { LogoShowcaseItem, ProjectCategory, ProjectFolder } from '../types/portfolio';

interface AdminDashboardProps {
  projects: ProjectFolder[];
  logos: LogoShowcaseItem[];
  onRefresh: () => Promise<void>;
  onClose: () => void;
}

const TOOLS: ('Ps' | 'Ai' | 'Ae' | 'Pr')[] = ['Ps', 'Ai', 'Ae', 'Pr'];

function slugify(input: string) {
  return (
    input
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') +
    '-' +
    Date.now().toString(36)
  );
}

async function uploadToBucket(file: File, folder: string): Promise<string> {
  if (!supabase) throw new Error('Supabase non configuré');
  const ext = file.name.split('.').pop() || 'bin';
  const safeName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage
    .from('portfolio-media')
    .upload(safeName, file, { upsert: true });
  if (error) throw error;
  const { data } = supabase.storage.from('portfolio-media').getPublicUrl(safeName);
  return data.publicUrl;
}

export function AdminDashboard({
  projects,
  logos,
  onRefresh,
  onClose,
}: AdminDashboardProps) {
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState<'projects' | 'logos'>('projects');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // New Project Form state
  const [pTitle, setPTitle] = useState('');
  const [pSubtitle, setPSubtitle] = useState('');
  const [pClient, setPClient] = useState('');
  const [pYear, setPYear] = useState(String(new Date().getFullYear()));
  const [pCategory, setPCategory] = useState<ProjectCategory>('affiches');
  const [pTools, setPTools] = useState<('Ps' | 'Ai' | 'Ae' | 'Pr')[]>(['Ps', 'Ai']);
  const [pTheme, setPTheme] = useState<'dark' | 'light'>('dark');
  const [pSeamless, setPSeamless] = useState(false);
  const [pDescription, setPDescription] = useState('');
  const [pFiles, setPFiles] = useState<FileList | null>(null);

  // New Logo Form state
  const [lName, setLName] = useState('');
  const [lClient, setLClient] = useState('');
  const [lSector, setLSector] = useState('');
  const [lYear, setLYear] = useState(String(new Date().getFullYear()));
  const [lDescription, setLDescription] = useState('');
  const [lFileDark, setLFileDark] = useState<File | null>(null);
  const [lFileLight, setLFileLight] = useState<File | null>(null);

  useEffect(() => {
    if (!supabase) {
      setAuthChecking(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSessionEmail(data.session?.user?.email ?? null);
      setAuthChecking(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
      setSessionEmail(session?.user?.email ?? null);
    });
    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  const handleAuth = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthBusy(true);
    setAuthError(null);
    setAuthMessage(null);
    try {
      if (authMode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setAuthMessage(
          'Compte créé ! Vérifie ta boîte mail (comnars05@gmail.com) pour confirmer puis connecte-toi.'
        );
        setAuthMode('login');
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Erreur de connexion');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSessionEmail(null);
  };

  const toggleTool = (tool: 'Ps' | 'Ai' | 'Ae' | 'Pr') => {
    setPTools((prev) =>
      prev.includes(tool) ? prev.filter((t) => t !== tool) : [...prev, tool]
    );
  };

  const handleCreateProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase || !pTitle.trim() || !pFiles || pFiles.length === 0) {
      setFeedback('Ajoute un titre et au moins une image ou vidéo.');
      return;
    }
    setBusy(true);
    setFeedback(null);
    try {
      const nextIndex = String(projects.length + 1).padStart(2, '0');
      const { data: created, error: projErr } = await supabase
        .from('projects')
        .insert({
          slug: slugify(pTitle),
          index_label: nextIndex,
          title: pTitle.trim(),
          subtitle: pSubtitle.trim() || `${pFiles.length} créations`,
          category: pCategory,
          year: pYear.trim() || '2026',
          client: pClient.trim() || pTitle.trim(),
          tools: pTools.length ? pTools : ['Ps'],
          description: pDescription.trim(),
          is_carousel: pFiles.length > 1 && pCategory !== 'motion',
          is_seamless_carousel: pSeamless,
          folder_theme: pTheme,
          sort_order: projects.length + 1,
        })
        .select('id')
        .single();

      if (projErr || !created) throw projErr ?? new Error('Impossible de créer le dossier');

      const filesArray = Array.from(pFiles);
      const uploadedItems = [];
      for (let i = 0; i < filesArray.length; i++) {
        const file = filesArray[i];
        const publicUrl = await uploadToBucket(file, `projects/${created.id}`);
        const isVideo = file.type.startsWith('video/');
        uploadedItems.push({
          project_id: created.id,
          src: publicUrl,
          type: isVideo ? 'video' : 'image',
          title: file.name.replace(/\.[^/.]+$/, ''),
          sort_order: i + 1,
        });
      }

      const { error: itemsErr } = await supabase.from('project_items').insert(uploadedItems);
      if (itemsErr) throw itemsErr;

      setPTitle('');
      setPSubtitle('');
      setPClient('');
      setPDescription('');
      setPFiles(null);
      await onRefresh();
      setFeedback('Dossier publié en direct sur le portfolio !');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Erreur lors de la publication');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!supabase) return;
    if (!window.confirm('Supprimer définitivement ce dossier ?')) return;
    setBusy(true);
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      await onRefresh();
      setFeedback('Dossier supprimé.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Erreur de suppression');
    } finally {
      setBusy(false);
    }
  };

  const handleCreateLogo = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase || !lName.trim() || !lFileDark) {
      setFeedback('Ajoute un nom et au moins le fichier logo (PNG).');
      return;
    }
    setBusy(true);
    setFeedback(null);
    try {
      const urlDark = await uploadToBucket(lFileDark, 'logos');
      const urlLight = lFileLight ? await uploadToBucket(lFileLight, 'logos') : null;

      const { error } = await supabase.from('logos').insert({
        name: lName.trim(),
        client: lClient.trim() || lName.trim(),
        sector: lSector.trim() || 'Identité visuelle',
        year: lYear.trim() || '2026',
        image_url: urlDark,
        image_url_light: urlLight,
        default_bg: 'dark',
        description: lDescription.trim(),
        sort_order: logos.length + 1,
      });

      if (error) throw error;

      setLName('');
      setLClient('');
      setLSector('');
      setLDescription('');
      setLFileDark(null);
      setLFileLight(null);
      await onRefresh();
      setFeedback('Logo ajouté à la galerie en direct !');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Erreur lors de l’ajout du logo');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteLogo = async (id: string) => {
    if (!supabase) return;
    if (!window.confirm('Supprimer ce logo de la galerie ?')) return;
    setBusy(true);
    try {
      const { error } = await supabase.from('logos').delete().eq('id', id);
      if (error) throw error;
      await onRefresh();
      setFeedback('Logo supprimé.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Erreur de suppression');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-5xl">
        {/* Top Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-wider text-white/80 hover:bg-white hover:text-black"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Retour au site</span>
            </button>
            <img src="/brand/nani-logo-dark.png" alt="Nani." className="h-6 w-auto" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
              Studio Admin
            </span>
          </div>

          {sessionEmail && (
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-white/60">{sessionEmail}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/80 hover:bg-white hover:text-black"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Déconnexion</span>
              </button>
            </div>
          )}
        </div>

        {/* Auth Gate */}
        {authChecking ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="h-6 w-6 animate-spin text-white/60" />
          </div>
        ) : !sessionEmail ? (
          <div className="mx-auto max-w-md rounded-3xl border border-white/15 bg-[#101010] p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <h1 className="font-display text-xl font-bold">Espace Admin Nani.</h1>
                <p className="font-mono text-[11px] text-white/50">
                  {authMode === 'login' ? 'Connexion sécurisée' : 'Créer le mot de passe admin'}
                </p>
              </div>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/60">
                  Email Admin
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-white/60">
                  Mot de passe
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-white"
                />
              </div>

              {authError && (
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                  {authError}
                </p>
              )}
              {authMessage && (
                <p className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs text-white">
                  {authMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black hover:bg-neutral-200 disabled:opacity-60"
              >
                {authBusy && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{authMode === 'login' ? 'Se connecter' : 'Créer mon compte admin'}</span>
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                setAuthMode((m) => (m === 'login' ? 'signup' : 'login'));
                setAuthError(null);
                setAuthMessage(null);
              }}
              className="mt-5 w-full text-center font-mono text-[11px] text-white/55 underline underline-offset-4 hover:text-white"
            >
              {authMode === 'login'
                ? 'Première connexion ? Activer le compte comnars05@gmail.com'
                : 'Déjà activé ? Retour à la connexion'}
            </button>
          </div>
        ) : (
          /* Authenticated CMS Workspace */
          <div>
            {/* Tabs */}
            <div className="mb-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setTab('projects')}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  tab === 'projects'
                    ? 'bg-white font-semibold text-black'
                    : 'border border-white/15 text-white/70 hover:text-white'
                }`}
              >
                <FolderPlus className="h-4 w-4" />
                <span>Dossiers Projets ({projects.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('logos')}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  tab === 'logos'
                    ? 'bg-white font-semibold text-black'
                    : 'border border-white/15 text-white/70 hover:text-white'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span>Galerie Logos ({logos.length})</span>
              </button>
            </div>

            {feedback && (
              <div className="mb-6 rounded-2xl border border-white/20 bg-white/[0.06] px-4 py-3 font-mono text-xs text-white">
                {feedback}
              </div>
            )}

            {tab === 'projects' ? (
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Create New Folder Form */}
                <form
                  onSubmit={handleCreateProject}
                  className="space-y-4 rounded-3xl border border-white/12 bg-[#101010] p-6 lg:col-span-5"
                >
                  <h2 className="font-display text-xl font-bold">Nouveau Dossier Projet</h2>

                  <input
                    required
                    value={pTitle}
                    onChange={(e) => setPTitle(e.target.value)}
                    placeholder="Titre du projet (ex: Campagne Été 2026)"
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm outline-none focus:border-white"
                  />
                  <input
                    value={pSubtitle}
                    onChange={(e) => setPSubtitle(e.target.value)}
                    placeholder="Sous-titre (ex: 4 affiches & déclinaisons)"
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm outline-none focus:border-white"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      value={pClient}
                      onChange={(e) => setPClient(e.target.value)}
                      placeholder="Client"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm outline-none focus:border-white"
                    />
                    <input
                      value={pYear}
                      onChange={(e) => setPYear(e.target.value)}
                      placeholder="Année"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm outline-none focus:border-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <select
                      value={pCategory}
                      onChange={(e) => setPCategory(e.target.value as ProjectCategory)}
                      className="w-full rounded-xl border border-white/15 bg-black px-3 py-2.5 text-sm outline-none focus:border-white"
                    >
                      <option value="affiches">Affiches</option>
                      <option value="carrousels">Carrousel</option>
                      <option value="motion">Motion Design</option>
                    </select>
                    <select
                      value={pTheme}
                      onChange={(e) => setPTheme(e.target.value as 'dark' | 'light')}
                      className="w-full rounded-xl border border-white/15 bg-black px-3 py-2.5 text-sm outline-none focus:border-white"
                    >
                      <option value="dark">Dossier Noir</option>
                      <option value="light">Dossier Blanc</option>
                    </select>
                  </div>

                  {/* Tools */}
                  <div>
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-white/50">
                      Logiciels utilisés
                    </p>
                    <div className="flex gap-2">
                      {TOOLS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => toggleTool(t)}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${
                            pTools.includes(t)
                              ? 'border-white bg-white text-black'
                              : 'border-white/15 bg-black text-white/60'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {pCategory !== 'motion' && (
                    <label className="flex items-center gap-2 text-xs text-white/75">
                      <input
                        type="checkbox"
                        checked={pSeamless}
                        onChange={(e) => setPSeamless(e.target.checked)}
                        className="accent-white"
                      />
                      Ouvrir directement en mode Carrousel continu
                    </label>
                  )}

                  <textarea
                    rows={3}
                    value={pDescription}
                    onChange={(e) => setPDescription(e.target.value)}
                    placeholder="Description du projet..."
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm outline-none focus:border-white"
                  />

                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/25 bg-black/60 p-5 text-center transition-colors hover:border-white">
                    <Upload className="mb-2 h-5 w-5 text-white/70" />
                    <span className="font-mono text-xs text-white/80">
                      {pFiles && pFiles.length > 0
                        ? `${pFiles.length} fichier(s) sélectionné(s)`
                        : 'Glisser ou sélectionner images / vidéos'}
                    </span>
                    <input
                      type="file"
                      multiple
                      accept="image/*,video/*"
                      onChange={(e) => setPFiles(e.target.files)}
                      className="hidden"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={busy}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black hover:bg-neutral-200 disabled:opacity-50"
                  >
                    {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>Publier le dossier</span>
                  </button>
                </form>

                {/* Existing Projects List */}
                <div className="space-y-3 lg:col-span-7">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#101010] p-4"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-white/40">{p.index}</span>
                        <div>
                          <h3 className="font-display text-base font-bold">{p.title}</h3>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                            {p.category} · {p.items.length} fichiers · {p.year}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDeleteProject(p.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 hover:border-red-500 hover:bg-red-500/15 hover:text-red-400"
                        aria-label="Supprimer le dossier"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* LOGOS TAB */
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateLogo}
                  className="space-y-4 rounded-3xl border border-white/12 bg-[#101010] p-6 lg:col-span-5"
                >
                  <h2 className="font-display text-xl font-bold">Ajouter un Logo</h2>

                  <input
                    required
                    value={lName}
                    onChange={(e) => setLName(e.target.value)}
                    placeholder="Nom du logo / marque"
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm outline-none focus:border-white"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      value={lSector}
                      onChange={(e) => setLSector(e.target.value)}
                      placeholder="Secteur (ex: Tech, Mode)"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm outline-none focus:border-white"
                    />
                    <input
                      value={lYear}
                      onChange={(e) => setLYear(e.target.value)}
                      placeholder="Année"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm outline-none focus:border-white"
                    />
                  </div>
                  <input
                    value={lClient}
                    onChange={(e) => setLClient(e.target.value)}
                    placeholder="Client"
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm outline-none focus:border-white"
                  />
                  <textarea
                    rows={2}
                    value={lDescription}
                    onChange={(e) => setLDescription(e.target.value)}
                    placeholder="Concept du logo..."
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-2.5 text-sm outline-none focus:border-white"
                  />

                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-white/25 bg-black/60 px-4 py-3 text-xs text-white/80 hover:border-white">
                    <span className="flex items-center gap-2">
                      <ImagePlus className="h-4 w-4" />
                      {lFileDark ? lFileDark.name : 'PNG principal (pour fond noir) *'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setLFileDark(e.target.files?.[0] ?? null)}
                      className="hidden"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-white/20 bg-black/40 px-4 py-3 text-xs text-white/65 hover:border-white">
                    <span className="flex items-center gap-2">
                      <ImagePlus className="h-4 w-4" />
                      {lFileLight ? lFileLight.name : 'Variante PNG fond blanc (optionnel)'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setLFileLight(e.target.files?.[0] ?? null)}
                      className="hidden"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={busy}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black hover:bg-neutral-200 disabled:opacity-50"
                  >
                    {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>Ajouter le logo</span>
                  </button>
                </form>

                <div className="space-y-3 lg:col-span-7">
                  {logos.map((logo) => (
                    <div
                      key={logo.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#101010] p-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-20 items-center justify-center rounded-xl bg-black p-2">
                          <img
                            src={logo.imageUrl}
                            alt={logo.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold">{logo.name}</h3>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                            {logo.sector} · {logo.year}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDeleteLogo(logo.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 hover:border-red-500 hover:bg-red-500/15 hover:text-red-400"
                        aria-label="Supprimer le logo"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
