import React from 'react';
import { IonPage, IonContent, useIonToast } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import {
    arrowBackOutline,
    shareOutline,
    copyOutline,
    caretDownOutline,
    playOutline,
    flaskOutline,
    schoolOutline,
    addOutline,
    rocketOutline
} from 'ionicons/icons';
import { IonIcon } from '@ionic/react';

const NoteDetails: React.FC = () => {
    const history = useHistory();
    const [presentToast] = useIonToast();

    // Data
    const summaryText = "Quantum computing leverages quantum mechanics like superposition and entanglement to perform calculations exponentially faster than classical computers.";

    const principles = [
        { title: "Superposition", icon: playOutline }, // Using play as placeholder for 'overlay' icon
        { title: "Entanglement", icon: playOutline },
        { title: "Qubits", icon: playOutline },
    ];

    const copyToClipboard = () => {
        navigator.clipboard.writeText(summaryText);
        presentToast({
            message: 'Summary copied to clipboard!',
            duration: 2000,
            position: 'bottom',
            color: 'dark'
        });
    };

    return (
        <IonPage>
            <IonContent fullscreen className="bg-nb-blue">
                <div className="min-h-screen bg-nb-blue text-black p-4 pb-8 max-w-md mx-auto font-sans">
                    {/* Header */}
                    <header className="mb-6">
                        <nav className="bg-nb-blue border-2 border-black shadow-hard flex justify-between items-center p-3 h-16">
                            <button
                                onClick={() => history.goBack()}
                                aria-label="Go Back"
                                className="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-white/20 transition-colors active:translate-x-[2px] active:translate-y-[2px] active:shadow-none bg-nb-blue"
                            >
                                <IonIcon icon={arrowBackOutline} className="w-6 h-6" />
                            </button>

                            <h1 className="text-lg font-bold uppercase tracking-wide">Note Details</h1>

                            <button
                                aria-label="Share"
                                className="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-white/20 transition-colors active:translate-x-[2px] active:translate-y-[2px] active:shadow-none bg-nb-blue"
                            >
                                <IonIcon icon={shareOutline} className="w-6 h-6" />
                            </button>
                        </nav>
                    </header>

                    {/* Main Content */}
                    <main>
                        {/* Tags */}
                        <div className="flex gap-3 mb-4">
                            <span className="inline-block bg-nb-purple px-4 py-1 border-2 border-black rounded-full text-xs font-bold shadow-hard uppercase tracking-tighter">
                                Productivity
                            </span>
                            <span className="inline-block bg-nb-light-blue px-4 py-1 border-2 border-black rounded-full text-xs font-bold shadow-hard uppercase tracking-tighter">
                                Research
                            </span>
                        </div>

                        {/* Title */}
                        <h2 className="text-4xl leading-tight mb-6 tracking-tight font-black">
                            Quantum<br />Computing<br />Fundamentals
                        </h2>

                        {/* AI Summary Card */}
                        <section className="mb-8">
                            <div className="bg-nb-green border-2 border-black shadow-hard p-5 transition-transform hover:-translate-y-1">
                                <div className="flex items-center gap-2 mb-4">
                                    <IonIcon icon={playOutline} className="w-6 h-6 transform rotate-90" /> {/* Placeholder for triangle */}
                                    <span className="font-bold text-lg">AI Summary</span>
                                </div>
                                <p className="font-semibold text-base leading-relaxed mb-6">
                                    {summaryText}
                                </p>
                                <button
                                    onClick={copyToClipboard}
                                    className="w-full bg-nb-orange border-2 border-black shadow-hard py-3 px-4 flex items-center justify-center gap-2 font-bold active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                                >
                                    <IonIcon icon={copyOutline} className="w-5 h-5" />
                                    Copy Summary
                                </button>
                            </div>
                        </section>

                        {/* Key Principles */}
                        <section className="mb-8">
                            <div className="flex items-center gap-2 mb-4">
                                <IonIcon icon={playOutline} className="w-6 h-6" /> {/* Placeholder */}
                                <h3 className="font-bold text-xl">Key Principles</h3>
                            </div>
                            <div className="space-y-3">
                                {principles.map((principle, index) => (
                                    <div
                                        key={index}
                                        className="bg-nb-pink border-2 border-black shadow-hard p-4 flex justify-between items-center cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                                    >
                                        <div className="flex items-center gap-3">
                                            <IonIcon icon={principle.icon} className="w-6 h-6" />
                                            <span className="font-bold text-lg">{principle.title}</span>
                                        </div>
                                        <IonIcon icon={caretDownOutline} className="w-6 h-6 border-b-2 border-black" />
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Applications Section */}
                        <section className="mb-10 relative">
                            <div className="flex items-center gap-2 mb-4">
                                <IonIcon icon={rocketOutline} className="w-6 h-6" />
                                <h3 className="font-bold text-xl">Applications</h3>
                            </div>

                            <div className="relative mb-8">
                                <div className="bg-nb-yellow border-2 border-black shadow-hard p-5 pb-8 relative z-10">
                                    <p className="font-semibold text-base leading-relaxed">
                                        Immediate impact expected in material science for drug discovery and financial risk assessment modeling.
                                    </p>
                                </div>

                                {/* Floating Tags Row */}
                                <div className="flex gap-3 absolute -bottom-5 left-0 w-full px-2 overflow-x-auto pb-2 z-20 no-scrollbar" style={{ scrollbarWidth: 'none' }}>
                                    <button className="w-10 h-10 flex-shrink-0 bg-nb-blue border-2 border-black shadow-hard rounded-full flex items-center justify-center active:scale-95 transition-transform">
                                        <IonIcon icon={addOutline} className="w-6 h-6 font-bold" />
                                    </button>

                                    <div className="bg-[#d8b4fe] border-2 border-black shadow-hard rounded-full px-3 py-2 flex items-center gap-2 flex-shrink-0">
                                        <IonIcon icon={schoolOutline} className="w-4 h-4" />
                                        <span className="text-xs font-bold">#learning</span>
                                    </div>

                                    <div className="bg-[#67e8f9] border-2 border-black shadow-hard rounded-full px-3 py-2 flex items-center gap-2 flex-shrink-0">
                                        <IonIcon icon={flaskOutline} className="w-4 h-4" />
                                        <span className="text-xs font-bold">#physics</span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Footer Action */}
                        <footer className="mt-12 pt-6 pb-6">
                            <button className="w-full bg-nb-blue border-2 border-black shadow-hard py-4 px-4 font-bold text-lg hover:brightness-110 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all text-center">
                                Re-generate with Gemini
                            </button>
                        </footer>
                    </main>
                </div>
            </IonContent>
        </IonPage>
    );
};

export default NoteDetails;

