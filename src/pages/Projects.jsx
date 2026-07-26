function Projects() {

    const projects = [

        {
            title: "Student Portfolio",
            tech: "React"
        },

        {
            title: "Food Donation App",
            tech: "Java Web Application"
        },

        {
            title: "Vehicle Alert System",
            tech: "Raspberry Pi(IOT)"
        }

    ];

    return (

        <div>

            <h1>My Projects</h1>

            {

                projects.map((project,index)=>

                    <div key={index}>

                        <h3>{project.title}</h3>

                        <p>{project.tech}</p>

                    </div>

                )

            }

        </div>

    );

}

export default Projects;