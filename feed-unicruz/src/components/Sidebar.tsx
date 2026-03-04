import styles from './Sidebar.module.css'
import { PencilLineIcon } from '@phosphor-icons/react'

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <img
        className={styles.cover}
        src="https://avatars.githubusercontent.com/u/64489472?v=4"
        alt=""
      />

      <div className={styles.profile}>
        <img
          className={styles.avatar}
          src="https://avatars.githubusercontent.com/u/64489472?v=4" alt="" />
        <strong>Thaiur</strong>
        <span>Web Developer</span>
      </div>

      <footer>
        <a href="#">
          <PencilLineIcon size={20} />
          Editar seu perfil
        </a>
      </footer>
    </aside>
  )
}