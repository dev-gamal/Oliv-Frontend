import { Component } from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Erreur capturée par ErrorBoundary O'liv:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-lg">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle size={28} />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 mb-2">
              Une erreur inattendue est survenue
            </h2>
            <p className="text-sm text-slate-500 mb-6 leading-relaxed">
              L&apos;application a rencontré un problème lors du rendu de cette vue. Vos données de session restent intactes.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn btn-outline"
              >
                <RotateCcw size={16} /> Recharger
              </button>
              <button
                type="button"
                onClick={this.handleReset}
                className="btn btn-black"
              >
                <Home size={16} /> Retour à l&apos;accueil
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
