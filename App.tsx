
// Fix: Change React import to namespace import
import * as React from 'react';
import type { CoinPackage, Commenter } from './types.ts';
import Header from './components/Header.tsx';
import UserInfoCard from './components/UserInfoCard.tsx';
import RechargeForAnotherAccount from './components/RechargeForAnotherAccount.tsx';
import RechargeSection from './components/RechargeSection.tsx';
import PromoBanner from './components/PromoBanner.tsx';
import Footer from './components/Footer.tsx';
import CustomCoinModal from './components/CustomCoinModal.tsx';
import OrderSummaryModal from './components/OrderSummaryModal.tsx';
import ProcessingPaymentModal from './components/ProcessingPaymentModal.tsx';
import PaymentSuccessModal from './components/PaymentSuccessModal.tsx';

const COIN_PACKAGES: CoinPackage[] = [
  { id: 1, coins: 70, price: 0.74 },
  { id: 2, coins: 350, price: 3.71 },
  { id: 3, coins: 1000, price: 10.60 },
  { id: 4, coins: 2500, price: 26.50 },
  { id: 5, coins: 5000, price: 53.00 },
  { id: 6, coins: 7500, price: 79.50 },
  { id: 7, coins: 14000, price: 148.40 },
  { id: 8, coins: null, price: null, isCustom: true },
];

// --- MOCK DATA: Dữ liệu người bình luận giả lập ---
// Thay thế phần này bằng lời gọi API thật tới server của bạn
const MOCK_COMMENTERS: Commenter[] = [
    { id: 'user123', name: 'hoa_hong_co_gai', avatarUrl: 'https://i.pravatar.cc/150?u=user123' },
    { id: 'user456', name: 'sieu_nhan_gao', avatarUrl: 'https://i.pravatar.cc/150?u=user456' },
    { id: 'user789', name: 'an_vat_ha_noi', avatarUrl: 'https://i.pravatar.cc/150?u=user789' },
    { id: 'user101', name: 'gaming_pro', avatarUrl: 'https://i.pravatar.cc/150?u=user101' },
    { id: 'user112', name: 'tiktok_lover', avatarUrl: 'https://i.pravatar.cc/150?u=user112' },
];

const fetchCommenters = async (): Promise<Commenter[]> => {
    console.log("Fetching commenters from server...");
    // Giả lập độ trễ mạng
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log("Fetched commenters:", MOCK_COMMENTERS);
    return MOCK_COMMENTERS;
};
// --- KẾT THÚC MOCK DATA ---


