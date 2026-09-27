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

  const t = translations[language] || translations.en;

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

  const placeOrderOnWhatsApp = () => {
    const name = checkoutName.trim();
    const email = checkoutEmail.trim();
    const phone = checkoutPhone.replace(/\D/g, "");
    const address = checkoutAddress.trim();

    if (!name) {
      alert("Customer name is required.");
      return;
    }
    if (!isValidPersonName(name)) {
      alert(
        "Customer name must contain 2 to 50 letters and may include spaces, apostrophes or hyphens."
      );
      return;
    }
    if (!email) {
      alert("Email address is required.");
      return;
    }
    if (!isValidEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (!phone) {
      alert("Phone number is required.");
      return;
    }
    if (!isValidIndianPhone(phone)) {
      alert(
        "Please enter a valid 10-digit Indian phone number starting with 6-9."
      );
      return;
    }
    if (!address) {
      alert("Delivery address is required.");
      return;
    }
    if (address.length < 10 || address.length > 300) {
      alert("Delivery address must contain 10 to 300 characters.");
      return;
    }
    if (address.split(/\s+/).filter(Boolean).length < 3) {
      alert("Please enter a complete delivery address.");
      return;
    }
    if (!/[A-Za-z]/.test(address)) {
      alert("Please enter a valid delivery address.");
      return;
    }
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const retailerGroups = cart.reduce((groups, item) => {
      const productReference = products.find((product) => product.id === item.id) || item;
      const retailerId = productReference.retailer_id || item.retailer_id || "unknown";
      const whatsappNumber = productReference.whatsapp_number || item.whatsapp_number || "";
      const shopName = productReference.shop_name || item.shop_name || "Local Retailer";

      if (!groups[retailerId]) {
        groups[retailerId] = { retailerId, whatsappNumber, shopName, items: [] };
      }

      groups[retailerId].items.push(item);
      if (!groups[retailerId].whatsappNumber && whatsappNumber) {
        groups[retailerId].whatsappNumber = whatsappNumber;
      }
      return groups;
    }, {});

    const groups = Object.values(retailerGroups);
    const validGroups = groups.filter((group) =>
      isValidWhatsAppNumber(group.whatsappNumber)
    );

    if (validGroups.length === 0) {
      alert("Retailer WhatsApp number is not available for the products in your cart.");
      return;
    }

    const missingGroups = groups.filter(
      (group) => !isValidWhatsAppNumber(group.whatsappNumber)
    );

    if (missingGroups.length > 0) {
      console.warn(
        "Some retailers do not have valid WhatsApp numbers:",
        missingGroups
      );
    }

    const validatedGroups = validGroups.filter((group) =>
      isValidWhatsAppNumber(group.whatsappNumber)
    );

    if (validatedGroups.length === 0) {
      alert("No valid retailer WhatsApp number is available for this order.");
      return;
    }

    let openedCount = 0;

    validatedGroups.forEach((group) => {
      const total = group.items.reduce(
        (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
        0
      );

      const itemLines = group.items.map((item, index) => {
        const itemTotal = Number(item.price || 0) * Number(item.quantity || 0);
        return `${index + 1}. ${item.name} x ${item.quantity} = ₹${itemTotal.toFixed(2)}`;
      });

      const message = [
        `Hello ${group.shopName},`,
        "",
        "I would like to place an order.",
        "",
        "Order Details:",
        ...itemLines,
        "",
        `Total: ₹${total.toFixed(2)}`,
        "",
        "Customer Details:",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Delivery Address: ${address}`,
        "",
        "Sent from Smart Regional Catalogue."
      ].join("\n");

      const cleanWhatsAppNumber = String(group.whatsappNumber).replace(/\D/g, "");
      const whatsappUrl = `https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      openedCount += 1;
    });

    if (openedCount > 0) {
      setCart([]);
      setShowCheckout(false);
      setShowCart(false);
      alert("Order message prepared in WhatsApp for the retailer(s).");
    }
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
    setShowLogin(false); setShowUserRegister(false);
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
    }
  }, [retailer]);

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
              <a href="#home" onClick={() => setShowCart(false)}>
                {t.home}
              </a>

              <a href="#products" onClick={() => setShowCart(false)}>
                {t.products}
              </a>

              <a href="#about" onClick={() => setShowCart(false)}>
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
            <button
              type="button"
              className="login-button"
              onClick={openCart}
              style={{ whiteSpace: "nowrap" }}
            >
              🛒 {t.cart || "Cart"} ({getCartItemCount()})
            </button>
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
              aria-label="Close checkout"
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

            <p className="dashboard-label checkout-eyebrow">CHECKOUT</p>
            <h2 className="checkout-title" style={{ margin: "8px 0 22px" }}>Place Your Order</h2>

            <div className="checkout-form" style={{ display: "grid", gap: "14px" }}>
              <input
                className="checkout-input"
                type="text"
                value={checkoutName}
                onChange={(e) => setCheckoutName(e.target.value)}
                placeholder="Customer Name"
                maxLength={100}
                autoComplete="name"
                required
              />

              <input
                className="checkout-input"
                type="email"
                value={checkoutEmail}
                onChange={(e) => setCheckoutEmail(e.target.value)}
                placeholder="Email Address"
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
                placeholder="Phone Number"
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel"
                required
              />

              <textarea
                className="checkout-input checkout-textarea"
                value={checkoutAddress}
                onChange={(e) => setCheckoutAddress(e.target.value)}
                placeholder="Delivery Address"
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
                  <span>Items</span>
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
                style={{ border: "none", cursor: "pointer", width: "100%" }}
              >
                📱 Place Order on WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===============================
          PUBLIC WEBSITE
      =============================== */}

      {(!isRetailerLoggedIn && !showCart) && (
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
                  >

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
              aria-label="Close product details"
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
                  🏪 {selectedProduct.shop_name || "Local Retailer"}
                </p>

                <p style={{ opacity: 0.7, fontSize: "14px", marginBottom: "18px" }}>
                  Product available from the listed local retailer.
                </p>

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
                    ? "Out of Stock"
                    : lastAddedProductId === selectedProduct.id
                    ? "Added to Cart ✓"
                    : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;