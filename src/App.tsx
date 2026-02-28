/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const allRecipes = [
  // 养胃
  { title: '南瓜小米粥', desc: '健脾养胃，易于消化吸收，口感软糯，非常适合中老年人晚餐食用。', tags: ['养胃', '易咀嚼'], img: 'https://picsum.photos/seed/pumpkin_porridge/400/300' },
  { title: '山药排骨汤', desc: '滋阴润燥，健脾益胃，排骨汤有助于补充钙质，预防骨质疏松。', tags: ['补钙', '养胃'], img: 'https://picsum.photos/seed/rib_soup/400/300' },
  { title: '猴头菇炖鸡汤', desc: '猴头菇有很好的养胃作用，搭配鸡肉炖汤，营养丰富，温和滋补。', tags: ['养胃', '滋补'], img: 'https://picsum.photos/seed/chicken_soup/400/300' },
  { title: '清蒸鲈鱼', desc: '肉质鲜嫩刺少，富含优质蛋白，低脂肪，清淡健康，保护心血管。', tags: ['养胃', '易咀嚼'], img: 'https://picsum.photos/seed/steamed_fish/400/300' },
  
  // 易咀嚼
  { title: '豆腐虾仁羹', desc: '口感极其滑嫩，无需费力咀嚼，营养丰富，是补充蛋白质的好选择。', tags: ['易咀嚼', '补钙'], img: 'https://picsum.photos/seed/tofu_shrimp/400/300' },
  { title: '肉末蒸蛋', desc: '鸡蛋和肉末的完美结合，入口即化，适合牙口不好的老年人。', tags: ['易咀嚼', '高蛋白'], img: 'https://picsum.photos/seed/steamed_egg/400/300' },
  { title: '番茄龙利鱼', desc: '龙利鱼无刺且肉质细嫩，搭配番茄酸甜开胃，非常容易咀嚼。', tags: ['易咀嚼', '开胃'], img: 'https://picsum.photos/seed/tomato_fish/400/300' },
  { title: '紫薯燕麦粥', desc: '紫薯软糯，燕麦富含膳食纤维，煮成粥后非常容易吞咽。', tags: ['易咀嚼', '降三高'], img: 'https://picsum.photos/seed/purple_porridge/400/300' },

  // 降三高
  { title: '凉拌木耳芹菜', desc: '清脆爽口，富含膳食纤维，有助于平稳血压、清理肠道。', tags: ['降三高', '高纤维'], img: 'https://picsum.photos/seed/celery_salad/400/300' },
  { title: '燕麦苦瓜圈', desc: '苦瓜具有很好的降血糖作用，搭配燕麦增加饱腹感，健康营养。', tags: ['降三高', '降糖'], img: 'https://picsum.photos/seed/bitter_melon/400/300' },
  { title: '洋葱拌木耳', desc: '洋葱和木耳都是血管的“清道夫”，能有效帮助降低血脂。', tags: ['降三高', '降脂'], img: 'https://picsum.photos/seed/onion_salad/400/300' },
  { title: '清炒西兰花', desc: '西兰花富含维生素和膳食纤维，热量低，适合三高人群食用。', tags: ['降三高', '高维C'], img: 'https://picsum.photos/seed/broccoli/400/300' },

  // 补钙
  { title: '虾皮紫菜蛋花汤', desc: '虾皮和紫菜都是补钙佳品，做成汤不仅味道鲜美，且容易吸收。', tags: ['补钙', '易咀嚼'], img: 'https://picsum.photos/seed/seaweed_soup/400/300' },
  { title: '鲫鱼豆腐汤', desc: '经典的补钙汤品，豆腐和鱼肉的钙质容易被中老年人吸收。', tags: ['补钙', '高蛋白'], img: 'https://picsum.photos/seed/fish_tofu_soup/400/300' },
  { title: '芝麻酱拌菠菜', desc: '芝麻酱含钙量极高，搭配焯水后的菠菜，补钙效果翻倍。', tags: ['补钙', '高纤维'], img: 'https://picsum.photos/seed/spinach_salad/400/300' },
  { title: '牛奶炖木瓜', desc: '牛奶是优质的补钙来源，搭配木瓜炖煮，香甜软糯，营养丰富。', tags: ['补钙', '易咀嚼'], img: 'https://picsum.photos/seed/papaya_milk/400/300' },
];

