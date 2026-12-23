import { Component } from 'react'

class SceneErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('The 3D scene could not be rendered.', error)
  }

  render() {
    if (this.state.hasError) {
      return <div className="scene-fallback" aria-hidden="true" />
    }

    return this.props.children
  }
}

export default SceneErrorBoundary
