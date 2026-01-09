import React from 'react';

const PeopleList = () => {
  const people = [
    {
      id: 1,
      name: 'Leslie Alexander',
      email: 'leslie.alexander@example.com',
      imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    {
      id: 2,
      name: 'Michael Foster',
      email: 'michael.foster@example.com',
      imageUrl: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
    {
      id: 3,
      name: 'Dries Vincent',
      email: 'dries.vincent@example.com',
      imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  ];

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
      <ul role="list" className="divide-y divide-gray-200 dark:divide-gray-700">
        {people.map((person) => (
          <li key={person.id} className="flex py-4 first:pt-0 last:pb-0">
            <img 
              className="h-10 w-10 rounded-full object-cover" 
              src={person.imageUrl} 
              alt={person.name} 
            />
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {person.name}
              </p>
              <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                {person.email}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PeopleList;