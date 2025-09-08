import { useLocation } from "wouter";

interface Project {
  id: string;
  title: string;
  description: string;
  images: string[];
  alts: string[];
  slug: string;
}

const projects: Project[] = [
  {
    id: "1",
    title: "Feeling",
    description: "Et recusandae qui quia sed necessitatibus placeat sed quia sit. Sint praesentium eos necessitatibus debitis porro mi.",
    slug: "feeling-y",
    images: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    ],
    alts: [
      "Emotional portrait capturing feelings",
      "Artistic portrait with soft lighting",
      "Contemplative mood photography"
    ]
  },
  {
    id: "2",
    title: "Beach",
    description: "Et recusandae qui quia sed necessitatibus placeat sed quia sit. Sint praesentium eos necessitatibus debitis porro mi.",
    slug: "beach",
    images: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    ],
    alts: [
      "Beach photography with waves",
      "Coastal sunset golden hour",
      "Beach portrait session"
    ]
  },
  {
    id: "3",
    title: "Sun",
    description: "Et recusandae qui quia sed necessitatibus placeat sed quia sit. Sint praesentium eos necessitatibus debitis porro mi.",
    slug: "sun",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1516815231560-8f41ec531527?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    ],
    alts: [
      "Sunlight streaming through trees",
      "Golden hour portrait photography",
      "Sunrise landscape photography"
    ]
  },
  {
    id: "4",
    title: "Building",
    description: "Et recusandae qui quia sed necessitatibus placeat sed quia sit. Sint praesentium eos necessitatibus debitis porro mi.",
    slug: "building",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    ],
    alts: [
      "Modern architecture photography",
      "Urban building facade",
      "Architectural detail photography"
    ]
  },
  {
    id: "5",
    title: "My soulmate",
    description: "Quibusdam veniam voluptas nemo aspernatur expedita cum sed. Impedit nam natus consequatur voluptate.",
    slug: "my-soulmate",
    images: [
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1522543558187-768b6df7c25c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    ],
    alts: [
      "Romantic couple photography",
      "Intimate portrait session",
      "Love story photography"
    ]
  },
  {
    id: "6",
    title: "Roof",
    description: "Aut praesentium minima assumenda aliquid qui vero. Perferendis possimus laudantium aut. Sit labore quibusdam vo",
    slug: "roof",
    images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
      "https://images.unsplash.com/photo-1514565131-fce0801e5785?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300"
    ],
    alts: [
      "Rooftop cityscape photography",
      "Urban rooftop portrait session",
      "High perspective city view"
    ]
  }
];

interface ProjectsSectionProps {}

export default function ProjectsSection({}: ProjectsSectionProps) {
  const [, setLocation] = useLocation();

  const handleProjectClick = (slug: string) => {
    setLocation(`/project/${slug}`);
  };

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {projects.map((project) => (
          <div 
            key={project.id}
            className="project-hover cursor-pointer border border-black p-8 bg-white" 
            onClick={() => handleProjectClick(project.slug)}
            data-testid={`card-project-${project.id}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {project.images.map((image, index) => (
                <img 
                  key={index}
                  src={image} 
                  alt={project.alts[index]} 
                  className="w-full h-48 object-cover" 
                  data-testid={`img-project-${project.id}-${index}`}
                />
              ))}
            </div>
            <h3 className="text-2xl font-bold mb-2" data-testid={`text-project-title-${project.id}`}>
              {project.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-4" data-testid={`text-project-description-${project.id}`}>
              {project.description}
            </p>
            <div className="view-project-text text-sm" data-testid={`text-view-project-${project.id}`}>
              view full project&nbsp;&nbsp;view full project&nbsp;&nbsp;view full project&nbsp;&nbsp;view full project&nbsp;&nbsp;view full project&nbsp;&nbsp;view full project&nbsp;&nbsp;view full project&nbsp;&nbsp;view full project
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
