import { Link } from 'react-router-dom';
import headshot from '../assets/images/headshot.webp';
import usePageMeta from '../hooks/usePageMeta';
import Bullet from '../components/Bullet';

const skills = {
    'QA & Testing': [
        'Playwright', 'pytest', 'Manual Testing', 'Bug Documentation',
        'Regression Testing', 'Cross-browser Testing', 'Postman',
    ],
    'Frontend': [
        'React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML & CSS', 'Tailwind CSS',
        'Redux Toolkit'
    ],
    'Backend': [
        'Python', 'SQL & PostgreSQL', 'SQLAlchemy', 'Flask', 'Django',
        'Node.js', 'Express', 'MongoDB', 'Stripe', 'Ruby', 'REST APIs'
    ],
    'DevOps': [
        'Docker & Docker Compose', 'CI/CD with GitHub Actions', 'Kubernetes',
        'Azure', 'Nginx', 'Git & GitHub Collaboration'
    ]
};

const About = () => {

    usePageMeta({
        title: 'About',
        description: 'Web designer and developer in Port Angeles, WA, building small-business sites through Down By The River Development, with six years of QA behind him.',
    });
    
    return (
        <div className='min-h-screen'>
            <div className='max-w-5xl mx-auto px-6 py-20'>

                {/* Photo + Intro */}
                <section className='flex flex-col md:flex-row gap-12 items-start mb-20'>
                        <img 
                            src={headshot}
                            alt='Michael Kaffel'
                            className='w-48 h-60 rounded-xl object-cover flex-shrink-0'
                        />
                    <div className='flex flex-col gap-4'>
                        <h1 className='text-4xl font-bold text-ink-heading'>About Me</h1>
                        <p className='text-ink-heading text-lg leading-relaxed'>
                            I'm a <a href="https://downbyriverdev.com/" target='_blank' rel='noreferrer' className='underline hover:text-link transition-colors duration-200'>freelance</a> full-stack developer and QA engineer. I bring over six years of
                            real-world testing experience while being part of
                            a web team responsible for QA — running pre- and post-release test
                            cycles, documenting bugs with full repro steps, validating across
                            browsers, and verifying regression fixes on a production site with a
                            global audience.
                        </p>
                        <p className='text-ink-body leading-relaxed'>
                            Two bootcamps accelerated my path into software development, one in
                            full-stack JavaScript and one in back-end development, SQL and DevOps
                            with Python, but quality has always been central to how I work. I now combine
                            hands-on development with the testing discipline I built in a
                            professional QA and website management role.
                        </p>
                    </div>
                </section>

                {/* My Story */}
                <section className='mb-20'>
                    <h2 className='text-2xl font-bold text-link mb-6'>My Journey</h2>
                    <div className='flex flex-col gap-4 text-ink-heading leading-relaxed max-w-2xl'>
                        <p>
                            My path into tech runs through an earlier career that had more in
                            common with software development than it might appear. Before joining
                            Nutritious Movement, I spent years as a certified practitioner and
                            teacher trainer for their Restorative Exercise Specialist program — a
                            biomechanics-based methodology grounded in physics, kinesiology, and
                            human physiology. From 2015 to 2018, I taught that curriculum and
                            helped certify new instructors, which meant breaking down complex
                            systems clearly and evaluating whether someone truly understood them.
                            That's a skill set that transfers directly into QA and technical
                            communication.
                        </p>
                        <p>
                            When I joined Nutritious Movement's web and content team, I gravitated
                            naturally toward the technical side — eventually taking on QA
                            responsibilities across both their WordPress platform and a subsequent
                            custom-built site. That meant coordinating test passes, documenting
                            defects with clear reproduction steps, validating across browsers, and
                            ensuring releases held up for a global audience through a full platform
                            migration.
                        </p>
                        <p>
                            That QA work made me want to understand the full stack better. It led
                            me to a bootcamp covering React, Node.js, Express, and MongoDB — and
                            then to self-directed study across the MERN stack. My anchor project,{' '}
                            <Link to='/projects' className='text-link underline hover:text-link-hover transition-colors duration-200'>
                                Where Was That
                            </Link>
                            , is a full-stack app I built and deployed to production, complete
                            with a{' '}
                            <Link to='/qa-testing' className='text-link underline hover:text-link-hover transition-colors duration-200'>
                                Playwright end-to-end test suite
                            </Link>
                            {' '}covering the full user journey.
                        </p>
                        <p>
                            I wanted the same depth on the back end and in how software ships, so
                            I completed a second bootcamp in back-end development, SQL and DevOps
                            with Python. It covered relational database design and PostgreSQL,
                            SQLAlchemy, Flask and Django, containerizing apps with Docker, testing
                            with pytest, and CI/CD pipelines with GitHub Actions.
                        </p>
                        <p>
                            Today I run{' '}
                            <a href='https://downbyriverdev.com/' target='_blank' rel='noreferrer' className='text-link underline hover:text-link-hover transition-colors duration-200'>
                                Down By The River Development
                            </a>
                            , my freelance business building fast, accessible websites for small
                            local businesses.
                        </p>
                        <p>
                            I'm also looking for roles where I can contribute across both development
                            and quality — whether that's QA engineering, back-end or full-stack
                            development, or somewhere in between.
                        </p>
                    </div>
                </section>

                {/* Skills Grid */}
                <section>
                    <h2 className='text-2xl font-bold text-link mb-8'>Skills</h2>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                        {Object.entries(skills).map(([category, items]) => (
                            <div key={category} className='bg-surface-card border border-line rounded-xl p-6'>
                                <h3 className='text-link font-semibold font-mono text-sm uppercase tracking-widest mb-4'>
                                    {category}
                                </h3>
                                <ul className='flex flex-col gap-2'>
                                    {items.map((skill) => (
                                        <li key={skill} className='text-ink-heading text-sm flex items-center gap-2'>
                                            <Bullet />
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            </div> 
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;