const entertainmentData = {
  tvShows: [
    { title: '父母爱情', img: 'https://picsum.photos/seed/tv1/400/300', desc: '经典家庭情感剧' },
    { title: '西游记 (86版)', img: 'https://picsum.photos/seed/tv2/400/300', desc: '百看不厌的经典神话' },
    { title: '亮剑', img: 'https://picsum.photos/seed/tv3/400/300', desc: '热血抗战经典' },
    { title: '乡村爱情', img: 'https://picsum.photos/seed/tv4/400/300', desc: '轻松幽默的乡村生活' },
  ],
  movies: [
    { title: '地道战', img: 'https://picsum.photos/seed/movie1/400/300', desc: '经典抗战老电影' },
    { title: '铁道游击队', img: 'https://picsum.photos/seed/movie2/400/300', desc: '红色经典回忆' },
    { title: '英雄儿女', img: 'https://picsum.photos/seed/movie3/400/300', desc: '感人至深的革命故事' },
    { title: '小兵张嘎', img: 'https://picsum.photos/seed/movie4/400/300', desc: '机智勇敢的抗日小英雄' },
  ],
  opera: [
    { title: '京剧《贵妃醉酒》', img: 'https://picsum.photos/seed/opera1/400/300', desc: '梅派经典剧目' },
    { title: '黄梅戏《天仙配》', img: 'https://picsum.photos/seed/opera2/400/300', desc: '婉转动听的民间传说' },
    { title: '豫剧《花木兰》', img: 'https://picsum.photos/seed/opera3/400/300', desc: '铿锵有力的巾帼英雄' },
    { title: '郭德纲相声精选', img: 'https://picsum.photos/seed/opera4/400/300', desc: '经典相声段子合集' },
  ],
  games: [
    { title: '经典象棋', img: 'https://picsum.photos/seed/game1/400/300', desc: '益智健脑，传统国粹' },
    { title: '开心消消乐', img: 'https://picsum.photos/seed/game2/400/300', desc: '轻松休闲，锻炼眼力' },
    { title: '欢乐斗地主', img: 'https://picsum.photos/seed/game3/400/300', desc: '国民级纸牌游戏' },
    { title: '成语接龙', img: 'https://picsum.photos/seed/game4/400/300', desc: '趣味识字，活跃思维' },
  ]
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('onboarding');
  const [previousScreen, setPreviousScreen] = useState('home');
  const [showPassword, setShowPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form states
  const [loginAccount, setLoginAccount] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerAccount, setRegisterAccount] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  // Family Contacts state
  const [contacts, setContacts] = useState<{name: string, phone: string}[]>([]);
  const [newContactName, setNewContactName] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');

  // Medication state
  const [medications, setMedications] = useState<{id: number, name: string, brand: string, amount: string, time: string, taken: boolean}[]>([
    { id: 1, name: '降压药', brand: '拜新同', amount: '1片', time: '08:00', taken: true },
    { id: 2, name: '钙片', brand: '钙尔奇', amount: '2片', time: '20:00', taken: false }
  ]);
  const [newMedName, setNewMedName] = useState('');
  const [newMedBrand, setNewMedBrand] = useState('');
  const [newMedAmount, setNewMedAmount] = useState('');
  const [newMedTime, setNewMedTime] = useState('');

  // Recipe state
  const [activeRecipeTag, setActiveRecipeTag] = useState('全部');

  // Health Profile state
  const [healthProfile, setHealthProfile] = useState({
    gender: '男',
    age: '65',
    bloodType: 'O型',
    height: '172',
    weight: '68'
  });
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValues, setEditValues] = useState({ ...healthProfile });

  // Calculate BMI
  const heightInMeters = parseFloat(healthProfile.height) / 100;
  const weightInKg = parseFloat(healthProfile.weight);
  const bmi = (weightInKg / (heightInMeters * heightInMeters)).toFixed(2);
  const bmiValue = parseFloat(bmi);

  let bmiCategory = '';
  let bmiColor = '';
  let bmiBg = '';
  let bmiMessage = '';

  if (bmiValue < 18.5) {
    bmiCategory = '体重过低';
    bmiColor = 'text-[#2196F3]';
    bmiBg = 'bg-[#2196F3]/10 border-[#2196F3]/30';
    bmiMessage = '您的体重偏低，建议增加营养摄入，适当进行力量训练。';
  } else if (bmiValue >= 18.5 && bmiValue <= 23.9) {
    bmiCategory = '健康体重';
    bmiColor = 'text-[#4CAF50]';
    bmiBg = 'bg-[#4CAF50]/10 border-[#4CAF50]/30';
    bmiMessage = '您的体重非常健康，请继续保持良好的饮食和运动习惯！';
  } else if (bmiValue >= 24.0 && bmiValue <= 27.9) {
    bmiCategory = '超重';
    bmiColor = 'text-[#F5A623]';
    bmiBg = 'bg-[#F5A623]/10 border-[#F5A623]/30';
    bmiMessage = '您的体重超标，建议控制饮食热量，增加有氧运动。';
  } else {
    bmiCategory = '肥胖';
    bmiColor = 'text-[#FF6B6B]';
    bmiBg = 'bg-[#FF6B6B]/10 border-[#FF6B6B]/30';
    bmiMessage = '您的体重属于肥胖范围，建议咨询医生制定科学的减重计划，注意心血管健康。';
  }

  // Health Tags state
  const [manualTags, setManualTags] = useState([
    { text: '高血压 (1期)', color: '#FF6B6B' },
    { text: '血糖偏高', color: '#4CAF50' },
    { text: '轻度脂肪肝', color: '#2196F3' }
  ]);
  const [showAddTagModal, setShowAddTagModal] = useState(false);
  const [newTagText, setNewTagText] = useState('');
  const [newTagColor, setNewTagColor] = useState('#FF6B6B');

  // Settings states
  const [textSize, setTextSize] = useState(50);
  const [volume, setVolume] = useState(80);
  const [brightness, setBrightness] = useState(60);
  const [voiceBroadcast, setVoiceBroadcast] = useState(true);

  // Legal modals
  const [showAgreementModal, setShowAgreementModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const computedTags = [...manualTags];
  if (bmiValue >= 24.0 && bmiValue <= 27.9) {
    if (!computedTags.find(t => t.text === '超重')) {
      computedTags.push({ text: '超重', color: '#F5A623' });
    }
  } else if (bmiValue >= 28.0) {
    if (!computedTags.find(t => t.text === '肥胖')) {
      computedTags.push({ text: '肥胖', color: '#FF6B6B' });
    }
  } else if (bmiValue < 18.5) {
    if (!computedTags.find(t => t.text === '偏瘦')) {
      computedTags.push({ text: '偏瘦', color: '#2196F3' });
    }
  }

  // Step tracking state
  const [steps, setSteps] = useState(3240);
  const [isTrackingSteps, setIsTrackingSteps] = useState(false);
  const [permissionNeeded, setPermissionNeeded] = useState(false);
  const lastStepTime = useRef(0);

  const handleMotion = (event: any) => {
    let mag = 0;
    if (event.acceleration && event.acceleration.x !== null) {
      const { x, y, z } = event.acceleration;
      mag = Math.sqrt(x*x + y*y + z*z);
      if (mag > 2.5) {
        const now = Date.now();
        if (now - lastStepTime.current > 300) {
          setSteps(prev => prev + 1);
          lastStepTime.current = now;
        }
      }
    } else if (event.accelerationIncludingGravity && event.accelerationIncludingGravity.x !== null) {
      const { x, y, z } = event.accelerationIncludingGravity;
      mag = Math.sqrt(x*x + y*y + z*z);
      if (mag > 12) {
        const now = Date.now();
        if (now - lastStepTime.current > 300) {
          setSteps(prev => prev + 1);
          lastStepTime.current = now;
        }
      }
    }
  };

  const requestMotionPermission = async () => {
    if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
      try {
        const permissionState = await (DeviceMotionEvent as any).requestPermission();
        if (permissionState === 'granted') {
          window.addEventListener('devicemotion', handleMotion);
          setIsTrackingSteps(true);
          setPermissionNeeded(false);
        } else {
          alert('需要运动传感器权限来记录步数');
        }
      } catch (error) {
        console.error(error);
        alert('获取权限失败，请确保在安全环境(HTTPS)下运行');
      }
    } else {
      window.addEventListener('devicemotion', handleMotion);
      setIsTrackingSteps(true);
      setPermissionNeeded(false);
    }
  };

  // Auto-start tracking when entering health screen
  useEffect(() => {
    if (currentScreen === 'health') {
      // Check if we need explicit permission (iOS 13+)
      if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
        // We can't auto-request on iOS, it requires a user click. 
        // So we set a flag to show a "Click to authorize" button.
        setPermissionNeeded(true);
      } else {
        // Android / PC browsers can auto-start
        window.addEventListener('devicemotion', handleMotion);
        setIsTrackingSteps(true);
      }
    } else {
      // Stop tracking when leaving health screen to save battery in this prototype
      window.removeEventListener('devicemotion', handleMotion);
      setIsTrackingSteps(false);
    }

    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, [currentScreen]);

  // Weather state
  const [weather, setWeather] = useState({
    temp: '--',
    desc: '获取中...',
    advice: '正在获取当地天气信息',
    iconCode: 'clear'
  });

  // Fetch weather when entering home screen
  useEffect(() => {
    if (currentScreen === 'home') {
      const fetchWeather = async () => {
        if (!navigator.geolocation) {
          setWeather({ temp: '--', desc: '定位失败', advice: '设备不支持定位功能', iconCode: 'error' });
          return;
        }

        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const { latitude, longitude } = position.coords;
              // Using Open-Meteo API (Free, no API key required)
              const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
              const data = await res.json();
              const current = data.current_weather;
              const code = current.weathercode;
              
              let desc = '未知';
              let advice = '请注意天气变化';
              let iconCode = 'clear';

              // Map WMO weather codes to Chinese descriptions and icons
              if (code === 0) { desc = '晴朗'; advice = '适宜外出散步，注意防晒'; iconCode = 'clear'; }
              else if (code >= 1 && code <= 3) { desc = '多云'; advice = '天气不错，适合户外活动'; iconCode = 'cloudy'; }
              else if (code >= 45 && code <= 48) { desc = '雾'; advice = '视线不佳，出行请注意安全'; iconCode = 'cloudy'; }
              else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) { desc = '雨'; advice = '阴雨天气，出门记得带伞，注意防滑'; iconCode = 'rain'; }
              else if ((code >= 71 && code <= 77) || code === 85 || code === 86) { desc = '雪'; advice = '降雪天气，注意保暖防寒防滑'; iconCode = 'snow'; }
              else if (code >= 95) { desc = '雷暴'; advice = '雷雨天气，尽量减少外出，注意安全'; iconCode = 'rain'; }

              setWeather({
                temp: Math.round(current.temperature).toString(),
                desc,
                advice,
                iconCode
              });
            } catch (error) {
              setWeather({ temp: '--', desc: '获取失败', advice: '请检查网络连接', iconCode: 'error' });
            }
          },
          (error) => {
            setWeather({ temp: '--', desc: '定位未授权', advice: '请允许获取位置信息以显示天气', iconCode: 'error' });
          }
        );
      };
      fetchWeather();
    }
  }, [currentScreen]);

  const handleRegister = () => {
    if (!agreed) {
      alert("请先确认勾选用户协议和隐私政策");
      return;
    }
    if (!registerAccount || !registerPassword) {
      alert("请输入完整的注册信息");
      return;
    }
    if (registerPassword !== registerConfirmPassword) {
      alert("两次输入的密码不一致");
      return;
    }
    // Auto-fill login
    setLoginAccount(registerAccount);
    setLoginPassword(registerPassword);
    setCurrentScreen('login');
  };

  const handleLogin = () => {
    if (!loginAccount || !loginPassword) {
      alert("请输入账号和密码");
      return;
    }
    setCurrentScreen('home');
  };

  // Handle the drag end event to trigger the transition
  const handleDragEnd = (event: any, info: any) => {
    // If user dragged upwards by more than 50px, transition to login
    if (info.offset.y < -50) {
      setCurrentScreen('login');
    }
  };

  // The core mobile screen content
  const mobileContentNode = (
    <div className="relative w-full h-full bg-[#F9F4EE] overflow-hidden flex flex-col">
      <AnimatePresence mode="wait">
        {currentScreen === 'onboarding' && (
          <motion.div
            key="onboarding"
            className="absolute inset-0 flex flex-col items-center py-10 px-6 cursor-grab active:cursor-grabbing touch-none"
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.2, bottom: 0 }}
            onDragEnd={handleDragEnd}
            exit={{ y: '-100%', opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          >
            {/* Title */}
            <motion.h1 
              className="text-3xl sm:text-4xl font-bold text-[#5C4633] tracking-widest mb-6 mt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              银龄智联
            </motion.h1>

            {/* Content - flex-1 to take available space and distribute evenly */}
            <div className="flex-1 flex flex-col justify-center space-y-4 sm:space-y-5 w-full">
              {[
                ['指尖轻触', '岁月从容亦无忧'],
                ['字清目暖', '人间烟火伴身旁'],
                ['时光温柔', '简单相伴度春秋'],
                ['清风拂面', '轻松乐享好年华'],
                ['岁月静好', '一触即懂更贴心'],
                ['老有所乐', '简单好用暖人心'],
                ['相伴朝夕', '智能生活也诗意']
              ].map((pair, index) => (
                <motion.div 
                  key={index}
                  className="flex flex-col items-center space-y-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <span className="text-[18px] sm:text-[20px] font-bold text-[#5C4633] tracking-[0.2em]">{pair[0]}</span>
                  <span className="text-[18px] sm:text-[20px] font-bold text-[#5C4633] tracking-[0.2em]">{pair[1]}</span>
                </motion.div>
              ))}
            </div>

            {/* Bottom Action */}
            <motion.div 
              className="flex flex-col items-center mt-6 mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <div className="flex flex-col items-center mb-3">
                {/* Triangles (Arrows) - Animated sequentially */}
                <motion.div
                  animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: 0 }}
                  className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-transparent border-b-[#D4A373] mb-1.5"
                />
                <motion.div
                  animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
                  className="w-0 h-0 border-l-[8px] border-r-[8px] border-b-[14px] border-transparent border-b-[#D4A373] mb-1.5"
                />
                <motion.div
                  animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}
                  className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[18px] border-transparent border-b-[#D4A373]"
                />
              </div>
              <span className="text-[#8B7355] text-[18px] font-bold tracking-wider">
                向上滑动，进入登录
              </span>
            </motion.div>
          </motion.div>
        )}
        
        {currentScreen === 'login' && (
          <motion.div
            key="login"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-8 py-12 overflow-y-auto"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <div className="flex-1 flex flex-col mt-8">
              {/* Account */}
              <div className="mb-8">
                <label className="block text-[22px] font-bold text-[#5C4633] mb-4 tracking-wider">
                  账号
                </label>
                <input 
                  type="text" 
                  value={loginAccount}
                  onChange={(e) => setLoginAccount(e.target.value)}
                  placeholder="请输入账号" 
                  className="w-full bg-white border border-[#EAE0D5] rounded-2xl px-5 py-4 text-[20px] text-[#5C4633] placeholder-[#D4C3B3] focus:outline-none focus:ring-2 focus:ring-[#D4A373] shadow-sm"
                />
              </div>

              {/* Password */}
              <div className="mb-6">
                <label className="block text-[22px] font-bold text-[#5C4633] mb-4 tracking-wider">
                  密码
                </label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="请输入密码" 
                    className="w-full bg-white border border-[#EAE0D5] rounded-2xl px-5 py-4 text-[20px] text-[#5C4633] placeholder-[#D4C3B3] focus:outline-none focus:ring-2 focus:ring-[#D4A373] shadow-sm pr-20"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[18px] font-bold text-[#D4C3B3] hover:text-[#D4A373] p-2 tracking-wider transition-colors"
                  >
                    {showPassword ? "隐藏" : "显示"}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex justify-between items-center mb-12">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded border-[#EAE0D5] text-[#D4A373] focus:ring-[#D4A373] accent-[#D4A373]"
                  />
                  <span className="text-[18px] font-bold text-[#5C4633] tracking-wider">记住账号</span>
                </label>
                <button type="button" className="text-[18px] font-bold text-[#5C4633] tracking-wider">
                  忘记密码？
                </button>
              </div>

              {/* Login Button */}
              <button 
                type="button"
                onClick={handleLogin}
                className="w-full bg-[#E5CDB3] text-[#5C4633] rounded-2xl py-4 text-[24px] font-bold shadow-sm active:scale-95 transition-transform mb-10 tracking-widest"
              >
                登 录
              </button>

              {/* Register Link */}
              <div className="flex justify-center">
                <button 
                  type="button" 
                  onClick={() => setCurrentScreen('register')}
                  className="text-[18px] font-bold text-[#5C4633] tracking-wider"
                >
                  还没有账号？ 立即注册
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {currentScreen === 'register' && (
          <motion.div
            key="register"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-8 py-12 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <div className="flex flex-col items-center mb-8 mt-4">
              <h2 className="text-3xl font-bold text-[#5C4633] mb-3 tracking-widest">创建账号</h2>
              <p className="text-[#8B7355] text-[18px] font-bold tracking-wider">请填写注册信息</p>
            </div>
            
            <div className="flex-1 flex flex-col">
              {/* Username */}
              <div className="mb-6">
                <label className="block text-[22px] font-bold text-[#5C4633] mb-4 tracking-wider">
                  用户名
                </label>
                <div className="relative">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#D4C3B3]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  </div>
                  <input 
                    type="text" 
                    value={registerAccount}
                    onChange={(e) => setRegisterAccount(e.target.value)}
                    placeholder="请输入用户名" 
                    className="w-full bg-white border border-[#EAE0D5] rounded-2xl pl-14 pr-5 py-4 text-[20px] text-[#5C4633] placeholder-[#D4C3B3] focus:outline-none focus:ring-2 focus:ring-[#D4A373] shadow-sm"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-6">
                <label className="block text-[22px] font-bold text-[#5C4633] mb-4 tracking-wider">
                  密码
                </label>
                <div className="relative">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#D4C3B3]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  </div>
                  <input 
                    type={showRegisterPassword ? "text" : "password"} 
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    placeholder="请输入密码" 
                    className="w-full bg-white border border-[#EAE0D5] rounded-2xl pl-14 pr-20 py-4 text-[20px] text-[#5C4633] placeholder-[#D4C3B3] focus:outline-none focus:ring-2 focus:ring-[#D4A373] shadow-sm"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[18px] font-bold text-[#D4C3B3] hover:text-[#D4A373] p-2 tracking-wider transition-colors"
                  >
                    {showRegisterPassword ? "隐藏" : "显示"}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="mb-8">
                <label className="block text-[22px] font-bold text-[#5C4633] mb-4 tracking-wider">
                  确认密码
                </label>
                <div className="relative">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#D4C3B3]">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  </div>
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    value={registerConfirmPassword}
                    onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                    placeholder="请再次输入密码" 
                    className="w-full bg-white border border-[#EAE0D5] rounded-2xl pl-14 pr-20 py-4 text-[20px] text-[#5C4633] placeholder-[#D4C3B3] focus:outline-none focus:ring-2 focus:ring-[#D4A373] shadow-sm"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[18px] font-bold text-[#D4C3B3] hover:text-[#D4A373] p-2 tracking-wider transition-colors"
                  >
                    {showConfirmPassword ? "隐藏" : "显示"}
                  </button>
                </div>
              </div>

              {/* Agreement Checkbox */}
              <div className="flex items-center mb-8">
                <input 
                  type="checkbox" 
                  id="agreement"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-6 h-6 mr-3 rounded border-[#D4C3B3] text-[#D4A373] focus:ring-[#D4A373]"
                />
                <label htmlFor="agreement" className="text-[16px] font-bold text-[#8B7355] tracking-wider">
                  我已阅读并同意<span className="text-[#D4A373] cursor-pointer" onClick={(e) => { e.preventDefault(); setShowAgreementModal(true); }}>用户协议</span>和<span className="text-[#D4A373] cursor-pointer" onClick={(e) => { e.preventDefault(); setShowPrivacyModal(true); }}>隐私政策</span>
                </label>
              </div>

              {/* Register Button */}
              <button 
                type="button"
                onClick={handleRegister}
                className="w-full bg-[#E5CDB3] text-[#5C4633] rounded-2xl py-4 text-[24px] font-bold shadow-sm active:scale-95 transition-transform mb-8 tracking-widest"
              >
                注 册
              </button>

              {/* Back to Login Link */}
              <div className="flex justify-center mt-auto">
                <button 
                  type="button" 
                  onClick={() => setCurrentScreen('login')}
                  className="text-[18px] font-bold text-[#8B7355] tracking-wider"
                >
                  已有账号？ <span className="text-[#D4A373]">返回登录</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {currentScreen === 'home' && (
          <motion.div
            key="home"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-6 py-10 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {/* Top Greeting */}
            <div className="mb-6 mt-2">
              <h2 className="text-3xl font-bold text-[#5C4633] tracking-wider">
                你好，{loginAccount || '用户'}
              </h2>
            </div>

            {/* Weather Widget */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#EAE0D5] mb-8 flex items-center justify-between">
              <div>
                <p className="text-[20px] text-[#8B7355] font-bold mb-2">今日天气</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-[#5C4633]">{weather.temp !== '--' ? `${weather.temp}°C` : '--'}</span>
                  <span className="text-[20px] text-[#8B7355] font-bold">{weather.desc}</span>
                </div>
                <p className="text-[16px] text-[#8B7355] mt-2">{weather.advice}</p>
              </div>
              <div className="text-[#D4A373]">
                {weather.iconCode === 'clear' && <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
                {weather.iconCode === 'cloudy' && <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>}
                {weather.iconCode === 'rain' && <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v2m-4-2v2m8-2v2M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>}
                {weather.iconCode === 'snow' && <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v18m0 0l-3-3m3 3l3-3M6.5 7.5l11 11M6.5 7.5l3 1.5m-3-1.5l1.5 3M17.5 7.5l-11 11M17.5 7.5l-1.5 3m1.5-3l-3 1.5" /></svg>}
                {weather.iconCode === 'error' && <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-[#5C4633] mb-4 tracking-widest text-center">App 主页</h3>

            {/* News Widget & Logout */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#EAE0D5] mb-auto flex flex-col items-center">
              <p className="text-[#8B7355] text-[20px] font-bold mb-4">欢迎回来，{loginAccount || '用户'}</p>
              
              <a 
                href="https://www.news.cn/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F9F4EE] rounded-2xl p-4 mb-8 block active:scale-95 transition-transform cursor-pointer"
              >
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[18px] font-bold text-[#5C4633]">📰 每日新闻摘要</p>
                  <span className="text-[#D4A373] text-[14px] font-bold flex items-center">
                    点击查看
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </span>
                </div>
                <p className="text-[16px] text-[#8B7355] leading-relaxed">
                  今天全国大部分地区天气晴好。多地出台新的老年人优待政策，凭老年卡可免费乘坐公交地铁...
                </p>
              </a>

              <button 
                onClick={() => {
                  setCurrentScreen('onboarding');
                  setLoginAccount('');
                  setLoginPassword('');
                  setRegisterAccount('');
                  setRegisterPassword('');
                  setRegisterConfirmPassword('');
                  setAgreed(false);
                }}
                className="w-full py-4 bg-[#D4A373] text-white rounded-2xl text-[20px] font-bold shadow-md active:scale-95 transition-transform tracking-widest"
              >
                退出登录
              </button>
            </div>

            {/* Bottom Features */}
            <div className="grid grid-cols-4 gap-3 mt-8">
              {[
                { icon: '🏥', label: '健康', id: 'health' },
                { icon: '🎵', label: '娱乐', id: 'entertainment' },
                { icon: '📞', label: '亲情', id: 'family' },
                { icon: '⚙️', label: '设置', id: 'settings' },
              ].map((item, index) => (
                <button 
                  key={index} 
                  onClick={() => {
                    if (item.id === 'health') {
                      setCurrentScreen('health');
                    } else if (item.id === 'entertainment') {
                      setCurrentScreen('entertainment');
                    } else if (item.id === 'family') {
                      setCurrentScreen('family');
                    } else if (item.id === 'settings') {
                      setCurrentScreen('settings');
                    }
                  }}
                  className="flex flex-col items-center justify-center bg-white rounded-2xl p-3 shadow-sm border border-[#EAE0D5] active:bg-[#F9F4EE] transition-colors cursor-pointer"
                >
                  <span className="text-3xl mb-2">{item.icon}</span>
                  <span className="text-[16px] font-bold text-[#5C4633]">{item.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {currentScreen === 'health' && (
          <motion.div
            key="health"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-6 py-10 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {/* Header */}
            <div className="flex items-center mb-8 mt-2">
              <button 
                onClick={() => setCurrentScreen('home')}
                className="text-[#5C4633] font-bold text-[18px] flex items-center tracking-wider mr-4"
              >
                <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                返回
              </button>
              <h2 className="text-3xl font-bold text-[#5C4633] tracking-widest flex-1 text-center pr-10">健康管家</h2>
            </div>

            {/* Emergency Call Button */}
            <button 
              onClick={() => {
                if (contacts.length === 0) {
                  setPreviousScreen('health');
                  setCurrentScreen('familyContacts');
                } else {
                  alert(`正在呼叫: ${contacts[0].name} (${contacts[0].phone})`);
                }
              }}
              className="w-full bg-[#FF6B6B] text-white rounded-3xl p-6 mb-4 shadow-md active:scale-95 transition-transform flex items-center justify-center gap-3"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              <span className="text-[24px] font-bold tracking-widest">一键呼叫家属</span>
            </button>

            {/* Add Family Contact Button */}
            <button 
              onClick={() => {
                setPreviousScreen('health');
                setCurrentScreen('familyContacts');
              }}
              className="w-full bg-white text-[#D4A373] border-2 border-[#D4A373] rounded-3xl p-4 mb-8 shadow-sm active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              <span className="text-[20px] font-bold tracking-widest">添加家属电话</span>
            </button>

            {/* Health Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div 
                onClick={permissionNeeded ? requestMotionPermission : undefined}
                className={`bg-white rounded-3xl p-5 shadow-sm border border-[#EAE0D5] flex flex-col items-center relative ${permissionNeeded ? 'cursor-pointer active:scale-95 transition-transform' : ''}`}
              >
                <div className={`absolute top-4 right-4 w-3 h-3 rounded-full ${isTrackingSteps ? 'bg-[#4CAF50] animate-pulse' : 'bg-[#D4C3B3]'}`}></div>
                <span className="text-3xl mb-2">👣</span>
                <p className="text-[16px] text-[#8B7355] font-bold mb-1">今日步数</p>
                <p className="text-2xl font-bold text-[#5C4633]">{steps.toLocaleString()} <span className="text-[14px] text-[#8B7355]">步</span></p>
                <p className="text-[12px] text-[#D4A373] mt-2">
                  {isTrackingSteps ? '自动监测中...' : (permissionNeeded ? '点击授权计步' : '准备中...')}
                </p>
              </div>
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#EAE0D5] flex flex-col items-center">
                <span className="text-3xl mb-2">❤️</span>
                <p className="text-[16px] text-[#8B7355] font-bold mb-1">最近心率</p>
                <p className="text-2xl font-bold text-[#5C4633]">75 <span className="text-[14px] text-[#8B7355]">次/分</span></p>
              </div>
            </div>

            {/* Medication Reminder */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[22px] font-bold text-[#5C4633] tracking-wider">💊 吃药提醒</h3>
              <button 
                onClick={() => setCurrentScreen('addMedication')}
                className="text-[#D4A373] text-[16px] font-bold flex items-center bg-white px-3 py-1 rounded-full shadow-sm border border-[#EAE0D5]"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                添加
              </button>
            </div>
            
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#EAE0D5] mb-8">
              {medications.length === 0 ? (
                <p className="text-[#8B7355] text-center py-4">暂无吃药提醒</p>
              ) : (
                <div className="space-y-4">
                  {medications.map((med, index) => (
                    <div 
                      key={med.id} 
                      onClick={() => {
                        const newMeds = [...medications];
                        newMeds[index].taken = !newMeds[index].taken;
                        setMedications(newMeds);
                      }}
                      className={`flex items-center justify-between cursor-pointer active:scale-95 transition-transform ${index !== medications.length - 1 ? 'border-b border-[#F9F4EE] pb-4' : ''}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${med.taken ? 'bg-[#D4A373]' : 'bg-[#FF6B6B]'}`}></div>
                        <div>
                          <span className="text-[20px] font-bold text-[#5C4633] block">{med.name}</span>
                          <span className="text-[14px] text-[#8B7355]">{med.brand} · 每次{med.amount}</span>
                        </div>
                      </div>
                      <span className={`text-[18px] font-bold ${med.taken ? 'text-[#D4A373]' : 'text-[#FF6B6B]'}`}>
                        {med.time} ({med.taken ? '已服' : '待服'})
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Health Services */}
            <h3 className="text-[22px] font-bold text-[#5C4633] mb-4 tracking-wider">🏥 健康服务</h3>
            <div className="space-y-4 mb-4">
              {[
                { title: '在线问诊', desc: '足不出户看医生', icon: '👨‍⚕️', link: 'https://ask.dxy.com/index#/find' },
                { title: '养生食谱', desc: '中老年健康饮食推荐', icon: '🍲', action: () => setCurrentScreen('recipes') },
                { title: '健康档案', desc: '查看体检报告', icon: '📋', action: () => setCurrentScreen('healthRecords') }
              ].map((service, index) => {
                const content = (
                  <>
                    <span className="text-3xl mr-4">{service.icon}</span>
                    <div className="flex-1 text-left">
                      <p className="text-[18px] font-bold text-[#5C4633]">{service.title}</p>
                      <p className="text-[14px] text-[#8B7355]">{service.desc}</p>
                    </div>
                    <svg className="w-6 h-6 text-[#D4C3B3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </>
                );
                
                const className = "bg-white rounded-2xl p-4 shadow-sm border border-[#EAE0D5] flex items-center active:bg-[#F9F4EE] transition-colors cursor-pointer w-full";

                if (service.link) {
                  return (
                    <a key={index} href={service.link} target="_blank" rel="noopener noreferrer" className={className}>
                      {content}
                    </a>
                  );
                }
                
                return (
                  <button key={index} onClick={service.action} className={className}>
                    {content}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {currentScreen === 'family' && (
          <motion.div
            key="family"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-6 py-10 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {/* Header */}
            <div className="flex items-center mb-8 mt-2">
              <button 
                onClick={() => setCurrentScreen('home')}
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-[#EAE0D5] active:scale-95 transition-transform"
              >
                <svg className="w-6 h-6 text-[#5C4633]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <h2 className="text-3xl font-bold text-[#5C4633] tracking-wider ml-4">亲情互动</h2>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button 
                onClick={() => {
                  if (contacts.length === 0) {
                    setPreviousScreen('family');
                    setCurrentScreen('familyContacts');
                  } else {
                    alert(`正在视频呼叫: ${contacts[0].name} (${contacts[0].phone})`);
                  }
                }}
                className="bg-white rounded-3xl p-5 shadow-sm border border-[#EAE0D5] flex flex-col items-center justify-center active:scale-95 transition-transform"
              >
                <div className="w-16 h-16 bg-[#4CAF50]/10 rounded-full flex items-center justify-center mb-3">
                  <span className="text-3xl">📹</span>
                </div>
                <span className="text-[18px] font-bold text-[#5C4633]">视频通话</span>
              </button>
              <button 
                onClick={() => {
                  setPreviousScreen('family');
                  setCurrentScreen('familyContacts');
                }}
                className="bg-white rounded-3xl p-5 shadow-sm border border-[#EAE0D5] flex flex-col items-center justify-center active:scale-95 transition-transform"
              >
                <div className="w-16 h-16 bg-[#2196F3]/10 rounded-full flex items-center justify-center mb-3">
                  <span className="text-3xl">📞</span>
                </div>
                <span className="text-[18px] font-bold text-[#5C4633]">家属号码</span>
              </button>
            </div>

            {/* Family Album */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[22px] font-bold text-[#8B7355] flex items-center gap-2">
                  <span className="text-2xl">🖼️</span> 家庭相册
                </h3>
                <span className="text-[#D4A373] text-[16px] font-bold">上传照片</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { img: 'https://picsum.photos/seed/fam1/400/400', title: '孙子百天' },
                  { img: 'https://picsum.photos/seed/fam2/400/400', title: '全家福' },
                  { img: 'https://picsum.photos/seed/fam3/400/400', title: '女儿旅游' },
                  { img: 'https://picsum.photos/seed/fam4/400/400', title: '老伴生日' },
                ].map((photo, idx) => (
                  <div key={idx} className="relative rounded-2xl overflow-hidden shadow-sm border border-[#EAE0D5] aspect-square">
                    <img src={photo.img} alt={photo.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                      <p className="text-white text-[14px] font-bold">{photo.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Message Board */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[22px] font-bold text-[#8B7355] flex items-center gap-2">
                  <span className="text-2xl">💬</span> 亲情留言
                </h3>
                <span className="text-[#D4A373] text-[16px] font-bold">发留言</span>
              </div>
              <div className="space-y-4">
                {[
                  { name: '女儿', time: '今天 09:30', msg: '妈，今天降温了，出门记得多穿件衣服。', type: 'text' },
                  { name: '孙子', time: '昨天 18:20', msg: '奶奶，我考了100分！', type: 'voice', duration: '12"' },
                ].map((msg, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-4 shadow-sm border border-[#EAE0D5]">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[16px] font-bold text-[#5C4633]">{msg.name}</span>
                      <span className="text-[12px] text-[#8B7355]">{msg.time}</span>
                    </div>
                    {msg.type === 'text' ? (
                      <p className="text-[16px] text-[#5C4633] leading-relaxed">{msg.msg}</p>
                    ) : (
                      <div className="flex items-center gap-2 bg-[#F9F4EE] rounded-xl p-3 cursor-pointer active:scale-95 transition-transform w-2/3">
                        <span className="text-xl">🔊</span>
                        <div className="flex-1 h-2 bg-[#EAE0D5] rounded-full overflow-hidden">
                          <div className="w-1/3 h-full bg-[#D4A373]"></div>
                        </div>
                        <span className="text-[14px] text-[#8B7355] font-bold">{msg.duration}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {currentScreen === 'familyContacts' && (
          <motion.div
            key="familyContacts"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-6 py-10 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {/* Header */}
            <div className="flex items-center mb-8 mt-2">
              <button 
                onClick={() => setCurrentScreen(previousScreen)}
                className="text-[#5C4633] font-bold text-[18px] flex items-center tracking-wider mr-4"
              >
                <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                返回
              </button>
              <h2 className="text-3xl font-bold text-[#5C4633] tracking-widest flex-1 text-center pr-10">家属号码</h2>
            </div>

            {/* Contact List */}
            <div className="mb-8">
              <h3 className="text-[22px] font-bold text-[#5C4633] mb-4 tracking-wider">已添加号码</h3>
              {contacts.length === 0 ? (
                <p className="text-[#8B7355] text-[16px] text-center py-6 bg-white rounded-2xl border border-[#EAE0D5]">暂无家属号码，请在下方添加</p>
              ) : (
                <div className="space-y-3">
                  {contacts.map((contact, index) => (
                    <div key={index} className="bg-white rounded-2xl p-4 shadow-sm border border-[#EAE0D5] flex justify-between items-center">
                      <div>
                        <p className="text-[20px] font-bold text-[#5C4633]">{contact.name}</p>
                        <p className="text-[18px] text-[#8B7355] mt-1">{contact.phone}</p>
                      </div>
                      <button 
                        onClick={() => {
                          const newContacts = [...contacts];
                          newContacts.splice(index, 1);
                          setContacts(newContacts);
                        }}
                        className="text-[#FF6B6B] p-2 active:scale-95 transition-transform"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add Contact Form */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#EAE0D5] mt-auto">
              <h3 className="text-[22px] font-bold text-[#5C4633] mb-6 tracking-wider">添加新号码</h3>
              
              <div className="mb-4">
                <label className="block text-[18px] font-bold text-[#5C4633] mb-2 tracking-wider">称呼 (如: 儿子, 女儿)</label>
                <input 
                  type="text" 
                  value={newContactName}
                  onChange={(e) => setNewContactName(e.target.value)}
                  placeholder="请输入称呼" 
                  className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] placeholder-[#D4C3B3] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                />
              </div>

              <div className="mb-6">
                <label className="block text-[18px] font-bold text-[#5C4633] mb-2 tracking-wider">手机号码</label>
                <input 
                  type="tel" 
                  value={newContactPhone}
                  onChange={(e) => setNewContactPhone(e.target.value)}
                  placeholder="请输入手机号" 
                  className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] placeholder-[#D4C3B3] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                />
              </div>

              <button 
                onClick={() => {
                  if (!newContactName || !newContactPhone) {
                    alert("请填写完整的称呼和号码");
                    return;
                  }
                  setContacts([...contacts, { name: newContactName, phone: newContactPhone }]);
                  setNewContactName('');
                  setNewContactPhone('');
                }}
                className="w-full bg-[#D4A373] text-white rounded-xl py-3 text-[20px] font-bold shadow-sm active:scale-95 transition-transform tracking-widest"
              >
                确认添加
              </button>
            </div>
          </motion.div>
        )}

        {currentScreen === 'settings' && (
          <motion.div
            key="settings"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-6 py-10 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {/* Header */}
            <div className="flex items-center mb-8 mt-2">
              <button 
                onClick={() => setCurrentScreen('home')}
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-[#EAE0D5] active:scale-95 transition-transform"
              >
                <svg className="w-6 h-6 text-[#5C4633]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <h2 className="text-3xl font-bold text-[#5C4633] tracking-wider ml-4">系统设置</h2>
            </div>

            {/* Display Settings */}
            <div className="mb-6">
              <h3 className="text-[20px] font-bold text-[#8B7355] mb-4 pl-2">显示与声音</h3>
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#EAE0D5] space-y-6">
                {/* Text Size */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[18px] font-bold text-[#5C4633]">字体大小</span>
                    <span className="text-[16px] text-[#8B7355]">{textSize}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[14px] text-[#8B7355]">小</span>
                    <input 
                      type="range" 
                      min="50" 
                      max="150" 
                      value={textSize}
                      onChange={(e) => setTextSize(parseInt(e.target.value))}
                      className="flex-1 h-2 bg-[#EAE0D5] rounded-lg appearance-none cursor-pointer accent-[#D4A373]"
                    />
                    <span className="text-[22px] text-[#8B7355]">大</span>
                  </div>
                </div>

                {/* Volume */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[18px] font-bold text-[#5C4633]">系统音量</span>
                    <span className="text-[16px] text-[#8B7355]">{volume}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🔈</span>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={volume}
                      onChange={(e) => setVolume(parseInt(e.target.value))}
                      className="flex-1 h-2 bg-[#EAE0D5] rounded-lg appearance-none cursor-pointer accent-[#D4A373]"
                    />
                    <span className="text-xl">🔊</span>
                  </div>
                </div>

                {/* Brightness */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[18px] font-bold text-[#5C4633]">屏幕亮度</span>
                    <span className="text-[16px] text-[#8B7355]">{brightness}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🔅</span>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      value={brightness}
                      onChange={(e) => setBrightness(parseInt(e.target.value))}
                      className="flex-1 h-2 bg-[#EAE0D5] rounded-lg appearance-none cursor-pointer accent-[#D4A373]"
                    />
                    <span className="text-xl">🔆</span>
                  </div>
                </div>

                {/* Voice Broadcast Toggle */}
                <div className="flex justify-between items-center pt-2 border-t border-[#EAE0D5]">
                  <div>
                    <span className="text-[18px] font-bold text-[#5C4633] block">语音播报</span>
                    <span className="text-[14px] text-[#8B7355]">开启后将朗读屏幕内容</span>
                  </div>
                  <button 
                    onClick={() => setVoiceBroadcast(!voiceBroadcast)}
                    className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 ease-in-out ${voiceBroadcast ? 'bg-[#4CAF50]' : 'bg-[#EAE0D5]'}`}
                  >
                    <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${voiceBroadcast ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* System Actions */}
            <div className="mb-6">
              <h3 className="text-[20px] font-bold text-[#8B7355] mb-4 pl-2">系统管理</h3>
              <div className="bg-white rounded-3xl shadow-sm border border-[#EAE0D5] overflow-hidden">
                <button 
                  onClick={() => alert('缓存已清理完毕！')}
                  className="w-full flex justify-between items-center p-5 border-b border-[#EAE0D5] active:bg-[#F9F4EE] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🧹</span>
                    <span className="text-[18px] font-bold text-[#5C4633]">清理缓存</span>
                  </div>
                  <span className="text-[16px] text-[#8B7355]">128 MB</span>
                </button>
                
                <button 
                  onClick={() => alert('当前已是最新版本 (v1.2.0)')}
                  className="w-full flex justify-between items-center p-5 border-b border-[#EAE0D5] active:bg-[#F9F4EE] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">⬆️</span>
                    <span className="text-[18px] font-bold text-[#5C4633]">检查更新</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#FF6B6B] rounded-full"></span>
                    <span className="text-[16px] text-[#8B7355]">有新版本</span>
                  </div>
                </button>

                <button 
                  onClick={() => alert('康养伴侣 - 专为中老年人设计的智能生活助手')}
                  className="w-full flex justify-between items-center p-5 active:bg-[#F9F4EE] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">ℹ️</span>
                    <span className="text-[18px] font-bold text-[#5C4633]">关于我们</span>
                  </div>
                  <svg className="w-6 h-6 text-[#D4C3B3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>

            {/* Logout */}
            <button 
              onClick={() => setCurrentScreen('onboarding')}
              className="w-full bg-white text-[#FF6B6B] border border-[#FF6B6B] rounded-2xl py-4 text-[20px] font-bold shadow-sm active:scale-95 transition-transform mt-auto mb-4"
            >
              退出登录
            </button>

          </motion.div>
        )}

        {currentScreen === 'addMedication' && (
          <motion.div
            key="addMedication"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-6 py-10 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {/* Header */}
            <div className="flex items-center mb-8 mt-2">
              <button 
                onClick={() => setCurrentScreen('health')}
                className="text-[#5C4633] font-bold text-[18px] flex items-center tracking-wider mr-4"
              >
                <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                返回
              </button>
              <h2 className="text-3xl font-bold text-[#5C4633] tracking-widest flex-1 text-center pr-10">添加提醒</h2>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#EAE0D5] flex-1">
              <div className="space-y-6">
                <div>
                  <label className="block text-[18px] font-bold text-[#5C4633] mb-2 tracking-wider">药品名称</label>
                  <input 
                    type="text" 
                    value={newMedName}
                    onChange={(e) => setNewMedName(e.target.value)}
                    placeholder="如: 降压药" 
                    className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] placeholder-[#D4C3B3] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                  />
                </div>

                <div>
                  <label className="block text-[18px] font-bold text-[#5C4633] mb-2 tracking-wider">药品品牌</label>
                  <input 
                    type="text" 
                    value={newMedBrand}
                    onChange={(e) => setNewMedBrand(e.target.value)}
                    placeholder="如: 拜新同" 
                    className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] placeholder-[#D4C3B3] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                  />
                </div>

                <div>
                  <label className="block text-[18px] font-bold text-[#5C4633] mb-2 tracking-wider">服用数量</label>
                  <input 
                    type="text" 
                    value={newMedAmount}
                    onChange={(e) => setNewMedAmount(e.target.value)}
                    placeholder="如: 1片" 
                    className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] placeholder-[#D4C3B3] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                  />
                </div>

                <div>
                  <label className="block text-[18px] font-bold text-[#5C4633] mb-2 tracking-wider">吃药时间</label>
                  <input 
                    type="time" 
                    value={newMedTime}
                    onChange={(e) => setNewMedTime(e.target.value)}
                    className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                  />
                </div>
              </div>

              <button 
                onClick={() => {
                  if (!newMedName || !newMedBrand || !newMedAmount || !newMedTime) {
                    alert("请填写完整的药品信息");
                    return;
                  }
                  setMedications([...medications, { 
                    id: Date.now(), 
                    name: newMedName, 
                    brand: newMedBrand, 
                    amount: newMedAmount, 
                    time: newMedTime, 
                    taken: false 
                  }]);
                  setNewMedName('');
                  setNewMedBrand('');
                  setNewMedAmount('');
                  setNewMedTime('');
                  setCurrentScreen('health');
                }}
                className="w-full bg-[#D4A373] text-white rounded-xl py-4 text-[20px] font-bold shadow-sm active:scale-95 transition-transform tracking-widest mt-10"
              >
                保存提醒
              </button>
            </div>
          </motion.div>
        )}

        {currentScreen === 'recipes' && (
          <motion.div
            key="recipes"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-6 py-10 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {/* Header */}
            <div className="flex items-center mb-6 mt-2">
              <button 
                onClick={() => setCurrentScreen('health')}
                className="text-[#5C4633] font-bold text-[18px] flex items-center tracking-wider mr-4"
              >
                <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                返回
              </button>
              <h2 className="text-3xl font-bold text-[#5C4633] tracking-widest flex-1 text-center pr-10">养生食谱</h2>
            </div>

            {/* Tags/Categories */}
            <div className="flex items-center gap-3 overflow-x-auto py-2 mb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {['全部', '易咀嚼', '降三高', '补钙', '养胃'].map((tag, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveRecipeTag(tag)}
                  className={`flex-shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full text-[16px] font-bold ${activeRecipeTag === tag ? 'bg-[#D4A373] text-white' : 'bg-white text-[#8B7355] border border-[#EAE0D5]'}`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Recipe List */}
            <div className="space-y-4 pb-8">
              {allRecipes.filter(recipe => activeRecipeTag === '全部' || recipe.tags.includes(activeRecipeTag)).map((recipe, index) => (
                <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#EAE0D5] active:scale-95 transition-transform cursor-pointer">
                  <img src={recipe.img} alt={recipe.title} referrerPolicy="no-referrer" className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <h3 className="text-[20px] font-bold text-[#5C4633] mb-2">{recipe.title}</h3>
                    <p className="text-[14px] text-[#8B7355] mb-3 line-clamp-2">{recipe.desc}</p>
                    <div className="flex gap-2">
                      {recipe.tags.map((tag, idx) => (
                        <span key={idx} className="bg-[#F9F4EE] text-[#D4A373] text-[12px] px-2 py-1 rounded-md font-bold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {currentScreen === 'healthRecords' && (
          <motion.div
            key="healthRecords"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-6 py-10 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {/* Header */}
            <div className="flex items-center mb-8 mt-2">
              <button 
                onClick={() => setCurrentScreen('health')}
                className="text-[#5C4633] font-bold text-[18px] flex items-center tracking-wider mr-4"
              >
                <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                返回
              </button>
              <h2 className="text-3xl font-bold text-[#5C4633] tracking-widest flex-1 text-center pr-10">健康档案</h2>
            </div>

            {/* Basic Info */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#EAE0D5] mb-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#D4A373] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {loginAccount ? loginAccount.charAt(0).toUpperCase() : '用'}
                </div>
                <div>
                  <h3 className="text-[22px] font-bold text-[#5C4633]">{loginAccount || '用户'}</h3>
                  <p className="text-[#8B7355] text-[16px]">档案号: 20230918001</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div 
                  className={`p-3 rounded-xl cursor-pointer active:scale-95 transition-transform border-2 ${
                    parseInt(healthProfile.age) >= 75 ? 'bg-[#FF6B6B]/10 border-[#FF6B6B]' : 
                    parseInt(healthProfile.age) >= 60 ? 'bg-[#F5A623]/10 border-[#F5A623]' : 
                    'bg-[#F9F4EE] border-transparent'
                  }`}
                  onClick={() => { setEditValues({...healthProfile}); setEditingField('genderAge'); }}
                >
                  <p className="text-[#8B7355] text-[14px] mb-1">
                    性别/年龄
                    <span className={`ml-1 text-[12px] ${
                      parseInt(healthProfile.age) >= 75 ? 'text-[#FF6B6B]' : 
                      parseInt(healthProfile.age) >= 60 ? 'text-[#F5A623]' : 
                      'hidden'
                    }`}>
                      {parseInt(healthProfile.age) >= 75 ? '(高龄重点关注)' : '(中老年关注)'}
                    </span>
                  </p>
                  <p className="text-[#5C4633] font-bold text-[18px]">{healthProfile.gender} / {healthProfile.age}岁</p>
                </div>
                <div 
                  className="bg-[#F9F4EE] p-3 rounded-xl cursor-pointer active:scale-95 transition-transform"
                  onClick={() => { setEditValues({...healthProfile}); setEditingField('bloodType'); }}
                >
                  <p className="text-[#8B7355] text-[14px] mb-1">血型</p>
                  <p className="text-[#5C4633] font-bold text-[18px]">{healthProfile.bloodType}</p>
                </div>
                <div 
                  className="bg-[#F9F4EE] p-3 rounded-xl cursor-pointer active:scale-95 transition-transform"
                  onClick={() => { setEditValues({...healthProfile}); setEditingField('height'); }}
                >
                  <p className="text-[#8B7355] text-[14px] mb-1">身高</p>
                  <p className="text-[#5C4633] font-bold text-[18px]">{healthProfile.height} cm</p>
                </div>
                <div 
                  className="bg-[#F9F4EE] p-3 rounded-xl cursor-pointer active:scale-95 transition-transform"
                  onClick={() => { setEditValues({...healthProfile}); setEditingField('weight'); }}
                >
                  <p className="text-[#8B7355] text-[14px] mb-1">体重</p>
                  <p className="text-[#5C4633] font-bold text-[18px]">{healthProfile.weight} kg</p>
                </div>
              </div>

              {/* BMI Alert */}
              <div className={`mt-4 p-4 rounded-xl border ${bmiBg}`}>
                <div className="flex justify-between items-center mb-2">
                  <span className={`font-bold text-[18px] ${bmiColor}`}>BMI 指数: {bmi}</span>
                  <span className={`font-bold px-3 py-1 rounded-full bg-white/60 text-[14px] ${bmiColor}`}>{bmiCategory}</span>
                </div>
                <p className={`text-[14px] leading-relaxed ${bmiColor.replace('text-', 'text-opacity-80 text-')}`}>
                  {bmiMessage}
                </p>
              </div>
            </div>

            {/* Health Tags */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-[20px] font-bold text-[#5C4633] tracking-wider">健康标签</h3>
                <button 
                  onClick={() => setShowAddTagModal(true)}
                  className="text-[#D4A373] flex items-center text-[14px] font-bold bg-[#F9F4EE] px-3 py-1 rounded-full active:scale-95 transition-transform"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  添加标签
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {computedTags.map((tag, idx) => (
                  <span 
                    key={idx} 
                    className="px-4 py-2 rounded-full text-[16px] font-bold border flex items-center"
                    style={{ 
                      backgroundColor: `${tag.color}1A`,
                      color: tag.color,
                      borderColor: `${tag.color}33`
                    }}
                  >
                    {tag.text}
                    {manualTags.find(t => t.text === tag.text) && (
                      <svg 
                        onClick={() => setManualTags(manualTags.filter(t => t.text !== tag.text))}
                        className="w-4 h-4 ml-2 cursor-pointer opacity-60 hover:opacity-100" 
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Medical Reports */}
            <div>
              <h3 className="text-[20px] font-bold text-[#5C4633] mb-3 tracking-wider">体检报告</h3>
              <div className="space-y-3 pb-8">
                {[
                  { date: '2023-10-15', title: '年度常规体检报告', hospital: '市第一人民医院' },
                  { date: '2023-05-20', title: '心血管专项检查', hospital: '市心血管专科医院' },
                  { date: '2022-10-12', title: '年度常规体检报告', hospital: '市第一人民医院' },
                ].map((report, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-4 shadow-sm border border-[#EAE0D5] flex items-center active:scale-95 transition-transform cursor-pointer">
                    <div className="w-12 h-12 bg-[#F9F4EE] rounded-xl flex items-center justify-center text-2xl mr-4">
                      📄
                    </div>
                    <div className="flex-1">
                      <p className="text-[18px] font-bold text-[#5C4633]">{report.title}</p>
                      <div className="flex items-center text-[#8B7355] text-[14px] mt-1">
                        <span className="mr-3">{report.date}</span>
                        <span>{report.hospital}</span>
                      </div>
                    </div>
                    <svg className="w-6 h-6 text-[#D4C3B3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </div>
                ))}
              </div>
            </div>

            {/* Edit Modal */}
            <AnimatePresence>
              {editingField && (
                <motion.div 
                  className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 px-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div 
                    className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-xl"
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                  >
                    <h3 className="text-[22px] font-bold text-[#5C4633] mb-6 tracking-wider">
                      修改{
                        editingField === 'genderAge' ? '性别和年龄' :
                        editingField === 'bloodType' ? '血型' :
                        editingField === 'height' ? '身高' : '体重'
                      }
                    </h3>
                    
                    <div className="space-y-4 mb-8">
                      {editingField === 'genderAge' && (
                        <>
                          <div>
                            <label className="block text-[16px] font-bold text-[#8B7355] mb-2">性别</label>
                            <select 
                              value={editValues.gender}
                              onChange={(e) => setEditValues({...editValues, gender: e.target.value})}
                              className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                            >
                              <option value="男">男</option>
                              <option value="女">女</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[16px] font-bold text-[#8B7355] mb-2">年龄</label>
                            <input 
                              type="number" 
                              value={editValues.age}
                              onChange={(e) => setEditValues({...editValues, age: e.target.value})}
                              className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                            />
                          </div>
                        </>
                      )}
                      {editingField === 'bloodType' && (
                        <div>
                          <label className="block text-[16px] font-bold text-[#8B7355] mb-2">血型</label>
                          <select 
                            value={editValues.bloodType}
                            onChange={(e) => setEditValues({...editValues, bloodType: e.target.value})}
                            className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                          >
                            <option value="A型">A型</option>
                            <option value="B型">B型</option>
                            <option value="AB型">AB型</option>
                            <option value="O型">O型</option>
                            <option value="RH阴性">RH阴性</option>
                          </select>
                        </div>
                      )}
                      {editingField === 'height' && (
                        <div>
                          <label className="block text-[16px] font-bold text-[#8B7355] mb-2">身高 (cm)</label>
                          <input 
                            type="number" 
                            value={editValues.height}
                            onChange={(e) => setEditValues({...editValues, height: e.target.value})}
                            className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                          />
                        </div>
                      )}
                      {editingField === 'weight' && (
                        <div>
                          <label className="block text-[16px] font-bold text-[#8B7355] mb-2">体重 (kg)</label>
                          <input 
                            type="number" 
                            value={editValues.weight}
                            onChange={(e) => setEditValues({...editValues, weight: e.target.value})}
                            className="w-full bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[18px] text-[#5C4633] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <button 
                        onClick={() => setEditingField(null)}
                        className="flex-1 bg-[#F9F4EE] text-[#8B7355] rounded-xl py-3 text-[18px] font-bold active:scale-95 transition-transform"
                      >
                        取消
                      </button>
                      <button 
                        onClick={() => {
                          setHealthProfile(editValues);
                          setEditingField(null);
                        }}
                        className="flex-1 bg-[#D4A373] text-white rounded-xl py-3 text-[18px] font-bold shadow-sm active:scale-95 transition-transform"
                      >
                        保存
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Add Tag Modal */}
            <AnimatePresence>
              {showAddTagModal && (
                <motion.div 
                  className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 px-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div 
                    className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-xl"
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                  >
                    <h3 className="text-[22px] font-bold text-[#5C4633] mb-6 tracking-wider">添加健康标签</h3>
                    
                    <div className="mb-6">
                      <label className="block text-[16px] font-bold text-[#8B7355] mb-2">常见标签</label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { text: '骨质疏松', color: '#9C27B0' },
                          { text: '冠心病', color: '#FF6B6B' },
                          { text: '高尿酸', color: '#F5A623' },
                          { text: '失眠', color: '#607D8B' },
                          { text: '关节炎', color: '#795548' },
                          { text: '慢阻肺', color: '#00BCD4' },
                        ].map((tag, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              if (!manualTags.find(t => t.text === tag.text)) {
                                setManualTags([...manualTags, tag]);
                              }
                              setShowAddTagModal(false);
                            }}
                            className="px-3 py-1.5 rounded-full text-[14px] font-bold border active:scale-95 transition-transform"
                            style={{ 
                              backgroundColor: `${tag.color}1A`,
                              color: tag.color,
                              borderColor: `${tag.color}33`
                            }}
                          >
                            + {tag.text}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mb-8">
                      <label className="block text-[16px] font-bold text-[#8B7355] mb-2">自定义标签</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={newTagText}
                          onChange={(e) => setNewTagText(e.target.value)}
                          placeholder="输入标签名称"
                          className="flex-1 w-0 bg-[#F9F4EE] border border-[#EAE0D5] rounded-xl px-4 py-3 text-[16px] text-[#5C4633] focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                        />
                        <input 
                          type="color" 
                          value={newTagColor}
                          onChange={(e) => setNewTagColor(e.target.value)}
                          className="w-12 h-12 rounded-xl border border-[#EAE0D5] cursor-pointer p-1 bg-[#F9F4EE]"
                        />
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button 
                        onClick={() => setShowAddTagModal(false)}
                        className="flex-1 bg-[#F9F4EE] text-[#8B7355] rounded-xl py-3 text-[18px] font-bold active:scale-95 transition-transform"
                      >
                        取消
                      </button>
                      <button 
                        onClick={() => {
                          if (newTagText.trim() && !manualTags.find(t => t.text === newTagText.trim())) {
                            setManualTags([...manualTags, { text: newTagText.trim(), color: newTagColor }]);
                          }
                          setNewTagText('');
                          setShowAddTagModal(false);
                        }}
                        className="flex-1 bg-[#D4A373] text-white rounded-xl py-3 text-[18px] font-bold shadow-sm active:scale-95 transition-transform"
                      >
                        添加
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {currentScreen === 'entertainment' && (
          <motion.div
            key="entertainment"
            className="absolute inset-0 flex flex-col bg-[#F9F4EE] px-6 py-10 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {/* Header */}
            <div className="flex items-center mb-8 mt-2">
              <button 
                onClick={() => setCurrentScreen('home')}
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-[#EAE0D5] active:scale-95 transition-transform"
              >
                <svg className="w-6 h-6 text-[#5C4633]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <h2 className="text-3xl font-bold text-[#5C4633] tracking-wider ml-4">娱乐中心</h2>
            </div>

            {/* 经典电视剧 */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[22px] font-bold text-[#8B7355] flex items-center gap-2">
                  <span className="text-2xl">📺</span> 经典电视剧
                </h3>
                <span className="text-[#D4A373] text-[16px] font-bold">查看全部</span>
              </div>
              <div className="flex overflow-x-auto gap-4 pb-4 snap-x -mx-6 px-6">
                {entertainmentData.tvShows.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl shadow-sm border border-[#EAE0D5] overflow-hidden shrink-0 w-[200px] snap-center active:scale-95 transition-transform cursor-pointer">
                    <img src={item.img} alt={item.title} className="w-full h-[150px] object-cover" referrerPolicy="no-referrer" />
                    <div className="p-3">
                      <h4 className="text-[18px] font-bold text-[#5C4633] mb-1 truncate">{item.title}</h4>
                      <p className="text-[14px] text-[#8B7355] truncate">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 怀旧电影 */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[22px] font-bold text-[#8B7355] flex items-center gap-2">
                  <span className="text-2xl">🎬</span> 怀旧电影
                </h3>
                <span className="text-[#D4A373] text-[16px] font-bold">查看全部</span>
              </div>
              <div className="flex overflow-x-auto gap-4 pb-4 snap-x -mx-6 px-6">
                {entertainmentData.movies.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl shadow-sm border border-[#EAE0D5] overflow-hidden shrink-0 w-[200px] snap-center active:scale-95 transition-transform cursor-pointer">
                    <img src={item.img} alt={item.title} className="w-full h-[150px] object-cover" referrerPolicy="no-referrer" />
                    <div className="p-3">
                      <h4 className="text-[18px] font-bold text-[#5C4633] mb-1 truncate">{item.title}</h4>
                      <p className="text-[14px] text-[#8B7355] truncate">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 戏曲相声 */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[22px] font-bold text-[#8B7355] flex items-center gap-2">
                  <span className="text-2xl">📻</span> 戏曲相声
                </h3>
                <span className="text-[#D4A373] text-[16px] font-bold">查看全部</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {entertainmentData.opera.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-4 shadow-sm border border-[#EAE0D5] flex flex-col items-center text-center active:scale-95 transition-transform cursor-pointer">
                    <div className="w-16 h-16 bg-[#F9F4EE] rounded-full flex items-center justify-center mb-3">
                      <span className="text-3xl">🎵</span>
                    </div>
                    <h4 className="text-[16px] font-bold text-[#5C4633] mb-1 line-clamp-1">{item.title}</h4>
                    <p className="text-[12px] text-[#8B7355] line-clamp-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 益智小游戏 */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[22px] font-bold text-[#8B7355] flex items-center gap-2">
                  <span className="text-2xl">🎲</span> 益智小游戏
                </h3>
                <span className="text-[#D4A373] text-[16px] font-bold">查看全部</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {entertainmentData.games.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-4 shadow-sm border border-[#EAE0D5] flex flex-col items-center text-center active:scale-95 transition-transform cursor-pointer">
                    <img src={item.img} alt={item.title} className="w-16 h-16 rounded-2xl mb-3 object-cover" referrerPolicy="no-referrer" />
                    <h4 className="text-[16px] font-bold text-[#5C4633] mb-1 line-clamp-1">{item.title}</h4>
                    <p className="text-[12px] text-[#8B7355] line-clamp-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-100 font-sans">
      {/* Mobile View (Visible only on small screens) */}
      <div className="block lg:hidden h-screen w-full">
        {mobileContentNode}
      </div>

      {/* Desktop View (Visible on large screens) */}
      <div className="hidden lg:flex min-h-screen items-center justify-center p-8 gap-12 max-w-7xl mx-auto">
        
        {/* Mobile Prototype Frame */}
        <div className="relative w-[390px] h-[844px] bg-black rounded-[3rem] p-3 shadow-2xl shrink-0">
          <div className="w-full h-full rounded-[2.5rem] overflow-hidden relative">
            {mobileContentNode}
          </div>
        </div>

        {/* Design Specs */}
        <div className="bg-white p-10 rounded-3xl shadow-xl flex-1 max-w-2xl h-[844px] overflow-y-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">🎨 适老化原型设计说明</h2>
          
          <div className="space-y-8">
            <section>
              <h3 className="text-xl font-bold text-[#D4A373] mb-3 flex items-center gap-2">
                <span className="bg-[#F9F4EE] text-[#D4A373] w-8 h-8 rounded-full flex items-center justify-center text-lg">1</span> 
                色彩与字体适配性
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                <strong>色彩：</strong>主色调选用米白色（<code className="bg-gray-100 px-1 rounded text-sm">#F9F4EE</code>）作为背景，搭配深咖色（<code className="bg-gray-100 px-1 rounded text-sm">#5C4633</code>）文字。这种低饱和度、低对比度的暖色系能够有效减少屏幕眩光，避免纯白背景对中老年人眼睛的刺激，营造温暖、亲和的氛围。<br/><br/>
                <strong>字体：</strong>全局采用无衬线粗体，字号设定为 <strong>18px 及以上</strong>。加粗的笔画和较大的字号能显著提升远距离和老花眼情况下的可读性。排版上增加了行距和段间距，避免文字拥挤造成的阅读压力。
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-[#D4A373] mb-3 flex items-center gap-2">
                <span className="bg-[#F9F4EE] text-[#D4A373] w-8 h-8 rounded-full flex items-center justify-center text-lg">2</span> 
                引导图标视觉逻辑
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                底部设计了三个由小到大排列的向上三角形箭头。<br/><br/>
                <strong>大小与间距：</strong>从上至下依次增大，符合透视原理和向上运动的视觉暗示，间距适中，紧凑而不拥挤。<br/><br/>
                <strong>动效建议：</strong>加入了自下而上的“呼吸+位移”渐显动效（依次延迟 0.2s），像水波纹一样引导视线向上，直观地告诉用户“请往这个方向滑动”，降低了学习成本。
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-[#D4A373] mb-3 flex items-center gap-2">
                <span className="bg-[#F9F4EE] text-[#D4A373] w-8 h-8 rounded-full flex items-center justify-center text-lg">3</span> 
                向上滑动交互实现
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                <strong>交互方式：</strong>整个页面作为一个可拖拽区域。用户在屏幕任意位置向上滑动均可触发。<br/><br/>
                <strong>防误触与反馈：</strong>设定了 50px 的滑动阈值，只有滑动距离超过该值才会触发跳转，避免误触。滑动时页面会有轻微的弹性阻尼反馈，松手后若达到阈值，当前页平滑上移淡出，登录页自下而上滑入，过渡自然流畅。
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-[#D4A373] mb-3 flex items-center gap-2">
                <span className="bg-[#F9F4EE] text-[#D4A373] w-8 h-8 rounded-full flex items-center justify-center text-lg">4</span> 
                登录页适老化设计
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                <strong>超大触控区：</strong>输入框和按钮的高度均达到了 60px 以上，远超常规 App 标准，确保中老年用户手指点击时不会误触。<br/><br/>
                <strong>清晰的表单结构：</strong>采用“上标题、下输入”的垂直布局，避免了左右结构可能带来的视线跳跃。输入框内有明确的占位提示语，且密码框提供了一键“显示/隐藏”功能，方便用户核对输入内容，减少记忆负担。<br/><br/>
                <strong>低认知负荷：</strong>按钮文案直接明了（“登录”、“立即注册”），去除了多余的第三方登录图标等干扰元素，让用户专注核心任务。
              </p>
            </section>
          </div>
        </div>

      </div>

      {/* Agreement Modal */}
      {showAgreementModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-3xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="p-6 border-b border-[#EAE0D5] flex justify-between items-center bg-[#F9F4EE]">
              <h3 className="text-2xl font-bold text-[#5C4633]">用户协议</h3>
              <button 
                onClick={() => setShowAgreementModal(false)}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-[#8B7355] active:scale-95"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1 text-[#5C4633] leading-relaxed space-y-4 text-[16px]">
              <p>欢迎您使用康养伴侣！在您使用本服务前，请认真阅读以下协议内容：</p>
              <h4 className="font-bold text-[18px] mt-4">1. 服务内容</h4>
              <p>本应用为中老年用户提供健康管理、亲情互动、娱乐休闲等适老化服务。</p>
              <h4 className="font-bold text-[18px] mt-4">2. 账号安全</h4>
              <p>您应妥善保管您的账号及密码。因您保管不善可能导致遭受盗号或密码失窃，责任由您自行承担。</p>
              <h4 className="font-bold text-[18px] mt-4">3. 用户行为规范</h4>
              <p>您在使用本服务时，必须遵守国家法律法规，不得发布违法、违规或侵犯他人合法权益的信息。</p>
              <h4 className="font-bold text-[18px] mt-4">4. 免责声明</h4>
              <p>本应用提供的健康建议仅供参考，不能替代专业医生的诊断和治疗。如遇紧急情况，请及时就医或拨打急救电话。</p>
              <p className="mt-8 text-center text-[#8B7355] text-[14px]">更新日期：2023年10月</p>
            </div>
            <div className="p-4 border-t border-[#EAE0D5] bg-[#F9F4EE]">
              <button 
                onClick={() => setShowAgreementModal(false)}
                className="w-full bg-[#D4A373] text-white rounded-xl py-4 text-[20px] font-bold shadow-sm active:scale-95 transition-transform tracking-widest"
              >
                我已阅读并了解
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Privacy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-3xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="p-6 border-b border-[#EAE0D5] flex justify-between items-center bg-[#F9F4EE]">
              <h3 className="text-2xl font-bold text-[#5C4633]">隐私政策</h3>
              <button 
                onClick={() => setShowPrivacyModal(false)}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-[#8B7355] active:scale-95"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1 text-[#5C4633] leading-relaxed space-y-4 text-[16px]">
              <p>我们非常重视您的隐私保护。本政策将帮助您了解我们如何收集、使用和保护您的个人信息：</p>
              <h4 className="font-bold text-[18px] mt-4">1. 信息收集</h4>
              <p>为了提供更好的服务，我们可能会收集您的基本信息（如手机号）、健康数据（如血压、血糖记录）以及设备信息。</p>
              <h4 className="font-bold text-[18px] mt-4">2. 信息使用</h4>
              <p>我们收集的信息将用于：为您提供个性化的健康建议；实现亲情互动功能；改善我们的产品和服务。</p>
              <h4 className="font-bold text-[18px] mt-4">3. 信息保护</h4>
              <p>我们将采取严格的安全措施保护您的个人信息，防止数据泄露、毁损或丢失。未经您的同意，我们不会向第三方共享您的个人信息（法律法规另有规定的除外）。</p>
              <h4 className="font-bold text-[18px] mt-4">4. 您的权利</h4>
              <p>您有权随时查看、修改或删除您的个人信息。如果您对本政策有任何疑问，可以通过“设置-关于我们”联系客服。</p>
              <p className="mt-8 text-center text-[#8B7355] text-[14px]">更新日期：2023年10月</p>
            </div>
            <div className="p-4 border-t border-[#EAE0D5] bg-[#F9F4EE]">
              <button 
                onClick={() => setShowPrivacyModal(false)}
                className="w-full bg-[#D4A373] text-white rounded-xl py-4 text-[20px] font-bold shadow-sm active:scale-95 transition-transform tracking-widest"
              >
                我已阅读并了解
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
