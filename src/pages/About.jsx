import './About.css';
import ShivachandraImg from '../assets/Shivachandra.png';
import LaxmiprasannaImg from '../assets/Laxmiprasanna.png';
import PradeepImg from '../assets/Pradeep.png';
import MahenderImg from '../assets/Mahender.png';
import RakeshImg from '../assets/Rakesh.png';
import VineethImg from '../assets/Vineeth.png';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function About() {
    useDocumentTitle('About Us');
    return (
        <div className="about-page">
            <div className="container">
                <section className="about-intro">
                    <h1>About Justice Law Chambers</h1>
                    <p className="lead">
                        Founded on the principles of integrity, diligence, and justice, we are a premier legal league dedicated to providing top-tier representation.
                    </p>
                </section>

                <section className="about-founder">
                    <div className="founder-image">
                        <img src={ShivachandraImg} alt="Adv. Shivachandra" className="founder-photo" />
                    </div>
                    <div className="founder-content">
                        <h2>Meet the Founder</h2>
                        <h3>BOOSA SHIVACHANDRA</h3>
                        <p className="qualification">B.A. LL.B</p>
                        <p>
                            An advocate committed to providing robust legal solutions and unwavering representation to individuals and entities across Telangana and Andhra Pradesh. His legal practice is built on the pillars of diligence, integrity, and deep legal acumen, enabling him to effectively navigate complex legal issues while safeguarding the rights and interests of his clients. With a consciously extensive practice, he addresses a wide range of legal challenges faced by individuals and businesses and serves as a comprehensive legal partner, guiding clients through various stages of their personal and professional lives. He is actively practicing before courts across Telangana and Andhra Pradesh, including the High Courts of Telangana and Andhra Pradesh, District Courts, Sessions Courts, and various tribunals and commissions, offering clients the advantage of a strong understanding of regional legal nuances and procedural frameworks. In a profession where trust is paramount, he is committed to clear communication, transparent dealings, and absolute confidentiality, with the objective of achieving the most favorable outcomes while minimizing the emotional and financial burden on those he represents.
                        </p>
                        <p>
                            "   "
                        </p>
                        <p>
                            "We believe that justice should be accessible and transparent. Our mission is to demystify the legal process for our clients."
                        </p>
                    </div>
                </section>

                <section className="about-team">
                    <h2>Our Expertise Legal Team</h2>
                    <p className="section-subtitle">Experienced professionals dedicated to your case.</p>
                    <div className="team-grid">
                        <div className="team-card">
                            <img
                                src={RakeshImg}
                                alt="Adv. Korepu Rakesh"
                                className="team-avatar"
                            />
                            <div className="team-info">
                                <h3>KOREPU RAKESH</h3>
                                <p className="team-role">Senior Associate</p>
                                <div className="team-practice">
                                    <span>Criminal Disputes</span>
                                    <span>Civil Litigation</span>
                                    <span>Family Litigation</span>
                                    <span>Intellectual Property Rights</span>
                                    <span>Corporate Litigation</span>
                                    <span>Consumer Disputes</span>
                                    <span>Contract Drafting</span>
                                    <span>Constitutional Law</span>
                                </div>
                            </div>
                        </div>
                        <div className="team-card">
                            <img
                                src={LaxmiprasannaImg}
                                alt="Adv. Boosa Laxmiprasanna"
                                className="team-avatar"
                            />
                            <div className="team-info">
                                <h3>BOOSA LAXMIPRASANNA</h3>
                                <p className="team-role">Senior Associate</p>
                                <div className="team-practice">
                                    <span>Civil Litigation</span>
                                    <span>Property Disputes</span>
                                    <span>Family Litigation</span>
                                    <span>Consumer Disputes</span>
                                    <span>Intellectual Property Rights</span>
                                    <span>Corporate Litigation</span>
                                    <span>Contract Drafting</span>
                                    <span>Constitutional Law</span>
                                </div>
                            </div>
                        </div>
                        <div className="team-card">
                            <img
                                src={PradeepImg}
                                alt="Adv. Pradeep"
                                className="team-avatar"
                            />
                            <div className="team-info">
                                <h3>KOREPU PRADEEP KUMAR</h3>
                                <p className="team-role">Associate Advocate</p>
                                <div className="team-practice">
                                    <span>Criminal Litigation</span>
                                    <span>Civil Litigation</span>
                                    <span>Family Litigation</span>
                                    <span>Consumer Disputes</span>
                                    <span>Corporate Litigation</span>
                                    <span>Contract Drafting</span>
                                    <span>Constitutional Law</span>
                                </div>
                            </div>
                        </div>
                        <div className="team-card">
                            <img
                                src={MahenderImg}
                                alt="Adv. Mahender"
                                className="team-avatar"
                            />
                            <div className="team-info">
                                <h3>GURUKUNTLA MAHENDER</h3>
                                <p className="team-role">Associate Advocate</p>
                                <div className="team-practice">
                                    <span>Consumer Disputes</span>
                                    <span>Criminal Litigation</span>
                                    <span>Civil Litigation</span>
                                    <span>Family Litigation</span>
                                    <span>Labour Disputes</span>
                                </div>
                            </div>
                        </div>
                        <div className="team-card">
                            <img
                                src={VineethImg}
                                alt="Adv. Vemuganti Vineeth Kashyap"
                                className="team-avatar"
                            />
                            <div className="team-info">
                                <h3>VEMUGANTI VINEETH KASHYAP</h3>
                                <p className="team-role">Associate Advocate</p>
                                <div className="team-practice">
                                    <span>Civil Litigation</span>
                                    <span>Family Litigation</span>
                                    <span>Criminal Litigation</span>
                                    <span>Consumer Disputes</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="about-values">
                    <h2>Our Core Values</h2>
                    <div className="values-grid">
                        <div className="value-item">
                            <h3>Integrity</h3>
                            <p>We uphold the highest standards of professional ethics.</p>
                        </div>
                        <div className="value-item">
                            <h3>Excellence</h3>
                            <p>We strive for perfection in our legal research and arguments.</p>
                        </div>
                        <div className="value-item">
                            <h3>Client-Centric</h3>
                            <p>Your goals are our goals. We listen, understand, and act.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
