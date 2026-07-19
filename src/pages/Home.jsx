import Header from "../components/Header";
import About from "../components/About";
import Skills from "../components/Skills";
import Footer from "../components/Footer";

function Home() {

    const skills = [
        "Java",
        "React",
        "Spring Boot",
        "JavaScript",
        "HTML",
        "CSS"
    ];

    return (

        <>

            <Header name="Keval Sonariya" />

            <About />

            <Skills skillList={skills} />

            <Footer />

        </>

    );

}

export default Home;