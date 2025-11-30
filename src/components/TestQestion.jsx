import React, { Component } from 'react'

export default class TestQestion extends Component {
  render() {
    return (
      <div className="question">
        <h2>
            Question #{1}: {"Which Tag is used for styling HALAL"}
        </h2>
        Question #{this.props.questionId}: {this.props.questionText}
        <ul>
            {this.props.answers.map((a, i)=> (
             <li key={i}>
                <input
                 type="radio"
                  id='answer4'
                   name='answer' 
                   value={a} />
                <label htmlFor="answer4">{a}</label>
            </li>
            ))}
        </ul>
      </div>
    )
  }
}
