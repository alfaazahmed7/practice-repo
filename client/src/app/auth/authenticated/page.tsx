import { LogoutButton } from '@/components/auth/logout-button';
import BacktohomeBtn from '@/components/ui/backtohome-btn';
import { getMe } from '@/services/auth.server.services';

const AuthenticatedPage = async () => {
    const authenticatedUser = await getMe();

    return (
        <main className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-950 px-6 py-12 sm:px-10 lg:px-16">
            <div className="mx-auto max-w-md">
                <div className="text-center mb-8">
                    <h1 className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                        Welcome
                    </h1>
                    <p className="mt-2 text-sm text-purple-100/70">
                        Great to have you on board!
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-8 backdrop-blur-md shadow-xl text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-fuchsia-400 via-purple-500 to-indigo-500 mb-4 mx-auto">
                        <span className="text-white text-xl font-semibold">
                            {authenticatedUser.user.name.charAt(0).toUpperCase()}
                        </span>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">
                        {authenticatedUser.user.name}
                    </h2>
                    <p className="text-purple-100/70 mb-6">
                        {authenticatedUser.user.email}
                    </p>
                    <p className="text-sm text-purple-100/60 mb-8 leading-relaxed">
                        Thank you for creating an account and becoming part of our
                        application. We're thrilled to have you!
                    </p>
                    <LogoutButton />
                </div>
            </div>

            <div className='mt-10'>
                <BacktohomeBtn />
            </div>
        </main>
    );
};

export default AuthenticatedPage;