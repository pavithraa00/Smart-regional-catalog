import { useEffect, useRef, useState } from "react";
import "./App.css";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";

function App() {
  // ===============================
  // LOGIN STATE
  // ===============================

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [retailer, setRetailer] = useState(() => {
    const savedRetailer = localStorage.getItem("retailer");
    return savedRetailer ? JSON.parse(savedRetailer) : null;
  });

  const [showLogin, setShowLogin] = useState(false);
  const [authMode, setAuthMode] = useState("user");
  const [showUserRegister, setShowUserRegister] = useState(false);
  const [showRetailerRegister, setShowRetailerRegister] = useState(false);

const [retailerShopName, setRetailerShopName] = useState("");
const [retailerOwnerName, setRetailerOwnerName] = useState("");
const [retailerEmail, setRetailerEmail] = useState("");
const [retailerPassword, setRetailerPassword] = useState("");
const [retailerWhatsApp, setRetailerWhatsApp] = useState("");

const [isRetailerRegistering, setIsRetailerRegistering] = useState(false);


  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [isUserLoggingIn, setIsUserLoggingIn] = useState(false);
  const [isUserRegistering, setIsUserRegistering] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isSavingProduct, setIsSavingProduct] = useState(false);
  const [deletingProductId, setDeletingProductId] = useState(null);

  // ===============================
  // RETAILER PRODUCTS STATE
  // ===============================

  const [retailerProducts, setRetailerProducts] = useState([]);

  const [showProductForm, setShowProductForm] = useState(false);

  const [editingProductId, setEditingProductId] = useState(null);

  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image_url: "",
    stock: "",
  });

  // ===============================
  // PUBLIC PRODUCTS STATE
  // ===============================

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutEmail, setCheckoutEmail] = useState("");
  const [checkoutPhone, setCheckoutPhone] = useState("");
  const [checkoutAddress, setCheckoutAddress] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Customer account features
  const [showAccount, setShowAccount] = useState(false);
  const [accountTab, setAccountTab] = useState("track");
  const [accountOrders, setAccountOrders] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [myReviews, setMyReviews] = useState([]);
  const [accountLoading, setAccountLoading] = useState(false);
  const [accountError, setAccountError] = useState("");
  const [productReviewSummary, setProductReviewSummary] = useState({ average_rating: 0, review_count: 0, reviews: [] });
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [savingReview, setSavingReview] = useState(false);

  // Retailer order management
  const [retailerOrders, setRetailerOrders] = useState([]);
  const [retailerOrdersLoading, setRetailerOrdersLoading] = useState(false);
  const [retailerOrdersError, setRetailerOrdersError] = useState("");
  const [retailerStatusSelections, setRetailerStatusSelections] = useState({});
