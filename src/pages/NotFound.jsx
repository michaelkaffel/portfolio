import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

const NotFound = () => {
    usePageMeta({ title: 'Page Not Found', noindex: true });

    return (
        <div className='min-h-screen'>
            <div className='max-w-5xl mx-auto px-6 py-20'>
                <section className='mb-16'>
                    <p className='text-link font-mono text-xs uppercase tracking-widest mb-4'>404</p>
                    <h1 className='text-3xl font-bold text-ink-heading mb-4'>Page Not Found</h1>
                    <p className='text-ink-body max-w-xl leading-relaxed mb-8'>
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                    <Link
                        to='/'
                        className='inline-block border border-link text-link px-6 py-3 rounded-lg hover:bg-link hover:text-white transition-colors'
                    >
                        Back to Home
                    </Link>
                </section>
            </div>
        </div>
    );
};

export default NotFound;
