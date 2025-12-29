import { motion } from 'framer-motion';
import { Share2, Gift, RefreshCw, Users, Copy, Check, Heart, Sparkles, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import type { AnimalCharacter } from '../data/animals';
import { useState } from 'react';

interface ResultScreenProps {
  animal: AnimalCharacter;
  onRestart: () => void;
  onShare: () => void;
}

const ResultScreen = ({ animal, onRestart, onShare }: ResultScreenProps) => {
  const [couponCopied, setCouponCopied] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [countdown] = useState({ hours: 23, minutes: 45, seconds: 12 });

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText(`WEDDING-${animal.id.toUpperCase()}-2024`);
    setCouponCopied(true);
    setTimeout(() => setCouponCopied(false), 2000);
  };

  const handleShare = async () => {
    const shareText = `나는 ${animal.emoji}${animal.koreanName} ${animal.title}!\n"${animal.quote}"\n\n나의 웨딩 동물 캐릭터는?\n`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: '웨딩 동물 캐릭터 테스트',
          text: shareText,
          url: window.location.href,
        });
      } catch (err) {
        onShare();
      }
    } else {
      navigator.clipboard.writeText(shareText + window.location.href);
      onShare();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-blue-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Result Card */}
        <motion.div
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header with gradient */}
          <div
            className="p-8 text-center relative overflow-hidden"
            style={{ background: animal.color.gradient }}
          >
            {/* Sparkles animation */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="absolute top-4 left-4 text-white/50" size={20} />
              <Sparkles className="absolute top-8 right-8 text-white/50" size={16} />
              <Sparkles className="absolute bottom-6 left-10 text-white/50" size={14} />
            </motion.div>

            {/* Main emoji with animation */}
            <motion.div
              className="text-8xl mb-4"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            >
              {animal.emoji}
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-2xl font-extrabold text-white drop-shadow-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              당신은 "{animal.koreanName} 신부/신랑"!
            </motion.h1>
            <motion.p
              className="text-xl text-white/90 font-medium mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {animal.title}
            </motion.p>

            {/* Rarity badge */}
            <motion.div
              className="mt-4 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              📊 전체의 {animal.rarity}%만 이 유형!
            </motion.div>
          </div>

          {/* Quote section */}
          <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-b">
            <motion.p
              className="text-lg text-gray-700 text-center font-medium italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              "{animal.quote}"
            </motion.p>
          </div>

          {/* Details section */}
          <div className="p-6">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-full flex items-center justify-between py-2 text-gray-600"
            >
              <span className="font-medium">상세 설명 보기</span>
              {showDetails ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>

            <motion.div
              initial={false}
              animate={{ height: showDetails ? 'auto' : 0, opacity: showDetails ? 1 : 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-4 pt-4">
                {/* Traits */}
                <div>
                  <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                    <span className="text-purple-500">🎯</span> 특징
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {animal.traits.map((trait, i) => (
                      <span key={i} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Strengths */}
                <div>
                  <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                    <span className="text-green-500">✨</span> 장점
                  </h3>
                  <ul className="space-y-1">
                    {animal.strengths.map((strength, i) => (
                      <li key={i} className="text-gray-600 flex items-center gap-2">
                        <span className="text-green-400">✓</span> {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div>
                  <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                    <span className="text-orange-500">⚠️</span> 주의점
                  </h3>
                  <ul className="space-y-1">
                    {animal.weaknesses.map((weakness, i) => (
                      <li key={i} className="text-gray-600 flex items-center gap-2">
                        <span className="text-orange-400">•</span> {weakness}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Coupon section */}
          <motion.div
            className="mx-6 mb-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-4 border-2 border-dashed border-yellow-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-start gap-3">
              <div className="text-3xl">🎁</div>
              <div className="flex-1">
                <h3 className="font-bold text-orange-700">{animal.coupon.title}</h3>
                <p className="text-orange-600 text-sm mt-1">{animal.coupon.description}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                  <Clock size={12} />
                  <span>{animal.coupon.validDays}일 내 사용 가능</span>
                </div>
              </div>
            </div>
            <motion.button
              onClick={() => setShowCouponModal(true)}
              className="w-full mt-4 bg-gradient-to-r from-orange-400 to-yellow-400 text-white font-bold py-3 rounded-xl shadow-md flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Gift size={18} />
              쿠폰 받기
            </motion.button>
          </motion.div>

          {/* Recommended Package */}
          <motion.div
            className="mx-6 mb-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 border border-purple-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="font-bold text-purple-700 flex items-center gap-2">
              {animal.recommendedPackage.emoji} 추천 패키지
            </h3>
            <p className="font-medium text-purple-800 mt-1">{animal.recommendedPackage.name}</p>
            <p className="text-gray-600 text-sm mt-1">{animal.recommendedPackage.description}</p>
            <motion.button
              className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-xl shadow-md flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              💍 패키지 구경하기
            </motion.button>
          </motion.div>

          {/* Action buttons */}
          <div className="p-6 space-y-3">
            <motion.button
              onClick={handleShare}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Share2 size={20} />
              결과 공유하기
            </motion.button>

            <div className="grid grid-cols-2 gap-3">
              <motion.button
                onClick={onRestart}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <RefreshCw size={18} />
                다시하기
              </motion.button>

              <motion.button
                className="bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 font-medium py-3 rounded-xl flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Users size={18} />
                커플 매칭
              </motion.button>
            </div>
          </div>

          {/* Friend invite section */}
          <div className="mx-6 mb-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-4 border border-blue-200">
            <h3 className="font-bold text-blue-700 flex items-center gap-2 mb-2">
              <Heart size={18} className="text-pink-500" />
              친구도 테스트해보라고 알려주세요!
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              친구 초대하고 추가 혜택 받기:
            </p>
            <ul className="text-sm text-gray-600 space-y-1 mb-4">
              <li>👉 친구 1명당 3,000 포인트</li>
              <li>👉 5명 초대 시 패키지 5% 추가 할인</li>
              <li>👉 10명 초대 시 부케 무료 쿠폰</li>
            </ul>
            <motion.button
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-3 rounded-xl shadow-md"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              친구 초대하기
            </motion.button>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="text-center mt-6 text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          💍 특별한 결혼식을 준비하는 당신을 응원합니다 💍
        </motion.div>
      </div>

      {/* Coupon Modal */}
      {showCouponModal && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowCouponModal(false)}
        >
          <motion.div
            className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">축하합니다!</h2>
              <p className="text-gray-600 mb-4">
                {animal.emoji} {animal.koreanName}형 전용 쿠폰이 발급되었습니다!
              </p>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border-2 border-dashed border-yellow-300 mb-4">
                <p className="text-2xl font-bold text-orange-600">{animal.coupon.discount}</p>
                <p className="text-gray-600 text-sm mt-1">{animal.coupon.description}</p>
              </div>

              <div className="bg-gray-100 rounded-lg p-3 mb-4">
                <p className="text-xs text-gray-500 mb-1">쿠폰 코드</p>
                <p className="font-mono font-bold text-gray-800">WEDDING-{animal.id.toUpperCase()}-2024</p>
              </div>

              <motion.button
                onClick={handleCopyCoupon}
                className="w-full bg-gradient-to-r from-orange-400 to-yellow-400 text-white font-bold py-3 rounded-xl shadow-md flex items-center justify-center gap-2 mb-3"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {couponCopied ? (
                  <>
                    <Check size={18} />
                    복사 완료!
                  </>
                ) : (
                  <>
                    <Copy size={18} />
                    쿠폰 코드 복사
                  </>
                )}
              </motion.button>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <Clock size={14} />
                <span>⏰ 남은 시간: {countdown.hours}:{countdown.minutes}:{countdown.seconds}</span>
              </div>

              <button
                onClick={() => setShowCouponModal(false)}
                className="mt-4 text-gray-500 text-sm underline"
              >
                닫기
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default ResultScreen;
