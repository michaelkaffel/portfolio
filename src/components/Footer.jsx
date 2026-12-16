import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md'
import Logo from '../assets/images/mk-logo.5780042f-secondary.svg'

const Footer = () => {
    return (
        <footer className='bg-surface-page border-t border-line px-6 py-8'>
            {/* three equal columns keep the middle column centered on the page */}
            <div className='max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 items-center gap-4'>
                {/* Left: logo + social icons */}
                <div className='flex items-center justify-center sm:justify-start gap-6'>
                    <img src={Logo} alt="MK logo" className="h-7 w-7" />
                    <a
                        href='https://github.com/michaelkaffel'
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-ink-body hover:text-link transition-colors duration-200'
                        aria-label='GitHub'
                    >
                        <FaGithub size={20} />
                    </a>
                    <a
                        href='https://www.linkedin.com/in/michaelkaffel/'
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-ink-body hover:text-link transition-colors duration-200'
                        aria-label='LinkedIn'
                    >
                        <FaLinkedin size={20} />
                    </a>
                    <a
                        href='mailto:michaeldkaffel@gmail.com'
                        className='text-ink-body hover:text-link transition-colors duration-200'
                        aria-label='Email'
                    >
                        <MdEmail size={22} />
                    </a>
                </div>

                {/* Center: freelance link, copyright under it */}
                <div className='flex flex-col items-center gap-1 text-center'>
                    <a href="https://downbyriverdev.com" target="_blank" rel="noopener">
                        <p className='text-ink-muted text-sm font-mono hover:text-link transition-colors duration-200'>Freelance @ downbyriverdev.com</p>
                    </a>
                    <p className='text-ink-muted text-sm font-mono'>
                        © {new Date().getFullYear()} Michael Kaffel
                    </p>
                </div>

                {/* Right: opens PrivacyModal, which watches for #privacy */}
                <div className='flex justify-center sm:justify-end'>
                    <Link
                        to={{ hash: '#privacy' }}
                        className='text-ink-muted text-sm font-mono underline hover:text-link transition-colors duration-200'
                    >
                        Privacy &amp; Accessibility
                    </Link>
                </div>
            </div>
        </footer>
    )
};

export default Footer;