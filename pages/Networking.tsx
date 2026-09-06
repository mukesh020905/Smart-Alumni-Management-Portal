import React, { useState } from 'react';

const alumniData = [
  {
    name: 'Mukesh S',
    headline: 'Cybersecurity Analyst',
    skills: ['Cybersecurity Analyst'],
    type: 'Student',
    email: 'mukesh.s.student@university.edu',
    linkedin: false,
    img: 'https://picsum.photos/200/200?random=1',
  },
  {
    name: 'Mukesh S',
    headline: 'Cybersecurity Analyst',
    skills: ['Full Stack', 'Cyber Security'],
    type: 'Alumni',
    email: 'mukesh.s.alumni@university.edu',
    linkedin: true,
    img: 'https://picsum.photos/200/200?random=2',
  },
  {
    name: 'Suresh',
    headline: 'Professor of Computer Science',
    skills: [],
    type: 'Faculty',
    email: 'suresh.prof@university.edu',
    linkedin: false,
    img: 'https://picsum.photos/200/200?random=3',
  },
  {
    name: 'Priya Sharma',
    headline: 'Product Manager @ Google',
    skills: ['Product Management', 'Agile'],
    type: 'Alumni',
    email: 'priya.sharma@university.edu',
    linkedin: true,
    img: 'https://picsum.photos/200/200?random=4',
  },
  {
    name: 'Ankit Kumar',
    headline: 'Final Year, B.Tech CSE',
    skills: ['Machine Learning', 'Python'],
    type: 'Student',
    email: 'ankit.kumar@university.edu',
    linkedin: false,
    img: 'https://picsum.photos/200/200?random=5',
  },
    {
    name: 'Dr. Rina Mehta',
    headline: 'Head of ECE Department',
    skills: ['Signal Processing'],
    type: 'Faculty',
    email: 'rina.mehta@university.edu',
    linkedin: false,
    img: 'https://picsum.photos/200/200?random=6',
  },
];

const FilterButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button onClick={onClick} className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${active ? 'bg-primary-600 text-white shadow' : 'bg-white text-gray-700 hover:bg-gray-100'}`}>
        {children}
    </button>
)

const Networking: React.FC = () => {
    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [suggestions, setSuggestions] = useState<typeof alumniData>([]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchTerm(value);
        if (value.length > 0) {
            const newSuggestions = alumniData.filter(person =>
                person.name.toLowerCase().startsWith(value.toLowerCase())
            );
            setSuggestions(newSuggestions);
        } else {
            setSuggestions([]);
        }
    };

    const handleSuggestionClick = (name: string) => {
        setSearchTerm(name);
        setSuggestions([]);
    };

    const filteredAlumni = alumniData.filter(person => {
        const matchesFilter = filter === 'All' || person.type === filter;
        const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) || person.headline.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

  return (
    <div className="space-y-6">
      <div className="opacity-0 animate-fadeInUp">
        <h1 className="text-3xl font-bold text-gray-900">Alumni Networking</h1>
        <p className="mt-1 text-gray-600">Connect with fellow alumni and expand your professional network.</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm opacity-0 animate-fadeInUp" style={{animationDelay: '100ms'}}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <input
                    type="text"
                    placeholder="Search alumni by name or headline..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    onBlur={() => setSuggestions([])}
                    autoComplete="off"
                    className="w-full pl-10 pr-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                />
                {suggestions.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
                        <ul className="py-1 max-h-60 overflow-y-auto">
                            {suggestions.map((person, index) => (
                                <li
                                    key={index}
                                    className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                                    onMouseDown={() => handleSuggestionClick(person.name)}
                                >
                                    {person.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
            <div className="flex items-center space-x-2">
                <svg className="h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L12 14.414l-8.707-8.707A1 1 0 013 5V4z" /></svg>
                <FilterButton active={filter === 'All'} onClick={() => setFilter('All')}>All</FilterButton>
                <FilterButton active={filter === 'Alumni'} onClick={() => setFilter('Alumni')}>Alumni</FilterButton>
                <FilterButton active={filter === 'Student'} onClick={() => setFilter('Student')}>Student</FilterButton>
                <FilterButton active={filter === 'Faculty'} onClick={() => setFilter('Faculty')}>Faculty</FilterButton>
            </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAlumni.map((person, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl shadow-md overflow-hidden transform hover:-translate-y-1 transition-all duration-300 ease-in-out opacity-0 animate-fadeInUp hover:shadow-xl"
            style={{ animationDelay: `${200 + index * 100}ms` }}
          >
            <div className="relative">
                <img className="w-full h-48 object-cover" src={person.img} alt={person.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="text-lg font-bold text-white">{person.name}</h3>
                  <p className="text-sm text-gray-200">{person.headline}</p>
                </div>
                {person.type && (
                     <span className={`absolute top-2 right-2 text-xs font-semibold px-2 py-1 rounded-full text-white ${person.type === 'Student' ? 'bg-green-500' : person.type === 'Alumni' ? 'bg-primary-500' : 'bg-purple-500'}`}>
                        {person.type}
                    </span>
                )}
            </div>
            <div className="p-4">
              <div className="mt-2 flex flex-wrap gap-2 min-h-[40px]">
                {person.skills.map((skill, i) => (
                  <span key={i} className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full flex items-center">
                     <svg className="h-3 w-3 mr-1 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex space-x-2">
                {person.linkedin && (
                  <a
                    href={`https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(person.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700 flex items-center justify-center space-x-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    <span>LinkedIn</span>
                  </a>
                )}
                <a
                  href={`mailto:${person.email}`}
                  className={`flex-1 ${person.linkedin ? '' : 'w-full'} bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50 flex items-center justify-center space-x-2`}
                >
                   <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span>Mail</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Networking;