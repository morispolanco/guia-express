
import React, { useState, useEffect } from 'react';
import { Module, Lesson } from './types';
import { modulesData } from './constants';
import { BookOpenIcon, ChevronDownIcon } from './components/icons';

// --- Helper Components (defined in the same file for simplicity) ---

const Header: React.FC = () => (
  <header className="bg-slate-800 text-white shadow-lg sticky top-0 z-30">
    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <BookOpenIcon className="w-8 h-8 text-sky-400" />
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight">Guía de Lenguaje - PCB 2025</h1>
          <p className="text-xs md:text-sm text-slate-300">Universidad de San Carlos de Guatemala</p>
        </div>
      </div>
    </div>
  </header>
);

interface TableOfContentsProps {
  modules: Module[];
}

const TableOfContents: React.FC<TableOfContentsProps> = ({ modules }) => {
  return (
    <div className="p-4 rounded-lg shadow-md bg-white">
      <h4 className="text-lg font-bold text-slate-700 border-b pb-2 mb-3">Contenido</h4>
      <ul className="space-y-2">
        {modules.map((module) => (
            <li key={module.id}>
              <a
                href={`#${module.id}`}
                className="flex items-center justify-between text-sky-700 hover:text-sky-500 hover:underline transition-colors duration-200"
              >
                <span>{module.title}</span>
              </a>
            </li>
          ))}
      </ul>
    </div>
  );
};

interface LessonProps {
  lesson: Lesson;
}

const LessonComponent: React.FC<LessonProps> = ({ lesson }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
        <div className="bg-sky-50 border-l-4 border-sky-500 p-6 rounded-r-lg my-6 shadow-sm">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left">
              <h3 className="text-xl font-bold text-sky-800">{lesson.title}</h3>
              <ChevronDownIcon className={`w-6 h-6 text-sky-700 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}/>
            </button>
            
            <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-none mt-4' : 'max-h-0'}`}>
                <div className="prose max-w-none prose-slate">
                  <p><strong>Contenido Declarativo:</strong> {lesson.declarativeContent}</p>
                  <p><strong>Contenido Procedimental:</strong> {lesson.proceduralContent}</p>
                  <div className="bg-green-50 border border-green-200 p-4 rounded-lg my-4" dangerouslySetInnerHTML={{ __html: lesson.exampleHtml }} />
                </div>
            </div>
        </div>
    )
}

interface ModuleContainerProps {
  module: Module;
}

const ModuleContainer: React.FC<ModuleContainerProps> = ({ module }) => {
  return (
    <div id={module.id} className="my-8 scroll-mt-20">
      <div className="p-6 rounded-t-lg bg-slate-700 text-white">
          <h2 className="text-3xl font-extrabold tracking-tight">{module.title}</h2>
      </div>
      <div className="bg-white p-2 md:p-6 rounded-b-lg shadow-lg">
        {module.lessons.map((lesson) => (
          <LessonComponent key={lesson.id} lesson={lesson} />
        ))}
         {module.lessons.length === 0 && <p className="text-slate-500 p-4">Contenido próximamente...</p>}
      </div>
    </div>
  );
};


// --- Main App Component ---

function App() {
  useEffect(() => {
    // This is to adjust scroll position for anchor links to account for the sticky header
    const handleHashChange = () => {
      const { hash } = window.location;
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          const headerOffset = 80; // approximate height of the sticky header
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }
    };
    
    // Add event listener for hash changes
    window.addEventListener('hashchange', handleHashChange, true);
    
    // Initial check in case the page loads with a hash
    if(window.location.hash) {
        setTimeout(handleHashChange, 100);
    }
    
    // Cleanup
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);


  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:space-x-8 py-8">
          <aside className="w-full md:w-1/4 lg:w-1/5 md:sticky md:top-20 self-start mb-8 md:mb-0">
            <TableOfContents modules={modulesData} />
          </aside>
          <main className="w-full md:w-3/4 lg:w-4/5">
            <div className="bg-sky-100 border-l-4 border-sky-500 text-sky-900 p-4 mb-8 rounded-r-lg shadow" role="alert">
                <p>
                    Guía completa con quizzes en <a href="https://usaclenguaje.info" target="_blank" rel="noopener noreferrer" className="font-semibold underline hover:text-sky-700">https://usaclenguaje.info</a>
                </p>
            </div>
            {modulesData.map((module) => (
              <ModuleContainer
                key={module.id}
                module={module}
              />
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
