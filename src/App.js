import React, { Component } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import TestQestion from './components/TestQestion'

export default class App extends Component {
  render() {
    return (
      <>
      <Header/>
      <main>
        <TestQestion
        questionId={1}
        questionText="Which tag is Used to scripts HALAL"
        answers={["h1", "style", "pochotnuy", "halaliy"]}
        />
        App
      </main>
      <Footer/>
      </>
    )
  }
}
