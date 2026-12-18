import { profile } from '../../data/profile'
import './contact.css'

function Contact() {
  return (
    <section className="contact-section" id="contato">
      <h2>Tem um projeto, uma vaga ou quer conversar<span className="title-dot">?</span></h2>
      <p className="contact-section__text">
        Estou sempre aberto a boas conversas, seja uma oportunidade de estágio,
        um freelance ou um problema que valha a pena resolver junto.
      </p>
      <a className="btn btn--primary btn--pill" href={`mailto:${profile.email}`}>
        Entrar em contato
      </a>
    </section>
  )
}

export default Contact