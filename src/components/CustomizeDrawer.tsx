import { useState, useEffect, ChangeEvent } from 'react';
import { Moon, Plus, RotateCcw, Sun, Trash2, Upload, X } from 'lucide-react';
import { PortfolioData, ProjectCategory, ProjectItem } from '../types/portfolio';

interface CustomizeDrawerProps {
  open: boolean;
  data: PortfolioData;
  isDark: boolean;
  onToggleTheme: () => void;
  onUpdate: (next: PortfolioData) => void;
  onReset: () => void;
  onClose: () => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Product Design',
  'Engineering',
  'Design Systems',
  'Brand & Visual',
];

type DrawerTab = 'profile' | 'projects' | 'appearance';

export function CustomizeDrawer({
  open,
  data,
  isDark,
  onToggleTheme,
  onUpdate,
  onReset,
  onClose,
}: CustomizeDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>('profile');
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ProjectCategory>('Product Design');
  const [newYear, setNewYear] = useState(String(new Date().getFullYear()));
  const [newClient, setNewClient] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const updateField = <K extends keyof PortfolioData>(key: K, value: PortfolioData[K]) => {
    onUpdate({ ...data, [key]: value });
  };

  const handleHeroImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('heroImageUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleNewProjectImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) return;

    const created: ProjectItem = {
      id: `project-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      year: newYear.trim() || String(new Date().getFullYear()),
      client: newClient.trim() || 'Independent Project',
      role: data.roleLine.split('·')[0].trim() || 'Designer & Engineer',
      timeline: '6 Weeks',
      summary: newSummary.trim(),
      challenge:
        'Scoped the problem space with clear constraints and user feedback to prioritize high-impact workflows.',
      approach:
        'Iterated from low-fidelity flows to production-grade interfaces with careful typographic and interaction polish.',
      outcome:
        'Shipped on schedule with measurable improvements in clarity, usability, and page performance.',
      deliverables: ['Interface Design', 'Frontend Engineering', 'Launch QA'],
      imageUrl: newImageUrl,
      imageAlt: `${newTitle.trim()} project preview`,
      featured: false,
      metrics: [{ label: 'Project Year', value: newYear.trim() || '2026' }],
    };

    onUpdate({
      ...data,
      projects: [created, ...data.projects],
    });
    setNewTitle('');
    setNewClient('');
    setNewSummary('');
    setNewImageUrl('');
  };

  const handleDeleteProject = (id: string) => {
    onUpdate({
      ...data,
      projects: data.projects.filter((p) => p.id !== id),
    });
    if (editingProjectId === id) setEditingProjectId(null);
  };

  const handleProjectFieldChange = (
    id: string,
    field: keyof ProjectItem,
    value: string | boolean
  ) => {
    onUpdate({
      ...data,
      projects: data.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    });
  };

  const inputClass =
    'w-full rounded-lg border border-[#D7DCE4] dark:border-[#2C3340] bg-[#FFFFFF] dark:bg-[#171B23] px-3 py-2 text-sm text-[#0F1115] dark:text-[#F1F3F6] placeholder:text-[#8690A0] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/40 focus:border-[#1D4ED8]';
  const labelClass = 'block text-xs font-medium text-[#4B5563] dark:text-[#A9B2C1] mb-1.5';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0D11]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Customize Portfolio"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#FFFFFF] dark:bg-[#12151C] text-[#0F1115] dark:text-[#F1F3F6] border-l border-[#E2E5EB] dark:border-[#232833] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E5EB] dark:border-[#232833]">
          <div>
            <h2 className="font-display text-lg font-semibold tracking-tight">
              Customize Portfolio
            </h2>
            <p className="text-xs text-[#646E7D] dark:text-[#8E98A8]">
              Changes save automatically in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#3D4552] dark:text-[#C4CBD6] hover:bg-[#F2F4F7] dark:hover:bg-[#1E232D] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4 pb-3 border-b border-[#E2E5EB] dark:border-[#232833]">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F2F4F7] dark:bg-[#1A1F28]">
            {(['profile', 'projects', 'appearance'] as DrawerTab[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer capitalize whitespace-nowrap ${
                  tab === t
                    ? 'bg-[#FFFFFF] dark:bg-[#282F3D] text-[#0F1115] dark:text-[#F1F3F6] shadow-xs'
                    : 'text-[#5B6472] dark:text-[#9AA3B2] hover:text-[#0F1115] dark:hover:text-[#F1F3F6]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {tab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="edit-brand" className={labelClass}>
                    Brand Wordmark
                  </label>
                  <input
                    id="edit-brand"
                    type="text"
                    value={data.brandName}
                    onChange={(e) => updateField('brandName', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="edit-fullname" className={labelClass}>
                    Full Name
                  </label>
                  <input
                    id="edit-fullname"
                    type="text"
                    value={data.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="edit-role" className={labelClass}>
                  Discipline / Role Line
                </label>
                <input
                  id="edit-role"
                  type="text"
                  value={data.roleLine}
                  onChange={(e) => updateField('roleLine', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="edit-location" className={labelClass}>
                    Location
                  </label>
                  <input
                    id="edit-location"
                    type="text"
                    value={data.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="edit-email" className={labelClass}>
                    Contact Email
                  </label>
                  <input
                    id="edit-email"
                    type="email"
                    value={data.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="edit-headline" className={labelClass}>
                  Hero Headline
                </label>
                <textarea
                  id="edit-headline"
                  rows={2}
                  value={data.heroHeadline}
                  onChange={(e) => updateField('heroHeadline', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="edit-lead" className={labelClass}>
                  Hero Introduction
                </label>
                <textarea
                  id="edit-lead"
                  rows={3}
                  value={data.heroLead}
                  onChange={(e) => updateField('heroLead', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="edit-availability" className={labelClass}>
                  Availability Note
                </label>
                <input
                  id="edit-availability"
                  type="text"
                  value={data.availability}
                  onChange={(e) => updateField('availability', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="edit-bio" className={labelClass}>
                  About Bio
                </label>
                <textarea
                  id="edit-bio"
                  rows={4}
                  value={data.aboutBio}
                  onChange={(e) => updateField('aboutBio', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <span className={labelClass}>Hero Image</span>
                <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-[#D7DCE4] dark:border-[#2C3340] hover:bg-[#F7F8FA] dark:hover:bg-[#1A1F28] transition-colors cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleHeroImageUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddProject}
                className="space-y-3 pb-6 border-b border-[#E2E5EB] dark:border-[#232833]"
              >
                <h3 className="font-display text-sm font-semibold">Add Project</h3>
                <input
                  type="text"
                  placeholder="Project title"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className={inputClass}
                  required
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ProjectCategory)}
                    className={inputClass}
                    aria-label="Project category"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Year"
                    value={newYear}
                    onChange={(e) => setNewYear(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Client or organization"
                  value={newClient}
                  onChange={(e) => setNewClient(e.target.value)}
                  className={inputClass}
                />
                <textarea
                  rows={2}
                  placeholder="Short project summary"
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  className={inputClass}
                  required
                />
                <div className="flex items-center justify-between gap-3 pt-1">
                  <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-[#D7DCE4] dark:border-[#2C3340] hover:bg-[#F7F8FA] dark:hover:bg-[#1A1F28] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    {newImageUrl ? 'Image Ready' : 'Cover Image'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleNewProjectImage}
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Work
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                <h3 className="font-display text-sm font-semibold">
                  Existing Work ({data.projects.length})
                </h3>
                <div className="divide-y divide-[#E2E5EB] dark:divide-[#232833]">
                  {data.projects.map((project) => {
                    const isEditing = editingProjectId === project.id;
                    return (
                      <div key={project.id} className="py-3 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingProjectId(isEditing ? null : project.id)
                            }
                            className="text-left min-w-0 flex-1 cursor-pointer"
                          >
                            <div className="text-sm font-medium truncate">
                              {project.title}
                            </div>
                            <div className="text-xs text-[#646E7D] dark:text-[#8E98A8]">
                              {project.category} · {project.year}
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(project.id)}
                            aria-label={`Remove ${project.title}`}
                            className="p-2 text-[#646E7D] hover:text-[#DC2626] dark:hover:text-[#F87171] transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {isEditing && (
                          <div className="space-y-2 pt-1">
                            <input
                              type="text"
                              value={project.title}
                              onChange={(e) =>
                                handleProjectFieldChange(project.id, 'title', e.target.value)
                              }
                              className={inputClass}
                              aria-label="Edit project title"
                            />
                            <textarea
                              rows={2}
                              value={project.summary}
                              onChange={(e) =>
                                handleProjectFieldChange(project.id, 'summary', e.target.value)
                              }
                              className={inputClass}
                              aria-label="Edit project summary"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'appearance' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <span className={labelClass}>Color Theme</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => isDark && onToggleTheme()}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                      !isDark
                        ? 'border-[#1D4ED8] bg-[#EFF4FF] text-[#1D4ED8]'
                        : 'border-[#E2E5EB] dark:border-[#232833] text-[#5B6472] dark:text-[#9AA3B2]'
                    }`}
                  >
                    <Sun className="w-4 h-4" />
                    Light
                  </button>
                  <button
                    type="button"
                    onClick={() => !isDark && onToggleTheme()}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                      isDark
                        ? 'border-[#60A5FA] bg-[#172554]/50 text-[#93C5FD]'
                        : 'border-[#E2E5EB] dark:border-[#232833] text-[#5B6472] dark:text-[#9AA3B2]'
                    }`}
                  >
                    <Moon className="w-4 h-4" />
                    Dark
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E2E5EB] dark:border-[#232833] space-y-3">
                <p className="text-xs leading-relaxed text-[#5B6472] dark:text-[#9AA3B2]">
                  Restore the starter portfolio content, images, and project descriptions.
                </p>
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-[#D7DCE4] dark:border-[#2C3340] text-[#374151] dark:text-[#C4CBD6] hover:bg-[#F7F8FA] dark:hover:bg-[#1A1F28] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset to Starter Content
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
