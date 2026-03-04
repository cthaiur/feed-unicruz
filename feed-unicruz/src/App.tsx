import { Header } from "./components/Header"
import { Post } from "./components/Post"
import { Sidebar } from "./components/Sidebar"

import styles from './App.module.css'

const posts = [
  {
    id: 1,
    author: {
      avatarUrl: 'https://github.com/cthaiur.png',
      name: 'CThaiur',
      role: 'Fullstack Developer'
    },
    content: [
      { type: 'paragraph', content: 'Fala galera 👋' },
      { type: 'paragraph', content: 'Acabei de subir mais um projeto no meu portifa. É um projeto que desenvolvi na NLW Return, evento da Rocketseat. Nele, implementei diversas funcionalidades, como autenticação, banco de dados e interface responsiva.' },
      { type: 'link', content: '👉 [link](https://github.com/thaiur/nlw-return)' },
      { type: 'link', content: '#novoprojeto' },
      { type: 'link', content: '#nlw' },
      { type: 'link', content: '#rocketseat' },
    ],
    publishedAt: new Date('2026-03-01 19:00:00'),
  },
  {
    id: 2,
    author: {
      avatarUrl: 'https://github.com/thaiur.png',
      name: 'Thaiur',
      role: 'Web Developer'
    },
    content: [
      { type: 'paragraph', content: 'Fala pessoal 👋' },
      {
        type: 'paragraph', content: 'Finalmente finalizei meu novo site/portfólio. Foi um baita desafio criar todo o design e codar na unha, mas consegui 💪🏻'
      },
      { type: 'link', content: '👉 [link](https://github.com/thaiur/nlw-return)' }
    ],
    publishedAt: new Date('2026-05-10 20:00:00'),
  },
]

export function App() {
  return (
    <div>
      <Header />

      <div className={styles.wrapper}>
        <Sidebar />
        <main>
          {posts.map(post => (
            <Post
              key={post.id}
              author={post.author}
              content={post.content}
              publishedAt={post.publishedAt}
            />
          ))}
        </main>
      </div>
    </div>
  )
}