// Retailer Analytics and Inventory Alerts
const [retailerAnalytics, setRetailerAnalytics] = useState(null);
const [inventoryAlerts, setInventoryAlerts] = useState([]);
const [inventoryThreshold, setInventoryThreshold] = useState(5);
const [retailerInsightsLoading, setRetailerInsightsLoading] = useState(false);
const [retailerInsightsError, setRetailerInsightsError] = useState("");
  // ===============================
  // SHOPPING CART STATE
  // ===============================

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Error loading cart:", error);
      return [];
    }
  });

  const [lastAddedProductId, setLastAddedProductId] = useState(null);

  // ===============================
  // TRANSLATION STATE
  // ===============================

  const [translatedProducts, setTranslatedProducts] = useState({});
  const [translatingProducts, setTranslatingProducts] = useState({});

  // Keeps translation results between renders
  // without triggering useEffect again.
  const translationCacheRef = useRef({});

  // ===============================
  // THEME
  // ===============================

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // ===============================
  // LANGUAGE
  // ===============================

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });

  // ===============================
  // SARVAM LANGUAGE CODES
  // ===============================

  const translationLanguageCodes = {
    en: "en-IN",
    te: "te-IN",
    hi: "hi-IN",
    ta: "ta-IN",
    kn: "kn-IN",
    ml: "ml-IN",
  };

  // ===============================
  // UI TRANSLATIONS
  // ===============================

  const translations = {
    // ============================
    // ENGLISH
    // ============================

    en: {
      home: "Home",
      products: "Products",
      about: "About",
      login: "Login",
      logout: "Logout",

      retailerLogin: "Retailer Login",
      cart: "Cart",
      myCart: "My Cart",
      quantity: "Quantity",
      subtotal: "Subtotal",
      total: "Total",
      remove: "Remove",
      emptyCart: "Your cart is empty.",
      continueShopping: "Continue Shopping",
      proceedToCheckout: "Proceed to Checkout",
      decrease: "Decrease quantity",
      increase: "Increase quantity",
      userLogin: "Customer Login",
      userRegister: "Create Customer Account",
      customerName: "Full Name",
      createAccount: "Create Account",
      noAccount: "Don't have an account? Register",
      alreadyHaveAccount: "Already have an account? Login",
      welcomeCustomer: "Welcome",

      discoverProducts: "Discover Products",
      fromLocalRetailers: "From Local Retailers",
      exploreProducts: "Explore Products",

      availableProducts: "Available Products",
      ourCatalogue: "OUR CATALOGUE",
      searchPlaceholder: "Search products or shops...",
      all: "All",

      loading: "Loading products...",
      noProducts: "No products found.",
      unableToLoad: "Unable to load products.",

      localRegionalSmart: "LOCAL • REGIONAL • SMART",

      aboutProject: "ABOUT THE PROJECT",
      supportingLocal: "Supporting Local Businesses",

      dashboard: "RETAILER DASHBOARD",
      welcome: "Welcome",
      owner: "Owner",
      email: "Email",
      retailerId: "Retailer ID",

      myStore: "MY STORE",
      myProducts: "My Products",
      addProduct: "Add Product",
      cancel: "Cancel",

      addNewProduct: "Add New Product",
      editProduct: "Edit Product",
      productName: "Product Name",
      description: "Description",
      price: "Price",
      category: "Category",
      imageUrl: "Image URL",
      stock: "Stock",

      saveProduct: "Save Product",
      saveChanges: "Save Changes",

      noProductsYet: "You have no products yet.",
      edit: "Edit",
      delete: "Delete",

      loginSuccessful: "Login successful!",
      productAdded: "Product added successfully!",
      productUpdated: "Product updated successfully!",
      productDeleted: "Product deleted successfully!",
      confirmDelete: "Are you sure you want to delete this product?",
      imageUnavailable: "Image unavailable",
      noImage: "No Image",

      translating: "Translating...",
      translationFailed: "Translation unavailable",

      catalogueDescription:
        "Explore products from local shops and discover regional products in one convenient catalogue.",

      aboutDescription:
        "Smart Regional Catalogue connects customers with products offered by local retailers through a simple digital platform.",
    },

    // ============================
    // TELUGU
    // ============================

    te: {
      home: "హోమ్",
      products: "ఉత్పత్తులు",
      about: "మా గురించి",
      login: "లాగిన్",
      logout: "లాగ్ అవుట్",

      retailerLogin: "రిటైలర్ లాగిన్",
      cart: "కార్ట్",
      myCart: "నా కార్ట్",
      quantity: "పరిమాణం",
      subtotal: "ఉప మొత్తం",
      total: "మొత్తం",
      remove: "తొలగించండి",
      emptyCart: "మీ కార్ట్ ఖాళీగా ఉంది.",
      continueShopping: "షాపింగ్ కొనసాగించండి",
      proceedToCheckout: "చెక్‌అవుట్‌కు కొనసాగండి",
      decrease: "పరిమాణం తగ్గించండి",
      increase: "పరిమాణం పెంచండి",

      discoverProducts: "ఉత్పత్తులను కనుగొనండి",
      fromLocalRetailers: "స్థానిక రిటైలర్ల నుండి",
      exploreProducts: "ఉత్పత్తులను చూడండి",

      availableProducts: "అందుబాటులో ఉన్న ఉత్పత్తులు",
      ourCatalogue: "మా కేటలాగ్",
      searchPlaceholder: "ఉత్పత్తులు లేదా దుకాణాలను వెతకండి...",
      all: "అన్నీ",

      loading: "ఉత్పత్తులు లోడ్ అవుతున్నాయి...",
      noProducts: "ఉత్పత్తులు ఏవీ కనుగొనబడలేదు.",
      unableToLoad: "ఉత్పత్తులను లోడ్ చేయడం సాధ్యం కాలేదు.",

      localRegionalSmart: "స్థానిక • ప్రాంతీయ • స్మార్ట్",

      aboutProject: "ప్రాజెక్ట్ గురించి",
      supportingLocal: "స్థానిక వ్యాపారాలకు మద్దతు",

      dashboard: "రిటైలర్ డ్యాష్‌బోర్డ్",
      welcome: "స్వాగతం",
      owner: "యజమాని",
      email: "ఇమెయిల్",
      retailerId: "రిటైలర్ ID",

      myStore: "నా దుకాణం",
      myProducts: "నా ఉత్పత్తులు",
      addProduct: "ఉత్పత్తిని జోడించండి",
      cancel: "రద్దు చేయండి",

      addNewProduct: "కొత్త ఉత్పత్తిని జోడించండి",
      editProduct: "ఉత్పత్తిని సవరించండి",
      productName: "ఉత్పత్తి పేరు",
      description: "వివరణ",
      price: "ధర",
      category: "వర్గం",
      imageUrl: "చిత్రం URL",
      stock: "స్టాక్",

      saveProduct: "ఉత్పత్తిని సేవ్ చేయండి",
      saveChanges: "మార్పులను సేవ్ చేయండి",

      noProductsYet: "మీ వద్ద ఇంకా ఉత్పత్తులు లేవు.",
      edit: "సవరించండి",
      delete: "తొలగించండి",

      loginSuccessful: "లాగిన్ విజయవంతమైంది!",
      productAdded: "ఉత్పత్తి విజయవంతంగా జోడించబడింది!",
      productUpdated: "ఉత్పత్తి విజయవంతంగా నవీకరించబడింది!",
      productDeleted: "ఉత్పత్తి విజయవంతంగా తొలగించబడింది!",
      confirmDelete:
        "మీరు ఈ ఉత్పత్తిని తొలగించాలనుకుంటున్నారా?",
      imageUnavailable: "చిత్రం అందుబాటులో లేదు",
      noImage: "చిత్రం లేదు",

      translating: "అనువదిస్తోంది...",
      translationFailed: "అనువాదం అందుబాటులో లేదు",

      catalogueDescription:
        "స్థానిక దుకాణాల నుండి ఉత్పత్తులను అన్వేషించండి మరియు ప్రాంతీయ ఉత్పత్తులను ఒకే కేటలాగ్‌లో కనుగొనండి.",

      aboutDescription:
        "Smart Regional Catalogue స్థానిక రిటైలర్లు అందించే ఉత్పత్తులను వినియోగదారులతో సులభమైన డిజిటల్ ప్లాట్‌ఫారమ్ ద్వారా అనుసంధానిస్తుంది.",
    },

    // ============================
    // HINDI
    // ============================

    hi: {
      home: "होम",
      products: "उत्पाद",
      about: "हमारे बारे में",
      login: "लॉगिन",
      logout: "लॉग आउट",

      retailerLogin: "रिटेलर लॉगिन",
      cart: "कार्ट",
      myCart: "मेरा कार्ट",
      quantity: "मात्रा",
      subtotal: "उप-योग",
      total: "कुल",
      remove: "हटाएं",
      emptyCart: "आपका कार्ट खाली है।",
      continueShopping: "खरीदारी जारी रखें",
      proceedToCheckout: "चेकआउट के लिए आगे बढ़ें",
      decrease: "मात्रा घटाएं",
      increase: "मात्रा बढ़ाएं",

      discoverProducts: "उत्पाद खोजें",
      fromLocalRetailers: "स्थानीय रिटेलरों से",
      exploreProducts: "उत्पाद देखें",

      availableProducts: "उपलब्ध उत्पाद",
      ourCatalogue: "हमारा कैटलॉग",
      searchPlaceholder: "उत्पाद या दुकान खोजें...",
      all: "सभी",

      loading: "उत्पाद लोड हो रहे हैं...",
      noProducts: "कोई उत्पाद नहीं मिला।",
      unableToLoad: "उत्पाद लोड नहीं किए जा सके।",

      localRegionalSmart: "स्थानीय • क्षेत्रीय • स्मार्ट",

      aboutProject: "परियोजना के बारे में",
      supportingLocal: "स्थानीय व्यवसायों का समर्थन",

      dashboard: "रिटेलर डैशबोर्ड",
      welcome: "स्वागत है",
      owner: "मालिक",
      email: "ईमेल",
      retailerId: "रिटेलर आईडी",

      myStore: "मेरी दुकान",
      myProducts: "मेरे उत्पाद",
      addProduct: "उत्पाद जोड़ें",
      cancel: "रद्द करें",

      addNewProduct: "नया उत्पाद जोड़ें",
      editProduct: "उत्पाद संपादित करें",
      productName: "उत्पाद का नाम",
      description: "विवरण",
      price: "कीमत",
      category: "श्रेणी",
      imageUrl: "इमेज URL",
      stock: "स्टॉक",

      saveProduct: "उत्पाद सहेजें",
      saveChanges: "बदलाव सहेजें",

      noProductsYet: "आपके पास अभी कोई उत्पाद नहीं है।",
      edit: "संपादित करें",
      delete: "हटाएं",

      loginSuccessful: "लॉगिन सफल रहा!",
      productAdded: "उत्पाद सफलतापूर्वक जोड़ा गया!",
      productUpdated: "उत्पाद सफलतापूर्वक अपडेट किया गया!",
      productDeleted: "उत्पाद सफलतापूर्वक हटाया गया!",
      confirmDelete:
        "क्या आप वाकई इस उत्पाद को हटाना चाहते हैं?",
      imageUnavailable: "इमेज उपलब्ध नहीं है",
      noImage: "कोई इमेज नहीं",

      translating: "अनुवाद हो रहा है...",
      translationFailed: "अनुवाद उपलब्ध नहीं है",

      catalogueDescription:
        "स्थानीय दुकानों के उत्पाद खोजें और क्षेत्रीय उत्पादों को एक ही सुविधाजनक कैटलॉग में देखें।",

      aboutDescription:
        "Smart Regional Catalogue एक सरल डिजिटल प्लेटफ़ॉर्म के माध्यम से स्थानीय रिटेलरों द्वारा उपलब्ध उत्पादों को ग्राहकों से जोड़ता है।",
    },

    // ============================
    // TAMIL
    // ============================

    ta: {
      home: "முகப்பு",
      products: "தயாரிப்புகள்",
      about: "எங்களைப் பற்றி",
      login: "உள்நுழை",
      logout: "வெளியேறு",

      retailerLogin: "சில்லறை விற்பனையாளர் உள்நுழைவு",
      cart: "வண்டி",
      myCart: "என் வண்டி",
      quantity: "அளவு",
      subtotal: "கூட்டுத்தொகை",
      total: "மொத்தம்",
      remove: "நீக்கு",
      emptyCart: "உங்கள் வண்டி காலியாக உள்ளது.",
      continueShopping: "ஷாப்பிங்கைத் தொடரவும்",
      proceedToCheckout: "செக்அவுட்டிற்குச் செல்லவும்",
      decrease: "அளவைக் குறைக்கவும்",
      increase: "அளவை அதிகரிக்கவும்",

      discoverProducts: "தயாரிப்புகளைக் கண்டறியுங்கள்",
      fromLocalRetailers: "உள்ளூர் சில்லறை விற்பனையாளர்களிடமிருந்து",
      exploreProducts: "தயாரிப்புகளைப் பாருங்கள்",

      availableProducts: "கிடைக்கும் தயாரிப்புகள்",
      ourCatalogue: "எங்கள் பட்டியல்",
      searchPlaceholder: "தயாரிப்புகள் அல்லது கடைகளைத் தேடுங்கள்...",
      all: "அனைத்தும்",

      loading: "தயாரிப்புகள் ஏற்றப்படுகின்றன...",
      noProducts: "தயாரிப்புகள் எதுவும் கிடைக்கவில்லை.",
      unableToLoad: "தயாரிப்புகளை ஏற்ற முடியவில்லை.",

      localRegionalSmart: "உள்ளூர் • பிராந்திய • ஸ்மார்ட்",

      aboutProject: "திட்டத்தைப் பற்றி",
      supportingLocal: "உள்ளூர் வணிகங்களுக்கு ஆதரவு",

      dashboard: "சில்லறை விற்பனையாளர் டாஷ்போர்டு",
      welcome: "வரவேற்கிறோம்",
      owner: "உரிமையாளர்",
      email: "மின்னஞ்சல்",
      retailerId: "சில்லறை விற்பனையாளர் ID",

      myStore: "என் கடை",
      myProducts: "என் தயாரிப்புகள்",
      addProduct: "தயாரிப்பைச் சேர்க்கவும்",
      cancel: "ரத்து செய்",

      addNewProduct: "புதிய தயாரிப்பைச் சேர்க்கவும்",
      editProduct: "தயாரிப்பைத் திருத்தவும்",
      productName: "தயாரிப்பு பெயர்",
      description: "விளக்கம்",
      price: "விலை",
      category: "வகை",
      imageUrl: "பட URL",
      stock: "ஸ்டாக்",

      saveProduct: "தயாரிப்பைச் சேமிக்கவும்",
      saveChanges: "மாற்றங்களைச் சேமிக்கவும்",

      noProductsYet: "உங்களிடம் இன்னும் தயாரிப்புகள் இல்லை.",
      edit: "திருத்து",
      delete: "நீக்கு",

      loginSuccessful: "உள்நுழைவு வெற்றிகரமாக முடிந்தது!",
      productAdded: "தயாரிப்பு வெற்றிகரமாக சேர்க்கப்பட்டது!",
      productUpdated: "தயாரிப்பு வெற்றிகரமாக புதுப்பிக்கப்பட்டது!",
      productDeleted: "தயாரிப்பு வெற்றிகரமாக நீக்கப்பட்டது!",
      confirmDelete:
        "இந்த தயாரிப்பை நிச்சயமாக நீக்க விரும்புகிறீர்களா?",
      imageUnavailable: "படம் கிடைக்கவில்லை",
      noImage: "படம் இல்லை",

      translating: "மொழிபெயர்க்கப்படுகிறது...",
      translationFailed: "மொழிபெயர்ப்பு கிடைக்கவில்லை",

      catalogueDescription:
        "உள்ளூர் கடைகளிலிருந்து தயாரிப்புகளை ஆராய்ந்து, பிராந்திய தயாரிப்புகளை ஒரே வசதியான பட்டியலில் கண்டறியுங்கள்.",

      aboutDescription:
        "Smart Regional Catalogue உள்ளூர் சில்லறை விற்பனையாளர்கள் வழங்கும் தயாரிப்புகளை எளிய டிஜிட்டல் தளத்தின் மூலம் வாடிக்கையாளர்களுடன் இணைக்கிறது.",
    },

    // ============================
    // KANNADA
    // ============================

    kn: {
      home: "ಮುಖಪುಟ",
      products: "ಉತ್ಪನ್ನಗಳು",
      about: "ನಮ್ಮ ಬಗ್ಗೆ",
      login: "ಲಾಗಿನ್",
      logout: "ಲಾಗ್ ಔಟ್",

      retailerLogin: "ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿ ಲಾಗಿನ್",
      cart: "ಕಾರ್ಟ್",
      myCart: "ನನ್ನ ಕಾರ್ಟ್",
      quantity: "ಪ್ರಮಾಣ",
      subtotal: "ಉಪಮೊತ್ತ",
      total: "ಒಟ್ಟು",
      remove: "ಅಳಿಸಿ",
      emptyCart: "ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ.",
      continueShopping: "ಶಾಪಿಂಗ್ ಮುಂದುವರಿಸಿ",
      proceedToCheckout: "ಚೆಕ್ಔಟ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ",
      decrease: "ಪ್ರಮಾಣ ಕಡಿಮೆ ಮಾಡಿ",
      increase: "ಪ್ರಮಾಣ ಹೆಚ್ಚಿಸಿ",

      discoverProducts: "ಉತ್ಪನ್ನಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ",
      fromLocalRetailers: "ಸ್ಥಳೀಯ ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿಗಳಿಂದ",
      exploreProducts: "ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ",

      availableProducts: "ಲಭ್ಯವಿರುವ ಉತ್ಪನ್ನಗಳು",
      ourCatalogue: "ನಮ್ಮ ಕ್ಯಾಟಲಾಗ್",
      searchPlaceholder: "ಉತ್ಪನ್ನಗಳು ಅಥವಾ ಅಂಗಡಿಗಳನ್ನು ಹುಡುಕಿ...",
      all: "ಎಲ್ಲಾ",

      loading: "ಉತ್ಪನ್ನಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
      noProducts: "ಯಾವುದೇ ಉತ್ಪನ್ನಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
      unableToLoad: "ಉತ್ಪನ್ನಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

      localRegionalSmart: "ಸ್ಥಳೀಯ • ಪ್ರಾದೇಶಿಕ • ಸ್ಮಾರ್ಟ್",

      aboutProject: "ಯೋಜನೆಯ ಬಗ್ಗೆ",
      supportingLocal: "ಸ್ಥಳೀಯ ವ್ಯವಹಾರಗಳಿಗೆ ಬೆಂಬಲ",

      dashboard: "ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      welcome: "ಸ್ವಾಗತ",
      owner: "ಮಾಲೀಕ",
      email: "ಇಮೇಲ್",
      retailerId: "ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿ ID",

      myStore: "ನನ್ನ ಅಂಗಡಿ",
      myProducts: "ನನ್ನ ಉತ್ಪನ್ನಗಳು",
      addProduct: "ಉತ್ಪನ್ನ ಸೇರಿಸಿ",
      cancel: "ರದ್ದುಮಾಡಿ",

      addNewProduct: "ಹೊಸ ಉತ್ಪನ್ನವನ್ನು ಸೇರಿಸಿ",
      editProduct: "ಉತ್ಪನ್ನವನ್ನು ಸಂಪಾದಿಸಿ",
      productName: "ಉತ್ಪನ್ನದ ಹೆಸರು",
      description: "ವಿವರಣೆ",
      price: "ಬೆಲೆ",
      category: "ವರ್ಗ",
      imageUrl: "ಚಿತ್ರ URL",
      stock: "ಸ್ಟಾಕ್",

      saveProduct: "ಉತ್ಪನ್ನವನ್ನು ಉಳಿಸಿ",
      saveChanges: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",

      noProductsYet: "ನಿಮ್ಮ ಬಳಿ ಇನ್ನೂ ಯಾವುದೇ ಉತ್ಪನ್ನಗಳಿಲ್ಲ.",
      edit: "ಸಂಪಾದಿಸಿ",
      delete: "ಅಳಿಸಿ",

      loginSuccessful: "ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ!",
      productAdded: "ಉತ್ಪನ್ನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ!",
      productUpdated: "ಉತ್ಪನ್ನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!",
      productDeleted: "ಉತ್ಪನ್ನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಅಳಿಸಲಾಗಿದೆ!",
      confirmDelete:
        "ಈ ಉತ್ಪನ್ನವನ್ನು ಅಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿ ಬಯಸುವಿರಾ?",
      imageUnavailable: "ಚಿತ್ರ ಲಭ್ಯವಿಲ್ಲ",
      noImage: "ಚಿತ್ರ ಇಲ್ಲ",

      translating: "ಅನುವಾದಿಸಲಾಗುತ್ತಿದೆ...",
      translationFailed: "ಅನುವಾದ ಲಭ್ಯವಿಲ್ಲ",

      catalogueDescription:
        "ಸ್ಥಳೀಯ ಅಂಗಡಿಗಳ ಉತ್ಪನ್ನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಉತ್ಪನ್ನಗಳನ್ನು ಒಂದೇ ಕ್ಯಾಟಲಾಗ್‌ನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ.",

      aboutDescription:
        "Smart Regional Catalogue ಸರಳ ಡಿಜಿಟಲ್ ವೇದಿಕೆಯ ಮೂಲಕ ಸ್ಥಳೀಯ ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿಗಳು ನೀಡುವ ಉತ್ಪನ್ನಗಳನ್ನು ಗ್ರಾಹಕರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ.",
    },

    // ============================
    // MALAYALAM
    // ============================

    ml: {
      home: "ഹോം",
      products: "ഉൽപ്പന്നങ്ങൾ",
      about: "ഞങ്ങളെക്കുറിച്ച്",
      login: "ലോഗിൻ",
      logout: "ലോഗ് ഔട്ട്",

      retailerLogin: "റീട്ടെയിലർ ലോഗിൻ",
      cart: "കാർട്ട്",
      myCart: "എന്റെ കാർട്ട്",
      quantity: "അളവ്",
      subtotal: "ഉപമൊത്തം",
      total: "ആകെ",
      remove: "നീക്കം ചെയ്യുക",
      emptyCart: "നിങ്ങളുടെ കാർട്ട് ശൂന്യമാണ്.",
      continueShopping: "ഷോപ്പിംഗ് തുടരുക",
      proceedToCheckout: "ചെക്കൗട്ടിലേക്ക് തുടരുക",
      decrease: "അളവ് കുറയ്ക്കുക",
      increase: "അളവ് കൂട്ടുക",

      discoverProducts: "ഉൽപ്പന്നങ്ങൾ കണ്ടെത്തുക",
      fromLocalRetailers: "പ്രാദേശിക റീട്ടെയിലർമാരിൽ നിന്ന്",
      exploreProducts: "ഉൽപ്പന്നങ്ങൾ കാണുക",

      availableProducts: "ലഭ്യമായ ഉൽപ്പന്നങ്ങൾ",
      ourCatalogue: "ഞങ്ങളുടെ കാറ്റലോഗ്",
      searchPlaceholder: "ഉൽപ്പന്നങ്ങളോ കടകളോ തിരയുക...",
      all: "എല്ലാം",

      loading: "ഉൽപ്പന്നങ്ങൾ ലോഡ് ചെയ്യുന്നു...",
      noProducts: "ഉൽപ്പന്നങ്ങളൊന്നും കണ്ടെത്തിയില്ല.",
      unableToLoad: "ഉൽപ്പന്നങ്ങൾ ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല.",

      localRegionalSmart: "പ്രാദേശിക • മേഖലാ • സ്മാർട്ട്",

      aboutProject: "പ്രോജക്റ്റിനെക്കുറിച്ച്",
      supportingLocal: "പ്രാദേശിക ബിസിനസുകൾക്ക് പിന്തുണ",

      dashboard: "റീട്ടെയിലർ ഡാഷ്ബോർഡ്",
      welcome: "സ്വാഗതം",
      owner: "ഉടമ",
      email: "ഇമെയിൽ",
      retailerId: "റീട്ടെയിലർ ID",

      myStore: "എന്റെ കട",
      myProducts: "എന്റെ ഉൽപ്പന്നങ്ങൾ",
      addProduct: "ഉൽപ്പന്നം ചേർക്കുക",
      cancel: "റദ്ദാക്കുക",

      addNewProduct: "പുതിയ ഉൽപ്പന്നം ചേർക്കുക",
      editProduct: "ഉൽപ്പന്നം തിരുത്തുക",
      productName: "ഉൽപ്പന്നത്തിന്റെ പേര്",
      description: "വിവരണം",
      price: "വില",
      category: "വിഭാഗം",
      imageUrl: "ചിത്ര URL",
      stock: "സ്റ്റോക്ക്",

      saveProduct: "ഉൽപ്പന്നം സംരക്ഷിക്കുക",
      saveChanges: "മാറ്റങ്ങൾ സംരക്ഷിക്കുക",

      noProductsYet: "നിങ്ങളുടെ പക്കൽ ഇതുവരെ ഉൽപ്പന്നങ്ങളില്ല.",
      edit: "തിരുത്തുക",
      delete: "ഇല്ലാതാക്കുക",

      loginSuccessful: "ലോഗിൻ വിജയകരമായി!",
      productAdded: "ഉൽപ്പന്നം വിജയകരമായി ചേർത്തു!",
      productUpdated: "ഉൽപ്പന്നം വിജയകരമായി പുതുക്കി!",
      productDeleted: "ഉൽപ്പന്നം വിജയകരമായി ഇല്ലാതാക്കി!",
      confirmDelete:
        "ഈ ഉൽപ്പന്നം ഇല്ലാതാക്കണമെന്ന് നിങ്ങൾക്ക് ഉറപ്പാണോ?",
      imageUnavailable: "ചിത്രം ലഭ്യമല്ല",
      noImage: "ചിത്രമില്ല",

      translating: "വിവർത്തനം ചെയ്യുന്നു...",
      translationFailed: "വിവർത്തനം ലഭ്യമല്ല",

      catalogueDescription:
        "പ്രാദേശിക കടകളിലെ ഉൽപ്പന്നങ്ങൾ പരിശോധിക്കുകയും മേഖലാ ഉൽപ്പന്നങ്ങൾ ഒരൊറ്റ സൗകര്യപ്രദമായ കാറ്റലോഗിൽ കണ്ടെത്തുകയും ചെയ്യുക.",

      aboutDescription:
        "Smart Regional Catalogue ലളിതമായ ഡിജിറ്റൽ പ്ലാറ്റ്‌ഫോം വഴി പ്രാദേശിക റീട്ടെയിലർമാർ നൽകുന്ന ഉൽപ്പന്നങ്ങളെ ഉപഭോക്താക്കളുമായി ബന്ധിപ്പിക്കുന്നു.",
    },
  };



  // Additional translations for customer, retailer, analytics and review features.
  const featureTranslations = {
    en: {
      myAccount: "My Account", customerSpace: "CUSTOMER SPACE", welcomeBack: "Welcome back", accountIntro: "Your saved products and orders are here.", refreshAccount: "Refresh account", ordersSaved: "Orders saved", inProgress: "In progress", wishlist: "Wishlist", myReviews: "My reviews", trackOrders: "Track Orders", orderHistory: "Order History", loadingAccount: "Loading your account data…", noOrdersProgress: "No orders in progress", noOrderHistory: "No order history yet", followOrderStatus: "When you place an order, you can follow its status here.", savedOrdersInfo: "Orders placed through your account will be saved here.", browseProducts: "Browse products", cancelledOrder: "This order was cancelled.", readyDispatched: "Ready / Dispatched", delivery: "Delivery", total: "Total", statusTrackingInfo: "Status tracking is updated by the retailer. WhatsApp messages are prepared separately; they do not automatically confirm retailer acceptance.", emptyWishlist: "Your wishlist is empty", wishlistHint: "Tap the heart on a product to save it here.", exploreProducts: "Explore products", noImage: "No image", viewProduct: "View product", remove: "Remove", noReviews: "No reviews yet", reviewHint: "After an order is marked delivered, open that product to leave a rating and review.", orderManagement: "ORDER MANAGEMENT", customerOrders: "Customer Orders", reviewOrders: "Review orders for your shop and update their status.", refreshOrders: "Refresh orders", retailerAnalytics: "Retailer Analytics", storePerformance: "STORE PERFORMANCE", monitorPerformance: "Monitor your shop performance and inventory.", loading: "Loading...", refresh: "Refresh", alertThreshold: "Alert when stock reaches:", applyThreshold: "Apply Threshold", defaultUnits: "Default: 5 units", totalProducts: "Total Products", inventoryUnits: "Inventory Units", totalOrders: "Total Orders", pendingOrders: "Pending Orders", deliveredRevenue: "Delivered Revenue", inventoryAlerts: "Inventory Alerts", topSelling: "Top Selling Products", noSalesData: "No sales data available yet.", sold: "sold", smartInventory: "Smart Inventory Alerts", productsNeedAttention: "products need attention.", sufficientStock: "All products have sufficient stock.", outOfStock: "OUT OF STOCK", lowStock: "LOW STOCK", availableQuantity: "Available quantity:", analyticsUnavailable: "Analytics are not available yet. Click Refresh to load your store data.", loadingOrders: "Loading orders…", noShopOrders: "No orders have been placed for your shop yet.", customerPhone: "Customer phone:", chooseStatus: "Choose next status…", updateStatus: "Update status", cannotUpdate: "This order is completed and cannot be updated further.", myAccountNav: "My Account", localRetailer: "Local Retailer", productAvailable: "Product available from the listed local retailer.", savedToWishlist: "♥ Saved to Wishlist", saveToWishlist: "♡ Save to Wishlist", outOfStockButton: "Out of Stock", addedToCart: "Added to Cart ✓", addToCart: "Add to Cart", ratingsReviews: "Ratings & Reviews", average: "average", reviews: "reviews", writeReview: "Write your review", yourRating: "Your rating", shareExperience: "Share your experience with this product…", savingReview: "Saving review…", submitReview: "Submit review", reviewAfterDelivery: "You can submit a review after the retailer marks an order containing this product as delivered.", loginToReview: "Log in as a customer and purchase this product to leave a review after delivery.", noProductReviews: "No reviews for this product yet.", placeOrder: "Place Your Order", checkout: "CHECKOUT", customerName: "Customer Name", emailAddress: "Email Address", phoneNumber: "Phone Number", deliveryAddress: "Delivery Address", items: "Items", savingOrder: "Saving Order...", placeWhatsApp: "📱 Place Order on WhatsApp", closeCheckout: "Close checkout", closeProduct: "Close product details"
    },
    te: {
      myAccount: "నా ఖాతా", customerSpace: "కస్టమర్ విభాగం", welcomeBack: "తిరిగి స్వాగతం", accountIntro: "మీ సేవ్ చేసిన ఉత్పత్తులు మరియు ఆర్డర్లు ఇక్కడ ఉన్నాయి.", refreshAccount: "ఖాతాను రిఫ్రెష్ చేయండి", ordersSaved: "సేవ్ చేసిన ఆర్డర్లు", inProgress: "ప్రగతిలో ఉంది", wishlist: "కోరికల జాబితా", myReviews: "నా సమీక్షలు", trackOrders: "ఆర్డర్లను ట్రాక్ చేయండి", orderHistory: "ఆర్డర్ చరిత్ర", loadingAccount: "మీ ఖాతా వివరాలు లోడ్ అవుతున్నాయి…", noOrdersProgress: "ప్రగతిలో ఆర్డర్లు లేవు", noOrderHistory: "ఇంకా ఆర్డర్ చరిత్ర లేదు", followOrderStatus: "మీరు ఆర్డర్ చేసినప్పుడు దాని స్థితిని ఇక్కడ చూడవచ్చు.", savedOrdersInfo: "మీ ఖాతా ద్వారా చేసిన ఆర్డర్లు ఇక్కడ సేవ్ అవుతాయి.", browseProducts: "ఉత్పత్తులను చూడండి", cancelledOrder: "ఈ ఆర్డర్ రద్దు చేయబడింది.", readyDispatched: "సిద్ధం / పంపబడింది", delivery: "డెలివరీ", total: "మొత్తం", statusTrackingInfo: "ఆర్డర్ స్థితిని రిటైలర్ నవీకరిస్తారు. WhatsApp సందేశాలు వేరుగా సిద్ధమవుతాయి; అవి రిటైలర్ ఆమోదాన్ని స్వయంచాలకంగా నిర్ధారించవు.", emptyWishlist: "మీ కోరికల జాబితా ఖాళీగా ఉంది", wishlistHint: "ఉత్పత్తిని ఇక్కడ సేవ్ చేయడానికి గుండె గుర్తును నొక్కండి.", exploreProducts: "ఉత్పత్తులను అన్వేషించండి", noImage: "చిత్రం లేదు", viewProduct: "ఉత్పత్తిని చూడండి", remove: "తొలగించండి", noReviews: "ఇంకా సమీక్షలు లేవు", reviewHint: "ఆర్డర్ డెలివరీ అయిన తర్వాత ఆ ఉత్పత్తిని తెరిచి రేటింగ్ మరియు సమీక్ష ఇవ్వండి.", orderManagement: "ఆర్డర్ నిర్వహణ", customerOrders: "కస్టమర్ ఆర్డర్లు", reviewOrders: "మీ దుకాణం ఆర్డర్లను పరిశీలించి వాటి స్థితిని నవీకరించండి.", refreshOrders: "ఆర్డర్లను రిఫ్రెష్ చేయండి", retailerAnalytics: "రిటైలర్ విశ్లేషణలు", storePerformance: "దుకాణ పనితీరు", monitorPerformance: "మీ దుకాణ పనితీరు మరియు స్టాక్‌ను పర్యవేక్షించండి.", loading: "లోడ్ అవుతోంది...", refresh: "రిఫ్రెష్", alertThreshold: "స్టాక్ ఈ స్థాయికి చేరినప్పుడు హెచ్చరించండి:", applyThreshold: "పరిమితిని వర్తింపజేయండి", defaultUnits: "డిఫాల్ట్: 5 యూనిట్లు", totalProducts: "మొత్తం ఉత్పత్తులు", inventoryUnits: "స్టాక్ యూనిట్లు", totalOrders: "మొత్తం ఆర్డర్లు", pendingOrders: "పెండింగ్ ఆర్డర్లు", deliveredRevenue: "డెలివరీ ఆదాయం", inventoryAlerts: "స్టాక్ హెచ్చరికలు", topSelling: "అత్యధికంగా అమ్ముడైన ఉత్పత్తులు", noSalesData: "ఇంకా అమ్మకాల సమాచారం లేదు.", sold: "అమ్ముడయ్యాయి", smartInventory: "స్మార్ట్ స్టాక్ హెచ్చరికలు", productsNeedAttention: "ఉత్పత్తులకు శ్రద్ధ అవసరం.", sufficientStock: "అన్ని ఉత్పత్తులకు సరిపడా స్టాక్ ఉంది.", outOfStock: "స్టాక్ లేదు", lowStock: "తక్కువ స్టాక్", availableQuantity: "అందుబాటులో ఉన్న పరిమాణం:", analyticsUnavailable: "విశ్లేషణలు ఇంకా అందుబాటులో లేవు. దుకాణ వివరాలను లోడ్ చేయడానికి రిఫ్రెష్ నొక్కండి.", loadingOrders: "ఆర్డర్లు లోడ్ అవుతున్నాయి…", noShopOrders: "మీ దుకాణానికి ఇంకా ఆర్డర్లు రాలేదు.", customerPhone: "కస్టమర్ ఫోన్:", chooseStatus: "తదుపరి స్థితిని ఎంచుకోండి…", updateStatus: "స్థితిని నవీకరించండి", cannotUpdate: "ఈ ఆర్డర్ పూర్తయింది; ఇకపై నవీకరించలేరు.", myAccountNav: "నా ఖాతా", localRetailer: "స్థానిక రిటైలర్", productAvailable: "ఈ ఉత్పత్తి పేర్కొన్న స్థానిక రిటైలర్ వద్ద అందుబాటులో ఉంది.", savedToWishlist: "♥ కోరికల జాబితాలో సేవ్ అయింది", saveToWishlist: "♡ కోరికల జాబితాలో సేవ్ చేయండి", outOfStockButton: "స్టాక్ లేదు", addedToCart: "కార్ట్‌లో చేర్చబడింది ✓", addToCart: "కార్ట్‌కు జోడించండి", ratingsReviews: "రేటింగ్‌లు & సమీక్షలు", average: "సగటు", reviews: "సమీక్షలు", writeReview: "మీ సమీక్ష రాయండి", yourRating: "మీ రేటింగ్", shareExperience: "ఈ ఉత్పత్తితో మీ అనుభవాన్ని పంచుకోండి…", savingReview: "సమీక్ష సేవ్ అవుతోంది…", submitReview: "సమీక్షను సమర్పించండి", reviewAfterDelivery: "ఈ ఉత్పత్తి ఉన్న ఆర్డర్ డెలివరీ అయినట్లు రిటైలర్ గుర్తించిన తర్వాత సమీక్ష ఇవ్వవచ్చు.", loginToReview: "డెలివరీ తర్వాత సమీక్ష ఇవ్వడానికి కస్టమర్‌గా లాగిన్ అయి ఈ ఉత్పత్తిని కొనండి.", noProductReviews: "ఈ ఉత్పత్తికి ఇంకా సమీక్షలు లేవు.", placeOrder: "మీ ఆర్డర్ ఇవ్వండి", checkout: "చెక్‌అవుట్", customerName: "కస్టమర్ పేరు", emailAddress: "ఇమెయిల్ చిరునామా", phoneNumber: "ఫోన్ నంబర్", deliveryAddress: "డెలివరీ చిరునామా", items: "వస్తువులు", savingOrder: "ఆర్డర్ సేవ్ అవుతోంది...", placeWhatsApp: "📱 WhatsApp ద్వారా ఆర్డర్ చేయండి", closeCheckout: "చెక్‌అవుట్ మూసివేయండి", closeProduct: "ఉత్పత్తి వివరాలను మూసివేయండి"
    },
    hi: {
      myAccount: "मेरा खाता", customerSpace: "ग्राहक अनुभाग", welcomeBack: "वापसी पर स्वागत है", accountIntro: "आपके सहेजे गए उत्पाद और ऑर्डर यहाँ हैं।", refreshAccount: "खाता रीफ़्रेश करें", ordersSaved: "सहेजे गए ऑर्डर", inProgress: "प्रगति में", wishlist: "विशलिस्ट", myReviews: "मेरी समीक्षाएँ", trackOrders: "ऑर्डर ट्रैक करें", orderHistory: "ऑर्डर इतिहास", loadingAccount: "आपके खाते का डेटा लोड हो रहा है…", noOrdersProgress: "कोई ऑर्डर प्रगति में नहीं है", noOrderHistory: "अभी कोई ऑर्डर इतिहास नहीं है", followOrderStatus: "ऑर्डर करने के बाद आप उसकी स्थिति यहाँ देख सकते हैं।", savedOrdersInfo: "आपके खाते से किए गए ऑर्डर यहाँ सहेजे जाएँगे।", browseProducts: "उत्पाद देखें", cancelledOrder: "यह ऑर्डर रद्द कर दिया गया था।", readyDispatched: "तैयार / भेज दिया गया", delivery: "डिलीवरी", total: "कुल", statusTrackingInfo: "ऑर्डर की स्थिति रिटेलर अपडेट करता है। WhatsApp संदेश अलग से तैयार होते हैं; वे रिटेलर की स्वीकृति की पुष्टि अपने आप नहीं करते।", emptyWishlist: "आपकी विशलिस्ट खाली है", wishlistHint: "किसी उत्पाद को यहाँ सहेजने के लिए दिल के निशान पर टैप करें।", exploreProducts: "उत्पाद देखें", noImage: "कोई चित्र नहीं", viewProduct: "उत्पाद देखें", remove: "हटाएँ", noReviews: "अभी कोई समीक्षा नहीं", reviewHint: "ऑर्डर डिलीवर होने के बाद उस उत्पाद को खोलकर रेटिंग और समीक्षा दें।", orderManagement: "ऑर्डर प्रबंधन", customerOrders: "ग्राहक ऑर्डर", reviewOrders: "अपनी दुकान के ऑर्डर देखें और उनकी स्थिति अपडेट करें।", refreshOrders: "ऑर्डर रीफ़्रेश करें", retailerAnalytics: "रिटेलर विश्लेषण", storePerformance: "दुकान का प्रदर्शन", monitorPerformance: "अपनी दुकान के प्रदर्शन और स्टॉक पर नज़र रखें।", loading: "लोड हो रहा है...", refresh: "रीफ़्रेश", alertThreshold: "स्टॉक इस स्तर पर पहुँचने पर चेतावनी दें:", applyThreshold: "सीमा लागू करें", defaultUnits: "डिफ़ॉल्ट: 5 यूनिट", totalProducts: "कुल उत्पाद", inventoryUnits: "इन्वेंटरी यूनिट", totalOrders: "कुल ऑर्डर", pendingOrders: "लंबित ऑर्डर", deliveredRevenue: "डिलीवर किए गए ऑर्डर की आय", inventoryAlerts: "स्टॉक चेतावनियाँ", topSelling: "सबसे अधिक बिकने वाले उत्पाद", noSalesData: "अभी बिक्री का डेटा उपलब्ध नहीं है।", sold: "बिके", smartInventory: "स्मार्ट स्टॉक चेतावनियाँ", productsNeedAttention: "उत्पादों पर ध्यान देना आवश्यक है।", sufficientStock: "सभी उत्पादों का स्टॉक पर्याप्त है।", outOfStock: "स्टॉक समाप्त", lowStock: "कम स्टॉक", availableQuantity: "उपलब्ध मात्रा:", analyticsUnavailable: "विश्लेषण अभी उपलब्ध नहीं हैं। दुकान का डेटा लोड करने के लिए रीफ़्रेश करें।", loadingOrders: "ऑर्डर लोड हो रहे हैं…", noShopOrders: "अभी आपकी दुकान के लिए कोई ऑर्डर नहीं आया है।", customerPhone: "ग्राहक का फ़ोन:", chooseStatus: "अगली स्थिति चुनें…", updateStatus: "स्थिति अपडेट करें", cannotUpdate: "यह ऑर्डर पूरा हो चुका है और अब अपडेट नहीं किया जा सकता।", myAccountNav: "मेरा खाता", localRetailer: "स्थानीय रिटेलर", productAvailable: "उत्पाद सूचीबद्ध स्थानीय रिटेलर के पास उपलब्ध है।", savedToWishlist: "♥ विशलिस्ट में सहेजा गया", saveToWishlist: "♡ विशलिस्ट में सहेजें", outOfStockButton: "स्टॉक समाप्त", addedToCart: "कार्ट में जोड़ा गया ✓", addToCart: "कार्ट में जोड़ें", ratingsReviews: "रेटिंग और समीक्षाएँ", average: "औसत", reviews: "समीक्षाएँ", writeReview: "अपनी समीक्षा लिखें", yourRating: "आपकी रेटिंग", shareExperience: "इस उत्पाद के साथ अपना अनुभव साझा करें…", savingReview: "समीक्षा सहेजी जा रही है…", submitReview: "समीक्षा जमा करें", reviewAfterDelivery: "रिटेलर द्वारा ऑर्डर डिलीवर चिह्नित करने के बाद आप समीक्षा दे सकते हैं।", loginToReview: "डिलीवरी के बाद समीक्षा देने के लिए ग्राहक के रूप में लॉगिन करें और उत्पाद खरीदें।", noProductReviews: "इस उत्पाद की अभी कोई समीक्षा नहीं है।", placeOrder: "अपना ऑर्डर दें", checkout: "चेकआउट", customerName: "ग्राहक का नाम", emailAddress: "ईमेल पता", phoneNumber: "फ़ोन नंबर", deliveryAddress: "डिलीवरी पता", items: "आइटम", savingOrder: "ऑर्डर सहेजा जा रहा है...", placeWhatsApp: "📱 WhatsApp पर ऑर्डर दें", closeCheckout: "चेकआउट बंद करें", closeProduct: "उत्पाद विवरण बंद करें"
    },
    ta: {
      myAccount: "என் கணக்கு", customerSpace: "வாடிக்கையாளர் பகுதி", welcomeBack: "மீண்டும் வரவேற்கிறோம்", accountIntro: "நீங்கள் சேமித்த தயாரிப்புகளும் ஆர்டர்களும் இங்கே உள்ளன.", refreshAccount: "கணக்கைப் புதுப்பிக்கவும்", ordersSaved: "சேமித்த ஆர்டர்கள்", inProgress: "நடைபெறுகிறது", wishlist: "விருப்பப்பட்டியல்", myReviews: "என் மதிப்புரைகள்", trackOrders: "ஆர்டர்களைக் கண்காணிக்கவும்", orderHistory: "ஆர்டர் வரலாறு", loadingAccount: "கணக்கு விவரங்கள் ஏற்றப்படுகின்றன…", noOrdersProgress: "நடைபெறும் ஆர்டர்கள் இல்லை", noOrderHistory: "ஆர்டர் வரலாறு இன்னும் இல்லை", followOrderStatus: "ஆர்டர் செய்த பிறகு அதன் நிலையை இங்கே பார்க்கலாம்.", savedOrdersInfo: "உங்கள் கணக்கின் மூலம் செய்த ஆர்டர்கள் இங்கே சேமிக்கப்படும்.", browseProducts: "தயாரிப்புகளைப் பார்க்கவும்", cancelledOrder: "இந்த ஆர்டர் ரத்து செய்யப்பட்டது.", readyDispatched: "தயார் / அனுப்பப்பட்டது", delivery: "விநியோகம்", total: "மொத்தம்", statusTrackingInfo: "ஆர்டர் நிலையை விற்பனையாளர் புதுப்பிப்பார். WhatsApp செய்திகள் தனியாகத் தயாரிக்கப்படும்; அவை விற்பனையாளர் ஒப்புதலைத் தானாக உறுதிப்படுத்தாது.", emptyWishlist: "உங்கள் விருப்பப்பட்டியல் காலியாக உள்ளது", wishlistHint: "ஒரு தயாரிப்பை இங்கே சேமிக்க இதயக் குறியைத் தட்டவும்.", exploreProducts: "தயாரிப்புகளை ஆராயுங்கள்", noImage: "படம் இல்லை", viewProduct: "தயாரிப்பைப் பார்க்கவும்", remove: "நீக்கு", noReviews: "மதிப்புரைகள் இன்னும் இல்லை", reviewHint: "ஆர்டர் வழங்கப்பட்ட பிறகு அந்தத் தயாரிப்பைத் திறந்து மதிப்பீடும் மதிப்புரையும் அளிக்கவும்.", orderManagement: "ஆர்டர் மேலாண்மை", customerOrders: "வாடிக்கையாளர் ஆர்டர்கள்", reviewOrders: "உங்கள் கடையின் ஆர்டர்களைப் பார்த்து அவற்றின் நிலையைப் புதுப்பிக்கவும்.", refreshOrders: "ஆர்டர்களைப் புதுப்பிக்கவும்", retailerAnalytics: "விற்பனையாளர் பகுப்பாய்வு", storePerformance: "கடை செயல்திறன்", monitorPerformance: "உங்கள் கடையின் செயல்திறனையும் இருப்பையும் கண்காணிக்கவும்.", loading: "ஏற்றப்படுகிறது...", refresh: "புதுப்பிக்கவும்", alertThreshold: "இருப்பு இந்த அளவை அடையும்போது எச்சரிக்கவும்:", applyThreshold: "வரம்பைப் பயன்படுத்து", defaultUnits: "இயல்புநிலை: 5 அலகுகள்", totalProducts: "மொத்த தயாரிப்புகள்", inventoryUnits: "இருப்பு அலகுகள்", totalOrders: "மொத்த ஆர்டர்கள்", pendingOrders: "நிலுவை ஆர்டர்கள்", deliveredRevenue: "வழங்கிய வருவாய்", inventoryAlerts: "இருப்பு எச்சரிக்கைகள்", topSelling: "அதிகம் விற்பனையான தயாரிப்புகள்", noSalesData: "விற்பனைத் தரவு இன்னும் இல்லை.", sold: "விற்றது", smartInventory: "ஸ்மார்ட் இருப்பு எச்சரிக்கைகள்", productsNeedAttention: "தயாரிப்புகளுக்கு கவனம் தேவை.", sufficientStock: "அனைத்து தயாரிப்புகளுக்கும் போதுமான இருப்பு உள்ளது.", outOfStock: "இருப்பு இல்லை", lowStock: "குறைந்த இருப்பு", availableQuantity: "கிடைக்கும் அளவு:", analyticsUnavailable: "பகுப்பாய்வு இன்னும் கிடைக்கவில்லை. கடைத் தரவை ஏற்ற புதுப்பிக்கவும்.", loadingOrders: "ஆர்டர்கள் ஏற்றப்படுகின்றன…", noShopOrders: "உங்கள் கடைக்கு இன்னும் ஆர்டர்கள் வரவில்லை.", customerPhone: "வாடிக்கையாளர் தொலைபேசி:", chooseStatus: "அடுத்த நிலையைத் தேர்ந்தெடுக்கவும்…", updateStatus: "நிலையைப் புதுப்பிக்கவும்", cannotUpdate: "இந்த ஆர்டர் முடிந்துவிட்டது; இனி புதுப்பிக்க முடியாது.", myAccountNav: "என் கணக்கு", localRetailer: "உள்ளூர் விற்பனையாளர்", productAvailable: "பட்டியலிடப்பட்ட உள்ளூர் விற்பனையாளரிடம் தயாரிப்பு கிடைக்கிறது.", savedToWishlist: "♥ விருப்பப்பட்டியலில் சேமிக்கப்பட்டது", saveToWishlist: "♡ விருப்பப்பட்டியலில் சேமிக்கவும்", outOfStockButton: "இருப்பு இல்லை", addedToCart: "வண்டியில் சேர்க்கப்பட்டது ✓", addToCart: "வண்டியில் சேர்", ratingsReviews: "மதிப்பீடுகள் & மதிப்புரைகள்", average: "சராசரி", reviews: "மதிப்புரைகள்", writeReview: "உங்கள் மதிப்புரையை எழுதுங்கள்", yourRating: "உங்கள் மதிப்பீடு", shareExperience: "இந்த தயாரிப்பைப் பற்றிய உங்கள் அனுபவத்தைப் பகிரவும்…", savingReview: "மதிப்புரை சேமிக்கப்படுகிறது…", submitReview: "மதிப்புரையைச் சமர்ப்பிக்கவும்", reviewAfterDelivery: "இந்த தயாரிப்பு உள்ள ஆர்டர் வழங்கப்பட்டதாக விற்பனையாளர் குறித்த பிறகு மதிப்புரை அளிக்கலாம்.", loginToReview: "வழங்கிய பிறகு மதிப்புரை அளிக்க வாடிக்கையாளராக உள்நுழைந்து தயாரிப்பை வாங்கவும்.", noProductReviews: "இந்த தயாரிப்புக்கு இன்னும் மதிப்புரைகள் இல்லை.", placeOrder: "உங்கள் ஆர்டரைச் செய்யவும்", checkout: "செக்அவுட்", customerName: "வாடிக்கையாளர் பெயர்", emailAddress: "மின்னஞ்சல் முகவரி", phoneNumber: "தொலைபேசி எண்", deliveryAddress: "விநியோக முகவரி", items: "பொருட்கள்", savingOrder: "ஆர்டர் சேமிக்கப்படுகிறது...", placeWhatsApp: "📱 WhatsApp வழியாக ஆர்டர் செய்யவும்", closeCheckout: "செக்அவுட்டை மூடவும்", closeProduct: "தயாரிப்பு விவரங்களை மூடவும்"
    },
    kn: {
      myAccount: "ನನ್ನ ಖಾತೆ", customerSpace: "ಗ್ರಾಹಕ ವಿಭಾಗ", welcomeBack: "ಮತ್ತೆ ಸ್ವಾಗತ", accountIntro: "ನೀವು ಉಳಿಸಿದ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಆರ್ಡರ್‌ಗಳು ಇಲ್ಲಿ ಇವೆ.", refreshAccount: "ಖಾತೆ ರಿಫ್ರೆಶ್ ಮಾಡಿ", ordersSaved: "ಉಳಿಸಿದ ಆರ್ಡರ್‌ಗಳು", inProgress: "ಪ್ರಗತಿಯಲ್ಲಿದೆ", wishlist: "ಇಷ್ಟಪಟ್ಟಿಗಳು", myReviews: "ನನ್ನ ವಿಮರ್ಶೆಗಳು", trackOrders: "ಆರ್ಡರ್‌ಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ", orderHistory: "ಆರ್ಡರ್ ಇತಿಹಾಸ", loadingAccount: "ನಿಮ್ಮ ಖಾತೆಯ ವಿವರಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ…", noOrdersProgress: "ಪ್ರಗತಿಯಲ್ಲಿರುವ ಆರ್ಡರ್‌ಗಳಿಲ್ಲ", noOrderHistory: "ಇನ್ನೂ ಆರ್ಡರ್ ಇತಿಹಾಸವಿಲ್ಲ", followOrderStatus: "ಆರ್ಡರ್ ಮಾಡಿದಾಗ ಅದರ ಸ್ಥಿತಿಯನ್ನು ಇಲ್ಲಿ ನೋಡಬಹುದು.", savedOrdersInfo: "ನಿಮ್ಮ ಖಾತೆಯ ಮೂಲಕ ಮಾಡಿದ ಆರ್ಡರ್‌ಗಳು ಇಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತವೆ.", browseProducts: "ಉತ್ಪನ್ನಗಳನ್ನು ವೀಕ್ಷಿಸಿ", cancelledOrder: "ಈ ಆರ್ಡರ್ ರದ್ದಾಗಿದೆ.", readyDispatched: "ಸಿದ್ಧ / ಕಳುಹಿಸಲಾಗಿದೆ", delivery: "ವಿತರಣೆ", total: "ಒಟ್ಟು", statusTrackingInfo: "ಆರ್ಡರ್ ಸ್ಥಿತಿಯನ್ನು ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿ ನವೀಕರಿಸುತ್ತಾರೆ. WhatsApp ಸಂದೇಶಗಳು ಪ್ರತ್ಯೇಕವಾಗಿ ಸಿದ್ಧವಾಗುತ್ತವೆ; ಅವು ವ್ಯಾಪಾರಿಯ ಸ್ವೀಕೃತಿಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ದೃಢೀಕರಿಸುವುದಿಲ್ಲ.", emptyWishlist: "ನಿಮ್ಮ ಇಷ್ಟಪಟ್ಟಿಗಳ ಪಟ್ಟಿ ಖಾಲಿಯಾಗಿದೆ", wishlistHint: "ಉತ್ಪನ್ನವನ್ನು ಇಲ್ಲಿ ಉಳಿಸಲು ಹೃದಯದ ಗುರುತನ್ನು ಒತ್ತಿರಿ.", exploreProducts: "ಉತ್ಪನ್ನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ", noImage: "ಚಿತ್ರವಿಲ್ಲ", viewProduct: "ಉತ್ಪನ್ನ ವೀಕ್ಷಿಸಿ", remove: "ತೆಗೆದುಹಾಕಿ", noReviews: "ಇನ್ನೂ ವಿಮರ್ಶೆಗಳಿಲ್ಲ", reviewHint: "ಆರ್ಡರ್ ವಿತರಿಸಿದ ನಂತರ ಆ ಉತ್ಪನ್ನವನ್ನು ತೆರೆಯಿರಿ ಮತ್ತು ರೇಟಿಂಗ್ ಹಾಗೂ ವಿಮರ್ಶೆ ನೀಡಿ.", orderManagement: "ಆರ್ಡರ್ ನಿರ್ವಹಣೆ", customerOrders: "ಗ್ರಾಹಕರ ಆರ್ಡರ್‌ಗಳು", reviewOrders: "ನಿಮ್ಮ ಅಂಗಡಿಯ ಆರ್ಡರ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸ್ಥಿತಿಯನ್ನು ನವೀಕರಿಸಿ.", refreshOrders: "ಆರ್ಡರ್‌ಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ", retailerAnalytics: "ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿ ವಿಶ್ಲೇಷಣೆ", storePerformance: "ಅಂಗಡಿ ಕಾರ್ಯಕ್ಷಮತೆ", monitorPerformance: "ನಿಮ್ಮ ಅಂಗಡಿಯ ಕಾರ್ಯಕ್ಷಮತೆ ಮತ್ತು ದಾಸ್ತಾನು ಗಮನಿಸಿ.", loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...", refresh: "ರಿಫ್ರೆಶ್", alertThreshold: "ದಾಸ್ತಾನು ಈ ಮಟ್ಟ ತಲುಪಿದಾಗ ಎಚ್ಚರಿಸಿ:", applyThreshold: "ಮಿತಿಯನ್ನು ಅನ್ವಯಿಸಿ", defaultUnits: "ಡೀಫಾಲ್ಟ್: 5 ಘಟಕಗಳು", totalProducts: "ಒಟ್ಟು ಉತ್ಪನ್ನಗಳು", inventoryUnits: "ದಾಸ್ತಾನು ಘಟಕಗಳು", totalOrders: "ಒಟ್ಟು ಆರ್ಡರ್‌ಗಳು", pendingOrders: "ಬಾಕಿ ಆರ್ಡರ್‌ಗಳು", deliveredRevenue: "ವಿತರಿಸಿದ ಆದಾಯ", inventoryAlerts: "ದಾಸ್ತಾನು ಎಚ್ಚರಿಕೆಗಳು", topSelling: "ಹೆಚ್ಚು ಮಾರಾಟವಾದ ಉತ್ಪನ್ನಗಳು", noSalesData: "ಇನ್ನೂ ಮಾರಾಟದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.", sold: "ಮಾರಾಟ", smartInventory: "ಸ್ಮಾರ್ಟ್ ದಾಸ್ತಾನು ಎಚ್ಚರಿಕೆಗಳು", productsNeedAttention: "ಉತ್ಪನ್ನಗಳಿಗೆ ಗಮನ ಅಗತ್ಯ.", sufficientStock: "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳಿಗೆ ಸಾಕಷ್ಟು ದಾಸ್ತಾನು ಇದೆ.", outOfStock: "ಸ್ಟಾಕ್ ಇಲ್ಲ", lowStock: "ಕಡಿಮೆ ಸ್ಟಾಕ್", availableQuantity: "ಲಭ್ಯವಿರುವ ಪ್ರಮಾಣ:", analyticsUnavailable: "ವಿಶ್ಲೇಷಣೆ ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ. ಅಂಗಡಿ ಡೇಟಾ ಲೋಡ್ ಮಾಡಲು ರಿಫ್ರೆಶ್ ಒತ್ತಿರಿ.", loadingOrders: "ಆರ್ಡರ್‌ಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ…", noShopOrders: "ನಿಮ್ಮ ಅಂಗಡಿಗೆ ಇನ್ನೂ ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳಿಲ್ಲ.", customerPhone: "ಗ್ರಾಹಕರ ಫೋನ್:", chooseStatus: "ಮುಂದಿನ ಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ…", updateStatus: "ಸ್ಥಿತಿಯನ್ನು ನವೀಕರಿಸಿ", cannotUpdate: "ಈ ಆರ್ಡರ್ ಪೂರ್ಣಗೊಂಡಿದೆ; ಇನ್ನು ನವೀಕರಿಸಲಾಗುವುದಿಲ್ಲ.", myAccountNav: "ನನ್ನ ಖಾತೆ", localRetailer: "ಸ್ಥಳೀಯ ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿ", productAvailable: "ಪಟ್ಟಿಯಲ್ಲಿರುವ ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಯ ಬಳಿ ಉತ್ಪನ್ನ ಲಭ್ಯವಿದೆ.", savedToWishlist: "♥ ಇಷ್ಟಪಟ್ಟಿಗಳಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ", saveToWishlist: "♡ ಇಷ್ಟಪಟ್ಟಿಗಳಲ್ಲಿ ಉಳಿಸಿ", outOfStockButton: "ಸ್ಟಾಕ್ ಇಲ್ಲ", addedToCart: "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ ✓", addToCart: "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ", ratingsReviews: "ರೇಟಿಂಗ್‌ಗಳು ಮತ್ತು ವಿಮರ್ಶೆಗಳು", average: "ಸರಾಸರಿ", reviews: "ವಿಮರ್ಶೆಗಳು", writeReview: "ನಿಮ್ಮ ವಿಮರ್ಶೆ ಬರೆಯಿರಿ", yourRating: "ನಿಮ್ಮ ರೇಟಿಂಗ್", shareExperience: "ಈ ಉತ್ಪನ್ನದೊಂದಿಗೆ ನಿಮ್ಮ ಅನುಭವ ಹಂಚಿಕೊಳ್ಳಿ…", savingReview: "ವಿಮರ್ಶೆ ಉಳಿಸಲಾಗುತ್ತಿದೆ…", submitReview: "ವಿಮರ್ಶೆ ಸಲ್ಲಿಸಿ", reviewAfterDelivery: "ಈ ಉತ್ಪನ್ನವಿರುವ ಆರ್ಡರ್ ವಿತರಿಸಲಾಗಿದೆ ಎಂದು ವ್ಯಾಪಾರಿ ಗುರುತಿಸಿದ ನಂತರ ವಿಮರ್ಶೆ ಸಲ್ಲಿಸಬಹುದು.", loginToReview: "ವಿತರಣೆಯ ನಂತರ ವಿಮರ್ಶೆ ನೀಡಲು ಗ್ರಾಹಕರಾಗಿ ಲಾಗಿನ್ ಮಾಡಿ ಮತ್ತು ಉತ್ಪನ್ನ ಖರೀದಿಸಿ.", noProductReviews: "ಈ ಉತ್ಪನ್ನಕ್ಕೆ ಇನ್ನೂ ವಿಮರ್ಶೆಗಳಿಲ್ಲ.", placeOrder: "ನಿಮ್ಮ ಆರ್ಡರ್ ನೀಡಿ", checkout: "ಚೆಕ್ಔಟ್", customerName: "ಗ್ರಾಹಕರ ಹೆಸರು", emailAddress: "ಇಮೇಲ್ ವಿಳಾಸ", phoneNumber: "ಫೋನ್ ಸಂಖ್ಯೆ", deliveryAddress: "ವಿತರಣಾ ವಿಳಾಸ", items: "ವಸ್ತುಗಳು", savingOrder: "ಆರ್ಡರ್ ಉಳಿಸಲಾಗುತ್ತಿದೆ...", placeWhatsApp: "📱 WhatsApp ಮೂಲಕ ಆರ್ಡರ್ ಮಾಡಿ", closeCheckout: "ಚೆಕ್ಔಟ್ ಮುಚ್ಚಿ", closeProduct: "ಉತ್ಪನ್ನ ವಿವರಗಳನ್ನು ಮುಚ್ಚಿ"
    },
    ml: {
      myAccount: "എന്റെ അക്കൗണ്ട്", customerSpace: "ഉപഭോക്തൃ വിഭാഗം", welcomeBack: "വീണ്ടും സ്വാഗതം", accountIntro: "നിങ്ങൾ സേവ് ചെയ്ത ഉൽപ്പന്നങ്ങളും ഓർഡറുകളും ഇവിടെയുണ്ട്.", refreshAccount: "അക്കൗണ്ട് പുതുക്കുക", ordersSaved: "സേവ് ചെയ്ത ഓർഡറുകൾ", inProgress: "പുരോഗതിയിൽ", wishlist: "വിഷ്‌ലിസ്റ്റ്", myReviews: "എന്റെ അവലോകനങ്ങൾ", trackOrders: "ഓർഡറുകൾ ട്രാക്ക് ചെയ്യുക", orderHistory: "ഓർഡർ ചരിത്രം", loadingAccount: "നിങ്ങളുടെ അക്കൗണ്ട് വിവരങ്ങൾ ലോഡ് ചെയ്യുന്നു…", noOrdersProgress: "പുരോഗതിയിലുള്ള ഓർഡറുകളില്ല", noOrderHistory: "ഓർഡർ ചരിത്രം ഇതുവരെ ഇല്ല", followOrderStatus: "ഓർഡർ നൽകിയാൽ അതിന്റെ നില ഇവിടെ പിന്തുടരാം.", savedOrdersInfo: "നിങ്ങളുടെ അക്കൗണ്ട് വഴി നൽകിയ ഓർഡറുകൾ ഇവിടെ സേവ് ചെയ്യും.", browseProducts: "ഉൽപ്പന്നങ്ങൾ കാണുക", cancelledOrder: "ഈ ഓർഡർ റദ്ദാക്കി.", readyDispatched: "തയ്യാർ / അയച്ചു", delivery: "ഡെലിവറി", total: "ആകെ", statusTrackingInfo: "ഓർഡറിന്റെ നില റീട്ടെയിലർ പുതുക്കും. WhatsApp സന്ദേശങ്ങൾ പ്രത്യേകം തയ്യാറാക്കുന്നതാണ്; അവ റീട്ടെയിലറുടെ അംഗീകാരം സ്വയമേവ സ്ഥിരീകരിക്കില്ല.", emptyWishlist: "നിങ്ങളുടെ വിഷ്‌ലിസ്റ്റ് ശൂന്യമാണ്", wishlistHint: "ഒരു ഉൽപ്പന്നം ഇവിടെ സേവ് ചെയ്യാൻ ഹൃദയ ചിഹ്നം അമർത്തുക.", exploreProducts: "ഉൽപ്പന്നങ്ങൾ പര്യവേക്ഷണം ചെയ്യുക", noImage: "ചിത്രമില്ല", viewProduct: "ഉൽപ്പന്നം കാണുക", remove: "നീക്കം ചെയ്യുക", noReviews: "അവലോകനങ്ങളൊന്നുമില്ല", reviewHint: "ഓർഡർ ഡെലിവർ ചെയ്തതായി അടയാളപ്പെടുത്തിയ ശേഷം ആ ഉൽപ്പന്നം തുറന്ന് റേറ്റിംഗും അവലോകനവും നൽകുക.", orderManagement: "ഓർഡർ മാനേജ്മെന്റ്", customerOrders: "ഉപഭോക്തൃ ഓർഡറുകൾ", reviewOrders: "നിങ്ങളുടെ കടയിലെ ഓർഡറുകൾ പരിശോധിച്ച് അവയുടെ നില പുതുക്കുക.", refreshOrders: "ഓർഡറുകൾ പുതുക്കുക", retailerAnalytics: "റീട്ടെയിലർ അനലിറ്റിക്സ്", storePerformance: "കടയുടെ പ്രകടനം", monitorPerformance: "നിങ്ങളുടെ കടയുടെ പ്രകടനവും സ്റ്റോക്കും നിരീക്ഷിക്കുക.", loading: "ലോഡ് ചെയ്യുന്നു...", refresh: "പുതുക്കുക", alertThreshold: "സ്റ്റോക്ക് ഈ നിലയിലെത്തുമ്പോൾ അറിയിക്കുക:", applyThreshold: "പരിധി പ്രയോഗിക്കുക", defaultUnits: "സ്ഥിരസ്ഥിതി: 5 യൂണിറ്റ്", totalProducts: "ആകെ ഉൽപ്പന്നങ്ങൾ", inventoryUnits: "സ്റ്റോക്ക് യൂണിറ്റുകൾ", totalOrders: "ആകെ ഓർഡറുകൾ", pendingOrders: "തീർപ്പാക്കാത്ത ഓർഡറുകൾ", deliveredRevenue: "ഡെലിവർ ചെയ്ത വരുമാനം", inventoryAlerts: "സ്റ്റോക്ക് മുന്നറിയിപ്പുകൾ", topSelling: "ഏറ്റവും കൂടുതൽ വിറ്റ ഉൽപ്പന്നങ്ങൾ", noSalesData: "വിൽപ്പന വിവരങ്ങൾ ഇതുവരെ ലഭ്യമല്ല.", sold: "വിറ്റു", smartInventory: "സ്മാർട്ട് സ്റ്റോക്ക് മുന്നറിയിപ്പുകൾ", productsNeedAttention: "ഉൽപ്പന്നങ്ങൾക്ക് ശ്രദ്ധ ആവശ്യമാണ്.", sufficientStock: "എല്ലാ ഉൽപ്പന്നങ്ങൾക്കും മതിയായ സ്റ്റോക്കുണ്ട്.", outOfStock: "സ്റ്റോക്ക് തീർന്നു", lowStock: "കുറഞ്ഞ സ്റ്റോക്ക്", availableQuantity: "ലഭ്യമായ അളവ്:", analyticsUnavailable: "അനലിറ്റിക്സ് ഇതുവരെ ലഭ്യമല്ല. കടയുടെ ഡാറ്റ ലോഡ് ചെയ്യാൻ പുതുക്കുക.", loadingOrders: "ഓർഡറുകൾ ലോഡ് ചെയ്യുന്നു…", noShopOrders: "നിങ്ങളുടെ കടയ്ക്ക് ഇതുവരെ ഓർഡറുകളൊന്നും ലഭിച്ചിട്ടില്ല.", customerPhone: "ഉപഭോക്താവിന്റെ ഫോൺ:", chooseStatus: "അടുത്ത നില തിരഞ്ഞെടുക്കുക…", updateStatus: "നില പുതുക്കുക", cannotUpdate: "ഈ ഓർഡർ പൂർത്തിയായി; ഇനി പുതുക്കാനാകില്ല.", myAccountNav: "എന്റെ അക്കൗണ്ട്", localRetailer: "പ്രാദേശിക റീട്ടെയിലർ", productAvailable: "പട്ടികപ്പെടുത്തിയ പ്രാദേശിക റീട്ടെയിലറുടെ പക്കൽ ഉൽപ്പന്നം ലഭ്യമാണ്.", savedToWishlist: "♥ വിഷ്‌ലിസ്റ്റിൽ സേവ് ചെയ്തു", saveToWishlist: "♡ വിഷ്‌ലിസ്റ്റിൽ സേവ് ചെയ്യുക", outOfStockButton: "സ്റ്റോക്ക് തീർന്നു", addedToCart: "കാർട്ടിൽ ചേർത്തു ✓", addToCart: "കാർട്ടിൽ ചേർക്കുക", ratingsReviews: "റേറ്റിംഗുകളും അവലോകനങ്ങളും", average: "ശരാശരി", reviews: "അവലോകനങ്ങൾ", writeReview: "നിങ്ങളുടെ അവലോകനം എഴുതുക", yourRating: "നിങ്ങളുടെ റേറ്റിംഗ്", shareExperience: "ഈ ഉൽപ്പന്നത്തെക്കുറിച്ചുള്ള അനുഭവം പങ്കിടുക…", savingReview: "അവലോകനം സേവ് ചെയ്യുന്നു…", submitReview: "അവലോകനം സമർപ്പിക്കുക", reviewAfterDelivery: "ഈ ഉൽപ്പന്നമുള്ള ഓർഡർ ഡെലിവർ ചെയ്തതായി റീട്ടെയിലർ അടയാളപ്പെടുത്തിയ ശേഷം അവലോകനം നൽകാം.", loginToReview: "ഡെലിവറിക്ക് ശേഷം അവലോകനം നൽകാൻ ഉപഭോക്താവായി ലോഗിൻ ചെയ്ത് ഉൽപ്പന്നം വാങ്ങുക.", noProductReviews: "ഈ ഉൽപ്പന്നത്തിന് ഇതുവരെ അവലോകനങ്ങളില്ല.", placeOrder: "നിങ്ങളുടെ ഓർഡർ നൽകുക", checkout: "ചെക്ക്ഔട്ട്", customerName: "ഉപഭോക്താവിന്റെ പേര്", emailAddress: "ഇമെയിൽ വിലാസം", phoneNumber: "ഫോൺ നമ്പർ", deliveryAddress: "ഡെലിവറി വിലാസം", items: "ഇനങ്ങൾ", savingOrder: "ഓർഡർ സേവ് ചെയ്യുന്നു...", placeWhatsApp: "📱 WhatsApp വഴി ഓർഡർ നൽകുക", closeCheckout: "ചെക്ക്ഔട്ട് അടയ്ക്കുക", closeProduct: "ഉൽപ്പന്ന വിവരങ്ങൾ അടയ്ക്കുക"
    }
  };

  const t = { ...(translations[language] || translations.en), ...(featureTranslations[language] || featureTranslations.en) };


  // ===============================
  // VALIDATION HELPERS
  // ===============================

  const isValidEmail = (value) => {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
      value.trim()
    );
  };

  const isValidPersonName = (value) => {
    const name = value.trim().replace(/\s+/g, " " );
    return (
      name.length >= 2 &&
      name.length <= 50 &&
      /^[\p{L}][\p{L}\s.'-]*$/u.test(name)
    );
  };

  const isValidPassword = (value) => {
    return (
      value.length >= 6 &&
      value.length <= 72 &&
      !/\s/.test(value)
    );
  };

  const isValidIndianPhone = (value) => {
    return /^[6-9]\d{9}$/.test(value.replace(/\D/g, ""));
  };

  const isValidHttpUrl = (value) => {
    if (!value.trim()) return true;

    try {
      const url = new URL(value.trim());
      return (
        (url.protocol === "http:" || url.protocol === "https:") &&
        Boolean(url.hostname)
      );
    } catch {
      return false;
    }
  };

  const isValidWhatsAppNumber = (value) => {
    const digits = String(value || "").replace(/\D/g, "");
    return /^\d{10,15}$/.test(digits);
  };

  const validateProductForm = () => {
    const name = productForm.name.trim();
    const description = productForm.description.trim();
    const category = productForm.category.trim();
    const imageUrl = productForm.image_url.trim();
    const priceText = productForm.price.trim();
    const price = Number(productForm.price);
    const stock = Number(productForm.stock);

    if (!name) {
      alert("Product name is required.");
      return null;
    }

    if (name.length < 2 || name.length > 100) {
      alert("Product name must contain 2 to 100 characters.");
      return null;
    }

    if (!/^[A-Za-z0-9][A-Za-z0-9 .,'&()/_-]*$/.test(name)) {
      alert("Please enter a valid product name.");
      return null;
    }

    if (!description) {
      alert("Product description is required.");
      return null;
    }

    if (description.length < 10 || description.length > 500) {
      alert("Description must contain 10 to 500 characters.");
      return null;
    }

    const words = description.split(/\s+/).filter(Boolean);

    if (words.length < 2) {
      alert("Description must contain at least 2 words.");
      return null;
    }

    const letters = description.match(/[A-Za-z]/g) || [];

    if (letters.length < 5) {
      alert("Please enter a meaningful product description.");
      return null;
    }

    const uniqueLetters = new Set(
      description.toLowerCase().match(/[a-z]/g) || []
    );

    if (uniqueLetters.size <= 2) {
      alert("Please enter a meaningful product description.");
      return null;
    }

    if (!category) {
      alert("Product category is required.");
      return null;
    }

    if (category.length < 2 || category.length > 50) {
      alert("Category must contain 2 to 50 characters.");
      return null;
    }

    if (!priceText) {
      alert("Price is required.");
      return null;
    }

    if (!/^\d+(\.\d{1,2})?$/.test(priceText)) {
      alert("Please enter a valid price with at most 2 decimal places.");
      return null;
    }

    if (!Number.isFinite(price) || price <= 0 || price > 10000000) {
      alert(
        "Price must be greater than 0 and less than or equal to ₹1,00,00,000."
      );
      return null;
    }

    if (productForm.stock === "") {
      alert("Stock is required.");
      return null;
    }

    if (!Number.isInteger(stock) || stock < 0 || stock > 1000000) {
      alert("Stock must be a whole number between 0 and 1,000,000.");
      return null;
    }

    if (!isValidHttpUrl(imageUrl)) {
      alert("Image URL must be a valid http:// or https:// URL.");
      return null;
    }

    return {
      name,
      description,
      price,
      category,
      image_url: imageUrl,
      stock,
    };
  };

  // ===============================
  // TRANSLATE TEXT USING BACKEND
  // ===============================

  const translateText = async (text, targetLanguage) => {
    if (!text) {
      return "";
    }

    if (targetLanguage === "en") {
      return text;
    }

    const targetCode =
      translationLanguageCodes[targetLanguage];

    if (!targetCode) {
      return text;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/translate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text,
            targetLanguage: targetCode,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error("Translation failed:", data);
        return text;
      }

      return data.translatedText || text;
    } catch (error) {
      console.error("Translation error:", error);
      return text;
    }
  };

  // ===============================
  // FETCH RETAILER PRODUCTS
  // ===============================

  const fetchRetailerProducts = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/retailer/products`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error(data.error);
        return;
      }

      setRetailerProducts(data);
    } catch (error) {
      console.error(
        "Error fetching retailer products:",
        error
      );
    }
  };

  // ===============================
  // LOGIN
  // ===============================
  const handleLogin = async () => {
    const emailValue = email.trim();

    if (!emailValue) {
      alert("Retailer email is required.");
      return;
    }
    if (!isValidEmail(emailValue)) {
      alert("Please enter a valid retailer email address.");
      return;
    }
    if (!password) {
      alert("Password is required.");
      return;
    }
    if (!isValidPassword(password)) {
      alert("Password must be 6 to 72 characters and must not contain spaces.");
      return;
    }

    setIsLoggingIn(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailValue, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Invalid email or password.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("retailer", JSON.stringify(data.retailer));
      localStorage.removeItem("user");

      setRetailer(data.retailer);
      setUser(null);
      setIsLoggedIn(true);
      setShowLogin(false);
      setEmail("");
      setPassword("");

      alert(t.loginSuccessful);
    } catch (error) {
      console.error("Retailer login error:", error);
      alert("Unable to connect to server.");
    } finally {
      setIsLoggingIn(false);
    }
  };
  const handleRetailerRegister = async () => {
  const shopName = retailerShopName.trim();
  const ownerName = retailerOwnerName.trim();
  const emailValue = retailerEmail.trim();
  const passwordValue = retailerPassword;
  const whatsappValue = retailerWhatsApp.replace(/\D/g, "");

  if (!shopName || !ownerName || !emailValue || !passwordValue) {
    alert("Shop name, owner name, email and password are required.");
    return;
  }

  if (shopName.length < 2 || shopName.length > 100) {
    alert("Shop name must be between 2 and 100 characters.");
    return;
  }

  if (ownerName.length < 2 || ownerName.length > 50) {
    alert("Owner name must be between 2 and 50 characters.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (passwordValue.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }

  if (whatsappValue && !/^[6-9]\d{9}$/.test(whatsappValue)) {
    alert("Please enter a valid 10-digit WhatsApp number.");
    return;
  }

  setIsRetailerRegistering(true);

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/auth/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          shop_name: shopName,
          owner_name: ownerName,
          email: emailValue,
          password: passwordValue,
          whatsapp: whatsappValue,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.error || "Retailer registration failed.");
      return;
    }

    alert("Retailer account created successfully! Please login.");

    setShowRetailerRegister(false);
    setAuthMode("retailer");

    setRetailerShopName("");
    setRetailerOwnerName("");
    setRetailerEmail(emailValue);
    setRetailerPassword("");
    setRetailerWhatsApp("");
  } catch (error) {
    console.error("Retailer registration error:", error);
    alert("Unable to connect to server.");
  } finally {
    setIsRetailerRegistering(false);
  }
};
  const handleUserLogin = async () => {
    const emailValue = userEmail.trim();
    const passwordValue = userPassword;

    if (!emailValue) {
      alert("Email is required.");
      return;
    }
    if (!isValidEmail(emailValue)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (!passwordValue) {
      alert("Password is required.");
      return;
    }
    if (!isValidPassword(passwordValue)) {
      alert("Password must be 6 to 72 characters and must not contain spaces.");
      return;
    }

    setIsUserLoggingIn(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailValue,
          password: passwordValue,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Invalid email or password.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.removeItem("retailer");

      setUser(data.user);
      setRetailer(null);
      setIsLoggedIn(true);
      setShowLogin(false);
      setUserEmail("");
      setUserPassword("");
    } catch (error) {
      console.error("User login error:", error);
      alert("Unable to connect to server.");
    } finally {
      setIsUserLoggingIn(false);
    }
  };
  const handleUserRegister = async () => {
    const name = userName.trim();
    const emailValue = userEmail.trim();
    const passwordValue = userPassword;

    if (!name) {
      alert("Full name is required.");
      return;
    }
    if (!isValidPersonName(name)) {
      alert(
        "Full name must contain 2 to 50 letters and may include spaces, apostrophes or hyphens."
      );
      return;
    }
    if (!emailValue) {
      alert("Email is required.");
      return;
    }
    if (!isValidEmail(emailValue)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (!passwordValue) {
      alert("Password is required.");
      return;
    }
    if (!isValidPassword(passwordValue)) {
      alert(
        "Password must be 6 to 72 characters and must not contain spaces."
      );
      return;
    }
    if (!/[A-Za-z]/.test(passwordValue) || !/\d/.test(passwordValue)) {
      alert("Password must contain at least one letter and one number.");
      return;
    }

    setIsUserRegistering(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: emailValue,
          password: passwordValue,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Registration failed.");
        return;
      }

      alert("Account created successfully! Please login.");
      setShowUserRegister(false);
      setAuthMode("user");
      setUserName("");
      setUserEmail(emailValue);
      setUserPassword("");
    } catch (error) {
      console.error("Registration error:", error);
      alert("Unable to connect to server.");
    } finally {
      setIsUserRegistering(false);
    }
  };


  // ===============================
  // ADD PRODUCT
  // ===============================
  const handleAddProduct = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token || !retailer) {
      alert("Please login as a retailer first.");
      return;
    }

    const cleanedProduct = validateProductForm();

    if (!cleanedProduct) {
      return;
    }

    setIsSavingProduct(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/retailer/products`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(cleanedProduct),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Failed to add product");
        return;
      }

      alert(t.productAdded);
      setProductForm({
        name: "",
        description: "",
        price: "",
        category: "",
        image_url: "",
        stock: "",
      });
      setShowProductForm(false);
      setEditingProductId(null);
      fetchRetailerProducts();
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Something went wrong while adding the product.");
    } finally {
      setIsSavingProduct(false);
    }
  };


  // ===============================
  // EDIT PRODUCT
  // ===============================
  const handleEditProduct = async (e) => {
    e.preventDefault();

    if (!editingProductId) {
      alert("No product selected for editing.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token || !retailer) {
      alert("Please login as a retailer first.");
      return;
    }

    const cleanedProduct = validateProductForm();

    if (!cleanedProduct) {
      return;
    }

    setIsSavingProduct(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/retailer/products/${editingProductId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(cleanedProduct),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Failed to update product");
        return;
      }

      alert(t.productUpdated);

      Object.keys(translationCacheRef.current).forEach((key) => {
        if (key.endsWith(`_${editingProductId}`)) {
          delete translationCacheRef.current[key];
        }
      });

      setTranslatingProducts((prev) => {
        const updated = { ...prev };
        Object.keys(updated).forEach((key) => {
          if (key.endsWith(`_${editingProductId}`)) delete updated[key];
        });
        return updated;
      });

      setTranslatedProducts((prev) => {
        const updated = { ...prev };
        Object.keys(updated).forEach((key) => {
          if (key.endsWith(`_${editingProductId}`)) delete updated[key];
        });
        return updated;
      });

      setProductForm({
        name: "",
        description: "",
        price: "",
        category: "",
        image_url: "",
        stock: "",
      });
      setEditingProductId(null);
      setShowProductForm(false);
      fetchRetailerProducts();
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Something went wrong while updating the product.");
    } finally {
      setIsSavingProduct(false);
    }
  };


  // ===============================
  // DELETE PRODUCT
  // ===============================

  const handleDeleteProduct = async (productId) => {
    const confirmDelete = window.confirm(
      t.confirmDelete
    );

    if (!confirmDelete) {
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      return;
    }

    setDeletingProductId(productId);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/retailer/products/${productId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.error || "Failed to delete product"
        );
        return;
      }

      alert(t.productDeleted);

      // Remove translation cache for deleted product
      Object.keys(translationCacheRef.current).forEach(
        (key) => {
          if (key.endsWith(`_${productId}`)) {
            delete translationCacheRef.current[key];
          }
        }
      );

      setTranslatedProducts((prev) => {
        const updated = { ...prev };

        Object.keys(updated).forEach((key) => {
          if (key.endsWith(`_${productId}`)) {
            delete updated[key];
          }
        });

        return updated;
      });

      fetchRetailerProducts();
    } catch (error) {
      console.error(
        "Error deleting product:",
        error
      );
      alert("Something went wrong");
    } finally {
      setDeletingProductId(null);
    }
  };

  // ===============================
  // START EDITING PRODUCT
  // ===============================

  const startEditingProduct = (product) => {
    console.log("Editing product:", product);

    setEditingProductId(product.id);

    setProductForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      category: product.category || "",
      image_url: product.image_url || "",
      stock: product.stock || "",
    });

    setShowProductForm(true);
  };

  // ===============================
  // CANCEL PRODUCT FORM
  // ===============================

  const cancelProductForm = () => {
    setShowProductForm(false);
    setEditingProductId(null);

    setProductForm({
      name: "",
      description: "",
      price: "",
      category: "",
      image_url: "",
      stock: "",
    });
  };

  // ===============================
  // PRODUCT DETAILS
  // ===============================

  const handleViewProduct = (product) => {
    setShowCart(false);
    setSelectedProduct(product);
  };

  const closeProductDetails = () => {
    setSelectedProduct(null);
    setLastAddedProductId(null);
  };

  // ===============================
  // CART
  // ===============================

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + Number(item.quantity || 0), 0);
  };

  const handleAddToCart = (product) => {
    if (!user) {
      alert("Please login as a customer to add products to your cart.");
      setAuthMode("user");
      setShowLogin(true);
      return;
    }

    if (Number(product.stock) <= 0) {
      alert("This product is currently out of stock.");
      return;
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        if (existingItem.quantity >= Number(product.stock)) {
          alert("You cannot add more than the available stock.");
          return prevCart;
        }

        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prevCart,
        {
          id: product.id,
          name: product.name,
          description: product.description,
          price: Number(product.price),
          category: product.category,
          image_url: product.image_url,
          stock: Number(product.stock),
          retailer_id: product.retailer_id,
          shop_name: product.shop_name,
          whatsapp_number: product.whatsapp_number,
          quantity: 1,
        },
      ];
    });

    setLastAddedProductId(product.id);
  };

  const updateCartQuantity = (productId, newQuantity) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id !== productId) {
            return item;
          }

          const parsedQuantity = Number(newQuantity);

          if (!Number.isInteger(parsedQuantity) || parsedQuantity <= 0) {
            return { ...item };
          }

          const maxStock = Number(item.stock) || 0;

          if (maxStock <= 0) {
            return { ...item, quantity: 1 };
          }

          return {
            ...item,
            quantity: Math.min(parsedQuantity, maxStock),
          };
        })
        .filter((item) => Number(item.quantity) > 0)
    );
  };

  const increaseCartQuantity = (productId) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        const maxStock = Number(item.stock) || 0;

        if (maxStock > 0 && item.quantity >= maxStock) {
          alert("You cannot add more than the available stock.");
          return item;
        }

        return { ...item, quantity: item.quantity + 1 };
      })
    );
  };

  const decreaseCartQuantity = (productId) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== productId)
    );
  };

  const getCartSubtotal = () => {
    return cart.reduce(
      (total, item) =>
        total + Number(item.price || 0) * Number(item.quantity || 0),
      0
    );
  };

  const openCart = () => {
    setSelectedProduct(null);
    setLastAddedProductId(null);
    setShowAccount(false);
    setShowCheckout(false);
    setShowCart(true);
  };

  const closeCart = () => {
    setShowCart(false);
    setShowCheckout(false);
  };

  const openCheckout = () => {
    if (!user) {
      alert("Please login as a customer before checkout.");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    setCheckoutName(user.name || "");
    setCheckoutEmail(user.email || "");
    setCheckoutPhone("");
    setCheckoutAddress("");
    setShowCheckout(true);
  };

  const placeOrderOnWhatsApp = async () => {
    if (isPlacingOrder) return;

    const name = checkoutName.trim();
    const email = checkoutEmail.trim();
    const phone = checkoutPhone.replace(/\D/g, "");
    const address = checkoutAddress.trim();

    if (!name || !isValidPersonName(name)) {
      alert("Please enter a valid customer name.");
      return;
    }
    if (!email || !isValidEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (!phone || !isValidIndianPhone(phone)) {
      alert("Please enter a valid 10-digit Indian phone number starting with 6-9.");
      return;
    }
    if (address.length < 10 || address.length > 300 || address.split(/\s+/).filter(Boolean).length < 3 || !/[A-Za-z]/.test(address)) {
      alert("Please enter a complete delivery address (10–300 characters).");
      return;
    }
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token || !user) {
      alert("Please log in to your customer account before placing an order.");
      return;
    }

    const retailerGroups = cart.reduce((groups, item) => {
      const productReference = products.find((product) => String(product.id) === String(item.id)) || item;
      const retailerId = productReference.retailer_id || item.retailer_id;
      const whatsappNumber = productReference.whatsapp_number || item.whatsapp_number || "";
      const shopName = productReference.shop_name || item.shop_name || "Local Retailer";
      const key = String(retailerId || "unknown");

      if (!groups[key]) {
        groups[key] = { retailerId: key, whatsappNumber, shopName };
      }
      if (!groups[key].whatsappNumber && whatsappNumber) {
        groups[key].whatsappNumber = whatsappNumber;
      }
      return groups;
    }, {});

    const groups = Object.values(retailerGroups);
    if (groups.some((group) => !isValidWhatsAppNumber(group.whatsappNumber))) {
      alert("Every retailer in your cart must have a valid WhatsApp number before checkout. Please remove products from a retailer without a valid number.");
      return;
    }

    // Open temporary tabs within the click event so browser pop-up blockers are less likely to block WhatsApp later.
    const whatsappTabs = new Map();
    groups.forEach((group) => {
      const tab = window.open("about:blank", "_blank");
      if (tab) whatsappTabs.set(String(group.retailerId), tab);
    });

    setIsPlacingOrder(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          customer_name: name,
          customer_email: email,
          customer_phone: phone,
          delivery_address: address,
          items: cart.map((item) => ({
            product_id: Number(item.id),
            quantity: Number(item.quantity),
          })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        whatsappTabs.forEach((tab) => {
          try { tab.close(); } catch (_) {}
        });
        alert(data.error || "We couldn't save your order. Please try again.");
        return;
      }

      let openedCount = 0;
      let blockedCount = 0;
      for (const order of data.orders || []) {
        const cleanWhatsAppNumber = String(order.whatsapp_number || "").replace(/\D/g, "");
        if (!/^\d{10,15}$/.test(cleanWhatsAppNumber)) continue;

        const itemLines = (order.items || []).map((item, index) => {
          const lineTotal = Number(item.line_total ?? (Number(item.price || 0) * Number(item.quantity || 0)));
          return `${index + 1}. ${item.name} x ${item.quantity} = ₹${lineTotal.toFixed(2)}`;
        });

        const message = [
          `Hello ${order.shop_name || "Local Retailer"},`,
          "",
          "I would like to place an order through Smart Regional Catalogue.",
          `Order ID: #${order.order_id}`,
          "",
          "Order Details:",
          ...itemLines,
          "",
          `Total: ₹${Number(order.total_amount || 0).toFixed(2)}`,
          "",
          "Customer Details:",
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          `Delivery Address: ${address}`,
          "",
          "Please confirm this order."
        ].join("\n");

        const whatsappUrl = `https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent(message)}`;
        const tab = whatsappTabs.get(String(order.retailer_id));
        if (tab) {
          try {
            tab.location.href = whatsappUrl;
            tab.opener = null;
            openedCount += 1;
          } catch (error) {
            blockedCount += 1;
          }
        } else {
          const newTab = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
          if (newTab) openedCount += 1;
          else blockedCount += 1;
        }
      }

      setCart([]);
      setShowCheckout(false);
      setShowCart(false);
      if (blockedCount > 0 || openedCount === 0) {
        alert(`Your order was saved to your account, but the browser blocked WhatsApp from opening. Please allow pop-ups and use the order details in your account to contact the retailer.`);
      } else {
        alert(`Your order was saved successfully! WhatsApp chat${openedCount === 1 ? " is" : "s are"} ready. Please press Send in each chat to notify the retailer.`);
      }
    } catch (error) {
      console.error("Place order error:", error);
      whatsappTabs.forEach((tab) => {
        try { tab.close(); } catch (_) {}
      });
      alert("Unable to connect to the server. Your order has not been confirmed; please try again.");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  // ===============================
  // CUSTOMER ACCOUNT DATA
  // ===============================

  const loadAccountData = async (section = "all") => {
    const token = localStorage.getItem("token");
    if (!token || !user || retailer) return;

    setAccountLoading(true);
    setAccountError("");

    const requestedSections = section === "all"
      ? ["orders", "wishlist", "reviews"]
      : [section === "wishlist" ? "wishlist" : section === "reviews" ? "reviews" : "orders"];

    const endpointBySection = {
      orders: "/api/orders",
      wishlist: "/api/wishlist",
      reviews: "/api/my-reviews",
    };

    try {
      const responses = await Promise.all(requestedSections.map(async (key) => {
        const response = await fetch(`${API_BASE_URL}${endpointBySection[key]}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || `Unable to load ${key}.`);
        return { key, data };
      }));

      for (const result of responses) {
        if (result.key === "orders") setAccountOrders(Array.isArray(result.data) ? result.data : []);
        if (result.key === "wishlist") setWishlistItems(Array.isArray(result.data) ? result.data : []);
        if (result.key === "reviews") setMyReviews(Array.isArray(result.data) ? result.data : []);
      }
    } catch (error) {
      console.error("Customer account load error:", error);
      setAccountError(error.message || "Unable to load your account data.");
    } finally {
      setAccountLoading(false);
    }
  };

  const openAccount = (tab = "track") => {
    if (!user || retailer) {
      setAuthMode("user");
      setShowUserRegister(false);
      setShowLogin(true);
      alert(`${t.login} — ${t.myAccountNav}`);
      return;
    }
    setShowCart(false);
    setShowCheckout(false);
    setSelectedProduct(null);
    setShowAccount(true);
    setAccountTab(tab);
    loadAccountData("all");
  };

  const changeAccountTab = (tab) => {
    setAccountTab(tab);
    setAccountError("");
    loadAccountData(tab);
  };

  const isProductWishlisted = (productId) =>
    wishlistItems.some((item) => String(item.id) === String(productId));

  const toggleWishlist = async (product) => {
    if (!user || retailer) {
      setAuthMode("user");
      setShowUserRegister(false);
      setShowLogin(true);
      alert("Please log in as a customer to save products to your wishlist.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Your login session has expired. Please log in again.");
      return;
    }

    const alreadySaved = isProductWishlisted(product.id);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/wishlist/${product.id}`,
        {
          method: alreadySaved ? "DELETE" : "POST",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Unable to update wishlist.");

      if (alreadySaved) {
        setWishlistItems((items) => items.filter((item) => String(item.id) !== String(product.id)));
      } else {
        setWishlistItems((items) => items.some((item) => String(item.id) === String(product.id)) ? items : [{ ...product }, ...items]);
      }
    } catch (error) {
      console.error("Wishlist update error:", error);
      alert(error.message || "Unable to update wishlist.");
    }
  };

  const loadRetailerOrders = async () => {
    const token = localStorage.getItem("token");
    if (!token || !retailer) return;
    setRetailerOrdersLoading(true);
    setRetailerOrdersError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/retailer/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Unable to load retailer orders.");
      setRetailerOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Retailer orders load error:", error);
      setRetailerOrdersError(error.message || "Unable to load orders.");
    } finally {
      setRetailerOrdersLoading(false);
    }
  };

const loadRetailerInsights = async (thresholdValue = inventoryThreshold) => {
  const token = localStorage.getItem("token");

  if (!token || !retailer) return;

  const threshold = Number(thresholdValue);

  if (!Number.isInteger(threshold) || threshold < 1 || threshold > 1000) {
    setRetailerInsightsError("Threshold must be between 1 and 1000.");
    return;
  }

  setRetailerInsightsLoading(true);
  setRetailerInsightsError("");

  try {
    const headers = {
      Authorization: `Bearer ${token}`,
    };

    const [analyticsResponse, alertsResponse] = await Promise.all([
      fetch(
        `${API_BASE_URL}/api/retailer/analytics?threshold=${threshold}`,
        { headers }
      ),
      fetch(
        `${API_BASE_URL}/api/retailer/inventory-alerts?threshold=${threshold}`,
        { headers }
      ),
    ]);

    const [analyticsData, alertsData] = await Promise.all([
      analyticsResponse.json(),
      alertsResponse.json(),
    ]);

    if (!analyticsResponse.ok) {
      throw new Error(analyticsData.error || "Unable to load analytics.");
    }

    if (!alertsResponse.ok) {
      throw new Error(alertsData.error || "Unable to load inventory alerts.");
    }

    setRetailerAnalytics(analyticsData);
    setInventoryAlerts(
      Array.isArray(alertsData.alerts) ? alertsData.alerts : []
    );

  } catch (error) {
    console.error("Retailer insights error:", error);
    setRetailerInsightsError(
      error.message || "Unable to load retailer insights."
    );

  } finally {
    setRetailerInsightsLoading(false);
  }
};

  const nextStatusesForOrder = (status) => ({
    placed: ["accepted", "cancelled"],
    accepted: ["preparing", "cancelled"],
    preparing: ["ready_for_pickup", "dispatched", "cancelled"],
    ready_for_pickup: ["delivered", "cancelled"],
    dispatched: ["delivered"],
    delivered: [],
    cancelled: [],
  }[status] || []);

  const orderStatusLabel = (status) => {
    const labels = {
      en: { placed: "Order placed", accepted: "Accepted", preparing: "Preparing", ready_for_pickup: "Ready for pickup", dispatched: "Dispatched", delivered: "Delivered", cancelled: "Cancelled" },
      te: { placed: "ఆర్డర్ చేయబడింది", accepted: "ఆమోదించబడింది", preparing: "సిద్ధం చేస్తున్నారు", ready_for_pickup: "తీసుకెళ్లడానికి సిద్ధం", dispatched: "పంపబడింది", delivered: "డెలివరీ అయింది", cancelled: "రద్దు చేయబడింది" },
      hi: { placed: "ऑर्डर दिया गया", accepted: "स्वीकृत", preparing: "तैयार किया जा रहा है", ready_for_pickup: "ले जाने के लिए तैयार", dispatched: "भेज दिया गया", delivered: "डिलीवर हो गया", cancelled: "रद्द किया गया" },
      ta: { placed: "ஆர்டர் செய்யப்பட்டது", accepted: "ஏற்கப்பட்டது", preparing: "தயாராகிறது", ready_for_pickup: "பெற்றுச் செல்லத் தயார்", dispatched: "அனுப்பப்பட்டது", delivered: "வழங்கப்பட்டது", cancelled: "ரத்து செய்யப்பட்டது" },
      kn: { placed: "ಆರ್ಡರ್ ಮಾಡಲಾಗಿದೆ", accepted: "ಸ್ವೀಕರಿಸಲಾಗಿದೆ", preparing: "ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ", ready_for_pickup: "ತೆಗೆದುಕೊಂಡು ಹೋಗಲು ಸಿದ್ಧ", dispatched: "ಕಳುಹಿಸಲಾಗಿದೆ", delivered: "ವಿತರಿಸಲಾಗಿದೆ", cancelled: "ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ" },
      ml: { placed: "ഓർഡർ ചെയ്തു", accepted: "അംഗീകരിച്ചു", preparing: "തയ്യാറാക്കുന്നു", ready_for_pickup: "എടുത്തുകൊണ്ടുപോകാൻ തയ്യാർ", dispatched: "അയച്ചു", delivered: "വിതരിച്ചു", cancelled: "റദ്ദാക്കി" }
    };
    return labels[language]?.[status] || String(status || "Unknown").replace(/_/g, " ");
  };

  const updateRetailerOrderStatus = async (orderId) => {
    const status = retailerStatusSelections[orderId];
    if (!status) {
      alert("Choose a new status first.");
      return;
    }
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(`${API_BASE_URL}/api/retailer/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Unable to update order status.");
      setRetailerStatusSelections((current) => {
        const next = { ...current };
        delete next[orderId];
        return next;
      });
      await loadRetailerInsights();
      alert("Order status updated successfully.");
    } catch (error) {
      console.error("Retailer order status update error:", error);
      alert(error.message || "Unable to update order status.");
    }
  };

  const submitProductReview = async () => {
    if (!selectedProduct || !user || retailer) {
      alert("Please log in as a customer to submit a review.");
      return;
    }
    if (reviewText.trim().length < 2) {
      alert("Please write at least 2 characters in your review.");
      return;
    }
    const token = localStorage.getItem("token");
    setSavingReview(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/products/${selectedProduct.id}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ rating: Number(reviewRating), review_text: reviewText.trim() }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Unable to save your review.");
      setReviewText("");
      await loadAccountData("reviews");
      const reviewResponse = await fetch(`${API_BASE_URL}/api/products/${selectedProduct.id}/reviews`);
      const reviewData = await reviewResponse.json().catch(() => ({}));
      if (reviewResponse.ok) setProductReviewSummary(reviewData);
      alert("Your review has been saved.");
    } catch (error) {
      console.error("Review submission error:", error);
      alert(error.message || "Unable to save your review.");
    } finally {
      setSavingReview(false);
    }
  };

  const formatOrderDate = (value) => {
    if (!value) return "Date unavailable";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
  };

  // ===============================
  // LOGOUT
  // ===============================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("retailer");
    localStorage.removeItem("user");
    setRetailer(null); setUser(null); setIsLoggedIn(false);
    setRetailerProducts([]); setShowProductForm(false); setEditingProductId(null);
    setShowLogin(false); setShowUserRegister(false); setShowAccount(false);
    setEmail(""); setPassword(""); setUserName(""); setUserEmail(""); setUserPassword("");
    setProductForm({ name: "", description: "", price: "", category: "", image_url: "", stock: "" });
  };

  const isRetailerLoggedIn = !!retailer;
  const isUserLoggedIn = !!user;

  // ===============================
  // APPLY THEME
  // ===============================

  useEffect(() => {
    document.body.className = darkMode
      ? "dark-theme"
      : "light-theme";

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  // ===============================
  // SAVE LANGUAGE
  // ===============================

  useEffect(() => {
    localStorage.setItem(
      "language",
      language
    );
  }, [language]);

  // ===============================
  // FETCH PUBLIC PRODUCTS
  // ===============================

  useEffect(() => {
    setLoading(true);

    fetch(`${API_BASE_URL}/api/products`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            "Failed to fetch products"
          );
        }

        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(t.unableToLoad);
        setLoading(false);
      });
  }, []);

  // ===============================
  // LOAD RETAILER PRODUCTS
  // ===============================

 useEffect(() => {
  if (retailer) {
    fetchRetailerProducts();
    loadRetailerOrders();
    loadRetailerInsights();
  } else {
    setRetailerOrders([]);
    setRetailerAnalytics(null);
    setInventoryAlerts([]);
  }
}, [retailer]);

  useEffect(() => {
    if (user && !retailer) {
      loadAccountData("all");
    } else {
      setAccountOrders([]);
      setWishlistItems([]);
      setMyReviews([]);
    }
  }, [user, retailer]);

  useEffect(() => {
    let cancelled = false;
    if (!selectedProduct?.id) {
      setProductReviewSummary({ average_rating: 0, review_count: 0, reviews: [] });
      return undefined;
    }
    fetch(`${API_BASE_URL}/api/products/${selectedProduct.id}/reviews`)
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || "Unable to load product reviews.");
        if (!cancelled) setProductReviewSummary(data);
      })
      .catch((error) => {
        console.error("Product review load error:", error);
        if (!cancelled) setProductReviewSummary({ average_rating: 0, review_count: 0, reviews: [] });
      });
    return () => { cancelled = true; };
  }, [selectedProduct?.id]);

  // ===============================
  // UPDATE ERROR MESSAGE LANGUAGE
  // ===============================

  useEffect(() => {
    if (error) {
      setError(t.unableToLoad);
    }
  }, [language]);

  // ===============================
  // AUTOMATIC PRODUCT TRANSLATION
  // ===============================

  useEffect(() => {
  let cancelled = false;

  const translateProducts = async () => {
    if (language === "en") {
      setTranslatedProducts({});
      setTranslatingProducts({});
      translationCacheRef.current = {};
      return;
    }

    const allProducts = [
      ...products,
      ...retailerProducts,
    ];

    // Remove duplicate products by ID
    const uniqueProducts = Array.from(
      new Map(
        allProducts.map((product) => [
          product.id,
          product,
        ])
      ).values()
    );

    // Only translate products that are not already cached
    const productsToTranslate = uniqueProducts.filter(
      (product) => {
        const key = `${language}_${product.id}`;

        return !translationCacheRef.current[key];
      }
    );

    if (productsToTranslate.length === 0) {
      return;
    }

    // Mark all products as translating immediately
    const loadingState = {};

    productsToTranslate.forEach((product) => {
      const key = `${language}_${product.id}`;
      loadingState[key] = true;
    });

    setTranslatingProducts((prev) => ({
      ...prev,
      ...loadingState,
    }));

    // Translate ALL products in parallel
    await Promise.all(
      productsToTranslate.map(async (product) => {
        if (cancelled) {
          return;
        }

        const key = `${language}_${product.id}`;

        const originalName =
          product.name || "";

        const originalDescription =
          product.description || "";

        try {
          // Translate name and description together
          const [
            translatedName,
            translatedDescription,
          ] = await Promise.all([
            translateText(
              originalName,
              language
            ),
            translateText(
              originalDescription,
              language
            ),
          ]);

          if (cancelled) {
            return;
          }

          const translatedData = {
            name:
              translatedName ||
              originalName,
            description:
              translatedDescription ||
              originalDescription,
          };

          // Cache translation
          translationCacheRef.current[key] =
            translatedData;

          // Update UI
          setTranslatedProducts((prev) => ({
            ...prev,
            [key]: translatedData,
          }));
        } catch (error) {
          console.error(
            `Translation failed for product ${product.id}:`,
            error
          );
        } finally {
          if (!cancelled) {
            setTranslatingProducts((prev) => ({
              ...prev,
              [key]: false,
            }));
          }
        }
      })
    );
  };

  translateProducts();

  return () => {
    cancelled = true;
  };
}, [
  language,
  products,
  retailerProducts,
]);

  // ===============================
  // CATEGORIES
  // ===============================

  const categories = [
    "All",
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
    ),
  ];


  // ===============================
  // SEARCH + CATEGORY FILTER
  // ===============================

  const filteredProducts = products.filter(
    (product) => {
      const searchText = search
        .toLowerCase()
        .trim();

      const originalName =
        product.name?.toLowerCase() || "";

      const originalDescription =
        product.description?.toLowerCase() || "";

      const shopName =
        product.shop_name?.toLowerCase() || "";

      const translatedName =
        translatedProducts[
          `${language}_${product.id}`
        ]?.name?.toLowerCase() || "";

      const translatedDescription =
        translatedProducts[
          `${language}_${product.id}`
        ]?.description?.toLowerCase() || "";

      const matchesSearch =
        originalName.includes(searchText) ||
        originalDescription.includes(searchText) ||
        translatedName.includes(searchText) ||
        translatedDescription.includes(searchText) ||
        shopName.includes(searchText);

      const matchesCategory =
        category === "All" ||
        product.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );
    }
  );

  // ===============================
  // LANGUAGE-AWARE PRODUCT TEXT
  // ===============================

  const getProductName = (product) => {
    if (!product) {
      return "";
    }

    if (language === "en") {
      return product.name || "";
    }

    const key = `${language}_${product.id}`;

    if (translatingProducts[key]) {
      return t.translating;
    }

    return (
      translatedProducts[key]?.name ||
      product.name ||
      ""
    );
  };

  const getProductDescription = (product) => {
    if (!product) {
      return "";
    }

    if (language === "en") {
      return product.description || "";
    }

    const key = `${language}_${product.id}`;

    if (translatingProducts[key]) {
      return t.translating;
    }

    return (
      translatedProducts[key]?.description ||
      product.description ||
      ""
    );
  };

  // ===============================
  // UI
  // ===============================

  return (
    <div className="app">

      {/* ===============================
          NAVBAR
      =============================== */}

      <header className="navbar">

        <div className="logo">
          Smart Regional Catalogue
        </div>

        <nav>

          {!isRetailerLoggedIn && (
            <>
              <a href="#home" onClick={() => { setShowCart(false); setShowAccount(false); }}>
                {t.home}
              </a>

              <a href="#products" onClick={() => { setShowCart(false); setShowAccount(false); }}>
                {t.products}
              </a>

              <a href="#about" onClick={() => { setShowCart(false); setShowAccount(false); }}>
                {t.about}
              </a>
            </>
          )}

          {isRetailerLoggedIn || isUserLoggedIn ? (
            <button className="login-button" onClick={handleLogout}>
              {t.logout}
            </button>
          ) : (
            <button className="login-button" onClick={() => { setAuthMode("user"); setShowUserRegister(false); setShowLogin(true); }}>
              {t.login}
            </button>
          )}

          {isUserLoggedIn && !retailer && (
            <>
              <button
                type="button"
                className="login-button"
                onClick={() => openAccount("track")}
                style={{ whiteSpace: "nowrap" }}
              >
                👤 {t.myAccountNav}
              </button>
              <button
                type="button"
                className="login-button"
                onClick={openCart}
                style={{ whiteSpace: "nowrap" }}
              >
                🛒 {t.cart || "Cart"} ({getCartItemCount()})
              </button>
            </>
          )}

          {/* LANGUAGE SELECTOR */}

          <select
            className="language-select"
            value={language}
            onChange={(e) =>
              setLanguage(e.target.value)
            }
          >
            <option value="en">
              English
            </option>

            <option value="te">
              తెలుగు
            </option>

            <option value="hi">
              हिन्दी
            </option>

            <option value="ta">
              தமிழ்
            </option>

            <option value="kn">
              ಕನ್ನಡ
            </option>

            <option value="ml">
              മലയാളം
            </option>
          </select>

          {isUserLoggedIn && (
            <span className="user-greeting">{t.welcomeCustomer || "Welcome"}, {user.name}</span>
          )}

          {/* THEME */}

          <button
            className="theme-toggle"
            onClick={() =>
              setDarkMode(!darkMode)
            }
            aria-label="Toggle theme"
          >
            {darkMode
              ? "☀️"
              : "🌙"}
          </button>

        </nav>

      </header>

      {/* ===============================
          LOGIN / REGISTER MODAL
      =============================== */}

      {showLogin && (
        <div className="login-overlay">
          <div className="login-box">
            <button className="close-button" onClick={() => setShowLogin(false)}>✕</button>

            <div className="auth-switch">
              <button type="button" className={authMode === "user" ? "active" : ""} onClick={() => { setAuthMode("user"); setShowUserRegister(false); }}>
                {t.userLogin || "Customer Login"}
              </button>
              <button type="button" className={authMode === "retailer" ? "active" : ""} onClick={() => { setAuthMode("retailer"); setShowUserRegister(false); }}>
                {t.retailerLogin}
              </button>
            </div>

            {authMode === "retailer" ? (
  showRetailerRegister ? (
    <>
      <h2>Create Retailer Account</h2>

      <input
        type="text"
        placeholder="Shop Name"
        value={retailerShopName}
        onChange={(e) =>
          setRetailerShopName(e.target.value)
        }
        maxLength={100}
      />

      <input
        type="text"
        placeholder="Owner Name"
        value={retailerOwnerName}
        onChange={(e) =>
          setRetailerOwnerName(e.target.value)
        }
        maxLength={50}
      />

      <input
        type="email"
        placeholder="Email"
        value={retailerEmail}
        onChange={(e) =>
          setRetailerEmail(e.target.value)
        }
        maxLength={150}
      />

      <input
        type="password"
        placeholder="Password"
        value={retailerPassword}
        onChange={(e) =>
          setRetailerPassword(e.target.value)
        }
      />

      <input
        type="tel"
        placeholder="WhatsApp Number (optional)"
        value={retailerWhatsApp}
        onChange={(e) =>
          setRetailerWhatsApp(
            e.target.value
              .replace(/\D/g, "")
              .slice(0, 10)
          )
        }
        maxLength={10}
        inputMode="numeric"
      />

      <button
        className="login-submit"
        onClick={handleRetailerRegister}
        disabled={isRetailerRegistering}
      >
        {isRetailerRegistering
          ? "Creating..."
          : "Create Retailer Account"}
      </button>

      <button
        type="button"
        className="auth-text-button"
        onClick={() =>
          setShowRetailerRegister(false)
        }
      >
        Already have an account? Login
      </button>
    </>
  ) : (
    <>
      <h2>{t.retailerLogin}</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button
        className="login-submit"
        onClick={handleLogin}
        disabled={isLoggingIn}
      >
        {isLoggingIn
          ? "Logging in..."
          : t.login}
      </button>

      <button
        type="button"
        className="auth-text-button"
        onClick={() =>
          setShowRetailerRegister(true)
        }
      >
        Don't have an account? Register
      </button>
    </>
  )
) : showUserRegister ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleUserRegister();
                }}
              >
                <h2>{t.userRegister || "Create Customer Account"}</h2>

                <input
                  type="text"
                  placeholder={t.customerName || "Full Name"}
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  autoComplete="name"
                  maxLength={50}
                  required
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  autoComplete="email"
                  maxLength={150}
                  required
                />

                <input
                  type="password"
                  placeholder="Password"
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  maxLength={72}
                  required
                />

                <p className="validation-hint">
                  At least 6 characters, with at least one letter and one number. Spaces are not allowed.
                </p>

                <button
                  type="submit"
                  className="login-submit"
                  disabled={isUserRegistering}
                >
                  {isUserRegistering
                    ? "Creating..."
                    : (t.createAccount || "Create Account")}
                </button>

                <button
                  type="button"
                  className="auth-text-button"
                  onClick={() => setShowUserRegister(false)}
                >
                  {t.alreadyHaveAccount ||
                    "Already have an account? Login"}
                </button>
              </form>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleUserLogin();
                }}
              >
                <h2>{t.userLogin || "Customer Login"}</h2>

                <input
                  type="email"
                  placeholder="Email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  autoComplete="email"
                  maxLength={150}
                  required
                />

                <input
                  type="password"
                  placeholder="Password"
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  autoComplete="current-password"
                  minLength={6}
                  maxLength={72}
                  required
                />

                <p className="validation-hint">
                  Enter your registered email and password.
                </p>

                <button
                  type="submit"
                  className="login-submit"
                  disabled={isUserLoggingIn}
                >
                  {isUserLoggingIn ? "Logging in..." : t.login}
                </button>

                <button
                  type="button"
                  className="auth-text-button"
                  onClick={() => setShowUserRegister(true)}
                >
                  {t.noAccount ||
                    "Don't have an account? Register"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ===============================
          CUSTOMER MY ACCOUNT
      =============================== */}
      {showAccount && isUserLoggedIn && !retailer && (
        <section style={{ minHeight: "75vh", padding: "44px 7%", background: darkMode ? "#111111" : "#f8f7f4", color: darkMode ? "#f5f5f5" : "#222222" }}>
          <div style={{ maxWidth: "1150px", margin: "0 auto" }}>
            <p style={{ color: darkMode ? "#d49a6a" : "#8b4513", letterSpacing: "3px", fontSize: "12px", fontWeight: 700, marginBottom: "9px" }}>{t.customerSpace}</p>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", flexWrap: "wrap", marginBottom: "22px" }}>
              <div>
                <h1 style={{ fontSize: "clamp(30px, 4vw, 42px)", marginBottom: "8px" }}>{t.myAccount}</h1>
                <p style={{ color: darkMode ? "#b8b8b8" : "#666666" }}>{t.welcomeBack}, {user?.name || "Customer"}. {t.accountIntro}</p>
              </div>
              <button type="button" className="login-button" onClick={() => loadAccountData("all")}>↻ {t.refreshAccount}</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "12px", marginBottom: "22px" }}>
              {[
                { label: t.ordersSaved, value: accountOrders.length, symbol: "📦" },
                { label: t.inProgress, value: accountOrders.filter((order) => !["delivered", "cancelled"].includes(order.status)).length, symbol: "🚚" },
                { label: t.wishlist, value: wishlistItems.length, symbol: "♡" },
                { label: t.myReviews, value: myReviews.length, symbol: "★" },
              ].map((metric) => (
                <div key={metric.label} style={{ padding: "18px", borderRadius: "14px", border: `1px solid ${darkMode ? "#383838" : "#dddddd"}`, background: darkMode ? "#1c1c1c" : "#ffffff" }}>
                  <p style={{ fontSize: "23px", marginBottom: "7px" }}>{metric.symbol} <strong>{metric.value}</strong></p>
                  <p style={{ color: darkMode ? "#b8b8b8" : "#666666", fontSize: "13px" }}>{metric.label}</p>
                </div>
              ))}
            </div>

            <div role="tablist" aria-label="Customer account sections" style={{ display: "flex", flexWrap: "wrap", gap: "9px", paddingBottom: "18px", borderBottom: `1px solid ${darkMode ? "#383838" : "#dddddd"}`, marginBottom: "22px" }}>
              {[
                { id: "track", label: t.trackOrders },
                { id: "history", label: t.orderHistory },
                { id: "wishlist", label: `♡ ${t.wishlist}` },
                { id: "reviews", label: `★ ${t.myReviews}` },
              ].map((tab) => (
                <button key={tab.id} type="button" role="tab" aria-selected={accountTab === tab.id} onClick={() => changeAccountTab(tab.id)} style={{ padding: "10px 15px", borderRadius: "9px", border: `1px solid ${accountTab === tab.id ? (darkMode ? "#d49a6a" : "#8b4513") : (darkMode ? "#383838" : "#dddddd")}`, background: accountTab === tab.id ? (darkMode ? "#382a20" : "#ead9c5") : (darkMode ? "#1c1c1c" : "#ffffff"), color: darkMode ? "#f5f5f5" : "#222222", cursor: "pointer", fontWeight: accountTab === tab.id ? 700 : 500 }}>{tab.label}</button>
              ))}
            </div>

            {accountError && <p role="alert" style={{ padding: "12px 14px", marginBottom: "16px", borderRadius: "9px", color: darkMode ? "#ffb4b4" : "#9f2020", background: darkMode ? "#351c1c" : "#fdeaea" }}>{accountError}</p>}
            {accountLoading && <p style={{ padding: "12px 0", color: darkMode ? "#b8b8b8" : "#666666" }}>{t.loadingAccount}</p>}

            {!accountLoading && (accountTab === "track" || accountTab === "history") && (
              (() => {
                const shownOrders = accountTab === "track"
                  ? accountOrders.filter((order) => !["delivered", "cancelled"].includes(order.status))
                  : accountOrders;
                if (!shownOrders.length) return <div style={{ padding: "34px 20px", textAlign: "center", borderRadius: "14px", border: `1px dashed ${darkMode ? "#383838" : "#cccccc"}` }}><h3 style={{ marginBottom: "8px" }}>{accountTab === "track" ? t.noOrdersProgress : t.noOrderHistory}</h3><p style={{ color: darkMode ? "#b8b8b8" : "#666666", marginBottom: "16px" }}>{accountTab === "track" ? t.followOrderStatus : t.savedOrdersInfo}</p><button type="button" className="hero-button" onClick={() => { setShowAccount(false); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}>{t.browseProducts}</button></div>;
                return <div style={{ display: "grid", gap: "15px" }}>
                  {shownOrders.map((order) => (
                    <article key={order.order_id} style={{ border: `1px solid ${darkMode ? "#383838" : "#dddddd"}`, borderRadius: "14px", padding: "20px", background: darkMode ? "#1c1c1c" : "#ffffff" }}>
                      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "start", gap: "14px", marginBottom: "14px" }}>
                        <div><h3 style={{ marginBottom: "6px" }}>Order #{order.order_id}</h3><p style={{ color: darkMode ? "#b8b8b8" : "#666666", fontSize: "13px" }}>{formatOrderDate(order.created_at)} · {order.shop_name}</p></div>
                        <span style={{ padding: "7px 11px", borderRadius: "99px", fontSize: "12px", fontWeight: 700, background: order.status === "delivered" ? (darkMode ? "#17351e" : "#e3f5e7") : order.status === "cancelled" ? (darkMode ? "#3a2020" : "#fdeaea") : (darkMode ? "#382a20" : "#fff0db"), color: order.status === "delivered" ? (darkMode ? "#a8e6b2" : "#216a31") : order.status === "cancelled" ? (darkMode ? "#ffb4b4" : "#a62323") : (darkMode ? "#f0c59c" : "#8b4513") }}>{orderStatusLabel(order.status)}</span>
                      </div>
                      {order.status === "cancelled" ? (
                        <p style={{ marginBottom: "15px", padding: "10px 12px", borderRadius: "8px", background: darkMode ? "#3a2020" : "#fdeaea", color: darkMode ? "#ffb4b4" : "#a62323" }}>{t.cancelledOrder}</p>
                      ) : (
                        <div aria-label="Order progress" style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "6px", marginBottom: "17px" }}>
                          {["placed", "accepted", "preparing", "handoff", "delivered"].map((stage, index) => {
                            const currentIndex = order.status === "delivered" ? 4 : ["ready_for_pickup", "dispatched"].includes(order.status) ? 3 : Math.max(0, ["placed", "accepted", "preparing"].indexOf(order.status));
                            const complete = index <= currentIndex;
                            const label = stage === "handoff" ? t.readyDispatched : orderStatusLabel(stage);
                            return <div key={stage} style={{ textAlign: "center", minWidth: 0 }}><div style={{ height: "5px", borderRadius: "99px", marginBottom: "7px", background: complete ? (darkMode ? "#d49a6a" : "#8b4513") : (darkMode ? "#383838" : "#e5e5e5") }} /><span style={{ display: "block", fontSize: "11px", lineHeight: 1.35, color: complete ? (darkMode ? "#f0c59c" : "#8b4513") : (darkMode ? "#888888" : "#999999") }}>{label}</span></div>;
                          })}
                        </div>
                      )}
                      <div style={{ display: "grid", gap: "8px", marginBottom: "13px" }}>
                        {(order.items || []).map((item) => <div key={`${order.order_id}-${item.product_id}`} style={{ display: "flex", justifyContent: "space-between", gap: "10px", flexWrap: "wrap", color: darkMode ? "#e8e8e8" : "#333333" }}><span>{item.name} × {item.quantity}</span><strong>₹{Number(item.line_total ?? Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)}</strong></div>)}
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", paddingTop: "13px", borderTop: `1px solid ${darkMode ? "#383838" : "#eeeeee"}` }}><span style={{ color: darkMode ? "#b8b8b8" : "#666666", fontSize: "13px" }}>{t.delivery}: {order.delivery_address}</span><strong>{t.total}: ₹{Number(order.total_amount || 0).toFixed(2)}</strong></div>
                      <p style={{ marginTop: "13px", color: darkMode ? "#b8b8b8" : "#666666", fontSize: "13px" }}>{t.statusTrackingInfo}</p>
                    </article>
                  ))}
                </div>;
              })()
            )}

            {!accountLoading && accountTab === "wishlist" && (
              wishlistItems.length === 0
                ? <div style={{ padding: "34px 20px", textAlign: "center", borderRadius: "14px", border: `1px dashed ${darkMode ? "#383838" : "#cccccc"}` }}><h3 style={{ marginBottom: "8px" }}>{t.emptyWishlist}</h3><p style={{ color: darkMode ? "#b8b8b8" : "#666666", marginBottom: "16px" }}>{t.wishlistHint}</p><button type="button" className="hero-button" onClick={() => { setShowAccount(false); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}>{t.exploreProducts}</button></div>
                : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>{wishlistItems.map((product) => <article key={product.id} style={{ border: `1px solid ${darkMode ? "#383838" : "#dddddd"}`, borderRadius: "14px", overflow: "hidden", background: darkMode ? "#1c1c1c" : "#ffffff" }}>{product.image_url ? <img src={product.image_url} alt={product.name} style={{ width: "100%", height: "160px", objectFit: "cover", background: darkMode ? "#252525" : "#f0eee9" }} onError={(e) => { e.currentTarget.style.display = "none"; }} /> : <div style={{ height: "120px", display: "grid", placeItems: "center", background: darkMode ? "#252525" : "#f0eee9" }}>{t.noImage}</div>}<div style={{ padding: "15px" }}><p style={{ color: darkMode ? "#d49a6a" : "#8b4513", fontSize: "11px", letterSpacing: "1px", marginBottom: "7px" }}>{product.category}</p><h3 style={{ marginBottom: "7px" }}>{product.name}</h3><p style={{ color: darkMode ? "#b8b8b8" : "#666666", fontSize: "13px", minHeight: "34px" }}>{product.shop_name}</p><strong style={{ display: "block", margin: "10px 0 13px" }}>₹{Number(product.price || 0).toFixed(2)}</strong><div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}><button type="button" className="hero-button" style={{ border: "none", cursor: "pointer" }} onClick={() => { const match = products.find((entry) => String(entry.id) === String(product.id)) || product; setShowAccount(false); handleViewProduct(match); }}>{t.viewProduct}</button><button type="button" className="login-button" onClick={() => toggleWishlist(product)}>{t.remove} ♥</button></div></div></article>)}</div>
            )}

            {!accountLoading && accountTab === "reviews" && (
              myReviews.length === 0
                ? <div style={{ padding: "34px 20px", textAlign: "center", borderRadius: "14px", border: `1px dashed ${darkMode ? "#383838" : "#cccccc"}` }}><h3 style={{ marginBottom: "8px" }}>{t.noReviews}</h3><p style={{ color: darkMode ? "#b8b8b8" : "#666666" }}>{t.reviewHint}</p></div>
                : <div style={{ display: "grid", gap: "14px" }}>{myReviews.map((review) => <article key={review.id} style={{ border: `1px solid ${darkMode ? "#383838" : "#dddddd"}`, borderRadius: "14px", padding: "18px", background: darkMode ? "#1c1c1c" : "#ffffff" }}><div style={{ display: "flex", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}><h3>{review.product_name}</h3><span style={{ color: "#d49a00", letterSpacing: "2px" }}>{"★".repeat(Number(review.rating))}{"☆".repeat(5 - Number(review.rating))}</span></div><p style={{ margin: "9px 0", lineHeight: 1.6 }}>{review.review_text}</p><p style={{ color: darkMode ? "#b8b8b8" : "#666666", fontSize: "12px" }}>{formatOrderDate(review.updated_at || review.created_at)}</p><button type="button" className="login-button" style={{ marginTop: "12px" }} onClick={() => { const match = products.find((entry) => String(entry.id) === String(review.product_id)); if (match) { setShowAccount(false); handleViewProduct(match); } }}>{t.viewProduct}</button></article>)}</div>
            )}
          </div>
        </section>
      )}

      {/* ===============================
          RETAILER DASHBOARD
      =============================== */}

      {isRetailerLoggedIn && retailer && (
        <section className="dashboard-section">

          <div className="dashboard-container">

            <p className="dashboard-label">
              {t.dashboard}
            </p>

            <h1>
              {t.welcome},{" "}
              {retailer.owner_name}
            </h1>

            {/* RETAILER INFORMATION */}

            <div className="retailer-card">

              <h2>
                {retailer.shop_name}
              </h2>

              <p>
                <strong>
                  {t.owner}:
                </strong>{" "}
                {retailer.owner_name}
              </p>

              <p>
                <strong>
                  {t.email}:
                </strong>{" "}
                {retailer.email}
              </p>

              <p>
                <strong>
                  {t.retailerId}:
                </strong>{" "}
                {retailer.id}
              </p>

            </div>

            {/* ===============================
                CUSTOMER ORDERS FOR THIS RETAILER
            =============================== */}
            <section style={{ margin: "0 0 44px", padding: "24px", border: `1px solid ${darkMode ? "#383838" : "#dddddd"}`, borderRadius: "16px", background: darkMode ? "#1c1c1c" : "#ffffff", color: darkMode ? "#f5f5f5" : "#222222" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "15px", flexWrap: "wrap", marginBottom: "18px" }}>
                <div><p className="dashboard-label">{t.orderManagement}</p><h2 style={{ fontSize: "28px" }}>{t.customerOrders}</h2><p style={{ color: darkMode ? "#b8b8b8" : "#666666", marginTop: "6px" }}>{t.reviewOrders}</p></div>
                <button type="button" className="login-button" onClick={loadRetailerOrders}>↻ {t.refreshOrders}</button>
              </div>

{/* ======================================
    RETAILER ANALYTICS DASHBOARD
====================================== */}

<section
  style={{
    marginBottom: "35px",
    padding: "24px",
    borderRadius: "16px",
    border: `1px solid ${darkMode ? "#383838" : "#dddddd"}`,
    background: darkMode ? "#1c1c1c" : "#ffffff",
    color: darkMode ? "#f5f5f5" : "#222222"
  }}
>
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "15px",
      marginBottom: "22px"
    }}
  >
    <div>
      <p className="dashboard-label">{t.storePerformance}</p>
      <h2 style={{ fontSize: "28px" }}>
        {t.retailerAnalytics}
      </h2>
      <p style={{ color: darkMode ? "#b8b8b8" : "#666666", marginTop: "6px" }}>
        {t.monitorPerformance}
      </p>
    </div>

    <button
      type="button"
      className="login-button"
      onClick={() => loadRetailerInsights(Number(inventoryThreshold))}
      disabled={retailerInsightsLoading}
    >
      {retailerInsightsLoading ? t.loading : `↻ ${t.refresh}`}
    </button>
  </div>

  {/* INVENTORY ALERT THRESHOLD */}

  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "12px",
      flexWrap: "wrap",
      marginBottom: "22px"
    }}
  >
    <label htmlFor="inventoryThreshold">
      {t.alertThreshold}
    </label>

    <input
      id="inventoryThreshold"
      type="number"
      min="1"
      max="1000"
      value={inventoryThreshold}
      onChange={(e) => setInventoryThreshold(e.target.value)}
      style={{
        width: "90px",
        padding: "10px",
        borderRadius: "8px",
        border: `1px solid ${darkMode ? "#555" : "#ccc"}`,
        background: darkMode ? "#252525" : "#ffffff",
        color: darkMode ? "#ffffff" : "#222222"
      }}
    />

    <button
      type="button"
      className="add-product-button"
      onClick={() => loadRetailerInsights(Number(inventoryThreshold))}
    >
      {t.applyThreshold}
    </button>

    <span style={{ color: darkMode ? "#b8b8b8" : "#666", fontSize: "12px" }}>
      {t.defaultUnits}
    </span>
  </div>

  {/* ERROR MESSAGE */}

  {retailerInsightsError && (
    <p style={{ color: "#e05a5a", marginBottom: "15px" }}>
      {retailerInsightsError}
    </p>
  )}

  {/* ANALYTICS CARDS */}

  {retailerAnalytics && (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "15px",
          marginBottom: "25px"
        }}
      >
        {[
          {
            label: t.totalProducts,
            value: retailerAnalytics.total_products,
            icon: "📦"
          },
          {
            label: t.inventoryUnits,
            value: retailerAnalytics.total_inventory_units,
            icon: "🏷️"
          },
          {
            label: t.totalOrders,
            value: retailerAnalytics.total_orders,
            icon: "🛒"
          },
          {
            label: t.pendingOrders,
            value: retailerAnalytics.pending_orders,
            icon: "⏳"
          },
          {
            label: t.deliveredRevenue,
            value: `₹${Number(retailerAnalytics.delivered_revenue || 0).toFixed(2)}`,
            icon: "💰"
          },
          {
            label: t.inventoryAlerts,
            value: Number(retailerAnalytics.low_stock_products || 0) +
              Number(retailerAnalytics.out_of_stock_products || 0),
            icon: "⚠️"
          }
        ].map((metric) => (
          <article
            key={metric.label}
            style={{
              padding: "20px",
              borderRadius: "12px",
              background: darkMode ? "#252525" : "#f8f7f4",
              border: `1px solid ${darkMode ? "#383838" : "#eeeeee"}`
            }}
          >
            <p style={{ fontSize: "23px", marginBottom: "10px" }}>
              {metric.icon}
            </p>

            <h3 style={{ fontSize: "24px", marginBottom: "6px" }}>
              {metric.value}
            </h3>

            <p style={{ color: darkMode ? "#b8b8b8" : "#666", fontSize: "13px" }}>
              {metric.label}
            </p>
          </article>
        ))}
      </div>

      {/* TOP SELLING PRODUCTS + INVENTORY ALERTS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px"
        }}
      >
        {/* TOP SELLING PRODUCTS */}

        <article
          style={{
            padding: "20px",
            borderRadius: "12px",
            background: darkMode ? "#252525" : "#f8f7f4"
          }}
        >
          <h3 style={{ marginBottom: "18px" }}>
            🏆 {t.topSelling}
          </h3>

          {(retailerAnalytics.top_products || []).length === 0 ? (
            <p style={{ color: darkMode ? "#b8b8b8" : "#666" }}>
              {t.noSalesData}
            </p>
          ) : (
            retailerAnalytics.top_products.map((product) => {
              const maxUnits = Math.max(
                1,
                Number(retailerAnalytics.top_products[0].units_sold)
              );

              return (
                <div key={product.product_id} style={{ marginBottom: "18px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "10px",
                      marginBottom: "7px",
                      fontSize: "13px"
                    }}
                  >
                    <strong>{product.product_name}</strong>
                    <span>{product.units_sold} {t.sold}</span>
                  </div>

                  <div
                    style={{
                      height: "9px",
                      borderRadius: "10px",
                      background: darkMode ? "#444444" : "#e3e0da",
                      overflow: "hidden"
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${Math.min(100, Number(product.units_sold) / maxUnits * 100)}%`,
                        background: "#b47b45",
                        borderRadius: "10px"
                      }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </article>

        {/* SMART INVENTORY ALERTS */}

        <article
          style={{
            padding: "20px",
            borderRadius: "12px",
            background: darkMode ? "#252525" : "#f8f7f4"
          }}
        >
          <h3 style={{ marginBottom: "18px" }}>
            ⚠️ {t.smartInventory}
          </h3>

          <p style={{ fontSize: "13px", color: darkMode ? "#b8b8b8" : "#666", marginBottom: "14px" }}>
            {inventoryAlerts.length} {t.productsNeedAttention}
          </p>

          {inventoryAlerts.length === 0 ? (
            <p style={{ color: darkMode ? "#b8b8b8" : "#666" }}>
              ✅ {t.sufficientStock}
            </p>
          ) : (
            <div style={{ display: "grid", gap: "12px" }}>
              {inventoryAlerts.map((product) => {
                const outOfStock = product.alert_type === "out_of_stock";

                return (
                  <div
                    key={product.id}
                    style={{
                      padding: "13px",
                      borderRadius: "9px",
                      border: `1px solid ${outOfStock ? "#dc6666" : "#d49a45"}`,
                      background: darkMode ? "#1c1c1c" : "#ffffff"
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "10px",
                        flexWrap: "wrap"
                      }}
                    >
                      <strong>{product.name}</strong>

                      <span
                        style={{
                          color: outOfStock ? "#e05a5a" : "#d49a45",
                          fontSize: "12px",
                          fontWeight: "bold"
                        }}
                      >
                        {outOfStock ? t.outOfStock : t.lowStock}
                      </span>
                    </div>

                    <p style={{ fontSize: "13px", marginTop: "7px", color: darkMode ? "#b8b8b8" : "#666" }}>
                      {t.availableQuantity} {product.stock}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </article>
      </div>
    </>
  )}

  {!retailerAnalytics && !retailerInsightsLoading && !retailerInsightsError && (
    <p style={{ color: darkMode ? "#b8b8b8" : "#666" }}>
      {t.analyticsUnavailable}
    </p>
  )}
</section>

              {retailerOrdersError && <p role="alert" style={{ color: darkMode ? "#ffb4b4" : "#a62323", marginBottom: "12px" }}>{retailerOrdersError}</p>}
              {retailerOrdersLoading && <p style={{ color: darkMode ? "#b8b8b8" : "#666666" }}>{t.loadingOrders}</p>}
              {!retailerOrdersLoading && retailerOrders.length === 0 && <p style={{ padding: "18px", borderRadius: "10px", background: darkMode ? "#252525" : "#f8f7f4", color: darkMode ? "#b8b8b8" : "#666666" }}>{t.noShopOrders}</p>}
              {!retailerOrdersLoading && retailerOrders.length > 0 && <div style={{ display: "grid", gap: "14px" }}>{retailerOrders.map((order) => { const availableStatuses = nextStatusesForOrder(order.status); return <article key={order.order_id} style={{ padding: "18px", border: `1px solid ${darkMode ? "#383838" : "#e4e0da"}`, borderRadius: "12px" }}><div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "12px" }}><div><h3 style={{ marginBottom: "5px" }}>Order #{order.order_id}</h3><p style={{ color: darkMode ? "#b8b8b8" : "#666666", fontSize: "13px" }}>{formatOrderDate(order.created_at)} · {order.customer_name}</p></div><strong style={{ alignSelf: "start" }}>₹{Number(order.total_amount || 0).toFixed(2)} · {orderStatusLabel(order.status)}</strong></div><div style={{ display: "grid", gap: "6px", marginBottom: "12px" }}>{(order.items || []).map((item) => <p key={`${order.order_id}-${item.product_id}`} style={{ color: darkMode ? "#e5e5e5" : "#333333" }}>{item.name} × {item.quantity} — ₹{Number(item.line_total ?? Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)}</p>)}</div><p style={{ color: darkMode ? "#b8b8b8" : "#666666", fontSize: "13px", lineHeight: 1.5, marginBottom: "12px" }}>{t.customerPhone} {order.customer_phone} · {t.delivery}: {order.delivery_address}</p>{availableStatuses.length > 0 ? <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}><select aria-label={`Next status for order ${order.order_id}`} value={retailerStatusSelections[order.order_id] || ""} onChange={(e) => setRetailerStatusSelections((current) => ({ ...current, [order.order_id]: e.target.value }))} style={{ padding: "10px", borderRadius: "8px", border: `1px solid ${darkMode ? "#555555" : "#cccccc"}`, background: darkMode ? "#252525" : "#ffffff", color: darkMode ? "#f5f5f5" : "#222222" }}><option value="">{t.chooseStatus}</option>{availableStatuses.map((status) => <option key={status} value={status}>{orderStatusLabel(status)}</option>)}</select><button type="button" className="add-product-button" onClick={() => updateRetailerOrderStatus(order.order_id)}>{t.updateStatus}</button></div> : <p style={{ color: darkMode ? "#b8b8b8" : "#666666", fontSize: "13px" }}>{t.cannotUpdate}</p>}</article>; })}</div>}
            </section>

            {/* ===============================
                MY PRODUCTS
            =============================== */}

            <div className="my-products">

              <div className="my-products-header">

                <div>

                  <p className="dashboard-label">
                    {t.myStore}
                  </p>

                  <h2>
                    {t.myProducts}
                  </h2>

                </div>

                <button
                  className="add-product-button"
                  onClick={() => {

                    if (showProductForm) {

                      cancelProductForm();

                    } else {

                      setEditingProductId(null);

                      setProductForm({
                        name: "",
                        description: "",
                        price: "",
                        category: "",
                        image_url: "",
                        stock: "",
                      });

                      setShowProductForm(true);

                    }

                  }}
                >
                  {showProductForm
                    ? t.cancel
                    : `+ ${t.addProduct}`}
                </button>

              </div>

              {/* ===============================
                  ADD / EDIT FORM
              =============================== */}

              {showProductForm && (

                <form
                  onSubmit={
                    editingProductId
                      ? handleEditProduct
                      : handleAddProduct
                  }
                  className="product-form"
                >

                  <h3>
                    {editingProductId
                      ? t.editProduct
                      : t.addNewProduct}
                  </h3>

                  {/* PRODUCT NAME */}

                  <input
                    type="text"
                    placeholder={
                      t.productName
                    }
                    minLength={2}
                    maxLength={100}
                    value={
                      productForm.name
                    }
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        name:
                          e.target.value,
                      })
                    }
                    required
                  />

                  {/* DESCRIPTION */}

                  <textarea
                    placeholder={
                      t.description
                    }
                    minLength={10}
                    maxLength={500}
                    required
                    value={
                      productForm.description
                    }
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        description:
                          e.target.value,
                      })
                    }
                  />

                  {/* PRICE */}

                  <input
                    type="number"
                    placeholder={
                      t.price
                    }
                    min="0.01"
                    max="10000000"
                    step="0.01"
                    value={
                      productForm.price
                    }
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        price:
                          e.target.value,
                      })
                    }
                    required
                  />

                  {/* CATEGORY */}

                  <input
                    type="text"
                    placeholder={
                      t.category
                    }
                    minLength={2}
                    maxLength={50}
                    required
                    value={
                      productForm.category
                    }
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        category:
                          e.target.value,
                      })
                    }
                  />

                  {/* IMAGE URL */}

                  <input
                    type="url"
                    placeholder={
                      t.imageUrl
                    }
                    maxLength={500}
                    value={
                      productForm.image_url
                    }
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        image_url:
                          e.target.value,
                      })
                    }
                  />

                  {/* STOCK */}

                  <input
                    type="number"
                    placeholder={
                      t.stock
                    }
                    min="0"
                    max="1000000"
                    step="1"
                    required
                    value={
                      productForm.stock
                    }
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        stock:
                          e.target.value,
                      })
                    }
                  />

                  <button
                    type="submit"
                    disabled={isSavingProduct}
                  >
                    {isSavingProduct
                      ? "Saving..."
                      : editingProductId
                      ? t.saveChanges
                      : t.saveProduct}
                  </button>

                </form>

              )}

              {/* ===============================
                  NO PRODUCTS
              =============================== */}

              {retailerProducts.length ===
              0 ? (

                <p className="status-message">
                  {t.noProductsYet}
                </p>

              ) : (

                <div className="retailer-products-grid">

                  {retailerProducts.map(
                    (product) => (

                      <div
                        className="retailer-product-card"
                        key={product.id}
                      >

                        {/* IMAGE */}

                        <div className="retailer-product-image">

                          {product.image_url ? (

                            <img
                              src={
                                product.image_url
                              }
                              alt={
                                getProductName(
                                  product
                                )
                              }
                              onError={(e) => {
                                e.target.style.display =
                                  "none";

                                e.target.parentElement.classList.add(
                                  "image-error"
                                );
                              }}
                            />

                          ) : (

                            <div className="image-placeholder">
                              {t.noImage}
                            </div>

                          )}

                        </div>

                        {/* CONTENT */}

                        <div className="retailer-product-content">

                          <span className="category">
                            {product.category}
                          </span>

                          <h3>
                            {getProductName(
                              product
                            )}
                          </h3>

                          <p className="description">
                            {getProductDescription(
                              product
                            )}
                          </p>

                          <div className="product-footer">

                            <strong>
                              ₹
                              {
                                product.price
                              }
                            </strong>

                            <span>
                              {t.stock}:{" "}
                              {
                                product.stock
                              }
                            </span>

                          </div>

                          {/* ACTION BUTTONS */}

                          <div className="product-actions">

                            <button
                              className="edit-button"
                              type="button"
                              onClick={() =>
                                startEditingProduct(
                                  product
                                )
                              }
                            >
                              {t.edit}
                            </button>

                            <button
                              className="delete-button"
                              type="button"
                              onClick={() =>
                                handleDeleteProduct(
                                  product.id
                                )
                              }
                              disabled={
                                deletingProductId ===
                                product.id
                              }
                            >
                              {deletingProductId ===
                              product.id
                                ? "Deleting..."
                                : t.delete}
                            </button>

                          </div>

                        </div>

                      </div>

                    )
                  )}

                </div>

              )}

            </div>

          </div>

        </section>
      )}

      {/* ===============================
          SHOPPING CART PAGE
      =============================== */}

      {isUserLoggedIn && !retailer && showCart && (
        <section className="cart-section"
          style={{
            minHeight: "calc(100vh - 100px)",
            padding: "70px 6%",
            background: darkMode ? "#111111" : "#fafafa",
            color: darkMode ? "#ffffff" : "#111111"
          }}
        >
          <div className="cart-container"
            style={{
              maxWidth: "1100px",
              margin: "0 auto"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
                marginBottom: "32px",
                flexWrap: "wrap"
              }}
            >
              <div>
                <p className="dashboard-label">
                  🛒 {t.cart || "Cart"}
                </p>
                <h1 className="cart-title" style={{ margin: "8px 0 0" }}>
                  {t.myCart || "My Cart"}
                </h1>
              </div>

              <button
                type="button"
                className="hero-button"
                onClick={closeCart}
                style={{ border: "none", cursor: "pointer" }}
              >
                {t.continueShopping || "Continue Shopping"}
              </button>
            </div>

            {cart.length === 0 ? (
              <div
                style={{
                  background: darkMode ? "#1f1f1f" : "#ffffff",
                  borderRadius: "18px",
                  padding: "60px 24px",
                  textAlign: "center",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.08)"
                }}
              >
                <div style={{ fontSize: "52px", marginBottom: "16px" }}>
                  🛒
                </div>
                <h2 style={{ marginBottom: "10px" }}>
                  {t.emptyCart || "Your cart is empty."}
                </h2>
                <p style={{ opacity: 0.7, marginBottom: "24px" }}>
                  Add products from the catalogue to see them here.
                </p>
                <button
                  type="button"
                  className="hero-button"
                  onClick={closeCart}
                  style={{ border: "none", cursor: "pointer" }}
                >
                  {t.continueShopping || "Continue Shopping"}
                </button>
              </div>
            ) : (
              <div className="cart-layout"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) 320px",
                  gap: "28px",
                  alignItems: "start"
                }}
              >
                <div className="cart-items" style={{ display: "grid", gap: "16px" }}>
                  {cart.map((item) => {
                    const productReference =
                      products.find((product) => product.id === item.id) || item;

                    const itemName = getProductName(productReference);
                    const itemPrice = Number(item.price || 0);
                    const itemTotal = itemPrice * Number(item.quantity || 0);

                    return (
                      <div
                        key={item.id}
                        className="cart-item-card"
                        style={{
                          display: "grid",
                          gridTemplateColumns: "100px minmax(0, 1fr) auto",
                          gap: "18px",
                          alignItems: "center",
                          background: darkMode ? "#1f1f1f" : "#ffffff",
                          borderRadius: "18px",
                          padding: "16px",
                          boxShadow: "0 10px 30px rgba(0,0,0,0.07)"
                        }}
                      >
                        <div className="cart-item-image"
                          style={{
                            width: "100px",
                            height: "100px",
                            borderRadius: "12px",
                            overflow: "hidden",
                            background: darkMode ? "#2a2a2a" : "#f1f1f1",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          }}
                        >
                          {item.image_url ? (
                            <img
                              src={item.image_url}
                              alt={itemName}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover"
                              }}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                                e.currentTarget.parentElement.innerHTML = `<span style="padding:8px;text-align:center;font-size:12px">${t.imageUnavailable || "Image unavailable"}</span>`;
                              }}
                            />
                          ) : (
                            <span style={{ fontSize: "13px", opacity: 0.7 }}>
                              {t.noImage || "No Image"}
                            </span>
                          )}
                        </div>

                        <div className="cart-item-content" style={{ minWidth: 0 }}>
                          <span className="category">
                            {item.category || "Product"}
                          </span>
                          <h3 style={{ margin: "8px 0 6px", fontSize: "20px" }}>
                            {itemName}
                          </h3>
                          <p style={{ margin: "0 0 8px", opacity: 0.72 }}>
                            {item.shop_name || "Local Retailer"}
                          </p>
                          <strong>₹{itemPrice.toFixed(2)}</strong>
                        </div>

                        <div className="cart-item-actions"
                          style={{
                            minWidth: "150px",
                            textAlign: "right"
                          }}
                        >
                          <div className="quantity-control"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              border: darkMode ? "1px solid #444" : "1px solid #dddddd",
                              borderRadius: "10px",
                              overflow: "hidden",
                              marginBottom: "10px"
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => decreaseCartQuantity(item.id)}
                              aria-label={t.decrease || "Decrease quantity"}
                              style={{
                                width: "34px",
                                height: "34px",
                                border: "none",
                                background: "transparent",
                                color: "inherit",
                                cursor: "pointer",
                                fontSize: "18px"
                              }}
                            >
                              −
                            </button>
                            <span
                              style={{
                                minWidth: "34px",
                                textAlign: "center",
                                fontWeight: "600"
                              }}
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => increaseCartQuantity(item.id)}
                              aria-label={t.increase || "Increase quantity"}
                              style={{
                                width: "34px",
                                height: "34px",
                                border: "none",
                                background: "transparent",
                                color: "inherit",
                                cursor: "pointer",
                                fontSize: "18px"
                              }}
                            >
                              +
                            </button>
                          </div>

                          <div style={{ fontWeight: "700", marginBottom: "8px" }}>
                            ₹{itemTotal.toFixed(2)}
                          </div>

                          <button
                            className="remove-cart-button"
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            style={{
                              border: "none",
                              background: "transparent",
                              color: darkMode ? "#ffb4b4" : "#a33a3a",
                              cursor: "pointer",
                              padding: 0,
                              fontWeight: "600"
                            }}
                          >
                            {t.remove || "Remove"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <aside className="cart-summary"
                  style={{
                    background: darkMode ? "#1f1f1f" : "#ffffff",
                    borderRadius: "18px",
                    padding: "24px",
                    position: "sticky",
                    top: "24px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
                  }}
                >
                  <h2 style={{ marginTop: 0, marginBottom: "20px" }}>
                    Order Summary
                  </h2>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "20px",
                      marginBottom: "12px"
                    }}
                  >
                    <span>{t.subtotal || "Subtotal"}</span>
                    <strong>₹{getCartSubtotal().toFixed(2)}</strong>
                  </div>

                  <div
                    style={{
                      height: "1px",
                      background: darkMode ? "#3a3a3a" : "#e5e5e5",
                      margin: "18px 0"
                    }}
                  />

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "20px",
                      fontSize: "20px",
                      marginBottom: "22px"
                    }}
                  >
                    <strong>{t.total || "Total"}</strong>
                    <strong>₹{getCartSubtotal().toFixed(2)}</strong>
                  </div>

                  <button
                    type="button"
                    className="hero-button"
                    onClick={openCheckout}
                    style={{
                      width: "100%",
                      border: "none",
                      cursor: "pointer"
                    }}
                  >
                    {t.proceedToCheckout || "Proceed to Checkout"}
                  </button>
                </aside>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ===============================
          CHECKOUT
      =============================== */}

      {showCheckout && isUserLoggedIn && !retailer && (
        <div className="checkout-overlay"
          onClick={() => setShowCheckout(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            zIndex: 2100
          }}
        >
          <div className="checkout-modal"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(620px, 100%)",
              background: darkMode ? "#1f1f1f" : "#ffffff",
              color: darkMode ? "#ffffff" : "#111111",
              borderRadius: "18px",
              padding: "28px",
              position: "relative",
              boxShadow: "0 20px 60px rgba(0,0,0,0.35)"
            }}
          >
            <button
              className="modal-close-button"
              type="button"
              onClick={() => setShowCheckout(false)}
              aria-label={t.closeCheckout}
              style={{
                position: "absolute",
                top: "14px",
                right: "14px",
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                border: "none",
                background: darkMode ? "#333333" : "#eeeeee",
                color: darkMode ? "#ffffff" : "#111111",
                fontSize: "20px",
                cursor: "pointer"
              }}
            >
              ✕
            </button>

            <p className="dashboard-label checkout-eyebrow">{t.checkout}</p>
            <h2 className="checkout-title" style={{ margin: "8px 0 22px" }}>{t.placeOrder}</h2>

            <div className="checkout-form" style={{ display: "grid", gap: "14px" }}>
              <input
                className="checkout-input"
                type="text"
                value={checkoutName}
                onChange={(e) => setCheckoutName(e.target.value)}
                placeholder={t.customerName}
                maxLength={100}
                autoComplete="name"
                required
              />

              <input
                className="checkout-input"
                type="email"
                value={checkoutEmail}
                onChange={(e) => setCheckoutEmail(e.target.value)}
                placeholder={t.emailAddress}
                autoComplete="email"
                required
              />

              <input
                className="checkout-input"
                type="tel"
                value={checkoutPhone}
                onChange={(e) =>
                  setCheckoutPhone(
                    e.target.value.replace(/\D/g, "").slice(0, 10)
                  )
                }
                placeholder={t.phoneNumber}
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel"
                required
              />

              <textarea
                className="checkout-input checkout-textarea"
                value={checkoutAddress}
                onChange={(e) => setCheckoutAddress(e.target.value)}
                placeholder={t.deliveryAddress}
                rows="4"
                minLength={10}
                maxLength={300}
                autoComplete="street-address"
                required
              />

              <div className="checkout-summary"
                style={{
                  background: darkMode ? "#2a2a2a" : "#f7f7f7",
                  borderRadius: "12px",
                  padding: "16px"
                }}
              >
                <div className="checkout-summary-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span>{t.items}</span>
                  <strong>{getCartItemCount()}</strong>
                </div>
                <div className="checkout-summary-row checkout-total-row" style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{t.total || "Total"}</span>
                  <strong>₹{getCartSubtotal().toFixed(2)}</strong>
                </div>
              </div>

              <button
                type="button"
                className="whatsapp-button"
                onClick={placeOrderOnWhatsApp}
                disabled={isPlacingOrder}
                style={{ border: "none", cursor: isPlacingOrder ? "wait" : "pointer", width: "100%", opacity: isPlacingOrder ? 0.7 : 1 }}
              >
                {isPlacingOrder ? t.savingOrder : t.placeWhatsApp}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===============================
          PUBLIC WEBSITE
      =============================== */}

      {(!isRetailerLoggedIn && !showCart && !showAccount) && (
        <>

          {/* ===============================
              HERO
          =============================== */}

          <section
            id="home"
            className="hero-section"
          >

            <div className="hero-content">

              <p className="hero-label">
                {t.localRegionalSmart}
              </p>

              <h1>
                {t.discoverProducts}
                <br />
                {t.fromLocalRetailers}
              </h1>

              <p className="hero-description">
                {t.catalogueDescription}
              </p>

              <a
                href="#products"
                className="hero-button"
              >
                {t.exploreProducts}
              </a>

            </div>

          </section>

          {/* ===============================
              PUBLIC PRODUCTS
          =============================== */}

          <section
            id="products"
            className="products-section"
          >

            <div className="section-heading">

              <p>
                {t.ourCatalogue}
              </p>

              <h2>
                {t.availableProducts}
              </h2>

            </div>

            {/* SEARCH + FILTER */}

            <div className="filters">

              <input
                type="text"
                placeholder={
                  t.searchPlaceholder
                }
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
              />

              <select
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value
                  )
                }
              >

                {categories.map(
                  (item) => (

                    <option
                      key={item}
                      value={item}
                    >
                      {item === "All"
                        ? t.all
                        : item}
                    </option>

                  )
                )}

              </select>

            </div>

            {/* LOADING */}

            {loading && (

              <p className="status-message">
                {t.loading}
              </p>

            )}

            {/* ERROR */}

            {error && (

              <p className="error-message">
                {error}
              </p>

            )}

            {/* NO RESULTS */}

            {!loading &&
              !error &&
              filteredProducts.length ===
                0 && (

                <p className="status-message">
                  {t.noProducts}
                </p>

              )}

            {/* PRODUCT GRID */}

            <div className="products-grid">

              {filteredProducts.map(
                (product) => (

                  <div
                    className="product-card"
                    key={product.id}
                    style={{ position: "relative" }}
                  >
                    <button
                      type="button"
                      aria-label={isProductWishlisted(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                      title={isProductWishlisted(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                      onClick={() => toggleWishlist(product)}
                      style={{ position: "absolute", top: "12px", right: "12px", zIndex: 2, width: "42px", height: "42px", borderRadius: "50%", border: `1px solid ${darkMode ? "#555555" : "#dddddd"}`, background: darkMode ? "#1c1c1c" : "#ffffff", color: isProductWishlisted(product.id) ? "#d93654" : (darkMode ? "#f5f5f5" : "#333333"), fontSize: "23px", cursor: "pointer", boxShadow: "0 2px 10px rgba(0,0,0,.12)" }}
                    >{isProductWishlisted(product.id) ? "♥" : "♡"}</button>

                    {/* IMAGE */}

                    <div className="product-image">

                      {product.image_url ? (

                        <img
                          src={
                            product.image_url
                          }
                          alt={
                            getProductName(
                              product
                            )
                          }
                          onError={(e) => {
                            e.target.style.display =
                              "none";

                            e.target.parentElement.classList.add(
                              "image-error"
                            );
                          }}
                        />

                      ) : (

                        <div className="image-placeholder">
                          {t.noImage}
                        </div>

                      )}

                    </div>

                    {/* CONTENT */}

                    <div className="product-content">

                      <span className="category">
                        {product.category}
                      </span>

                      <h3>
                        {getProductName(
                          product
                        )}
                      </h3>

                      <p className="description">
                        {getProductDescription(
                          product
                        )}
                      </p>

                      <div className="product-footer">

                        <strong>
                          ₹
                          {
                            product.price
                          }
                        </strong>

                        <span>
                          {t.stock}:{" "}
                          {
                            product.stock
                          }
                        </span>

                      </div>

                      <p className="shop">
                        🏪{" "}
                        {
                          product.shop_name
                        }
                      </p>

                      <button
                        type="button"
                        className="hero-button"
                        onClick={() => handleViewProduct(product)}
                        style={{
                          marginTop: "12px",
                          border: "none",
                          cursor: "pointer"
                        }}
                      >
                        View Details
                      </button>

                    </div>

                  </div>

                )
              )}

            </div>

          </section>

          {/* ===============================
              ABOUT
          =============================== */}

          <section
            id="about"
            className="about-section"
          >

            <p>
              {t.aboutProject}
            </p>

            <h2>
              {t.supportingLocal}
            </h2>

            <p>
              {t.aboutDescription}
            </p>

          </section>

        </>
      )}

      {/* ===============================
          PRODUCT DETAILS MODAL
      =============================== */}

      {selectedProduct && (
        <div className="product-details-overlay"
          onClick={closeProductDetails}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            zIndex: 2000
          }}
        >
          <div className="product-details-modal"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(900px, 100%)",
              maxHeight: "90vh",
              overflowY: "auto",
              background: darkMode ? "#1f1f1f" : "#ffffff",
              color: darkMode ? "#ffffff" : "#111111",
              borderRadius: "18px",
              padding: "24px",
              position: "relative",
              boxShadow: "0 20px 60px rgba(0,0,0,0.35)"
            }}
          >
            <button
              className="modal-close-button"
              type="button"
              onClick={closeProductDetails}
              aria-label={t.closeProduct}
              style={{
                position: "absolute",
                top: "14px",
                right: "14px",
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                border: "none",
                background: darkMode ? "#333333" : "#eeeeee",
                color: darkMode ? "#ffffff" : "#111111",
                fontSize: "20px",
                cursor: "pointer"
              }}
            >
              ✕
            </button>

            <div className="product-details-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(260px, 1fr) minmax(260px, 1fr)",
                gap: "28px",
                alignItems: "start"
              }}
            >
              <div className="product-details-image"
                style={{
                  minHeight: "320px",
                  borderRadius: "14px",
                  overflow: "hidden",
                  background: darkMode ? "#2a2a2a" : "#f4f4f4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {selectedProduct.image_url ? (
                  <img
                    src={selectedProduct.image_url}
                    alt={getProductName(selectedProduct)}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.parentElement.innerHTML = `<div style="padding:24px;text-align:center">${t.imageUnavailable}</div>`;
                    }}
                    style={{
                      width: "100%",
                      height: "320px",
                      objectFit: "cover"
                    }}
                  />
                ) : (
                  <div className="image-placeholder">
                    {t.noImage}
                  </div>
                )}
              </div>

              <div className="product-details-info" style={{ paddingTop: "8px" }}>
                <span className="category">
                  {selectedProduct.category || "Product"}
                </span>

                <h2 style={{ margin: "12px 0 10px", fontSize: "32px" }}>
                  {getProductName(selectedProduct)}
                </h2>

                <p
                  style={{
                    lineHeight: 1.7,
                    opacity: 0.85,
                    marginBottom: "18px"
                  }}
                >
                  {getProductDescription(selectedProduct)}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "18px",
                    flexWrap: "wrap",
                    marginBottom: "18px"
                  }}
                >
                  <strong style={{ fontSize: "28px" }}>
                    ₹{selectedProduct.price}
                  </strong>
                  <span style={{ alignSelf: "center" }}>
                    {t.stock}: {selectedProduct.stock}
                  </span>
                </div>

                <p className="shop" style={{ marginBottom: "8px" }}>
                  🏪 {selectedProduct.shop_name || t.localRetailer}
                </p>

                <p style={{ opacity: 0.7, fontSize: "14px", marginBottom: "12px" }}>
                  {t.productAvailable}
                </p>

                <p style={{ marginBottom: "18px", color: darkMode ? "#f0c56f" : "#8b5c00", fontWeight: 700 }}>
                  ★ {Number(productReviewSummary.average_rating || 0).toFixed(1)} / 5 · {Number(productReviewSummary.review_count || 0)} {t.reviews}
                </p>

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="login-button"
                  onClick={() => toggleWishlist(selectedProduct)}
                  style={{ cursor: "pointer" }}
                >
                  {isProductWishlisted(selectedProduct.id) ? t.savedToWishlist : t.saveToWishlist}
                </button>
                <button
                  type="button"
                  className="primary-action-button"
                  onClick={() => handleAddToCart(selectedProduct)}
                  disabled={Number(selectedProduct.stock) <= 0}
                  style={{
                    border: "none",
                    cursor: Number(selectedProduct.stock) <= 0 ? "not-allowed" : "pointer",
                    opacity: Number(selectedProduct.stock) <= 0 ? 0.5 : 1
                  }}
                >
                  {Number(selectedProduct.stock) <= 0
                    ? t.outOfStockButton
                    : lastAddedProductId === selectedProduct.id
                    ? t.addedToCart
                    : t.addToCart}
                </button>
                </div>
              </div>
            </div>

            <section style={{ marginTop: "28px", paddingTop: "24px", borderTop: `1px solid ${darkMode ? "#383838" : "#eeeeee"}` }}>
              <h3 style={{ fontSize: "24px", marginBottom: "8px" }}>{t.ratingsReviews}</h3>
              <p style={{ color: darkMode ? "#f0c56f" : "#8b5c00", fontWeight: 700, marginBottom: "18px" }}>★ {Number(productReviewSummary.average_rating || 0).toFixed(1)} {t.average} · {Number(productReviewSummary.review_count || 0)} {t.reviews}</p>

              {isUserLoggedIn && !retailer && accountOrders.some((order) => order.status === "delivered" && (order.items || []).some((item) => String(item.product_id) === String(selectedProduct.id))) ? (
                <div style={{ padding: "18px", borderRadius: "12px", background: darkMode ? "#252525" : "#f8f7f4", marginBottom: "20px" }}>
                  <h4 style={{ marginBottom: "10px" }}>{t.writeReview}</h4>
                  <label htmlFor="product-review-rating" style={{ display: "block", marginBottom: "7px" }}>{t.yourRating}</label>
                  <select id="product-review-rating" value={reviewRating} onChange={(e) => setReviewRating(Number(e.target.value))} style={{ padding: "10px", borderRadius: "8px", marginBottom: "10px", border: `1px solid ${darkMode ? "#555555" : "#cccccc"}`, background: darkMode ? "#1c1c1c" : "#ffffff", color: darkMode ? "#f5f5f5" : "#222222" }}><option value={5}>★★★★★ (5 - Excellent)</option><option value={4}>★★★★☆ (4 - Good)</option><option value={3}>★★★☆☆ (3 - Average)</option><option value={2}>★★☆☆☆ (2 - Poor)</option><option value={1}>★☆☆☆☆ (1 - Bad)</option></select>
                  <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} rows={3} maxLength={1000} placeholder={t.shareExperience} style={{ display: "block", width: "100%", padding: "12px", borderRadius: "8px", border: `1px solid ${darkMode ? "#555555" : "#cccccc"}`, background: darkMode ? "#1c1c1c" : "#ffffff", color: darkMode ? "#f5f5f5" : "#222222", resize: "vertical", marginBottom: "10px" }} />
                  <button type="button" className="add-product-button" onClick={submitProductReview} disabled={savingReview} style={{ opacity: savingReview ? 0.7 : 1 }}>{savingReview ? t.savingReview : t.submitReview}</button>
                </div>
              ) : isUserLoggedIn && !retailer ? (
                <p style={{ color: darkMode ? "#b8b8b8" : "#666666", marginBottom: "18px" }}>{t.reviewAfterDelivery}</p>
              ) : (
                <p style={{ color: darkMode ? "#b8b8b8" : "#666666", marginBottom: "18px" }}>{t.loginToReview}</p>
              )}

              {productReviewSummary.reviews?.length ? (
                <div style={{ display: "grid", gap: "12px" }}>{productReviewSummary.reviews.map((review) => <article key={review.id} style={{ padding: "15px", borderRadius: "10px", border: `1px solid ${darkMode ? "#383838" : "#e5e5e5"}` }}><div style={{ display: "flex", justifyContent: "space-between", gap: "10px", flexWrap: "wrap", marginBottom: "7px" }}><strong>{review.customer_name || "Customer"}</strong><span style={{ color: "#d49a00", letterSpacing: "2px" }}>{"★".repeat(Number(review.rating))}{"☆".repeat(5 - Number(review.rating))}</span></div><p style={{ lineHeight: 1.6 }}>{review.review_text}</p><p style={{ color: darkMode ? "#b8b8b8" : "#666666", fontSize: "12px", marginTop: "8px" }}>{formatOrderDate(review.created_at)}</p></article>)}</div>
              ) : (
                <p style={{ color: darkMode ? "#b8b8b8" : "#666666" }}>{t.noProductReviews}</p>
              )}
            </section>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;