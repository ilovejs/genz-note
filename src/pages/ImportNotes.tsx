import React from 'react';
import { IonContent, IonPage, IonFooter } from '@ionic/react';
import { useHistory } from 'react-router-dom';

const ImportNotes: React.FC = () => {
    const history = useHistory();

    return (
        <IonPage>
            <IonContent className="bg-electric-yellow" fullscreen>
                {/* We need a wrapper div to apply the background color because IonContent's shadow host can be tricky */}
                <div className="min-h-screen flex flex-col antialiased bg-electric-yellow font-display text-black">
                    <header className="p-6 pt-12">
                        <div className="flex items-center gap-2 mb-4">
                            <button 
                                onClick={() => history.goBack()}
                                className="w-10 h-10 border-3 border-black bg-white flex items-center justify-center shadow-import-hard-sm active:translate-x-1 active:translate-y-1 active:shadow-none transition-transform"
                            >
                                <span className="material-symbols-outlined font-black text-xl">arrow_back</span>
                            </button>
                            <span className="font-black text-sm uppercase tracking-tighter">iOS Share Extension</span>
                        </div>
                        <h1 className="text-6xl font-black leading-none tracking-tighter uppercase break-words">
                            IMPORT <br />TO BRAIN
                        </h1>
                    </header>

                    <main className="flex-1 px-6 pb-40">
                        <div className="mb-10">
                            <div className="border-3 border-black bg-white shadow-import-hard-md p-4 min-h-[160px] relative overflow-hidden">
                                <div className="flex items-center gap-2 mb-3 border-b-3 border-black pb-2">
                                    <span className="material-symbols-outlined text-electric-blue">description</span>
                                    <span className="font-extrabold uppercase text-xs italic">Shared Content Preview</span>
                                </div>
                                <p className="text-lg font-bold leading-tight">
                                    "The future of synthetic consciousness isn't about simulating human neurons, but about mapping the semantic relationships of..."
                                </p>
                                <div className="absolute bottom-0 right-0 p-2 bg-black text-white text-[10px] font-bold">GEMINI_EXPORT.MD</div>
                            </div>
                        </div>

                        <div className="mb-8">
                            <h2 className="text-3xl font-black uppercase mb-4 italic">CATEGORIZE</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <button className="border-3 border-black font-extrabold uppercase transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none bg-hot-pink py-4 px-2 text-white shadow-import-hard-sm text-center">
                                    Research
                                </button>
                                <button className="border-3 border-black font-extrabold uppercase transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none bg-lime-green py-4 px-2 shadow-import-hard-sm text-center">
                                    Ideas
                                </button>
                                <button className="border-3 border-black font-extrabold uppercase transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none bg-bright-orange py-4 px-2 shadow-import-hard-sm text-center">
                                    Archive
                                </button>
                                <button className="border-3 border-black font-extrabold uppercase transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none bg-white py-4 px-2 shadow-import-hard-sm flex items-center justify-center">
                                    <span className="material-symbols-outlined font-black">add</span>
                                </button>
                            </div>
                        </div>

                        <div className="mb-8">
                            <h2 className="text-xl font-black uppercase mb-3">TAGS</h2>
                            <div className="flex flex-wrap gap-2">
                                <span className="border-3 border-black font-extrabold uppercase bg-white px-3 py-1 text-xs shadow-import-hard-sm">#AI</span>
                                <span className="border-3 border-black font-extrabold uppercase bg-white px-3 py-1 text-xs shadow-import-hard-sm">#NEURAL</span>
                                <span className="border-3 border-black font-extrabold uppercase bg-white px-3 py-1 text-xs shadow-import-hard-sm">#TECH</span>
                                <span className="border-3 border-black font-extrabold uppercase bg-white px-3 py-1 text-xs shadow-import-hard-sm">#FUTURE</span>
                            </div>
                        </div>

                        <div className="border-3 border-black bg-white p-4 shadow-import-hard-sm flex items-center justify-between">
                            <div>
                                <p className="font-black text-lg uppercase leading-none">Auto-Structure</p>
                                <p className="font-bold text-xs uppercase opacity-60">Enforce logic with AI</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-14 h-8 bg-black border-2 border-black peer-focus:outline-none rounded-none peer peer-checked:bg-lime-green transition-colors"></div>
                                <div className="absolute left-1 top-1 bg-white border-2 border-black w-6 h-6 transition-all peer-checked:translate-x-6"></div>
                            </label>
                        </div>
                    </main>

                    {/* Fixed vertical text */}
                    <div className="fixed top-20 right-[-10px] transform rotate-90 origin-right pointer-events-none z-10">
                        <div className="bg-black text-white px-4 py-1 font-black text-xs uppercase border-l-3 border-b-3 border-black">
                            READY TO SCAN...
                        </div>
                    </div>
                </div>
            </IonContent>
            
            <IonFooter className="ion-no-border">
                <div className="p-6 bg-electric-yellow/90 backdrop-blur-sm">
                    <button className="border-3 border-black font-extrabold uppercase transition-transform active:translate-x-2 active:translate-y-2 active:shadow-none bg-electric-blue w-full h-20 text-white text-3xl shadow-import-hard-lg">
                        SAVE & SYNC
                    </button>
                </div>
            </IonFooter>
        </IonPage>
    );
};

export default ImportNotes;
