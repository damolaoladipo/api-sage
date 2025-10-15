
const SkillsSection = () => {
    
  const leftColumnSkills = {
    "Core languages": ["C#", "Java", "Javascript", "Python", "Git", "SQL"],
    Infrastructure: ["Docker", "Azure DevOps", "AWS", "Kafka", "Redis", "SUSE Rancher", "Linux", "CyberArk", "Microsoft IIS"],
    "Storage and Databases": ["MSSQL", "OracleSQL", "MongoDB", "Azure Blob"]
  }

  const rightColumnSkills = {
    Frameworks: ["ASP.NET", "Entity Framework", "Fast API", "Angular"],
    "Systems Design Tools": ["Lucid", "REST"],
    "AI and Machine Learning": ["ML.NET", "AI Red Teaming", "Transformers Architecture", "AWS Sage Maker"]
  }

  return (
    <div className="bg-primary/20 text-foreground transition-colors duration-300">
      <div className="container mx-auto px-6 py-6 mt-2">

        {/* Header */}
        <div className="">
          <h1 className="mt-8 mb-4 text-3xl md:text-2xl font-medium text-left">My Skills</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-x-16">
          {/* Left Column */}
          <div className="space-y-6">
            {Object.entries(leftColumnSkills).map(([category, items]) => (
              <div key={category}>
                <h2 className="text-base font-normal text-foreground mb-2">{category}</h2>
                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 rounded-md border border-border bg-card text-card-foreground text-sm font-normal hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {Object.entries(rightColumnSkills).map(([category, items]) => (
              <div key={category}>
                <h2 className="text-base font-normal text-foreground mb-2">{category}</h2>
                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 rounded-md border border-border bg-card text-card-foreground text-sm font-normal hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
export default SkillsSection;
