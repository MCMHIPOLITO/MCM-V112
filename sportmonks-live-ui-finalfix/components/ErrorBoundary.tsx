import React from 'react';

type State = { hasError: boolean; error?: any };

export default class ErrorBoundary extends React.Component<{children: React.ReactNode}, State> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, info: any) {
    console.error("Global error caught by ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{padding:20, background:'#2b1d1d', color:'#f5dada', border:'1px solid #803333', borderRadius:12}}>
          <h2>Something went wrong in the app.</h2>
          <p>{String(this.state.error)}</p>
          <p style={{fontSize:12, opacity:0.7}}>The app is still running, but part of the UI failed. Check console for details.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
