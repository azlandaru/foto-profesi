
import React, { useState, useCallback, useEffect } from 'react';
import { PROFESSIONS } from './constants';
import { Profession, AppState, GeneratedImage, AspectRatio, ShotType, Resolution, Quality, Profile } from './types';
import { ImageUploader } from './components/ImageUploader';
import { ProfessionCard } from './components/ProfessionCard';
import { ResultModal } from './components/ResultModal';
import { generateProfessionImage } from './services/geminiService';
import { Sparkles, AlertCircle, Wand2, Trash2, Settings2, Maximize2, User, MonitorPlay, Edit3, Trophy, Image as ImageIcon, Save, UploadCloud, X } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [selectedResult, setSelectedResult] = useState<GeneratedImage | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingProfessionId, setLoadingProfessionId] = useState<string | null>(null);
  const [customProfession, setCustomProfession] = useState<string>("");
  
  // Configuration State
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [shotType, setShotType] = useState<ShotType>('Half Body');
  const [resolution, setResolution] = useState<Resolution>('8K');
  const [quality, setQuality] = useState<Quality>('High');

  // Profiles State
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeProfileId, setActiveProfileId] = useState<string>('');

  // Load profiles from local storage on mount
  useEffect(() => {
    const savedProfiles = localStorage.getItem('proforma_profiles');
    if (savedProfiles) {
      setProfiles(JSON.parse(savedProfiles));
    }
  }, []);

  const handleSaveProfile = () => {
    const name = window.prompt("Enter a name for this profile:");
    if (!name) return;

    const newProfile: Profile = {
      id: Date.now().toString(),
      name,
      settings: { aspectRatio, shotType, resolution, quality }
    };

    const updatedProfiles = [...profiles, newProfile];
    setProfiles(updatedProfiles);
    setActiveProfileId(newProfile.id);
    localStorage.setItem('proforma_profiles', JSON.stringify(updatedProfiles));
  };

  const handleLoadProfile = (profileId: string) => {
    const profile = profiles.find(p => p.id === profileId);
    if (profile) {
      setAspectRatio(profile.settings.aspectRatio);
      setShotType(profile.settings.shotType);
      setResolution(profile.settings.resolution);
      setQuality(profile.settings.quality);
      setActiveProfileId(profile.id);
    } else {
       setActiveProfileId('');
    }
  };

  const handleDeleteProfile = (profileId: string) => {
    if (window.confirm("Are you sure you want to delete this profile?")) {
      const updatedProfiles = profiles.filter(p => p.id !== profileId);
      setProfiles(updatedProfiles);
      localStorage.setItem('proforma_profiles', JSON.stringify(updatedProfiles));
      if (activeProfileId === profileId) setActiveProfileId('');
    }
  };

  const handleImageSelected = useCallback((base64: string) => {
    setSourceImage(base64);
    setAppState(AppState.SELECTING);
    setError(null);
  }, []);

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackgroundImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    setSourceImage(null);
    setBackgroundImage(null);
    setSelectedResult(null);
    setAppState(AppState.IDLE);
    setError(null);
    setCustomProfession("");
  };

  const handleGenerate = async (profession: Profession) => {
    if (!sourceImage) return;

    setLoadingProfessionId(profession.id);
    setAppState(AppState.GENERATING);
    setError(null);

    try {
      const generatedBase64 = await generateProfessionImage(
        sourceImage, 
        profession, 
        shotType, 
        aspectRatio, 
        resolution, 
        quality,
        backgroundImage
      );
      
      const result: GeneratedImage = {
        originalImage: sourceImage,
        generatedImage: generatedBase64,
        professionId: profession.title,
        timestamp: Date.now(),
      };

      setSelectedResult(result);
      setAppState(AppState.RESULT);
    } catch (err: any) {
      setError(err.message || "Failed to generate image. Please try again.");
      setAppState(AppState.SELECTING);
    } finally {
      setLoadingProfessionId(null);
    }
  };

  const handleCustomGenerate = () => {
    if (!customProfession.trim()) return;
    
    const customProf: Profession = {
      id: 'custom-' + Date.now(),
      title: customProfession,
      description: 'Custom generated profession',
      icon: '✨',
      promptSuffix: `wearing attire typical of a ${customProfession}, professional setting appropriate for a ${customProfession}, high quality details, detailed background, face clearly visible.`,
      color: 'from-fuchsia-500 to-pink-600'
    };

    handleGenerate(customProf);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-100 font-sans">
      {/* Header */}
      <header className="w-full py-6 px-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg shadow-purple-500/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">ProForma AI</h1>
              <p className="text-xs text-slate-400">Gemini 2.5 Flash Powered</p>
            </div>
          </div>
          <div className="hidden md:block text-sm text-slate-500 font-medium">
            Transform your world, one profession at a time.
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col items-center">
        
        {/* Hero / Intro */}
        <div className="text-center mb-12 space-y-4 max-w-2xl">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-white to-purple-200 pb-2">
            Find Your New Career
          </h2>
          <p className="text-lg text-slate-400">
            Upload a photo and see yourself in <span className="text-blue-400 font-bold">27+ professional careers</span>. Or create your own.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="w-full max-w-xl mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-200 animate-shake">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Main Interaction Area */}
        <div className="w-full flex flex-col items-center gap-12">
          
          {/* Upload Section */}
          {!sourceImage ? (
            <ImageUploader onImageSelected={handleImageSelected} />
          ) : (
            <div className="w-full flex flex-col items-center animate-fadeIn">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
                
                {/* Left Column: Source Image, BG & Config */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                  {/* Selected Image Preview */}
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
                    <div className="relative bg-slate-900 rounded-xl p-2 ring-1 ring-slate-700">
                      <img 
                        src={sourceImage} 
                        alt="Source" 
                        className="h-64 w-full object-cover rounded-lg shadow-2xl"
                      />
                      <button 
                        onClick={handleReset}
                        className="absolute -top-3 -right-3 p-2 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-transform hover:scale-110"
                        title="Remove Image"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Background Upload */}
                  <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        <ImageIcon size={16} className="text-blue-400" /> 
                        Background (Optional)
                      </label>
                      {backgroundImage && (
                        <button 
                          onClick={() => setBackgroundImage(null)}
                          className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
                        >
                          <X size={12} /> Remove
                        </button>
                      )}
                    </div>

                    {backgroundImage ? (
                      <div className="relative h-32 w-full rounded-lg overflow-hidden border border-slate-600">
                        <img src={backgroundImage} alt="Background" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
                      </div>
                    ) : (
                      <label className="cursor-pointer flex flex-col items-center justify-center h-32 rounded-lg border-2 border-dashed border-slate-600 hover:border-blue-500 hover:bg-slate-700/50 transition-all group">
                        <input type="file" accept="image/*" className="hidden" onChange={handleBackgroundUpload} />
                        <UploadCloud className="text-slate-500 group-hover:text-blue-400 mb-2" size={24} />
                        <span className="text-xs text-slate-400 group-hover:text-slate-300">Click to upload background</span>
                      </label>
                    )}
                  </div>

                  {/* Configuration Panel */}
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-6 backdrop-blur-sm">
                    <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                      <div className="flex items-center gap-2 text-blue-300 font-semibold">
                        <Settings2 size={18} />
                        <h3>Settings</h3>
                      </div>
                      <button 
                        onClick={handleSaveProfile}
                        className="text-xs bg-slate-700 hover:bg-blue-600 text-slate-300 hover:text-white px-2 py-1 rounded flex items-center gap-1 transition-colors"
                        title="Save current settings as profile"
                      >
                        <Save size={12} /> Save Profile
                      </button>
                    </div>

                    {/* Profile Selector */}
                    {profiles.length > 0 && (
                       <div className="space-y-2">
                          <label className="text-xs text-slate-500 uppercase font-bold tracking-wider">Saved Profiles</label>
                          <div className="flex gap-2">
                             <select 
                               value={activeProfileId}
                               onChange={(e) => handleLoadProfile(e.target.value)}
                               className="flex-1 bg-slate-900 border border-slate-600 text-slate-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                             >
                                <option value="">Custom / Default</option>
                                {profiles.map(p => (
                                   <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                             </select>
                             {activeProfileId && (
                                <button 
                                  onClick={() => handleDeleteProfile(activeProfileId)}
                                  className="p-2.5 bg-red-900/30 hover:bg-red-900/50 border border-red-900 text-red-400 rounded-lg transition-colors"
                                  title="Delete Profile"
                                >
                                   <Trash2 size={16} />
                                </button>
                             )}
                          </div>
                       </div>
                    )}

                    {/* Resolution */}
                    <div className="space-y-2">
                      <label className="text-sm text-slate-400 flex items-center gap-2">
                        <MonitorPlay size={14} /> Resolution
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['HD', '4K', '8K'] as Resolution[]).map((res) => (
                          <button
                            key={res}
                            onClick={() => { setResolution(res); setActiveProfileId(''); }}
                            className={`px-2 py-2 text-xs font-bold rounded-lg border transition-all ${
                              resolution === res 
                                ? 'bg-gradient-to-r from-amber-500 to-orange-600 border-transparent text-white shadow-lg' 
                                : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'
                            }`}
                          >
                            {res}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quality Level */}
                    <div className="space-y-2">
                      <label className="text-sm text-slate-400 flex items-center gap-2">
                        <Trophy size={14} /> Image Quality
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['Standard', 'High', 'Ultra'] as Quality[]).map((q) => (
                          <button
                            key={q}
                            onClick={() => { setQuality(q); setActiveProfileId(''); }}
                            className={`px-2 py-2 text-xs font-bold rounded-lg border transition-all ${
                              quality === q 
                                ? 'bg-gradient-to-r from-pink-500 to-rose-600 border-transparent text-white shadow-lg' 
                                : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'
                            }`}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Aspect Ratio */}
                    <div className="space-y-2">
                      <label className="text-sm text-slate-400 flex items-center gap-2">
                        <Maximize2 size={14} /> Aspect Ratio
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['1:1', '3:4', '4:3', '16:9', '9:16'] as AspectRatio[]).map((ratio) => (
                          <button
                            key={ratio}
                            onClick={() => { setAspectRatio(ratio); setActiveProfileId(''); }}
                            className={`px-2 py-2 text-xs rounded-lg border transition-all ${
                              aspectRatio === ratio 
                                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-900/50' 
                                : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'
                            }`}
                          >
                            {ratio}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Shot Type */}
                    <div className="space-y-2">
                      <label className="text-sm text-slate-400 flex items-center gap-2">
                        <User size={14} /> Body Shot
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {(['Half Body', 'Full Body'] as ShotType[]).map((type) => (
                          <button
                            key={type}
                            onClick={() => { setShotType(type); setActiveProfileId(''); }}
                            className={`px-3 py-2 text-xs rounded-lg border transition-all ${
                              shotType === type 
                                ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-900/50' 
                                : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Custom Input & Professions Grid */}
                <div className="lg:col-span-8">
                  
                  {/* Custom Profession Input */}
                  <div className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8 backdrop-blur-sm">
                    <div className="flex items-center gap-2 text-purple-300 font-semibold mb-4">
                      <Edit3 size={18} />
                      <h3>Custom Profession</h3>
                    </div>
                    <div className="flex gap-4 flex-col sm:flex-row">
                      <input 
                        type="text" 
                        value={customProfession}
                        onChange={(e) => setCustomProfession(e.target.value)}
                        placeholder="E.g. Cyberpunk Samurai, Medieval Knight, Deep Sea Diver..."
                        className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-purple-500 transition-colors placeholder-slate-500"
                      />
                      <button
                        onClick={handleCustomGenerate}
                        disabled={!customProfession.trim() || appState === AppState.GENERATING}
                        className="px-6 py-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25"
                      >
                        {appState === AppState.GENERATING && loadingProfessionId?.startsWith('custom') ? (
                           <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                           <Sparkles size={18} />
                        )}
                        Generate
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-xl font-bold text-white flex items-center gap-2">
                       <Wand2 className="text-blue-400" size={20}/>
                       Select a Profession
                     </h3>
                     <span className="text-sm text-slate-500">
                       {PROFESSIONS.length} Career Paths
                     </span>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {PROFESSIONS.map((profession) => (
                      <div key={profession.id} className="relative">
                        <ProfessionCard 
                          profession={profession} 
                          onClick={handleGenerate}
                          disabled={appState === AppState.GENERATING}
                        />
                        {/* Loading Overlay for Card */}
                        {loadingProfessionId === profession.id && (
                          <div className="absolute inset-0 z-10 bg-slate-900/80 backdrop-blur-[1px] rounded-xl flex flex-col items-center justify-center text-center p-2 border border-blue-500/50">
                            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                            <span className="text-xs font-bold text-blue-200 animate-pulse">Generat{'\n'}ing...</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800 text-center text-slate-600 text-sm">
        <p>Powered by Google Gemini 2.5 Flash Image Model</p>
      </footer>

      {/* Result Modal */}
      {selectedResult && appState === AppState.RESULT && (
        <ResultModal 
          result={selectedResult} 
          onClose={() => {
            setAppState(AppState.SELECTING);
            setSelectedResult(null);
          }}
          onRetry={() => {
            setAppState(AppState.SELECTING);
            setSelectedResult(null);
          }}
        />
      )}
    </div>
  );
};

export default App;
