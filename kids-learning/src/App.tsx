import { useState } from 'react'
import './App.css'

type LetterCard = {
  letter: string
  word: string
  helper: string
  activity: string
  color: string
}

type NumberCard = {
  value: number
  word: string
  fact: string
  color: string
}

type Feedback = {
  message: string
  tone: 'neutral' | 'happy' | 'oops'
}

type PracticeQuestion = {
  type: 'letter' | 'number'
  prompt: string
  helper: string
  correctAnswer: string
  options: string[]
}

const letterColors = [
  '#FF6B6B',
  '#FFD93D',
  '#6BCB77',
  '#4D96FF',
  '#9D4EDD',
  '#FF8FB1',
]

const numberColors = [
  '#4DD2FF',
  '#FF97C1',
  '#B4F8C8',
  '#FDE68A',
  '#C4B5FD',
  '#F8AFA6',
]

const alphabetWords: Record<string, string> = {
  A: 'Apple',
  B: 'Balloon',
  C: 'Cloud',
  D: 'Dinosaur',
  E: 'Elephant',
  F: 'Firefly',
  G: 'Guitar',
  H: 'Hippo',
  I: 'Igloo',
  J: 'Jellyfish',
  K: 'Kite',
  L: 'Lion',
  M: 'Moon',
  N: 'Nest',
  O: 'Octopus',
  P: 'Panda',
  Q: 'Queen',
  R: 'Rainbow',
  S: 'Sun',
  T: 'Tiger',
  U: 'Umbrella',
  V: 'Violin',
  W: 'Whale',
  X: 'Xylophone',
  Y: 'Yo-yo',
  Z: 'Zebra',
}

const alphabetActions = [
  'Trace the letter in the air.',
  'Clap while saying its sound.',
  'Find something nearby that matches it.',
  'Draw it big and small on paper.',
]

const alphabetCards: LetterCard[] = Array.from({ length: 26 }, (_, index) => {
  const letter = String.fromCharCode(65 + index)
  return {
    letter,
    word: alphabetWords[letter],
    helper: `${alphabetWords[letter]} starts with the /${letter.toLowerCase()}/ sound.`,
    activity: alphabetActions[index % alphabetActions.length],
    color: letterColors[index % letterColors.length],
  }
})

const numberWords = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
]

const numberFacts = [
  'One sun brightens the sky.',
  'Two shoes make a pair.',
  'Three wheels power a tricycle.',
  'Four seasons dance through the year.',
  'Five fingers wave hello.',
  'Six crayons color a rainbow.',
  'Seven days make a week.',
  'Eight legs scuttle on a spider.',
  'Nine planets once filled stories.',
  'Ten toes help us balance.',
  'Eleven players are on a soccer team.',
  'Twelve months complete a year.',
]

const numberCards: NumberCard[] = numberWords.map((word, index) => ({
  value: index + 1,
  word,
  fact: numberFacts[index],
  color: numberColors[index % numberColors.length],
}))

const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

const createLetterQuestion = (): PracticeQuestion => {
  const correct = alphabetCards[Math.floor(Math.random() * alphabetCards.length)]
  const distractors = shuffle(
    alphabetCards.filter((card) => card.letter !== correct.letter),
  )
    .slice(0, 3)
    .map((card) => card.letter)

  return {
    type: 'letter',
    prompt: `Which letter starts the word "${correct.word}"?`,
    helper: `${correct.word} begins with the letter ${correct.letter}.`,
    correctAnswer: correct.letter,
    options: shuffle([correct.letter, ...distractors]),
  }
}

const createNumberQuestion = (): PracticeQuestion => {
  const correct = numberCards[Math.floor(Math.random() * numberCards.length)]
  const distractors = shuffle(
    numberCards.filter((card) => card.value !== correct.value),
  )
    .slice(0, 3)
    .map((card) => card.value.toString())

  return {
    type: 'number',
    prompt: `Tap the number that equals ${correct.value}.`,
    helper: `${correct.word} means ${correct.value}.`,
    correctAnswer: correct.value.toString(),
    options: shuffle([correct.value.toString(), ...distractors]),
  }
}

const createPracticeQuestion = (): PracticeQuestion =>
  Math.random() > 0.5 ? createLetterQuestion() : createNumberQuestion()

