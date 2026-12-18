import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { hasError: boolean };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError(): State { return { hasError: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error("Application error", error, info); }
  render() { return this.state.hasError ? <main style={{ padding: 40, fontFamily: "sans-serif" }}><h1>Algo saiu do lugar.</h1><p>Recarregue a página para continuar.</p><button onClick={() => window.location.reload()}>Recarregar</button></main> : this.props.children; }
}
