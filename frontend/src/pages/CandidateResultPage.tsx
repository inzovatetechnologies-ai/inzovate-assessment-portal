import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { User } from '../types';
import {
  CheckCircle2,
  FileCheck2,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

interface CandidateResultPageProps {
  currentUser: User | null;
  resultData?: any;
  onNavigateHome?: () => void;
  onLogout?: () => void;
}

export const CandidateResultPage: React.FC<CandidateResultPageProps> = ({
  currentUser,
  resultData,
  onNavigateHome,
  onLogout,
}) => {
  const [result, setResult] = useState<any>(resultData || null);
  const [loading, setLoading] = useState(!resultData);

  useEffect(() => {
    if (resultData) {
      setResult(resultData);
      setLoading(false);
      return;
    }

    async function loadResult() {
      const candidateId = currentUser?.candidateId || currentUser?.email;
      if (!candidateId) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const res = await api.getCandidateResult(candidateId);
        if (res.success && res.result) {
          setResult(res.result);
        }
      } catch (err) {
        console.error('Failed to load candidate submission confirmation:', err);
      } finally {
        setLoading(false);
      }
    }
    loadResult();
  }, [currentUser, resultData]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs font-semibold text-slate-600">Confirming Assessment Submission...</p>
      </div>
    );
  }

  const isTerminated = result?.status === 'Terminated';

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-[#0A1128] via-[#101F42] to-[#0A1128] text-white p-8 text-center space-y-4">
          <div className="flex justify-center mb-1">
            <div className="w-14 h-14 rounded-2xl bg-white p-1 border border-blue-400/30 shadow-lg flex items-center justify-center">
              <img src="/inzovate-logo.png" alt="Inzovate Technologies" className="w-full h-full object-contain" />
            </div>
          </div>

          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-lg mx-auto">
            <CheckCircle2 className="w-7 h-7 text-emerald-400" />
          </div>

          <div className="space-y-1.5">
            <span className="text-[11px] font-bold tracking-widest text-emerald-400 uppercase">
              {isTerminated ? 'Assessment Terminated' : 'Assessment Completed'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {isTerminated
                ? 'Your assessment session has been terminated.'
                : 'Your assessment has been completed successfully.'}
            </h1>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              INZOVATE TECHNOLOGIES PRIVATE LIMITED • CIN: U62011TZ2025PTC036329
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 shadow-sm space-y-3 text-center">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className="inline-flex items-center justify-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white uppercase tracking-wider shadow-sm w-fit mx-auto sm:mx-0">
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Submitted &amp; Recorded</span>
              </span>
              <span className="inline-flex items-center justify-center space-x-1 text-[11px] font-semibold text-emerald-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Response Integrity Verified</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
              Your responses have been securely saved. Only one attempt per registered Email and Mobile Number is permitted.
              Further updates will be communicated directly by <strong>Inzovate Technologies HR</strong> or your campus placement office.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            {onNavigateHome && (
              <button
                type="button"
                onClick={onNavigateHome}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-sm"
              >
                Return to Home
              </button>
            )}
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center space-x-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out Securely</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