function App() {
  const [activeLetter, setActiveLetter] = useState<LetterCard>(alphabetCards[0])
  const [activeNumber, setActiveNumber] = useState<NumberCard>(numberCards[0])
  const [practiceQuestion, setPracticeQuestion] = useState<PracticeQuestion>(
    () => createPracticeQuestion(),
  )
  const [feedback, setFeedback] = useState<Feedback>({
    message: 'Pick an answer to begin your practice!',
    tone: 'neutral',
  })
  const [score, setScore] = useState({ correct: 0, attempts: 0 })

  const accuracy =
    score.attempts > 0
      ? Math.round((score.correct / score.attempts) * 100)
      : 0

  const handleAnswer = (choice: string) => {
    setScore((prev) => ({
      attempts: prev.attempts + 1,
      correct: prev.correct + (choice === practiceQuestion.correctAnswer ? 1 : 0),
    }))

    if (choice === practiceQuestion.correctAnswer) {
      setFeedback({
        message: 'Great job! Let’s try a new one.',
        tone: 'happy',
      })
      setPracticeQuestion(createPracticeQuestion())
    } else {
      setFeedback({
        message: 'Almost! Try a different answer.',
        tone: 'oops',
      })
    }
  }

  const handleNewQuestion = () => {
    setPracticeQuestion(createPracticeQuestion())
    setFeedback({
      message: 'New challenge ready when you are!',
      tone: 'neutral',
    })
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="tag">Play & Learn</p>
        <h1>
          Bright Start <span>Learning Lab</span>
        </h1>
        <p className="subtitle">
          Practice letters and numbers with colorful cards, silly prompts, and
          quick mini-challenges made just for curious kids.
        </p>
        <div className="hero-highlights">
          <div>
            <strong>26</strong>
            <span>letters to explore</span>
          </div>
          <div>
            <strong>12</strong>
            <span>friendly numbers</span>
          </div>
          <div>
            <strong>Loads</strong>
            <span>of smiles daily</span>
          </div>
        </div>
      </header>

      <section className="section alphabet-section">
        <div className="section-heading">
          <div>
            <p className="badge">Alphabet Explorer</p>
            <h2>Tap a letter to hear its story</h2>
          </div>
          <p className="section-hint">Uppercase now, lowercase later—it all counts!</p>
        </div>

        <div className="alphabet-grid">
          {alphabetCards.map((card) => (
            <button
              type="button"
              key={card.letter}
              className={`letter-tile${
                activeLetter.letter === card.letter ? ' active' : ''
              }`}
              style={{ backgroundColor: card.color }}
              onClick={() => setActiveLetter(card)}
            >
              <span className="letter">{card.letter}</span>
              <span className="word">{card.word}</span>
            </button>
          ))}
        </div>

        <div className="detail-card letter-card">
          <p className="badge soft">Today&apos;s letter</p>
          <h3>
            {activeLetter.letter}{' '}
            <small>is for {activeLetter.word}</small>
          </h3>
          <p>{activeLetter.helper}</p>
          <ul>
            <li>Say the letter slowly three times.</li>
            <li>Act it out: {activeLetter.activity}</li>
            <li>Find another word that starts with it.</li>
          </ul>
        </div>
      </section>

      <section className="section numbers-section">
        <div className="section-heading">
          <div>
            <p className="badge">Number Playground</p>
            <h2>Count, clap, and compare</h2>
          </div>
          <p className="section-hint">Slide through and tap the number you want.</p>
        </div>

        <div className="number-strip">
          {numberCards.map((card) => (
            <button
              type="button"
              key={card.value}
              className={`number-chip${
                activeNumber.value === card.value ? ' active' : ''
              }`}
              style={{ borderColor: card.color }}
              onClick={() => setActiveNumber(card)}
            >
              <span>{card.value}</span>
              <small>{card.word}</small>
            </button>
          ))}
        </div>

        <div className="detail-card number-card">
          <p className="badge soft">Let&apos;s count</p>
          <h3>
            {activeNumber.value}{' '}
            <small>({activeNumber.word})</small>
          </h3>
          <p>{activeNumber.fact}</p>

          <div className="dot-grid" aria-label={`Dots showing ${activeNumber.value}`}>
            {Array.from({ length: activeNumber.value }, (_, index) => (
              <span key={index} className="dot" />
            ))}
          </div>

          <p className="section-hint">
            Clap {activeNumber.value} times or hop the same number of steps.
          </p>
        </div>
      </section>

      <section className="section practice-section">
        <div className="section-heading">
          <div>
            <p className="badge">Quick Practice</p>
            <h2>Mini challenges</h2>
          </div>
          <p className="section-hint">Answer to earn points and spark confidence.</p>
        </div>

        <div className="practice-card">
          <p className="helper">{practiceQuestion.helper}</p>
          <h3>{practiceQuestion.prompt}</h3>
          <div className="options-grid">
            {practiceQuestion.options.map((option) => (
              <button
                type="button"
                key={option}
                className="option"
                onClick={() => handleAnswer(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <p className={`feedback ${feedback.tone}`}>{feedback.message}</p>

          <div className="practice-footer">
            <div>
              <strong>{score.correct}</strong>
              <span>correct</span>
            </div>
            <div className="progress">
              <div className="progress-bar">
                <span style={{ width: `${accuracy}%` }} />
              </div>
              <small>{accuracy}% accuracy</small>
            </div>
            <button type="button" className="ghost-button" onClick={handleNewQuestion}>
              New question
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
