import React, { Component } from 'react'
import style from "../styles/components/header.module.scss"

export default class Header extends Component {
  render() {
    return (
        <header className={style.header}>
            <img src="https://pbs.twimg.com/media/G5pkLijXsAA47Yj.jpg" alt="logo" />
            <img src="https://kor.ill.in.ua/m/1260x900/2437594.jpg" alt="" />
            <img src="https://vodamir.wordpress.com/wp-content/uploads/2015/05/17.jpg" alt="" />
            <h1>RoboQuiz</h1>
        </header>
    )
  }
}