// Fix: Correctly type the functional component using React.FC
const App: React.FC = () => {
  // Fix: Qualify hooks with React namespace
  const [selectedPackageId, setSelectedPackageId] = React.useState<number>(3); // Default to 1000 coins package
  const [rechargeUsername, setRechargeUsername] = React.useState<string>('');
  
  const [isCustomModalOpen, setIsCustomModalOpen] = React.useState(false);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = React.useState(false);
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = React.useState(false);
  const [lastTransaction, setLastTransaction] = React.useState<{ coins: number; username: string; isGift: boolean; } | null>(null);
  const [customCoinAmount, setCustomCoinAmount] = React.useState('');

  // State cho tính năng gợi ý người dùng
  const [commenters, setCommenters] = React.useState<Commenter[]>([]);
  const [isSuggestionListVisible, setIsSuggestionListVisible] = React.useState(false);
  const rechargeComponentRef = React.useRef<HTMLDivElement>(null);


  const [username, setUsername] = React.useState<string>(() => {
    return localStorage.getItem('rechargeAppUsername') || 'ducanhus02';
  });
  const [coinBalance, setCoinBalance] = React.useState<number>(() => {
    const savedBalance = localStorage.getItem('rechargeAppCoinBalance');
    if (savedBalance) {
      const balance = parseInt(savedBalance, 10);
      return !isNaN(balance) ? balance : 999999999;
    }
    return 999999999;
  });
  const [avatarUrl, setAvatarUrl] = React.useState<string | null>(() => {
    return localStorage.getItem('rechargeAppAvatarUrl');
  });

  React.useEffect(() => {
    localStorage.setItem('rechargeAppUsername', username);
    localStorage.setItem('rechargeAppCoinBalance', coinBalance.toString());
    if (avatarUrl) {
      localStorage.setItem('rechargeAppAvatarUrl', avatarUrl);
    } else {
      localStorage.removeItem('rechargeAppAvatarUrl');
    }
  }, [username, coinBalance, avatarUrl]);

  // Lấy danh sách người bình luận khi ứng dụng khởi chạy
  React.useEffect(() => {
      fetchCommenters().then(setCommenters);
  }, []);

  // Xử lý ẩn danh sách gợi ý khi click ra ngoài
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (rechargeComponentRef.current && !rechargeComponentRef.current.contains(event.target as Node)) {
            setIsSuggestionListVisible(false);
        }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
        document.removeEventListener("mousedown", handleClickOutside);
    };
}, []);


  const selectedPackage = React.useMemo((): CoinPackage => {
    const pkg = COIN_PACKAGES.find(p => p.id === selectedPackageId);
    if (pkg?.isCustom) {
      const coins = parseInt(customCoinAmount, 10);
      const price = !isNaN(coins) ? coins * 0.0106 : null;
      return {
        id: pkg.id,
        coins: isNaN(coins) ? null : coins,
        price: price,
        isCustom: true,
      };
    }
    return pkg || COIN_PACKAGES[0];
  }, [selectedPackageId, customCoinAmount]);
  
  const targetUsernameForSummary = rechargeUsername && rechargeUsername !== '@'
    ? (rechargeUsername.startsWith('@') ? rechargeUsername.substring(1) : rechargeUsername)
    : username;

  const handleOpenCustomModal = () => {
    const currentAmount = parseInt(customCoinAmount, 10);
    if(isNaN(currentAmount) || currentAmount < 30) {
      setCustomCoinAmount(''); 
    }
    setIsCustomModalOpen(true);
  }
  
  const handleCloseCustomModal = () => {
    setIsCustomModalOpen(false);
    const amount = parseInt(customCoinAmount, 10);
    if (isNaN(amount) || amount < 30) {
      setSelectedPackageId(3);
      setCustomCoinAmount('');
    }
  }

  const handleRecharge = () => {
      setIsCustomModalOpen(false);
      setIsSummaryModalOpen(true);
  }

  const handlePayment = () => {
    const isRechargingForOther = targetUsernameForSummary !== username;
    const coinsToTransact = selectedPackage.coins || 0;

    if (coinBalance < coinsToTransact) {
        alert("Insufficient coin balance to complete this transaction.");
        return;
    }

    setIsProcessing(true);
    const transactionDetails = {
        coins: coinsToTransact,
        username: targetUsernameForSummary,
        isGift: isRechargingForOther
    };

    setTimeout(() => {
        if (coinsToTransact > 0) {
            // Always deduct from balance on successful payment
            setCoinBalance(prevBalance => prevBalance - coinsToTransact);
        }
        
        setIsProcessing(false);
        setIsSummaryModalOpen(false);
        setLastTransaction(transactionDetails);
        setIsSuccessModalOpen(true);

        setTimeout(() => {
            setIsSuccessModalOpen(false);
            // Reset state for next transaction
            setSelectedPackageId(3);
            setCustomCoinAmount('');
            setRechargeUsername('');
        }, 4000); // Show success message for 4 seconds

    }, 4000); // Simulate processing for 4 seconds
  };
  
  const handleUserSelect = (selectedUsername: string) => {
      setRechargeUsername(`@${selectedUsername}`);
      setIsSuggestionListVisible(false);
  }

  const purchasePrice = selectedPackage.price ?? 0;
  const isModalOpen = isCustomModalOpen || isSummaryModalOpen || isSuccessModalOpen;

  return (
    <>
      <div 
        className={`max-w-md mx-auto bg-gray-100 min-h-screen font-sans transition-all duration-300 ${isModalOpen || isProcessing ? 'blur-sm brightness-90 fixed inset-0 overflow-hidden' : ''}`}
      >
        <div className="bg-white">
          <Header />
        </div>
        <main className="p-4 pb-48">
          <div className="space-y-4">
            <UserInfoCard 
              username={username}
              onUsernameChange={setUsername}
              coinBalance={coinBalance}
              onCoinBalanceChange={setCoinBalance}
              avatarUrl={avatarUrl}
              onAvatarChange={setAvatarUrl}
            />
            <div ref={rechargeComponentRef}>
              <RechargeForAnotherAccount 
                username={rechargeUsername}
                onUsernameChange={setRechargeUsername}
                onInputClick={() => setIsSuggestionListVisible(true)}
                commenters={commenters}
                isSuggestionListVisible={isSuggestionListVisible}
                onUserSelect={handleUserSelect}
              />
            </div>
            <RechargeSection
              packages={COIN_PACKAGES}
              selectedPackageId={selectedPackage.id}
              onSelectPackage={setSelectedPackageId}
              onCustomClick={handleOpenCustomModal}
            />
            <PromoBanner />
          </div>
        </main>
        <Footer purchasePrice={purchasePrice} onPurchaseClick={() => setIsSummaryModalOpen(true)} />
      </div>

      <CustomCoinModal 
        isOpen={isCustomModalOpen}
        onClose={handleCloseCustomModal}
        value={customCoinAmount}
        onValueChange={setCustomCoinAmount}
        onRecharge={handleRecharge}
      />

      <OrderSummaryModal 
        isOpen={isSummaryModalOpen && !isProcessing}
        onClose={() => setIsSummaryModalOpen(false)}
        username={targetUsernameForSummary}
        selectedPackage={selectedPackage}
        onPay={handlePayment}
        isProcessing={isProcessing}
      />

      <ProcessingPaymentModal isOpen={isProcessing} />

      <PaymentSuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        transactionDetails={lastTransaction}
      />
      
    </>
  );
};

export default App;
