import { Component, type ErrorInfo, type ReactNode } from 'react';
import { PawPrint, RotateCcw } from 'lucide-react';

type ErrorBoundaryProps = {
  children: ReactNode;
  fullPage?: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('LovePuppy could not render this view.', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    const Container = this.props.fullPage ? 'main' : 'section';

    return (
      <Container className="page-error" role="alert" aria-labelledby="error-title">
        <div className="container--narrow">
          <PawPrint className="page-error__icon" size={44} aria-hidden="true" />
          <p className="eyebrow">A LITTLE PAUSE IN OUR WALK</p>
          <h1 id="error-title">Something interrupted this page.</h1>
          <p>Please reload to try again, or take a fresh path home.</p>
          <div className="page-error__actions">
            <button className="button button--solid" type="button" onClick={() => window.location.reload()}>
              <span>Reload page</span>
              <RotateCcw size={16} aria-hidden="true" />
            </button>
            <a className="button button--outline" href="/#home" onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              window.history.pushState(null, '', '/#home');
              window.location.reload();
            }}>Back to Home</a>
          </div>
        </div>
      </Container>
    );
  }
}
