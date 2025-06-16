import React from 'react';
import { ReactComponent as LinkedinIcon } from '../../../assets/SVGs/linkedin.svg'
import { ReactComponent as GithubIcon } from '../../../assets/SVGs/github.svg'
import { ReactComponent as GitlabIcon } from '../../../assets/SVGs/gitlab.svg'
/*
@Author: Anas ZAGHOUANI
@Description: Team member card structure for the team page / Data mapping for the team members of the about us page
*/
const TeamMember = ({ name, role, avatarSrc, socialLinks }) => (
  <div className="mb-24 md:mb-32 ">
    <div className="block h-full  rounded-lg bg-grayTW shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] dark:bg-grayTW">
      <div className="flex justify-center">
        <div className="flex justify-center -mt-[75px] ">
          <img src={avatarSrc} className="mx-auto rounded-full shadow-lg shadow-black/20 dark:shadow-black/20 w-[150px]" alt="Avatar" />
        </div>
      </div>
      <div className="p-6">
        <h5 className="mb-4 text-lg font-bold text-white">{name}</h5>
        <p className="mb-6 text-slate-300">{role}</p>
        <ul className="mx-auto flex list-inside justify-center">
          {socialLinks.map((social, index) => (
            <li key={index} className="px-2">
              <a href={social.url} target="_blank" rel="noreferrer">
                <social.icon className='h-6 w-6 fill-white ' />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const Team = () => {
  const teamMembers = [
    {
      name: 'Malek Sakis',
      role: 'Product Owner',
      avatarSrc: './photo/malek.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/malek-sakis-bab21167',
        },
        {
          icon: GitlabIcon,
          url:'https://gitlab.intranet-teamwill-consulting.com/gitlab/malek.sakis'
        }

      ],
    },
    {
      name: 'Hassen Agoun',
      role: 'Project Manager',
      avatarSrc: './photo/hassen.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/hassen-agoun',
        },
        {
          icon: GitlabIcon,
          url:'https://gitlab.intranet-teamwill-consulting.com/gitlab/hassen.agoun'
        }
      ],
    },
    {
      name: 'Anas Zaghouani',
      role: 'Consultant alternant',
      avatarSrc: './photo/anas.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/anas-zaghouani',
        },
        {
          icon: GithubIcon,
          url: 'https://github.com/AnasZaghouani',
        },
      ],
    },
    {
      name: 'Baligh Zoghlami',
      role: 'Consultant alternant',
      avatarSrc: './photo/baligh.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/baligh-zoghlami-44277520a/',
        },
        {
          icon: GithubIcon,
          url: 'https://github.com/baligh-p',
        },
        
      ],
    },
    {
      name: 'Maryem Zaghdoudi',
      role: 'Consultante alternante',
      avatarSrc: './photo/mariem.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/maryemzaghdoudi/',
        },
        {
          icon: GithubIcon,
          url: 'https://github.com/Maryem-Zaghdoudi',
        },
      ],
    },
    {
      name: 'Dorsaf ElHamedi',
      role: 'Consultante alternante',
      avatarSrc: './photo/dorsaf.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/dorsaf-elhamedi-b11260235/',
        },
      ],
    },
    {
      name: 'Oussema El Banney',
      role: 'Consultant alternant',
      avatarSrc: './photo/oussema.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/oussama-el-benney',
        },
        {
          icon: GithubIcon,
          url: 'https://github.com/Oussama-El-Benney',
        },
      ],
    },
    {
      name: 'Raed Bouafif',
      role: 'Consultant alternant',
      avatarSrc: './photo/raed.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/raed-bouafif-682a31256/',
        },
        {
          icon: GithubIcon,
          url: 'https://github.com/RaedBouafif',
        },
      ],
    },
    
    {
      name: 'Chayma Arbaoui',
      role: 'Consultante alternante',
      avatarSrc: './photo/chayma.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/chayma-arbaoui-161425247',
        },
      ],
    },
    {
      name: 'Ilhem Ben Yedder',
      role: 'Consultante alternante',
      avatarSrc: './photo/ilhem.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/ilhem-ben-yedder',
        },
      ],
    },
    {
      name: 'Rami Gargouri',
      role: 'Stagiaire',
      avatarSrc: './photo/rami.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/ramigargouri',
        },
      ],
    },
    {
      name: 'Yasmine Harb',
      role: 'Stagiaire',
      avatarSrc: './photo/yasmine.png',
      socialLinks: [
        {
          icon: LinkedinIcon,
          url: 'https://www.linkedin.com/in/yasmine-harb-7a381a1bb',
        },
      ],
    },
    // Add more team members as needed
  ];

  return (
    <div className="container my-24 mx-auto md:px-6">
      <section className="mb-32 text-center">
        <h2 className="mb-32 text-3xl font-bold">
          Rencontrez <u className="text-greenTW dark:greenTW">l'équipe</u>
        </h2>
        <div className="grid gap-x-6 md:grid-cols-3 lg:gap-x-12">
          {teamMembers.map((member, index) => (
            <TeamMember key={index} {...member} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Team;
