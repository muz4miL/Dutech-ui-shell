     1	import { useState, useEffect } from 'react';
     2	import { 
     3	  Bell, 
     4	  ChevronLeft, 
     5	  Mic, 
     6	  Play, 
     7	  Home, 
     8	  Users, 
     9	  MessageCircle, 
    10	  User,
    11	  BookOpen,
    12	  FileText,
    13	  Calendar,
    14	  MessageSquare,
    15	  Clock,
    16	  CheckCircle2,
    17	  Volume2
    18	} from 'lucide-react';
    19	import { Button } from '@/components/ui/button';
    20	import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
    21	import './App.css';
    22	
    23	// Types
    24	type Screen = 'dashboard' | 'assessment' | 'community' | 'messages' | 'profile';
    25	
    26	// Dashboard Screen Component
    27	function DashboardScreen({ onNavigate }: { onNavigate: (screen: Screen) => void }) {
    28	  const [mounted, setMounted] = useState(false);
    29	
    30	  useEffect(() => {
    31	    setMounted(true);
    32	  }, []);
    33	
    34	  const stats = [
    35	    { label: 'Attendance', value: '92%', color: 'text-emerald-500', bgColor: 'bg-emerald-50' },
    36	    { label: 'Pending Fees', value: 'PKR 15,000', color: 'text-red-500', bgColor: 'bg-red-50' },
    37	    { label: 'Pending HW', value: '4', color: 'text-indigo-500', bgColor: 'bg-indigo-50' },
    38	  ];
    39	
    40	  const modules = [
    41	    { icon: BookOpen, label: 'Courses & Materials', color: 'bg-blue-500', delay: 0 },
    42	    { icon: FileText, label: 'Examinations & Results', color: 'bg-purple-500', delay: 100 },
    43	    { icon: Calendar, label: 'Leave Requests', color: 'bg-orange-500', delay: 200 },
    44	    { icon: MessageSquare, label: 'Teacher Feedback', color: 'bg-teal-500', delay: 300 },
    45	  ];
    46	
    47	  return (
    48	    <div className="min-h-screen bg-slate-50 pb-24">
    49	      {/* Header */}
    50	      <header 
    51	        className={`px-5 pt-12 pb-4 bg-white sticky top-0 z-20 transition-all duration-500 ${
    52	          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'
    53	        }`}
    54	      >
    55	        <div className="flex items-center justify-between">
    56	          <div className="flex items-center gap-3">
    57	            <Avatar className="w-12 h-12 border-2 border-indigo-100">
    58	              <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="Ali" />
    59	              <AvatarFallback className="bg-indigo-100 text-indigo-700 font-semibold">AK</AvatarFallback>
    60	            </Avatar>
    61	            <div>
    62	              <p className="text-sm text-slate-500">Welcome back,</p>
    63	              <h1 className="text-lg font-bold text-slate-900">Ali!</h1>
    64	            </div>
    65	          </div>
    66	          <button className="relative p-2 rounded-full hover:bg-slate-100 transition-colors animate-bell-swing">
    67	            <Bell className="w-6 h-6 text-slate-700" />
    68	            <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
    69	          </button>
    70	        </div>
    71	      </header>
    72	
    73	      <div className="px-5 space-y-5">
    74	        {/* Hero Card */}
    75	        <div 
    76	          className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-blue-600 p-6 text-white shadow-lg transition-all duration-700 ${
    77	            mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
    78	          }`}
    79	          style={{ transitionDelay: '100ms', backgroundSize: '200% 200%' }}
    80	        >
    81	          <div className="absolute inset-0 bg-gradient-shift opacity-30" />
    82	          <div className="relative z-10">
    83	            <div className="flex items-center gap-2 mb-3">
    84	              <Clock className="w-4 h-4 text-indigo-200" />
    85	              <span className="text-sm text-indigo-100">Starting in 15 mins</span>
    86	            </div>
    87	            <h2 className="text-xl font-bold mb-1">Advanced Algorithms</h2>
    88	            <p className="text-indigo-100 text-sm mb-5">CS-301 • Dr. Sarah Ahmed</p>
    89	            <Button 
    90	              onClick={() => onNavigate('assessment')}
    91	              className="w-full bg-white text-indigo-600 hover:bg-indigo-50 font-semibold py-3 rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
    92	            >
    93	              Join Class
    94	            </Button>
    95	          </div>
    96	        </div>
    97	
    98	        {/* Quick Stats Row */}
    99	        <div 
   100	          className={`flex gap-3 overflow-x-auto hide-scrollbar pb-1 transition-all duration-500 ${
   101	            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
   102	          }`}
   103	          style={{ transitionDelay: '200ms' }}
   104	        >
   105	          {stats.map((stat, index) => (
   106	            <div
   107	              key={stat.label}
   108	              className="flex-shrink-0 w-32 bg-white rounded-2xl p-4 card-shadow touch-feedback"
   109	              style={{ animationDelay: `${index * 50}ms` }}
   110	            >
   111	              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
   112	              <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
   113	            </div>
   114	          ))}
   115	        </div>
   116	
   117	        {/* Main Module Grid */}
   118	        <div>
   119	          <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Access</h3>
   120	          <div className="grid grid-cols-2 gap-4">
   121	            {modules.map((module) => (
   122	              <button
   123	                key={module.label}
   124	                onClick={() => module.label === 'Examinations & Results' && onNavigate('assessment')}
   125	                className={`bg-white rounded-2xl p-5 card-shadow touch-feedback text-left transition-all duration-500 hover:shadow-md ${
   126	                  mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
   127	                }`}
   128	                style={{ transitionDelay: `${400 + module.delay}ms` }}
   129	              >
   130	                <div className={`w-12 h-12 ${module.color} rounded-xl flex items-center justify-center mb-3`}>
   131	                  <module.icon className="w-6 h-6 text-white" />
   132	                </div>
   133	                <p className="text-sm font-semibold text-slate-800 leading-tight">{module.label}</p>
   134	              </button>
   135	            ))}
   136	          </div>
   137	        </div>
   138	
   139	        {/* Recent Activity */}
   140	        <div 
   141	          className={`bg-white rounded-2xl p-5 card-shadow transition-all duration-500 ${
   142	            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
   143	          }`}
   144	          style={{ transitionDelay: '700ms' }}
   145	        >
   146	          <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h3>
   147	          <div className="space-y-4">
   148	            {[
   149	              { title: 'Assignment Submitted', subject: 'Data Structures', time: '2 hours ago', icon: CheckCircle2, color: 'text-emerald-500', bgColor: 'bg-emerald-50' },
   150	              { title: 'New Grade Posted', subject: 'Database Systems', time: 'Yesterday', icon: FileText, color: 'text-blue-500', bgColor: 'bg-blue-50' },
   151	            ].map((activity, index) => (
   152	              <div key={index} className="flex items-center gap-3">
   153	                <div className={`w-10 h-10 ${activity.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
   154	                  <activity.icon className={`w-5 h-5 ${activity.color}`} />
   155	                </div>
   156	                <div className="flex-1 min-w-0">
   157	                  <p className="text-sm font-semibold text-slate-800 truncate">{activity.title}</p>
   158	                  <p className="text-xs text-slate-500">{activity.subject}</p>
   159	                </div>
   160	                <span className="text-xs text-slate-400 flex-shrink-0">{activity.time}</span>
   161	              </div>
   162	            ))}
   163	          </div>
   164	        </div>
   165	      </div>
   166	    </div>
   167	  );
   168	}
   169	
   170	// Assessment Screen Component
   171	function AssessmentScreen({ onBack }: { onBack: () => void }) {
   172	  const [mounted, setMounted] = useState(false);
   173	  const [selectedOption, setSelectedOption] = useState<number | null>(null);
   174	  const [isRecording, setIsRecording] = useState(false);
   175	  const [timeLeft, setTimeLeft] = useState(14 * 60 + 59); // 14:59 in seconds
   176	  const [isPlaying, setIsPlaying] = useState(false);
   177	  const [progress, setProgress] = useState(0);
   178	
   179	  useEffect(() => {
   180	    setMounted(true);
   181	    const timer = setInterval(() => {
   182	      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
   183	    }, 1000);
   184	    return () => clearInterval(timer);
   185	  }, []);
   186	
   187	  useEffect(() => {
   188	    if (isPlaying && progress < 100) {
   189	      const interval = setInterval(() => {
   190	        setProgress(prev => Math.min(prev + 1, 100));
   191	      }, 100);
   192	      return () => clearInterval(interval);
   193	    } else if (progress >= 100) {
   194	      setIsPlaying(false);
   195	    }
   196	  }, [isPlaying, progress]);
   197	
   198	  const formatTime = (seconds: number) => {
   199	    const mins = Math.floor(seconds / 60);
   200	    const secs = seconds % 60;
   201	    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
   202	  };
   203	
   204	  const options = [
   205	    'The quick brown fox jumps over the lazy dog.',
   206	    'A journey of a thousand miles begins with a single step.',
   207	    'To be or not to be, that is the question.',
   208	    'All that glitters is not gold.'
   209	  ];
   210	
   211	  return (
   212	    <div className="min-h-screen bg-white flex flex-col">
   213	      {/* Header */}
   214	      <header 
   215	        className={`px-5 pt-12 pb-4 border-b border-slate-100 flex items-center justify-between transition-all duration-500 ${
   216	          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
   217	        }`}
   218	      >
   219	        <button 
   220	          onClick={onBack}
   221	          className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors"
   222	        >
   223	          <ChevronLeft className="w-6 h-6 text-slate-700" />
   224	        </button>
   225	        <h1 className="text-lg font-bold text-slate-900">English Proficiency Test</h1>
   226	        <div className={`text-lg font-bold ${timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-red-500'}`}>
   227	          {formatTime(timeLeft)}
   228	        </div>
   229	      </header>
   230	
   231	      {/* Main Content */}
   232	      <div className="flex-1 px-5 py-6 overflow-y-auto">
   233	        {/* Progress Bar */}
   234	        <div 
   235	          className={`mb-6 transition-all duration-500 ${
   236	            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
   237	          }`}
   238	          style={{ transitionDelay: '100ms' }}
   239	        >
   240	          <div className="flex justify-between text-sm text-slate-500 mb-2">
   241	            <span>Question 3 of 10</span>
   242	            <span>30%</span>
   243	          </div>
   244	          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
   245	            <div className="h-full bg-indigo-600 rounded-full transition-all duration-500" style={{ width: '30%' }} />
   246	          </div>
   247	        </div>
   248	
   249	        {/* Voice Assessment Section */}
   250	        <div 
   251	          className={`bg-slate-50 rounded-2xl p-6 mb-6 transition-all duration-500 ${
   252	            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
   253	          }`}
   254	          style={{ transitionDelay: '200ms' }}
   255	        >
   256	          <div className="flex items-center gap-2 mb-4">
   257	            <Volume2 className="w-5 h-5 text-indigo-600" />
   258	            <h3 className="font-semibold text-slate-800">Listen & Respond</h3>
   259	          </div>
   260	          <p className="text-sm text-slate-600 mb-5">
   261	            Listen to the audio carefully, then record your response.
   262	          </p>
   263	
   264	          {/* Audio Player */}
   265	          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
   266	            <div className="flex items-center gap-3">
   267	              <button 
   268	                onClick={() => {
   269	                  setIsPlaying(!isPlaying);
   270	                  if (!isPlaying) setProgress(0);
   271	                }}
   272	                className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors"
   273	              >
   274	                <Play className={`w-4 h-4 text-white ${isPlaying ? 'hidden' : 'block'}`} />
   275	                <div className={`w-3 h-3 flex gap-0.5 ${isPlaying ? 'flex' : 'hidden'}`}>
   276	                  <div className="w-1 h-full bg-white rounded-sm" />
   277	                  <div className="w-1 h-full bg-white rounded-sm" />
   278	                </div>
   279	              </button>
   280	              <div className="flex-1">
   281	                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
   282	                  <div 
   283	                    className="h-full bg-indigo-600 rounded-full transition-all duration-100"
   284	                    style={{ width: `${progress}%` }}
   285	                  />
   286	                </div>
   287	              </div>
   288	              <span className="text-xs text-slate-500">0:30</span>
   289	            </div>
   290	          </div>
   291	
   292	          {/* Microphone Button */}
   293	          <div className="flex flex-col items-center">
   294	            <button
   295	              onClick={() => setIsRecording(!isRecording)}
   296	              className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
   297	                isRecording 
   298	                  ? 'bg-red-500 shadow-lg shadow-red-200' 
   299	                  : 'bg-indigo-600 shadow-lg shadow-indigo-200 hover:bg-indigo-700'
   300	              }`}
   301	            >
   302	              {isRecording && (
   303	                <>
   304	                  <span className="absolute inset-0 rounded-full bg-red-500 animate-pulse-ring" />
   305	                  <span className="absolute inset-0 rounded-full bg-red-500 animate-pulse-ring" style={{ animationDelay: '0.5s' }} />
   306	                </>
   307	              )}
   308	              <Mic className="w-10 h-10 text-white relative z-10" />
   309	            </button>
   310	            <p className={`mt-4 text-sm font-medium ${isRecording ? 'text-red-500' : 'text-slate-500'}`}>
   311	              {isRecording ? 'Recording...' : 'Tap to record'}
   312	            </p>
   313	
   314	            {/* Waveform Visualizer */}
   315	            {isRecording && (
   316	              <div className="flex items-center gap-1 mt-4 h-8">
   317	                {[...Array(20)].map((_, i) => (
   318	                  <div
   319	                    key={i}
   320	                    className="w-1 bg-red-400 rounded-full animate-waveform"
   321	                    style={{ 
   322	                      height: `${Math.random() * 24 + 4}px`,
   323	                      animationDelay: `${i * 0.05}s`
   324	                    }}
   325	                  />
   326	                ))}
   327	              </div>
   328	            )}
   329	          </div>
   330	        </div>
   331	
   332	        {/* MCQ Section */}
   333	        <div 
   334	          className={`transition-all duration-500 ${
   335	            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
   336	          }`}
   337	          style={{ transitionDelay: '400ms' }}
   338	        >
   339	          <h3 className="font-semibold text-slate-800 mb-4">
   340	            Which sentence best describes the main idea of the passage?
   341	          </h3>
   342	
   343	          <div className="space-y-3">
   344	            {options.map((option, index) => (
   345	              <button
   346	                key={index}
   347	                onClick={() => setSelectedOption(index)}
   348	                className={`w-full p-4 rounded-xl text-left border-2 transition-all duration-300 ${
   349	                  selectedOption === index
   350	                    ? 'border-indigo-600 bg-indigo-50'
   351	                    : 'border-slate-100 bg-white hover:border-slate-200'
   352	                }`}
   353	                style={{ animationDelay: `${400 + index * 100}ms` }}
   354	              >
   355	                <div className="flex items-start gap-3">
   356	                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
   357	                    selectedOption === index
   358	                      ? 'border-indigo-600 bg-indigo-600'
   359	                      : 'border-slate-300'
   360	                  }`}>
   361	                    {selectedOption === index && (
   362	                      <CheckCircle2 className="w-4 h-4 text-white" />
   363	                    )}
   364	                  </div>
   365	                  <span className={`text-sm ${
   366	                    selectedOption === index ? 'text-indigo-900 font-medium' : 'text-slate-700'
   367	                  }`}>
   368	                    {option}
   369	                  </span>
   370	                </div>
   371	              </button>
   372	            ))}
   373	          </div>
   374	        </div>
   375	      </div>
   376	
   377	      {/* Footer */}
   378	      <div className="px-5 py-4 border-t border-slate-100 safe-bottom">
   379	        <Button 
   380	          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
   381	          onClick={onBack}
   382	        >
   383	          Submit Assessment & Continue
   384	        </Button>
   385	      </div>
   386	    </div>
   387	  );
   388	}
   389	
   390	// Community Screen Component
   391	function CommunityScreen() {
   392	  const [mounted, setMounted] = useState(false);
   393	
   394	  useEffect(() => {
   395	    setMounted(true);
   396	  }, []);
   397	
   398	  const studyGroups = [
   399	    {
   400	      name: 'MERN Stack Masters',
   401	      members: 24,
   402	      avatars: [
   403	        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
   404	        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
   405	        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
   406	      ]
   407	    },
   408	    {
   409	      name: 'Algo Exam Prep',
   410	      members: 18,
   411	      avatars: [
   412	        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
   413	        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
   414	        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
   415	      ]
   416	    },
   417	    {
   418	      name: 'Data Science Hub',
   419	      members: 32,
   420	      avatars: [
   421	        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
   422	        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
   423	        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face'
   424	      ]
   425	    },
   426	    {
   427	      name: 'UI/UX Design',
   428	      members: 15,
   429	      avatars: [
   430	        'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face',
   431	        'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop&crop=face',
   432	        'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&h=100&fit=crop&crop=face'
   433	      ]
   434	    }
   435	  ];
   436	
   437	  const posts = [
   438	    {
   439	      id: 1,
   440	      author: {
   441	        name: 'Sarah Ahmed',
   442	        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
   443	        role: 'Teaching Assistant'
   444	      },
   445	      timestamp: '2 hours ago',
   446	      tag: { label: 'React.js', color: 'bg-blue-100 text-blue-700' },
   447	      content: 'Can someone explain the time complexity of QuickSort in the worst-case scenario? I\'m preparing for my algorithms exam and this concept keeps confusing me.',
   448	      upvotes: 24,
   449	      comments: 8,
   450	      shares: 3
   451	    },
   452	    {
   453	      id: 2,
   454	      author: {
   455	        name: 'Hassan Khan',
   456	        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
   457	        role: 'Student'
   458	      },
   459	      timestamp: '4 hours ago',
   460	      tag: { label: 'Career', color: 'bg-purple-100 text-purple-700' },
   461	      content: 'Just got my internship offer at a top tech company! 🎉 For those asking about my preparation: LeetCode daily, system design videos, and mock interviews with peers. Happy to share my study plan!',
   462	      upvotes: 156,
   463	      comments: 42,
   464	      shares: 28
   465	    },
   466	    {
   467	      id: 3,
   468	      author: {
   469	        name: 'Ayesha Malik',
   470	        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
   471	        role: 'Student'
   472	      },
   473	      timestamp: '6 hours ago',
   474	      tag: { label: 'Database', color: 'bg-emerald-100 text-emerald-700' },
   475	      content: 'What\'s the difference between INNER JOIN and LEFT JOIN in SQL? I keep mixing them up during practice exercises. Any easy way to remember?',
   476	      upvotes: 18,
   477	      comments: 12,
   478	      shares: 1
   479	    },
   480	    {
   481	      id: 4,
   482	      author: {
   483	        name: 'Dr. Farooq',
   484	        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
   485	        role: 'Professor'
   486	      },
   487	      timestamp: 'Yesterday',
   488	      tag: { label: 'Announcement', color: 'bg-orange-100 text-orange-700' },
   489	      content: 'Important: The deadline for the Machine Learning project has been extended to next Friday. Please use this extra time to refine your models and documentation.',
   490	      upvotes: 89,
   491	      comments: 15,
   492	      shares: 45
   493	    },
   494	    {
   495	      id: 5,
   496	      author: {
   497	        name: 'Bilal Raza',
   498	        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
   499	        role: 'Student'
   500	      },
   501	      timestamp: 'Yesterday',
   502	      tag: { label: 'JavaScript', color: 'bg-yellow-100 text-yellow-700' },
   503	      content: 'Here\'s a neat trick I learned: Use optional chaining (?.) to safely access nested object properties without throwing errors. Game changer for handling API responses!',
   504	      upvotes: 67,
   505	      comments: 9,
   506	      shares: 23
   507	    }
   508	  ];
   509	
   510	  return (
   511	    <div className="min-h-screen bg-slate-50 pb-24">
   512	      {/* Sticky Header with Frosted Glass */}
   513	      <header 
   514	        className={`sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200/50 transition-all duration-500 ${
   515	          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
   516	        }`}
   517	      >
   518	        <div className="px-5 pt-12 pb-4">
   519	          <div className="flex items-center justify-between">
   520	            <h1 className="text-2xl font-bold text-slate-900">Student Hub</h1>
   521	            <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm font-semibold rounded-full shadow-lg shadow-violet-200 hover:shadow-xl hover:shadow-violet-200 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
   522	              <span className="text-lg leading-none">+</span>
   523	              New Post
   524	            </button>
   525	          </div>
   526	        </div>
   527	      </header>
   528	
   529	      <div className="px-5 py-5 space-y-6">
   530	        {/* Active Study Groups - Horizontal Scroll */}
   531	        <div 
   532	          className={`transition-all duration-500 ${
   533	            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
   534	          }`}
   535	          style={{ transitionDelay: '100ms' }}
   536	        >
   537	          <div className="flex items-center justify-between mb-3">
   538	            <h2 className="text-lg font-bold text-slate-900">Active Study Groups</h2>
   539	            <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">See All</button>
   540	          </div>
   541	          
   542	          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 -mx-5 px-5">
   543	            {studyGroups.map((group, index) => (
   544	              <div
   545	                key={group.name}
   546	                className="flex-shrink-0 w-48 bg-white rounded-2xl p-4 ring-1 ring-slate-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
   547	                style={{ animationDelay: `${index * 100}ms` }}
   548	              >
   549	                <h3 className="font-semibold text-slate-800 text-sm mb-2 line-clamp-1">{group.name}</h3>
   550	                
   551	                <div className="flex items-center gap-2 mb-3">
   552	                  <span className="relative flex h-2 w-2">
   553	                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
   554	                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
   555	                  </span>
   556	                  <span className="text-xs text-slate-500">{group.members} active</span>
   557	                </div>
   558	
   559	                {/* Overlapping Avatars */}
   560	                <div className="flex items-center">
   561	                  {group.avatars.map((avatar, i) => (
   562	                    <div
   563	                      key={i}
   564	                      className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden"
   565	                      style={{ marginLeft: i > 0 ? '-8px' : '0', zIndex: group.avatars.length - i }}
   566	                    >
   567	                      <img
   568	                        src={avatar}
   569	                        alt={`Member ${i + 1}`}
   570	                        className="w-full h-full object-cover"
   571	                      />
   572	                    </div>
   573	                  ))}
   574	                  <div 
   575	                    className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center"
   576	                    style={{ marginLeft: '-8px', zIndex: 0 }}
   577	                  >
   578	                    <span className="text-xs text-slate-500 font-medium">+{group.members - 3}</span>
   579	                  </div>
   580	                </div>
   581	              </div>
   582	            ))}
   583	          </div>
   584	        </div>
   585	
   586	        {/* Feed Section */}
   587	        <div 
   588	          className={`space-y-4 transition-all duration-500 ${
   589	            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
   590	          }`}
   591	          style={{ transitionDelay: '200ms' }}
   592	        >
   593	          <div className="flex items-center justify-between">
   594	            <h2 className="text-lg font-bold text-slate-900">Discussion Feed</h2>
   595	            <div className="flex gap-2">
   596	              <button className="px-3 py-1.5 text-xs font-medium bg-indigo-600 text-white rounded-full">Latest</button>
   597	              <button className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-full transition-colors">Popular</button>
   598	            </div>
   599	          </div>
   600	
   601	          {posts.map((post, index) => (
   602	            <div
   603	              key={post.id}
   604	              className="bg-white rounded-2xl p-5 shadow-md ring-1 ring-slate-100 hover:shadow-lg transition-all duration-300"
   605	              style={{ animationDelay: `${300 + index * 100}ms` }}
   606	            >
   607	              {/* Post Header */}
   608	              <div className="flex items-start justify-between mb-3">
   609	                <div className="flex items-center gap-3">
   610	                  <div className="relative">
   611	                    <img
   612	                      src={post.author.avatar}
   613	                      alt={post.author.name}
   614	                      className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100"
   615	                    />
   616	                    {post.author.role === 'Professor' && (
   617	                      <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-indigo-600 rounded-full flex items-center justify-center">
   618	                        <span className="text-[8px] text-white">✓</span>
   619	                      </div>
   620	                    )}
   621	                  </div>
   622	                  <div>
   623	                    <h4 className="font-semibold text-slate-900 text-sm">{post.author.name}</h4>
   624	                    <div className="flex items-center gap-2">
   625	                      <span className="text-xs text-slate-500">{post.timestamp}</span>
   626	                      <span className="text-xs text-slate-400">•</span>
   627	                      <span className="text-xs text-indigo-600">{post.author.role}</span>
   628	                    </div>
   629	                  </div>
   630	                </div>
   631	                <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${post.tag.color}`}>
   632	                  {post.tag.label}
   633	                </span>
   634	              </div>
   635	
   636	              {/* Post Content */}
   637	              <p className="text-slate-700 text-sm leading-relaxed mb-4">
   638	                {post.content}
   639	              </p>
   640	
   641	              {/* Interaction Row */}
   642	              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
   643	                <div className="flex items-center gap-4">
   644	                  <button className="flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 transition-colors group">
   645	                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
   646	                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
   647	                    </svg>
   648	                    <span className="text-xs font-medium">{post.upvotes}</span>
   649	                  </button>
   650	                  <button className="flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 transition-colors">
   651	                    <MessageSquare className="w-4 h-4" />
   652	                    <span className="text-xs font-medium">{post.comments}</span>
   653	                  </button>
   654	                  <button className="flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 transition-colors">
   655	                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
   656	                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
   657	                    </svg>
   658	                    <span className="text-xs font-medium">{post.shares}</span>
   659	                  </button>
   660	                </div>
   661	                <button className="text-slate-400 hover:text-slate-600 transition-colors">
   662	                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
   663	                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
   664	                  </svg>
   665	                </button>
   666	              </div>
   667	            </div>
   668	          ))}
   669	        </div>
   670	      </div>
   671	    </div>
   672	  );
   673	}
   674	
   675	// Messages Screen Component
   676	function MessagesScreen() {
   677	  const [mounted, setMounted] = useState(false);
   678	  const [activeFilter, setActiveFilter] = useState('All');
   679	
   680	  useEffect(() => {
   681	    setMounted(true);
   682	  }, []);
   683	
   684	  const filters = ['All', 'Unread', 'Teachers', 'Study Groups'];
   685	
   686	  const chats = [
   687	    {
   688	      id: 1,
   689	      name: 'Dr. Sarah Ahmed',
   690	      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
   691	      message: 'Your assignment has been graded. Great work on the algorithms section!',
   692	      timestamp: '10:42 AM',
   693	      unread: 2,
   694	      isOnline: true,
   695	      isTeacher: true
   696	    },
   697	    {
   698	      id: 2,
   699	      name: 'Hassan Khan',
   700	      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
   701	      message: 'Are we still meeting at the library at 3 PM for the study session?',
   702	      timestamp: '9:15 AM',
   703	      unread: 0,
   704	      isOnline: true,
   705	      isTeacher: false
   706	    },
   707	    {
   708	      id: 3,
   709	      name: 'MERN Stack Masters',
   710	      avatar: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop',
   711	      message: 'Ayesha: I just pushed the latest changes to the repo. Please review!',
   712	      timestamp: 'Yesterday',
   713	      unread: 5,
   714	      isOnline: false,
   715	      isGroup: true
   716	    },
   717	    {
   718	      id: 4,
   719	      name: 'Prof. Jamaluddin',
   720	      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
   721	      message: 'The midterm exam will cover chapters 1-5. Please prepare accordingly.',
   722	      timestamp: 'Yesterday',
   723	      unread: 0,
   724	      isOnline: false,
   725	      isTeacher: true
   726	    },
   727	    {
   728	      id: 5,
   729	      name: 'Ayesha Malik',
   730	      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
   731	      message: 'Thanks for helping me with the React hooks yesterday! 🙏',
   732	      timestamp: 'Mon',
   733	      unread: 0,
   734	      isOnline: false,
   735	      isTeacher: false
   736	    },
   737	    {
   738	      id: 6,
   739	      name: 'Algo Exam Prep',
   740	      avatar: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop',
   741	      message: 'Bilal: Can someone explain dynamic programming one more time?',
   742	      timestamp: 'Sun',
   743	      unread: 0,
   744	      isOnline: false,
   745	      isGroup: true
   746	    },
   747	    {
   748	      id: 7,
   749	      name: 'Bilal Raza',
   750	      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
   751	      message: 'Sent you the notes from today\'s lecture. Check your email!',
   752	      timestamp: 'Sun',
   753	      unread: 1,
   754	      isOnline: true,
   755	      isTeacher: false
   756	    }
   757	  ];
   758	
   759	  const filteredChats = activeFilter === 'All' 
   760	    ? chats 
   761	    : activeFilter === 'Unread' 
   762	      ? chats.filter(c => c.unread > 0)
   763	      : activeFilter === 'Teachers'
   764	        ? chats.filter(c => c.isTeacher)
   765	        : chats.filter(c => c.isGroup);
   766	
   767	  return (
   768	    <div className="min-h-screen bg-slate-50 pb-24">
   769	      {/* Header */}
   770	      <header 
   771	        className={`px-5 pt-12 pb-4 bg-white transition-all duration-500 ${
   772	          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
   773	        }`}
   774	      >
   775	        <h1 className="text-3xl font-bold text-slate-900 mb-4">Messages</h1>
   776	        
   777	        {/* Search Bar */}
   778	        <div className="relative mb-4">
   779	          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
   780	            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
   781	          </svg>
   782	          <input
   783	            type="text"
   784	            placeholder="Search messages..."
   785	            className="w-full pl-12 pr-4 py-3 bg-slate-100 rounded-full text-sm text-slate-800 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all"
   786	          />
   787	        </div>
   788	
   789	        {/* Filter Pills */}
   790	        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
   791	          {filters.map((filter) => (
   792	            <button
   793	              key={filter}
   794	              onClick={() => setActiveFilter(filter)}
   795	              className={`flex-shrink-0 px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
   796	                activeFilter === filter
   797	                  ? 'bg-indigo-600 text-white'
   798	                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
   799	              }`}
   800	            >
   801	              {filter}
   802	            </button>
   803	          ))}
   804	        </div>
   805	      </header>
   806	
   807	      {/* Chat List */}
   808	      <div 
   809	        className={`px-5 py-4 space-y-1 transition-all duration-500 ${
   810	          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
   811	        }`}
   812	        style={{ transitionDelay: '200ms' }}
   813	      >
   814	        {filteredChats.map((chat, index) => (
   815	          <div
   816	            key={chat.id}
   817	            className={`flex items-center gap-4 py-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 -mx-5 px-5 transition-colors ${
   818	              chat.unread > 0 ? 'bg-slate-50/50' : ''
   819	            }`}
   820	            style={{ animationDelay: `${300 + index * 50}ms` }}
   821	          >
   822	            {/* Avatar with Online Indicator */}
   823	            <div className="relative flex-shrink-0">
   824	              <img
   825	                src={chat.avatar}
   826	                alt={chat.name}
   827	                className="w-14 h-14 rounded-full object-cover ring-2 ring-white shadow-sm"
   828	              />
   829	              {chat.isOnline && (
   830	                <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
   831	              )}
   832	              {chat.isGroup && (
   833	                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center border-2 border-white">
   834	                  <Users className="w-3 h-3 text-white" />
   835	                </div>
   836	              )}
   837	            </div>
   838	
   839	            {/* Content */}
   840	            <div className="flex-1 min-w-0">
   841	              <div className="flex items-center justify-between mb-1">
   842	                <h4 className={`text-sm truncate ${chat.unread > 0 ? 'font-bold text-slate-900' : 'font-semibold text-slate-800'}`}>
   843	                  {chat.name}
   844	                </h4>
   845	                <span className={`text-xs flex-shrink-0 ${chat.unread > 0 ? 'text-indigo-600 font-semibold' : 'text-slate-400'}`}>
   846	                  {chat.timestamp}
   847	                </span>
   848	              </div>
   849	              <div className="flex items-center justify-between">
   850	                <p className={`text-sm truncate pr-2 ${chat.unread > 0 ? 'text-slate-700 font-medium' : 'text-slate-500'}`}>
   851	                  {chat.message}
   852	                </p>
   853	                {chat.unread > 0 && (
   854	                  <span className="flex-shrink-0 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
   855	                    {chat.unread}
   856	                  </span>
   857	                )}
   858	              </div>
   859	            </div>
   860	          </div>
   861	        ))}
   862	      </div>
   863	
   864	      {/* Empty State (when filtered) */}
   865	      {filteredChats.length === 0 && (
   866	        <div className="flex flex-col items-center justify-center py-16">
   867	          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
   868	            <MessageCircle className="w-8 h-8 text-slate-400" />
   869	          </div>
   870	          <p className="text-slate-500 text-sm">No messages found</p>
   871	        </div>
   872	      )}
   873	    </div>
   874	  );
   875	}
   876	
   877	// Profile Screen Component (Placeholder)
   878	function ProfileScreen() {
   879	  return (
   880	    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
   881	      <div className="text-center">
   882	        <User className="w-16 h-16 text-slate-300 mx-auto mb-4" />
   883	        <h2 className="text-xl font-bold text-slate-700">Profile</h2>
   884	        <p className="text-slate-500 mt-2">Coming soon...</p>
   885	      </div>
   886	    </div>
   887	  );
   888	}
   889	
   890	// Bottom Tab Bar Component
   891	function BottomTabBar({ currentScreen, onNavigate }: { currentScreen: Screen; onNavigate: (screen: Screen) => void }) {
   892	  const tabs = [
   893	    { id: 'dashboard' as Screen, icon: Home, label: 'Home' },
   894	    { id: 'community' as Screen, icon: Users, label: 'Community' },
   895	    { id: 'messages' as Screen, icon: MessageCircle, label: 'Messages' },
   896	    { id: 'profile' as Screen, icon: User, label: 'Profile' },
   897	  ];
   898	
   899	  return (
   900	    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
   901	      <div className="bg-white rounded-full px-2 py-2 shadow-lg shadow-slate-200/50 flex items-center gap-1">
   902	        {tabs.map((tab) => (
   903	          <button
   904	            key={tab.id}
   905	            onClick={() => onNavigate(tab.id)}
   906	            className={`relative flex flex-col items-center justify-center w-16 h-14 rounded-full transition-all duration-300 ${
   907	              currentScreen === tab.id
   908	                ? 'bg-indigo-600 text-white'
   909	                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
   910	            }`}
   911	          >
   912	            <tab.icon className={`w-5 h-5 transition-transform duration-300 ${currentScreen === tab.id ? 'scale-110' : ''}`} />
   913	            <span className={`text-[10px] mt-0.5 font-medium transition-all duration-300 ${currentScreen === tab.id ? 'opacity-100' : 'opacity-0'}`}>
   914	              {tab.label}
   915	            </span>
   916	          </button>
   917	        ))}
   918	      </div>
   919	    </div>
   920	  );
   921	}
   922	
   923	// Main App Component
   924	function App() {
   925	  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
   926	
   927	  const handleNavigate = (screen: Screen) => {
   928	    setCurrentScreen(screen);
   929	  };
   930	
   931	  const renderScreen = () => {
   932	    switch (currentScreen) {
   933	      case 'dashboard':
   934	        return <DashboardScreen onNavigate={handleNavigate} />;
   935	      case 'assessment':
   936	        return <AssessmentScreen onBack={() => setCurrentScreen('dashboard')} />;
   937	      case 'community':
   938	        return <CommunityScreen />;
   939	      case 'messages':
   940	        return <MessagesScreen />;
   941	      case 'profile':
   942	        return <ProfileScreen />;
   943	      default:
   944	        return <DashboardScreen onNavigate={handleNavigate} />;
   945	    }
   946	  };
   947	
   948	  return (
   949	    <div className="min-h-screen bg-slate-100">
   950	      <div className="mobile-container">
   951	        {renderScreen()}
   952	        {currentScreen !== 'assessment' && (
   953	          <BottomTabBar currentScreen={currentScreen} onNavigate={handleNavigate} />
   954	        )}
   955	      </div>
   956	    </div>
   957	  );
   958	}
   959	
   960	export default App;
   961	