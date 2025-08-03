import React, { useState } from 'react';
import './App.css';
import redskullImage from './assets/caveira_headset2.jpg';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <div className="logo-icon">💀</div>
            <span className="logo-text">RedSkull</span>
          </div>
          <div className="nav-menu">
            <button 
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={() => scrollToSection('home')}
            >
              Início
            </button>
            <button 
              className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
              onClick={() => scrollToSection('about')}
            >
              Sobre
            </button>
            <button 
              className={`nav-link ${activeSection === 'services' ? 'active' : ''}`}
              onClick={() => scrollToSection('services')}
            >
              Serviços
            </button>
            <button 
              className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
              onClick={() => scrollToSection('projects')}
            >
              Projetos
            </button>
            <button 
              className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={() => scrollToSection('contact')}
            >
              Contato
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-text">AI Developer</span>
            </div>
            <h1 className="hero-title">
              RedSkull
              <span className="highlight"> AI</span>
            </h1>
            <p className="hero-subtitle">
              Transformando o futuro através da inteligência artificial. 
              Especialista em machine learning, deep learning e desenvolvimento de IA.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">Ver Projetos</button>
              <button className="btn btn-secondary">Contratar</button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Projetos de IA</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3+</span>
                <span className="stat-label">Anos de Experiência</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Satisfação</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-container">
              <img src={redskullImage} alt="RedSkull AI Developer" className="hero-redskull" />
              <div className="image-glow"></div>
            </div>
          </div>
        </div>
        <div className="hero-background">
          <div className="matrix-bg"></div>
          <div className="floating-particles">
            <div className="particle"></div>
            <div className="particle"></div>
            <div className="particle"></div>
            <div className="particle"></div>
            <div className="particle"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">Sobre o RedSkull</h2>
          <div className="about-content">
            <div className="about-text">
              <h3>Programador de IA & Visionário Tecnológico</h3>
              <p>
                Sou um desenvolvedor apaixonado por inteligência artificial, especializado em 
                criar soluções inovadoras que revolucionam a forma como interagimos com a tecnologia. 
                Com expertise em machine learning, deep learning e desenvolvimento de sistemas de IA, 
                transformo ideias complexas em realidade digital.
              </p>
              <div className="skills">
                <h4>Habilidades Principais</h4>
                <div className="skills-grid">
                  <div className="skill-item">
                    <span className="skill-icon">🤖</span>
                    <span>Machine Learning</span>
                  </div>
                  <div className="skill-item">
                    <span className="skill-icon">🧠</span>
                    <span>Deep Learning</span>
                  </div>
                  <div className="skill-item">
                    <span className="skill-icon">🐍</span>
                    <span>Python</span>
                  </div>
                  <div className="skill-item">
                    <span className="skill-icon">⚡</span>
                    <span>TensorFlow</span>
                  </div>
                  <div className="skill-item">
                    <span className="skill-icon">🔥</span>
                    <span>PyTorch</span>
                  </div>
                  <div className="skill-item">
                    <span className="skill-icon">🌐</span>
                    <span>APIs de IA</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="about-image-container">
                <img src={redskullImage} alt="RedSkull About" className="about-redskull" />
                <div className="tech-overlay">
                  <div className="tech-line">AI Development</div>
                  <div className="tech-line">Machine Learning</div>
                  <div className="tech-line">Deep Learning</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2 className="section-title">Serviços de IA</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🤖</div>
              <h3>Desenvolvimento de IA</h3>
              <p>Criação de sistemas de inteligência artificial personalizados para suas necessidades específicas.</p>
              <ul className="service-features">
                <li>Machine Learning Models</li>
                <li>Neural Networks</li>
                <li>Computer Vision</li>
              </ul>
            </div>
            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3>Análise de Dados</h3>
              <p>Análise avançada de dados com algoritmos de IA para insights valiosos.</p>
              <ul className="service-features">
                <li>Data Mining</li>
                <li>Predictive Analytics</li>
                <li>Pattern Recognition</li>
              </ul>
            </div>
            <div className="service-card">
              <div className="service-icon">🎯</div>
              <h3>Chatbots Inteligentes</h3>
              <p>Desenvolvimento de chatbots avançados com processamento de linguagem natural.</p>
              <ul className="service-features">
                <li>NLP Integration</li>
                <li>Conversational AI</li>
                <li>Multi-language Support</li>
              </ul>
            </div>
            <div className="service-card">
              <div className="service-icon">🔮</div>
              <h3>Automação com IA</h3>
              <p>Automatização de processos empresariais usando inteligência artificial.</p>
              <ul className="service-features">
                <li>Process Automation</li>
                <li>Decision Making</li>
                <li>Workflow Optimization</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Projetos Destacados</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">
                <div className="project-overlay">
                  <span className="project-category">Machine Learning</span>
                </div>
              </div>
              <div className="project-content">
                <h3>Sistema de Reconhecimento Facial</h3>
                <p>Desenvolvimento de um sistema avançado de reconhecimento facial com 99% de precisão.</p>
                <div className="project-tech">
                  <span>Python</span>
                  <span>OpenCV</span>
                  <span>TensorFlow</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">
                <div className="project-overlay">
                  <span className="project-category">NLP</span>
                </div>
              </div>
              <div className="project-content">
                <h3>Chatbot Empresarial</h3>
                <p>Chatbot inteligente para atendimento ao cliente com processamento de linguagem natural.</p>
                <div className="project-tech">
                  <span>Python</span>
                  <span>BERT</span>
                  <span>FastAPI</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">
                <div className="project-overlay">
                  <span className="project-category">Computer Vision</span>
                </div>
              </div>
              <div className="project-content">
                <h3>Detector de Objetos</h3>
                <p>Sistema de detecção de objetos em tempo real para aplicações de segurança.</p>
                <div className="project-tech">
                  <span>YOLO</span>
                  <span>PyTorch</span>
                  <span>OpenCV</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Entre em Contato</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Vamos Criar o Futuro Juntos?</h3>
              <p>Pronto para transformar sua visão em realidade com inteligência artificial.</p>
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <span>andersondantas016@gmail.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📱</span>
                  <span>+55 (84) 98708-2584</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">💻</span>
                  <span>https://github.com/andersondnts04?tab=repositories</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🔗</span>
                  <span>https://www.linkedin.com/in/anderson-dantas-589a2a212/</span>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Seu Nome" className="form-input" />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Seu Email" className="form-input" />
                </div>
                <div className="form-group">
                  <select className="form-input">
                    <option value="">Tipo de Projeto</option>
                    <option value="ml">Machine Learning</option>
                    <option value="nlp">Processamento de Linguagem</option>
                    <option value="cv">Computer Vision</option>
                    <option value="automation">Automação</option>
                    <option value="other">Outro</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea placeholder="Descreva seu projeto..." className="form-textarea" rows="5"></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Enviar Proposta</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <div className="footer-logo-icon">💀</div>
              <span>RedSkull AI</span>
            </div>
            <div className="footer-links">
              <button onClick={() => scrollToSection('home')}>Início</button>
              <button onClick={() => scrollToSection('about')}>Sobre</button>
              <button onClick={() => scrollToSection('services')}>Serviços</button>
              <button onClick={() => scrollToSection('projects')}>Projetos</button>
              <button onClick={() => scrollToSection('contact')}>Contato</button>
            </div>
            <div className="footer-social">
              <a href="https://github.com/andersondnts04?tab=repositories" target="_blank" rel="noopener noreferrer" className="social-link">💻</a>
              <a href="https://www.linkedin.com/in/anderson-dantas-589a2a212/" target="_blank" rel="noopener noreferrer" className="social-link">💼</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">🐦</a>
              <a href="andersondantas016@gmail.com" className="social-link">📧</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 RedSkull AI. Transformando o futuro com inteligência artificial.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App; 