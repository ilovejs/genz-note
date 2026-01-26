import React from 'react';
import { IonPage, IonContent } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { NeoCard } from '../components/NeoCard';

const Library: React.FC = () => {
  const history = useHistory();
  return (
    <IonPage className="bg-electric-blue">
      <IonContent>
        <div className="flex items-center p-6 pt-12 pb-4 justify-between">
          <button onClick={() => history.push('/home')} className="size-12 items-center justify-center bg-white border-4 border-black shadow-hard cursor-pointer flex">
            <span className="material-symbols-outlined !text-4xl">arrow_back</span>
          </button>
          <h1 className="text-3xl font-extrabold uppercase tracking-tighter text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            Library
          </h1>
          <button className="size-12 items-center justify-center bg-white border-4 border-black shadow-hard cursor-pointer flex">
            <span className="material-symbols-outlined !text-3xl">search</span>
          </button>
        </div>

        <div className="flex px-4 py-4 gap-0">
          <button className="flex-1 h-16 border-4 border-black bg-neo-pink flex items-center justify-center shadow-hard-lg z-10">
            <span className="text-xl font-extrabold uppercase">Categories</span>
          </button>
          <button className="flex-1 h-16 border-4 border-black border-l-0 bg-electric-yellow flex items-center justify-center shadow-hard-lg">
            <span className="text-xl font-extrabold uppercase">Tags</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-32 space-y-6">
          <div className="space-y-4">
            <NeoCard color="lime" className="p-5 flex items-center gap-5">
              <div className="shrink-0 flex items-center justify-center">
                <span className="material-symbols-outlined !text-5xl text-black">folder</span>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-black uppercase leading-none">Research</h2>
                <p className="text-lg font-bold bg-black text-white inline-block px-2 mt-1">12 NOTES</p>
              </div>
              <div className="flex flex-col gap-2">
                <button className="size-10 bg-white border-3 border-black flex items-center justify-center">
                  <span className="material-symbols-outlined !text-xl">edit</span>
                </button>
              </div>
            </NeoCard>

            <NeoCard color="orange" className="p-5 flex items-center gap-5">
              <div className="shrink-0 flex items-center justify-center">
                <span className="material-symbols-outlined !text-5xl text-black">edit_square</span>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-black uppercase leading-none">Drafts</h2>
                <p className="text-lg font-bold bg-black text-white inline-block px-2 mt-1">8 NOTES</p>
              </div>
              <div className="flex flex-col gap-2">
                <button className="size-10 bg-white border-3 border-black flex items-center justify-center">
                  <span className="material-symbols-outlined !text-xl">edit</span>
                </button>
              </div>
            </NeoCard>

            <NeoCard color="yellow" className="p-5 flex items-center gap-5">
              <div className="shrink-0 flex items-center justify-center">
                <span className="material-symbols-outlined !text-5xl text-black">bolt</span>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-black uppercase leading-none">Insights</h2>
                <p className="text-lg font-bold bg-black text-white inline-block px-2 mt-1">24 NOTES</p>
              </div>
              <div className="flex flex-col gap-2">
                <button className="size-10 bg-white border-3 border-black flex items-center justify-center">
                  <span className="material-symbols-outlined !text-xl">edit</span>
                </button>
              </div>
            </NeoCard>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-black uppercase text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">Most Used Tags</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="bg-electric-purple border-4 border-black shadow-hard px-4 py-2 flex items-center gap-2">
                <span className="text-xl font-black">#AI-TIPS</span>
                <span className="bg-black text-white px-1 font-bold text-sm">15</span>
              </div>
              <div className="bg-bright-red border-4 border-black shadow-hard px-4 py-2 flex items-center gap-2">
                <span className="text-xl font-black text-white">#SUMMARIES</span>
                <span className="bg-white text-black px-1 font-bold text-sm">08</span>
              </div>
              <div className="bg-neo-lime border-4 border-black shadow-hard px-4 py-2 flex items-center gap-2">
                <span className="text-xl font-black">#CREATIVE</span>
                <span className="bg-black text-white px-1 font-bold text-sm">12</span>
              </div>
              <div className="bg-neo-pink border-4 border-black shadow-hard px-4 py-2 flex items-center gap-2">
                <span className="text-xl font-black">#GEMINI</span>
                <span className="bg-black text-white px-1 font-bold text-sm">21</span>
              </div>
            </div>
          </div>
        </div>

        <button className="absolute bottom-10 right-10 size-24 bg-pink border-4 border-black shadow-hard-lg flex items-center justify-center active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
          <span className="material-symbols-outlined !text-6xl text-black font-black">add</span>
        </button>

        <div className="h-10 w-full bg-black"></div>
      </IonContent>
    </IonPage>
  );
};

export default Library;
