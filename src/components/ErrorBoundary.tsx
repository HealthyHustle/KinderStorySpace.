import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in Kinder Story Space:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.hash = '#/home';
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#EAF8FF] flex items-center justify-center p-6 text-center">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-xl border-4 border-[#B8E8FF] space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#FFE4F2] flex items-center justify-center text-3xl">
              ⭐
            </div>
            <h1 className="font-display text-2xl font-bold text-[#20233A]">
              Ups! Terjadi Kendala Ringan
            </h1>
            <p className="text-sm text-[#56607E] leading-relaxed">
              Kinder Story Space sedang memulihkan halaman. Silakan muat ulang untuk kembali menjelajahi cerita anak dan modul PGPAUD.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full py-3 px-6 rounded-2xl bg-gradient-to-r from-[#2FA8DF] to-[#7ED4F5] text-white font-display font-bold shadow-md hover:opacity-95 transition cursor-pointer"
              >
                Muat Ulang Halaman
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
