import React, { Component } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import TestQestion from './components/TestQestion'
import StartQuiz from './components/StartQuiz'
import QuizResults from './components/QuizResults'

export default class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isQuizStarted: false,
      questionNumber: 0,
      userAnswers: [],
      showResults: false
    }
    this.StartQuiz = this.StartQuiz.bind(this);
    this.nextQuestion = this.nextQuestion.bind(this)
    this.prevQuestion = this.prevQuestion.bind(this)
    this.stopQuiz = this.stopQuiz.bind(this)
    this.tryAgain = this.tryAgain.bind(this)
  }

  StartQuiz() {
    this.setState({ isQuizStarted: true })
  }

  nextQuestion() {
    if (this.state.questionNumber !== this.quiz1.quesions.lenght)
      this.setState({ questionNumber: this.state.questionNumber + 1 })
  }

  prevQuestion() {
    if (this.state.questionNumber > 0)
      this.setState({ questionNumber: this.state.questionNumber - 1 })
  }


  stopQuiz(answers) {
    this.setState({ isQuizStarted: false })
    this.setState({ userAnswers: answers })
    this.setState({ showResults: true })
  }

  tryAgain() {
    this.setState({ showResults: false })
    this.setState({ userAnswers: [] })
    this.setState({ questionNumber: 0 })
    this.setState({ isQuizStarted: false }

    )
  }








  quiz1 = {
    quizName: " html quiz",
    quizDescription: "Halal fm quiz",
    time: 450,
    quesions: [
      {
        questionsId: 1,
        questionText: "Which tag is used for styling HALAL",
        answers: ["h1", "style", "pochetniy", "halalniy"],
        correctAnswer: "halalniy",
      },
      {
        questionsId: 2,
        questionText: "Який стенд був у Польнарефа",
        answers: ["Сильвер Черриот", "Хермит перпл", "Стар Платінум", "Зе Ворлд"],
        correctAnswer: "Сильве Черриот",
      },
      {
        questionsId: 3,
        questionText: "Який президнт любив та підтримував Страусів?",
        answers: ["Янукович", "Порошенко", "Потужний", "Зе Ворлд"],
        correctAnswer: "Янукович",
      },
      {
        questionsId: 4,
        questionText: "Який стенд мав Діо Брандо?",
        answers: ["Стар Платінум", "Зе Ворлд", "Хермит перпл", "Кілер Квін"],
        correctAnswer: "Зе Ворлд",
      },
      {
        questionsId: 5,
        questionText: "Хто був президентом України після Януковича?",
        answers: ["Порошенко", "Зеленський", "Кучма", "Потужний"],
        correctAnswer: "Порошенко",
      },
      {
        questionsId: 6,
        questionText: "Який тег використовується для найбільшого заголовка в HTML?",
        answers: ["h6", "p", "h1", "title"],
        correctAnswer: "h1",
      },
      {
        questionsId: 7,
        questionText: "Який стенд належав Джозефу Джостару?",
        answers: ["Стар Платінум", "Хермит перпл", "СильверЧерриот", "Зе Ворлд"],
        correctAnswer: "Хермит перпл",
      },
      {
        questionsId: 8,
        questionText: "Хто з перелічених є вигаданим варіантом?",
        answers: ["Янукович", "Порошенко", "Потужний", "Зеленський"],
        correctAnswer: "Потужний",
      }

    ]
  }



  render() {
    return (
      <>
        <Header />
        <main>
          {this.state.isQuizStarted ? (

            <TestQestion
              questionId={this.quiz1.quesions[this.state.questionNumber].questionsId}
              questionText={this.quiz1.quesions[this.state.questionNumber].questionText}
              answers={this.quiz1.quesions[this.state.questionNumber].answers}
              next={this.nextQuestion}
              prev={this.prevQuestion}
              stop={this.stopQuiz}
              count={this.quiz1.quesions.length}
              time={this.quiz1.time}
            />
          ) : this.state.showResults ? (
            <QuizResults
              name={this.quiz1.quizName}
              result={this.state.userAnswers.length}
              count={this.quiz1.quesions.length}
              tryAgain={this.tryAgain}
              info={this.quiz1}
              results={this.state.userAnswers}
            />
          ) :
            (

              <StartQuiz name="html test"
                description="Halal fm test"
                StartQuiz={this.StartQuiz}
              />
            )}
          App
        </main>
        <Footer />
      </>
    )
  }
}
