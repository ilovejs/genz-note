import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonIcon, IonButtons, IonButton } from '@ionic/react';
import { arrowBack, close, sparkles, cloudOutline, cloudUploadOutline, colorPaletteOutline, volumeHighOutline, chevronForward, happyOutline } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';

const Settings: React.FC = () => {
    const history = useHistory();

    return (
        <IonPage>
            {/* Custom Header */}
            <IonHeader className="ion-no-border">
                <div className="px-4 pt-4 pb-2 flex items-center justify-between border-b-0" style={{ backgroundColor: '#FDFCF0' }}>
                    <button
                        onClick={() => history.goBack()}
                        className="w-10 h-10 rounded-full border-3 border-black flex items-center justify-center shadow-hard-sm active:translate-y-1 active:shadow-none transition-all"
                        style={{ backgroundColor: '#FFD700' }}
                    >
                        <IonIcon icon={arrowBack} className="text-xl text-black" />
                    </button>

                    <h1 className="text-2xl font-bold font-display tracking-wide text-black">Settings</h1>

                    <button
                        onClick={() => history.goBack()}
                        className="w-10 h-10 flex items-center justify-center"
                    >
                        <IonIcon icon={close} className="text-3xl text-black" />
                    </button>
                </div>
            </IonHeader>

            <IonContent fullscreen style={{ '--background': '#FDFCF0' }}>
                <div className="min-h-full p-5 overflow-y-auto" style={{ backgroundColor: '#FDFCF0' }}>

                    {/* Profile Card */}
                    <div className="border-3 border-black rounded-xl p-4 flex items-center gap-4 shadow-hard mb-8 relative overflow-hidden" style={{ backgroundColor: '#58A6FF' }}>
                        <div className="w-16 h-16 bg-white border-3 border-black rounded-full flex items-center justify-center shrink-0">
                            <IonIcon icon={happyOutline} className="text-3xl text-black" />
                        </div>
                        <div className="flex flex-col">
                            <h2 className="text-xl font-black font-display text-black leading-none">Alex's Nook</h2>
                            <p className="text-sm font-bold text-black/70 mt-1">Chief Note-Taker</p>
                        </div>
                    </div>

                    {/* Magic Deck Section */}
                    <div className="mb-6">
                        <h3 className="text-xs font-black tracking-widest text-black mb-3 ml-1">MAGIC DECK</h3>
                        <div className="space-y-3">
                            {/* Account */}
                            <button className="w-full bg-retro-pink border-3 border-black rounded-xl p-4 flex items-center justify-between shadow-hard active:translate-y-1 active:shadow-none transition-all group">
                                <div className="flex items-center gap-3">
                                    <IonIcon icon={happyOutline} className="text-xl text-black" />
                                    <span className="font-bold font-display text-lg text-black">Account</span>
                                </div>
                                <IonIcon icon={chevronForward} className="text-xl text-black group-hover:translate-x-1 transition-transform" />
                            </button>

                            {/* AI Magic */}
                            <button className="w-full bg-retro-blue border-3 border-black rounded-xl p-4 flex items-center justify-between shadow-hard active:translate-y-1 active:shadow-none transition-all group">
                                <div className="flex items-center gap-3">
                                    <IonIcon icon={sparkles} className="text-xl text-black" />
                                    <span className="font-bold font-display text-lg text-black">AI Magic</span>
                                </div>
                                <IonIcon icon={chevronForward} className="text-xl text-black group-hover:translate-x-1 transition-transform" />
                            </button>

                            {/* Sync */}
                            <button className="w-full bg-retro-green border-3 border-black rounded-xl p-4 flex items-center justify-between shadow-hard active:translate-y-1 active:shadow-none transition-all group">
                                <div className="flex items-center gap-3">
                                    <IonIcon icon={cloudUploadOutline} className="text-xl text-black" />
                                    <span className="font-bold font-display text-lg text-black">Sync & Backup</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="px-2 py-0.5 border-2 border-black rounded-full text-xs font-bold text-white shadow-sm" style={{ backgroundColor: '#4CAF50' }}>
                                        ON
                                    </div>
                                    <IonIcon icon={chevronForward} className="text-xl text-black group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* VIBES Section */}
                    <div className="mb-8">
                        <h3 className="text-xs font-black tracking-widest text-black mb-3 ml-1">VIBES</h3>
                        <div className="space-y-3">
                            {/* Colors */}
                            <button className="w-full border-3 border-black rounded-xl p-4 flex items-center justify-between shadow-hard active:translate-y-1 active:shadow-none transition-all group" style={{ backgroundColor: '#FFD700' }}>
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-blue-400 border-2 border-black"></div>
                                    <span className="font-bold font-display text-lg text-black">Colors</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="px-2 py-0.5 border-2 border-black rounded-full text-xs font-bold text-white shadow-sm animate-pulse" style={{ backgroundColor: '#FF66B3' }}>
                                        NEW
                                    </div>
                                    <IonIcon icon={chevronForward} className="text-xl text-black group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>
                            {/* Sounds */}
                            <button className="w-full bg-white border-3 border-black rounded-xl p-4 flex items-center justify-between shadow-hard active:translate-y-1 active:shadow-none transition-all group">
                                <div className="flex items-center gap-3">
                                    <IonIcon icon={volumeHighOutline} className="text-xl text-black" />
                                    <span className="font-bold font-display text-lg text-black">Sounds</span>
                                </div>
                                <IonIcon icon={chevronForward} className="text-xl text-black group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>

                    {/* Log Out */}
                    <button className="w-full border-3 border-black rounded-xl p-4 flex items-center justify-center gap-2 shadow-hard active:translate-y-1 active:shadow-none transition-all mb-8" style={{ backgroundColor: '#FF4D4D' }}>
                        <span className="text-2xl">👏</span>
                        <span className="font-black font-display text-lg text-white tracking-wide">LOG OUT</span>
                    </button>

                    {/* Footer */}
                    <div className="text-center pb-8 opacity-50 flex items-center justify-center gap-2 text-black">
                        <IonIcon icon={sparkles} className="text-xs" />
                        <span className="text-xs font-bold font-mono">Quest Version 2.4.1</span>
                        <IonIcon icon={sparkles} className="text-xs" />
                    </div>

                </div>
            </IonContent>
        </IonPage>
    );
};

export default Settings;
