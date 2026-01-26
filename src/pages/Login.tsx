import React from 'react';
import { IonContent, IonPage } from '@ionic/react';

const Login: React.FC = () => {
    return (
        <IonPage>
            <IonContent fullscreen className="bg-off-white">
                <div className="bg-off-white min-h-screen flex flex-col text-black antialiased font-grotesk">
                    {/* Header */}
                    <div className="flex items-center p-6 justify-between relative z-10">
                        <button className="w-12 h-12 border-3 border-black shadow-brutal bg-white flex items-center justify-center active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all">
                            <span className="material-symbols-outlined font-black">arrow_back</span>
                        </button>
                        <div className="w-12"></div>
                    </div>

                    {/* Main Content */}
                    <main className="flex-1 flex flex-col items-center px-6 max-w-[480px] mx-auto w-full pb-10">
                        <div className="py-8">
                            <div className="relative w-24 h-24 flex items-center justify-center">
                                <div className="absolute inset-0 bg-vibrant-yellow border-3 border-black" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }}></div>
                                <span className="material-symbols-outlined relative z-10 text-4xl font-black select-none">bolt</span>
                            </div>
                        </div>

                        <div className="text-center mb-10">
                            <h1 className="font-brutal text-4xl uppercase leading-none tracking-tight text-black mb-2">
                                vibe check: let’s take notes
                            </h1>
                            <p className="font-grotesk font-bold text-lg lowercase tracking-tight">
                                your digital brain but with aesthetic
                            </p>
                        </div>

                        <div className="w-full space-y-6">
                            <div className="flex flex-col w-full">
                                <label className="font-brutal text-sm mb-2 uppercase tracking-tight">YOUR EMAIL BESTIE</label>
                                <input
                                    className="w-full h-16 px-4 bg-white border-3 border-black shadow-brutal text-lg font-bold placeholder:text-gray-400 focus:outline-none focus:ring-0"
                                    placeholder="you@vibe.com"
                                    type="email"
                                />
                            </div>

                            <div className="flex flex-col w-full">
                                <label className="font-brutal text-sm mb-2 uppercase tracking-tight">TOP SECRET PASS</label>
                                <div className="relative">
                                    <input
                                        className="w-full h-16 px-4 bg-white border-3 border-black shadow-brutal text-lg font-bold placeholder:text-gray-400 focus:outline-none focus:ring-0"
                                        placeholder="••••••••"
                                        type="password"
                                    />
                                </div>
                            </div>

                            <button className="w-full h-20 border-3 border-black shadow-brutal bg-hot-pink flex items-center justify-center mt-4 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all">
                                <span className="text-white font-brutal text-3xl tracking-tighter">LFG 🚀</span>
                            </button>
                        </div>

                        <div className="flex items-center w-full my-10">
                            <div className="flex-1 h-1 bg-black"></div>
                            <p className="font-brutal text-xs uppercase px-4 whitespace-nowrap">pull up with</p>
                            <div className="flex-1 h-1 bg-black"></div>
                        </div>

                        <div className="w-full flex gap-4">
                            <button className="flex-1 h-16 border-3 border-black shadow-brutal bg-vibrant-yellow flex items-center justify-center active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all">
                                <img alt="Google" className="w-8 h-8" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvNuC2MRDtRW0fjnqDY-yNfA0DdS2yX1Ff9lq6LA70oR2bhRhJGpS__WmLvj57ZHCHNRywxZ5Q1qkHnYRAATpKVWL14g0LTjpIGzV2s6cs8lugDKJw0pG6JrGnbbYeTnz7Jkrtk9ocdDHRX1LlpX_Zw8Gpxe9cFpDfKr1JnYS07tWLQpidLVKWwISUTjxhu_Y1WaDp5DrUlvVeMPajA-hOkrgMTEMrMRMJ31Xj6x0yxyEmiVMz92n5cikCTEFouSac1Zxc27YYYwc" />
                            </button>
                            <button className="flex-1 h-16 border-3 border-black shadow-brutal bg-electric-blue flex items-center justify-center active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all">
                                <span className="material-symbols-outlined text-3xl text-white font-bold">ios</span>
                            </button>
                        </div>

                        <div className="mt-12 w-full text-center">
                            <p className="font-bold text-sm lowercase">
                                new creator?
                                <button className="underline decoration-4 decoration-hot-pink hover:bg-hot-pink hover:text-white transition-colors px-1 ml-1">start your journey</button>
                            </p>
                        </div>
                    </main>

                    <div className="h-8 w-full flex justify-center items-end pb-2">
                        <div className="w-32 h-1 bg-black rounded-full"></div>
                    </div>
                </div>
            </IonContent>
        </IonPage>
    );
};

export default Login;
