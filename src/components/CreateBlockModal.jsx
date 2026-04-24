import { useState } from 'react';
import { createBlock } from '../utils/api';

const BLOCK_TYPES = ['Inverter', 'CurrentMirror', 'DiffPair', 'Bandgap', 'OTA'];
const TECH_NODES = ['28nm', '65nm', '180nm', '350nm'];
const COMPLEXITIES = ['Simple', 'Medium', 'Complex', 'Critical'];

const BASE_HOURS = { Inverter: 20, CurrentMirror: 30, DiffPair: 40, Bandgap: 60, OTA: 80 };
const COMPLEXITY_FACTOR = { Simple: 1.0, Medium: 1.5, Complex: 2.0, Critical: 3.0 };

export default function CreateBlockModal({ onClose, onCreated, engineers = [] }) {
  const [form, setForm] = useState({
    blockName: '',
    blockType: 'Inverter',
    techNode: '28nm',
    complexity: 'Simple',
    description: '',
    estimatedArea: '',
    assignedTo: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const estimatedHours =
    (BASE_HOURS[form.blockType] || 20) * (COMPLEXITY_FACTOR[form.complexity] || 1);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.blockName.trim()) e.blockName = 'Block name is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await createBlock({
        ...form,
        estimatedHours,
        assignedTo: form.assignedTo || undefined,
      });
      onCreated?.();
      onClose();
    } catch {
      setErrors({ blockName: 'Failed to create block' });
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'w-full px-3 py-2.5 bg-slate-800 border border-white/10 rounded-lg text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/60 focus:border-blue-500/50 transition-all';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border border-white/10 rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'modalIn 0.2s ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
          <h2 className="font-bold text-white text-lg">Create New Block</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-800 hover:text-slate-300 transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {/* Block name */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
              Block Name *
            </label>
            <input
              className={inputCls}
              value={form.blockName}
              onChange={set('blockName')}
              placeholder="e.g. OTA_v2_core"
            />
            {errors.blockName && (
              <p className="text-xs text-red-400 mt-1">{errors.blockName}</p>
            )}
          </div>

          {/* Type + Tech node */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
                Block Type
              </label>
              <select className={inputCls} value={form.blockType} onChange={set('blockType')}>
                {BLOCK_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
                Tech Node
              </label>
              <select className={inputCls} value={form.techNode} onChange={set('techNode')}>
                {TECH_NODES.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Complexity */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
              Complexity
            </label>
            <select className={inputCls} value={form.complexity} onChange={set('complexity')}>
              {COMPLEXITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
              Description
            </label>
            <textarea
              className={`${inputCls} resize-none`}
              rows={3}
              value={form.description}
              onChange={set('description')}
              placeholder="Brief description of the block layout..."
            />
          </div>

          {/* Area */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
              Estimated Area
            </label>
            <input
              className={inputCls}
              value={form.estimatedArea}
              onChange={set('estimatedArea')}
              placeholder="e.g. 50 μm²"
            />
          </div>

          {/* Engineer */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
              Assign Engineer (optional)
            </label>
            <select className={inputCls} value={form.assignedTo} onChange={set('assignedTo')}>
              <option value="">— None —</option>
              {engineers.map((eng) => (
                <option key={eng._id} value={eng._id}>
                  {eng.displayName} ({eng.email})
                </option>
              ))}
            </select>
          </div>

          {/* Estimated hours display */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-blue-400 font-medium">
              Estimated Hours
            </span>
            <span className="text-xl font-black text-blue-400">{estimatedHours} hrs</span>
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/8 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Creating…
              </span>
            ) : (
              'Create Block'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
