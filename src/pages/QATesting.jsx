import ShimmerTags from '../components/ShimmerTags';
import e2eDemo from '../assets/videos/e2e-test-demo.mp4'
import usePageMeta from '../hooks/usePageMeta';
import Bullet from '../components/Bullet';

const tools = [
    'Playwright', 'Manual Testing', 'Bug Reporting',
    'Regression Testing', 'Cross-browser Testing', 'Postman',
];

const QATesting = () => {
    usePageMeta({
        title: 'QA & Testing',
        description: 'How Michael Kaffel approaches quality: Playwright end-to-end suites, manual release testing, cross-browser checks and bug reports with full repro steps.',
    });

    return (
        <div className='min-h-screen'>
            <div className='max-w-5xl mx-auto px-6 py-20'>
                <h1 className='text-4xl font-bold text-ink-heading mb-4'>QA & Testing</h1>
                <p className='text-ink-body mb-16 max-w-xl leading-relaxed'>
                    I approach quality as a discipline, not an afterthought. Whether writing
                    automated test suites or validating releases manually, I care about
                    catching issues before users do.
                </p>

                {/* Playwright Suite */}
                <section className='mb-16'>
                    <p className='text-accent font-mono text-xs uppercase tracking-widest mb-4'>
                        Automated Testing
                    </p>
                    <div className='bg-surface-card border border-line rounded-2xl p-8 flex flex-col gap-6'>
                        <div>
                            <h2 className='text-2xl font-bold text-ink-heading mb-2'>
                                Playwright E2E Suite — Where Was That
                            </h2>
                            <p className='text-ink-body leading-relaxed'>
                                A full end-to-end test suite covering the complete user journey
                                of Where Was That. Written in Playwright with a shared browser
                                context across hooks for realistic session simulation.
                            </p>
                        </div>

                        {/* Video Demo */}
                        <div>
                            <h3 className='text-link font-semibold text-sm uppercase tracking-widest font-mono mb-4'>
                                Test Suite in Action
                            </h3>
                            <video
                                src={e2eDemo}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className='w-full rounded-xl border border-line'
                            />
                        </div>

                        {/* Coverage */}
                        <div>
                            <h3 className='text-link font-semibold text-sm uppercase tracking-widest font-mono mb-4'>
                                Coverage
                            </h3>
                            <ul className='flex flex-col gap-2'>
                                {[
                                    'User registration and login (local auth)',
                                    'Google OAuth flow',
                                    'Place creation with image upload',
                                    'Place deletion with GCS cleanup verification',
                                    'Account deletion and session teardown',
                                    'Edge cases: duplicate registration, invalid login',
                                ].map((item) => (
                                    <li key={item} className='text-ink-heading text-sm flex items-start gap-2'>
                                        <Bullet />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Code snippet */}
                        <div>
                            <h3 className='text-link font-semibold text-sm uppercase tracking-widest font-mono mb-4'>
                                Sample — Auth Flow
                            </h3>
                            <pre className='bg-surface-alt border border-line-subtle rounded-xl p-6 text-sm text-ink-heading font-mono overflow-x-auto leading-relaxed'>
                                {`test('should register a new user', async ({ page }) => {
  await page.goto('/');
  await openNav(page);
  await page.getByRole('link', { name: 'Register' }).click();

  await page.getByLabel('Username').fill(testUser.username);
  await page.getByLabel('Email').fill(testUser.email);
  await page.getByLabel('Password').fill(testUser.password);
  await page.getByRole('button', { name: 'Register' }).click();

  await expect(page.getByText('Registration successful')).toBeVisible();
});`}
                            </pre>
                        </div>

                        <div className='flex gap-4'>
                            <a
                                href='https://github.com/michaelkaffel/where-was-that-fullstack/tree/main/e2e'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='border border-link hover:border-link-hover text-link hover:text-link-hover font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200 text-sm'
                            >
                                View on GitHub →
                            </a>

                        </div>
                    </div>
                </section>

                {/* Manual QA */}
                <section className='mb-16'>
                    <p className='text-link font-mono text-xs uppercase tracking-widest mb-4'>
                        Manual QA Experience
                    </p>
                    <div className='bg-surface-card border border-line rounded-2xl p-8 flex flex-col gap-4'>
                        <h2 className='text-2xl font-bold text-ink-heading'>Nutritious Movement</h2>
                        <p className='text-ink-body leading-relaxed'>
                            Part of a small web team responsible for QA across both a WordPress
                            platform and a subsequent custom-built site — through a full platform
                            migration serving a global audience.
                        </p>
                        <ul className='flex flex-col gap-2'>
                            {[
                                'Pre- and post-release test cycles across browsers and devices',
                                'Bug documentation with full reproduction steps and environment details',
                                'Regression verification after developer fixes',
                                'Cross-browser validation (Chrome, Firefox, Safari)',
                                'Coordinated testing during full platform migration',
                            ].map((item) => (
                                <li key={item} className='text-ink-heading text-sm flex items-start gap-2'>
                                    <Bullet />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Tools */}
                <section>
                    <p className='text-link font-mono text-xs uppercase tracking-widest mb-6'>
                        Tools & Methodologies
                    </p>
                    <div className='flex flex-wrap gap-3'>
                        <ShimmerTags items={tools} />
                    </div>
                </section>
            </div>
        </div>
    );
};

export default QATesting;
