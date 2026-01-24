import React from 'react';
import { IonContent, IonPage, IonFab, IonFabButton, IonFabList, IonIcon } from '@ionic/react';
import { add, ellipsisVertical, cloudUpload } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { DashboardHeader } from '../features/dashboard/DashboardHeader';
import { SearchInput } from '../features/dashboard/SearchInput';
import { DailyStreak } from '../features/dashboard/DailyStreak';
import { CategoryRail } from '../features/dashboard/CategoryRail';
import { LearningFeed } from '../features/dashboard/LearningFeed';
import { MochiMascot } from '../components/MochiMascot';

const Home: React.FC = () => {
    const history = useHistory();
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
    const [touchStart, setTouchStart] = React.useState<number | null>(null);
    const [touchEnd, setTouchEnd] = React.useState<number | null>(null);

    // Minimum swipe distance
    const minSwipeDistance = 50;

    const onTouchStart = (e: React.TouchEvent) => {
        setTouchEnd(null); // Reset
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isRightSwipe) {
            setIsSidebarOpen(true);
        }
        if (isLeftSwipe) {
            setIsSidebarOpen(false);
        }
    };

    return (
        <IonPage>
            <div
                className="flex h-screen overflow-hidden bg-neo-yellow relative"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                {/* Backdrop Overlay for closing sidebar */}
                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 z-40 bg-black/10 backdrop-blur-[2px] transition-opacity duration-300"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}

                {/* Trigger Area / Side Tab */}
                <div
                    className={`fixed top-6 left-0 z-40 transition-all duration-300 ${isSidebarOpen ? '-translate-x-full opacity-0' : 'translate-x-0 opacity-100'}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsSidebarOpen(true);
                    }}
                    onMouseEnter={() => setIsSidebarOpen(true)}
                >
                    <div className="bg-neo-blue h-12 pl-3 pr-2 border-y-2 border-r-2 border-black rounded-r-xl flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:w-14 hover:pl-5 transition-all cursor-pointer group">
                        <IonIcon icon={ellipsisVertical} className="text-xl text-black group-hover:scale-110 transition-transform" />
                    </div>
                </div>

                {/* Sliding Sidebar */}
                <div
                    className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
                >
                    <Sidebar />
                </div>

                {/* Scrollable Main Content */}
                <div className="flex-1 h-full relative flex flex-col min-w-0 w-full pl-0 transition-all duration-300">
                    <IonContent fullscreen className="bg-neo-yellow">
                        {/* Header Section */}
                        <DashboardHeader />

                        {/* Search */}
                        <SearchInput />

                        <div className="px-4 mt-6 mb-6">
                            <DailyStreak />
                        </div>

                        <CategoryRail />

                        <div className="mt-4">
                            <div className="flex items-center justify-between px-4 pb-4">
                                <h3 className="text-black text-2xl font-black tracking-tight uppercase">Daily Learning</h3>
                                <button className="bg-black text-white text-xs font-bold px-3 py-1 border-2 border-black hover:bg-white hover:text-black transition-colors uppercase">
                                    Refresh
                                </button>
                            </div>
                            <LearningFeed />
                        </div>
                    </IonContent>

                    {/* Floating Action Button */}
                    <IonFab slot="fixed" vertical="bottom" horizontal="end" className="mb-6 mr-4">
                        <IonFabButton
                            className="custom-fab"
                            style={{
                                '--background': 'var(--neo-lime)',
                                '--color': 'black',
                                '--border-radius': '12px',
                                '--box-shadow': 'none',
                                border: '4px solid black',
                                boxShadow: '4px 4px 0px 0px black',
                                width: '64px',
                                height: '64px'
                            }}
                        >
                            <IonIcon icon={add} style={{ fontSize: '32px' }} />
                        </IonFabButton>
                        <IonFabList side="top">
                            <IonFabButton
                                onClick={() => history.push('/import-notes')}
                                data-desc="Import"
                                style={{
                                    '--background': 'var(--neo-blue)',
                                    '--color': 'white',
                                    '--border-radius': '12px',
                                    '--box-shadow': 'none',
                                    border: '3px solid black',
                                    boxShadow: '3px 3px 0px 0px black',
                                    marginBottom: '16px'
                                }}
                            >
                                <IonIcon icon={cloudUpload} />
                            </IonFabButton>
                        </IonFabList>
                    </IonFab>

                    {/* Mascot */}
                    <MochiMascot />
                </div>
            </div>
        </IonPage>
    );
};

export default Home;
