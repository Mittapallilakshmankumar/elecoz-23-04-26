// import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
// import {
//   ChevronRight,
//   ChevronDown,
//   ChevronLeft,
//   PackageCheck,
//   Truck,
//   FileText,
// } from "lucide-react";
// import { useMemo, useState, useEffect } from "react";
// import {
//   categoryProducts,
//   defaultProductFilterSections,
// } from "../data/storeData";
// import {
//   addCartItem,
//   addEnquiryItem,
//   addWishlistItem,
//   getProductsForType,
//   slugify,
// } from "../data/appCore";

// const unslugify = (value = "") =>
//   value
//     .replace(/-/g, " ")
//     .replace(/\band\b/g, "&")
//     .replace(/\b\w/g, (s) => s.toUpperCase());

// function formatPrice(value) {
//   if (!value) return "Price on request";
//   const text = String(value).trim();
//   if (text.toLowerCase().includes("price on request")) return "Price on request";
//   return text.startsWith("₹") ? text : `₹${text}`;
// }

// function pickFirst(item, keys) {
//   for (const key of keys) {
//     const value = item?.[key];
//     if (value !== undefined && value !== null && String(value).trim() !== "") {
//       return String(value).trim();
//     }
//   }
//   return "";
// }

// function getUniqueOptions(items, getValue) {
//   const counts = new Map();

//   items.forEach((item) => {
//     const value = getValue(item);
//     if (!value) return;

//     const key = String(value).trim();
//     if (!key) return;

//     counts.set(key, (counts.get(key) || 0) + 1);
//   });

//   return Array.from(counts.entries()).map(([label, count]) => ({
//     label,
//     count,
//   }));
// }

// function getModelValue(item) {
//   return pickFirst(item, [
//     "referenceNo",
//     "referenceNO",
//     "code",
//     "model",
//     "modelName",
//     "title",
//   ]);
// }

// function getMotorRatingValue(item) {
//   return pickFirst(item, [
//     "motorRating",
//     "motorrating",
//     "motor_output",
//     "motorOutput",
//     "powerRating",
//     "powerrating",
//     "kw",
//     "kW",
//     "kwRating",
//     "kWRating",
//     "hp",
//     "hpRating",
//   ]);
// }

// function getPhaseValue(item) {
//   return pickFirst(item, [
//     "noOfPhase",
//     "noofphase",
//     "phase",
//     "phases",
//     "noOfPhases",
//   ]);
// }

// function getInputVoltageValue(item) {
//   return pickFirst(item, [
//     "inputVoltage",
//     "inputvoltage",
//     "voltage",
//     "ratedVoltage",
//     "supplyVoltage",
//   ]);
// }

// function getCurrentRatingValue(item) {
//   return pickFirst(item, [
//     "currentRating",
//     "currentrating",
//     "ampereRating",
//     "ampererating",
//     "ratedCurrent",
//     "current",
//   ]);
// }

// function getBreakingCapacityValue(item) {
//   return pickFirst(item, [
//     "breakingCapacity",
//     "breakingcapacity",
//     "breakingCapacityIcu",
//     "icu",
//   ]);
// }

// function getPolesValue(item) {
//   return pickFirst(item, [
//     "noOfPoles",
//     "noofpoles",
//     "pole",
//     "poles",
//   ]);
// }

// function getProtectionTypeValue(item) {
//   return pickFirst(item, [
//     "currentSettingType",
//     "currentsettingtype",
//     "protectionType",
//     "protectiontype",
//     "tripType",
//     "trippingType",
//   ]);
// }

// function findMatchingProduct(items, value) {
//   if (!value) return null;

//   const normalizedValue = slugify(value);

//   return (
//     items.find((item) => slugify(item?.title || "") === normalizedValue) || null
//   );
// }

// function findMatchingBrand(product, value) {
//   if (!product?.brands?.length || !value) return null;

//   const aliases = {
//     "schneider-electric": ["schneider"],
//     lapp: ["lapp"],
//   };

//   const normalizedValue = slugify(value);
//   const allowedValues = [normalizedValue, ...(aliases[normalizedValue] || [])];

//   return (
//     product.brands.find((brand) => allowedValues.includes(slugify(brand?.name || ""))) ||
//     null
//   );
// }

// function toListingProducts(product, brand) {
//   const related = Array.isArray(brand?.relatedProducts) ? brand.relatedProducts : [];

//   if (related.length) {
//     return related.map((item, index) => ({
//       id: `${slugify(item.title || "item")}-${index}`,
//       title: item.title || product?.title || "Product",
//       code: getModelValue(item) || "—",
//       image: item.image || brand?.image || "",
//       discount: item.discount || "",
//       taxPrice: item.taxPrice || item.price || "Price on request",
//       price: item.price || "Price on request",
//       gst: item.gst || "As applicable",
//       oldPrice: item.oldPrice || "",
//       off: item.save || item.discount || "",
//       stock: item.stock || "In Stock",
//       stockColor:
//         (item.stock || "").toLowerCase().includes("out")
//           ? "text-[#111111]"
//           : "text-[#374151]",
//       dispatch:
//         item.dispatch ||
//         "Dispatch by Today From Yeshwanthpur Warehouse, Bangalore",
//       dispatchColor:
//         (item.stock || "").toLowerCase().includes("out")
//           ? "text-[#0f766e]"
//           : "text-[#334155]",
//       selectors: [
//         getMotorRatingValue(item)
//           ? `Motor Rating | ${getMotorRatingValue(item)}`
//           : null,
//         getPhaseValue(item)
//           ? `No. Of Phase | ${getPhaseValue(item)}`
//           : null,
//         getInputVoltageValue(item)
//           ? `Input Voltage | ${getInputVoltageValue(item)}`
//           : null,
//         getCurrentRatingValue(item)
//           ? `Ampere/Current Rating | ${getCurrentRatingValue(item)}`
//           : null,
//         getPolesValue(item)
//           ? `No. Of Poles | ${getPolesValue(item)}`
//           : null,
//         getBreakingCapacityValue(item)
//           ? `Breaking Capacity Icu | ${getBreakingCapacityValue(item)}`
//           : null,
//         getProtectionTypeValue(item)
//           ? `Protection Type | ${getProtectionTypeValue(item)}`
//           : null,
//       ].filter(Boolean),
//       referenceNo: getModelValue(item) || "—",
//       gallery: item.gallery || item.images || [],
//       images: item.images || item.gallery || [],
//       currentRating: getCurrentRatingValue(item),
//       noOfPoles: getPolesValue(item),
//       breakingCapacity: getBreakingCapacityValue(item),
//       currentSettingType: getProtectionTypeValue(item),
//       motorRating: getMotorRatingValue(item),
//       noOfPhase: getPhaseValue(item),
//       inputVoltage: getInputVoltageValue(item),
//       save: item.save || "",
//       badge: item.badge || "",
//       relatedProducts: related,
//     }));
//   }

//   return [
//     {
//       id: slugify(product?.title || "product"),
//       title: product?.title || "Product",
//       code: brand?.name || "—",
//       image: brand?.image || "",
//       discount: product?.discount || "",
//       taxPrice: "Price on request",
//       price: "Price on request",
//       gst: "As applicable",
//       oldPrice: "",
//       off: "",
//       stock: "In Stock",
//       stockColor: "text-[#374151]",
//       dispatch: "Dispatch by Today From Yeshwanthpur Warehouse, Bangalore",
//       dispatchColor: "text-[#334155]",
//       selectors: [
//         brand?.name ? `Brand | ${brand.name}` : null,
//         product?.title ? `Product | ${product.title}` : null,
//       ].filter(Boolean),
//       referenceNo: brand?.name || "—",
//       gallery: [],
//       images: [],
//       currentRating: "",
//       noOfPoles: "",
//       breakingCapacity: "",
//       currentSettingType: "",
//       motorRating: "",
//       noOfPhase: "",
//       inputVoltage: "",
//       save: "",
//       badge: "",
//       relatedProducts: [],
//     },
//   ];
// }

// function buildProductTypeListing(entries = []) {
//   return entries.flatMap(({ categoryName, product, brand }) =>
//     toListingProducts(product, brand).map((item) => ({
//       ...item,
//       brandName: brand?.name || "Brand",
//       parentProduct: product?.title || "",
//       categorySlug: slugify(categoryName),
//     }))
//   );
// }

// function ProductRow({
//   item,
//   categorySlug,
//   parentProduct,
//   brandName,
//   onAddToCart,
//   onAddToEnquiry,
//   onAddToWishlist,
// }) {
//   const navigate = useNavigate();

//   const handleRedirect = () => {
//     navigate(`/slider-inner/${categorySlug}/${slugify(item.title)}`, {
//       state: {
//         product: item,
//         parentProduct,
//         brandName,
//       },
//     });
//   };

//   return (
//     <div
//       onClick={handleRedirect}
//       className="grid cursor-pointer grid-cols-12 gap-8 border-b border-[#e5e7eb] py-8 transition hover:bg-[#fafcff]"
//     >
//       <div className="col-span-12 md:col-span-3">
//         <div className="relative flex min-h-[250px] items-center justify-center rounded-[10px] bg-white">
//           {item.discount ? (
//             <div className="absolute left-4 top-4 rounded-full bg-[#19c53a] px-4 py-2 text-[12px] font-semibold text-white">
//               {item.discount}
//             </div>
//           ) : null}

//           <img
//             src={item.image || ""}
//             alt={item.title}
//             className="max-h-[240px] w-auto object-contain transition duration-300 hover:scale-[1.02]"
//           />

//           <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-[#f45d4c] px-3 py-2 text-[11px] font-semibold text-white">
//             <FileText size={12} />
//             PDF
//           </div>
//         </div>
//       </div>

//       <div className="col-span-12 md:col-span-6">
//         <h3 className="text-[17px] font-semibold leading-[1.3] text-[#111827]">
//           {item.title}
//         </h3>

//         <p className="mt-1.5 text-[16px] font-semibold text-[#5b21b6]">
//           | {item.code}
//         </p>

//         <div className="mt-4 text-[15px] font-semibold text-[#6b7280]">
//           {formatPrice(item.taxPrice)} Incl. of Taxes
//         </div>

//         <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
//           <span className="text-[28px] font-bold leading-none text-[#000]">
//             {formatPrice(item.price)}
//           </span>
//           <span className="text-[16px] font-semibold text-[#1f2147]">
//             Each + GST {item.gst}
//           </span>
//           {item.oldPrice ? <span className="text-[18px] text-[#9ca3af]">|</span> : null}
//           {item.oldPrice ? (
//             <span className="text-[16px] font-semibold text-[#8b8b8b] line-through">
//               {formatPrice(item.oldPrice)}
//             </span>
//           ) : null}
//           {item.off ? (
//             <span className="text-[16px] font-semibold text-[#ff1f1f]">
//               {item.off}
//             </span>
//           ) : null}
//         </div>

//         <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
//           {item.selectors.map((option, index) => (
//             <button
//               key={index}
//               type="button"
//               onClick={(e) => e.stopPropagation()}
//               className="flex h-[50px] items-center justify-between rounded-[8px] border border-[#d1d5db] bg-white px-4 text-left text-[13px] font-medium text-[#555] transition hover:border-[#b8c1cc]"
//             >
//               <span className="truncate">{option}</span>
//               <ChevronDown size={17} className="text-[#666]" />
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className="col-span-12 md:col-span-3">
//         <div className="rounded-[12px] bg-[#f5f5f5] p-5">
//           <div
//             className={`flex items-center gap-3 text-[16px] font-bold ${item.stockColor}`}
//           >
//             <PackageCheck size={22} />
//             <span>{item.stock}</span>
//           </div>

//           <div
//             className={`mt-5 flex items-start gap-3 text-[15px] leading-[1.25] ${item.dispatchColor}`}
//           >
//             <Truck size={20} className="mt-1 shrink-0 text-[#7c8798]" />
//             <span>{item.dispatch}</span>
//           </div>

//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               onAddToCart(item);
//             }}
//             className="mt-6 h-[48px] w-full rounded-[10px] bg-[#111111] text-[16px] font-semibold text-white transition hover:bg-[#183d70]"
//           >
//             Add to Cart
//           </button>

//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               onAddToEnquiry(item);
//             }}
//             className="mt-3 h-[48px] w-full rounded-[10px] border border-[#111111] bg-white text-[15px] font-semibold text-[#111111] transition hover:bg-[#fafafa]"
//           >
//             Add to Enquiry
//           </button>

//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               onAddToWishlist(item);
//             }}
//             className="mt-3 h-[44px] w-full rounded-[10px] border border-[#d1d5db] bg-[#f8fafc] text-[14px] font-semibold text-[#374151] transition hover:bg-white"
//           >
//             Save to Wishlist
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Pagination() {
//   return (
//     <div className="pt-12">
//       <div className="text-center text-[18px] font-medium text-[#666]">
//         Showing 1-10 of 2988 Products
//       </div>

//       <div className="mx-auto mt-6 flex w-full max-w-[570px] items-center justify-center border border-[#e5e7eb] bg-white">
//         <button
//           type="button"
//           className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
//         >
//           <ChevronLeft size={24} />
//         </button>

//         <button
//           type="button"
//           className="flex h-[46px] w-[58px] items-center justify-center bg-[#111111] text-[18px] font-semibold text-white"
//         >
//           1
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           2
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           3
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           4
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           5
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
//         >
//           <ChevronRight size={24} />
//         </button>
//       </div>
//     </div>
//   );
// }

// export default function ProductListingPage() {
//   const navigate = useNavigate();
//   const { categorySlug, productSlug } = useParams();
//   const { state } = useLocation();
//   const [searchParams] = useSearchParams();
//   const [openFilter, setOpenFilter] = useState("Brand");

//   const bannerSource = state?.source || searchParams.get("source") || "";
//   const incomingFilterType = state?.filterType || searchParams.get("filterType") || "";
//   const incomingFilterValue = state?.filterValue || searchParams.get("filterValue") || "";
//   const incomingProductTitle = state?.productTitle || searchParams.get("productTitle") || "";
//   const incomingProductType = state?.productType || searchParams.get("category") || "";
//   const incomingSelectedCategory =
//     state?.selectedCategory || searchParams.get("selectedCategory") || "";

//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, [categorySlug, productSlug, incomingProductType]);

//   const isTrustedBrandsFlow = bannerSource === "trusted-brands";
//   const isHeroBannerFlow = bannerSource === "heroBanner";
//   const isProductTypeListingFlow = !categorySlug && !productSlug;

//   const productTypeEntries = useMemo(() => {
//     if (!isProductTypeListingFlow) return [];
//     return getProductsForType(incomingProductType);
//   }, [isProductTypeListingFlow, incomingProductType]);

//   const productTypeProductsList = useMemo(() => {
//     if (!isProductTypeListingFlow) return [];
//     return buildProductTypeListing(productTypeEntries);
//   }, [isProductTypeListingFlow, productTypeEntries]);

//   const normalizedCategory = useMemo(() => {
//     if (incomingSelectedCategory) return incomingSelectedCategory;
//     if (state?.selectedCategory) return state.selectedCategory;

//     const match = Object.keys(categoryProducts).find(
//       (key) => slugify(key) === categorySlug
//     );

//     return match || unslugify(categorySlug || "");
//   }, [incomingSelectedCategory, state, categorySlug]);

//   const currentCategoryProducts = useMemo(() => {
//     return categoryProducts[normalizedCategory] || [];
//   }, [normalizedCategory]);

//   const fallbackProductMatch = useMemo(() => {
//     const searchableValue = incomingProductTitle || productSlug;

//     if (!searchableValue) return null;

//     return (
//       Object.values(categoryProducts)
//         .flat()
//         .find((item) => slugify(item?.title || "") === slugify(searchableValue)) ||
//       null
//     );
//   }, [incomingProductTitle, productSlug]);

//   const currentProduct = useMemo(() => {
//     if (state?.product) return state.product;

//     return (
//       findMatchingProduct(currentCategoryProducts, incomingProductTitle) ||
//       findMatchingProduct(currentCategoryProducts, productSlug) ||
//       fallbackProductMatch
//     );
//   }, [state, currentCategoryProducts, incomingProductTitle, productSlug, fallbackProductMatch]);

//   const currentBrand = useMemo(() => {
//     if (state?.brand) return state.brand;

//     if (isHeroBannerFlow && incomingFilterType === "brand") {
//       return (
//         findMatchingBrand(currentProduct, incomingFilterValue) ||
//         currentProduct?.brands?.[0] ||
//         null
//       );
//     }

//     return currentProduct?.brands?.[0] || null;
//   }, [state, currentProduct, isHeroBannerFlow, incomingFilterType, incomingFilterValue]);

//   const productsList = useMemo(() => {
//     if (isProductTypeListingFlow) {
//       return productTypeProductsList;
//     }

//     if (isTrustedBrandsFlow && state?.product && state?.brand) {
//       return toListingProducts(state.product, state.brand);
//     }

//     return toListingProducts(currentProduct, currentBrand);
//   }, [
//     isProductTypeListingFlow,
//     productTypeProductsList,
//     isTrustedBrandsFlow,
//     state,
//     currentProduct,
//     currentBrand,
//   ]);

//   const trustedBrandFilterSections = useMemo(() => {
//     if (!isTrustedBrandsFlow || !state?.brand) return defaultProductFilterSections;

//     return [
//       {
//         title: "Brand",
//         options: [
//           {
//             label: state.brand.name,
//             count: productsList.length,
//           },
//         ],
//       },
//       {
//         title: "Model",
//         options: getUniqueOptions(productsList, (item) => item.code || item.title),
//       },
//       {
//         title: "Motor Rating",
//         options: getUniqueOptions(productsList, (item) => item.motorRating),
//       },
//       {
//         title: "No. Of Phase",
//         options: getUniqueOptions(productsList, (item) => item.noOfPhase),
//       },
//       {
//         title: "Input Voltage",
//         options: getUniqueOptions(productsList, (item) => item.inputVoltage),
//       },
//       {
//         title: "Ampere/Current Rating",
//         options: getUniqueOptions(productsList, (item) => item.currentRating),
//       },
//       {
//         title: "Breaking Capacity Icu",
//         options: getUniqueOptions(productsList, (item) => item.breakingCapacity),
//       },
//       {
//         title: "No. Of Poles",
//         options: getUniqueOptions(productsList, (item) => item.noOfPoles),
//       },
//       {
//         title: "Protection Type",
//         options: getUniqueOptions(productsList, (item) => item.currentSettingType),
//       },
//     ];
//   }, [isTrustedBrandsFlow, state, productsList]);

//   const visibleFilterSections = isTrustedBrandsFlow
//     ? trustedBrandFilterSections
//     : defaultProductFilterSections;

//   const heading = useMemo(() => {
//     if (isProductTypeListingFlow && incomingProductType) {
//       return `${incomingProductType.replace(/-/g, " ").toUpperCase()} Products`;
//     }

//     if (isProductTypeListingFlow) {
//       return "All Products";
//     }

//     if (isHeroBannerFlow && currentProduct?.title && incomingFilterType !== "brand") {
//       return `${currentProduct.title} Products`;
//     }

//     if (isHeroBannerFlow && currentProduct?.title && currentBrand?.name && incomingFilterType === "brand") {
//       return `${currentProduct.title} - ${currentBrand.name} Products`;
//     }

//     if (currentProduct?.title && currentBrand?.name) {
//       return `${currentProduct.title} - ${currentBrand.name} Products`;
//     }

//     if (currentProduct?.title) {
//       return `${currentProduct.title} Products`;
//     }

//     if (productSlug) {
//       return `${productSlug.replace(/-/g, " ").toUpperCase()} Products`;
//     }

//     return "Products";
//   }, [
//     isProductTypeListingFlow,
//     incomingProductType,
//     isHeroBannerFlow,
//     currentProduct,
//     currentBrand,
//     incomingFilterType,
//     productSlug,
//   ]);

//   const handleAddToCart = (item) => {
//     const payload = {
//       product: item,
//       qty: 1,
//       brandName: item.brandName || currentBrand?.name || "Brand",
//       parentProduct: item.parentProduct || currentProduct?.title || "",
//       categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
//     };

//     addCartItem(payload);
//     navigate("/cart", {
//       state: payload,
//     });
//   };

//   const handleAddToEnquiry = (item) => {
//     const payload = {
//       product: item,
//       qty: 1,
//       brandName: item.brandName || currentBrand?.name || "Brand",
//       parentProduct: item.parentProduct || currentProduct?.title || "",
//       categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
//     };

//     addEnquiryItem(payload);
//     navigate("/my-enquiries", {
//       state: payload,
//     });
//   };

//   const handleAddToWishlist = (item) => {
//     const payload = {
//       product: item,
//       brandName: item.brandName || currentBrand?.name || "Brand",
//       parentProduct: item.parentProduct || currentProduct?.title || "",
//       categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
//       relatedSlug: slugify(item.title || ""),
//     };

//     addWishlistItem(payload);
//     navigate("/wishlist");
//   };

//   return (
//     <section className="min-h-screen bg-white px-4 py-8 md:px-8 lg:px-8">
//       <div className="mx-auto max-w-[1780px]">
//         <div className="grid grid-cols-12 gap-8">
//           <aside className="col-span-12 lg:col-span-3 xl:col-span-2">
//             <div className="sticky top-24 rounded-[14px] border border-[#e5e7eb] bg-white p-4">
//               <h2 className="text-[22px] font-bold text-[#111827]">Filters</h2>

//               <div className="mt-5 border-t border-[#e5e7eb]">
//                 {visibleFilterSections.map((section) => {
//                   const isOpen = openFilter === section.title;

//                   return (
//                     <div key={section.title} className="border-b border-[#e5e7eb]">
//                       <button
//                         type="button"
//                         onClick={() => setOpenFilter(isOpen ? "" : section.title)}
//                         className="flex w-full items-center justify-between py-4 text-left"
//                       >
//                         <span className="text-[15px] font-semibold text-[#1f2940]">
//                           {section.title}
//                         </span>

//                         {isOpen ? (
//                           <ChevronDown size={18} className="text-[#6b7280]" />
//                         ) : (
//                           <ChevronRight size={18} className="text-[#6b7280]" />
//                         )}
//                       </button>

//                       {isOpen && (
//                         <div className="pb-4">
//                           <div>
//                             {section.options.length > 0 ? (
//                               section.options.map((option) => (
//                                 <label
//                                   key={`${section.title}-${option.label}`}
//                                   className="flex cursor-pointer items-center justify-between gap-2 py-1.5"
//                                 >
//                                   <div className="flex min-w-0 items-center gap-2">
//                                     <input
//                                       type="checkbox"
//                                       className="h-4 w-4 shrink-0 border-[#cfd8e3]"
//                                     />
//                                     <span className="block max-w-[180px] overflow-hidden text-ellipsis whitespace-nowrap text-[12px] text-[#334155]">
//                                       {option.label}
//                                     </span>
//                                   </div>

//                                   <span className="shrink-0 text-[11px] font-medium text-[#94a3b8]">
//                                     {option.count}
//                                   </span>
//                                 </label>
//                               ))
//                             ) : (
//                               <div className="py-2 text-[12px] text-[#94a3b8]">
//                                 No options available
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </aside>

//           <div className="col-span-12 lg:col-span-9 xl:col-span-10">
//             <div>
//               <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
//                 <h1 className="text-[28px] font-bold leading-tight text-[#000] md:text-[34px]">
//                   {heading}
//                 </h1>

//                 <div className="flex items-start gap-3">
//                   <div className="min-w-[210px] rounded-[10px] border border-[#d7d7d7] bg-white px-4 py-3">
//                     <div className="text-[13px] text-[#777]">Sort By</div>
//                     <div className="mt-1 flex items-center justify-between">
//                       <span className="text-[18px] font-medium text-[#111]">
//                         Popularity
//                       </span>
//                       <ChevronDown size={20} className="text-[#444]" />
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     className="mt-4 text-[#888] transition hover:text-black"
//                     aria-label="Scroll to top"
//                     onClick={() =>
//                       window.scrollTo({ top: 0, behavior: "smooth" })
//                     }
//                   >
//                     <svg
//                       width="20"
//                       height="20"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2.2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     >
//                       <path d="M12 19V5" />
//                       <path d="m5 12 7-7 7 7" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-8">
//                 {productsList.length > 0 ? (
//                   productsList.map((item) => (
//                     <ProductRow
//                       key={item.id}
//                       item={item}
//                       categorySlug={item.categorySlug || categorySlug || "products"}
//                       parentProduct={item.parentProduct || currentProduct?.title || ""}
//                       brandName={item.brandName || currentBrand?.name || "Brand"}
//                       onAddToCart={handleAddToCart}
//                       onAddToEnquiry={handleAddToEnquiry}
//                       onAddToWishlist={handleAddToWishlist}
//                     />
//                   ))
//                 ) : (
//                   <div className="rounded-[14px] border border-[#e5e7eb] bg-[#fafafa] px-6 py-10 text-center text-[15px] font-medium text-[#475569]">
//                     {isProductTypeListingFlow
//                       ? "No products matched this product type."
//                       : "No products matched this banner filter."}
//                   </div>
//                 )}
//               </div>

//               <Pagination />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }






// import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
// import {
//   ChevronRight,
//   ChevronDown,
//   ChevronLeft,
//   PackageCheck,
//   Truck,
//   FileText,
// } from "lucide-react";
// import { useMemo, useState, useEffect } from "react";
// import {
//   categoryProducts,
//   defaultProductFilterSections,
// } from "../data/storeData";
// import {
//   addCartItem,
//   addEnquiryItem,
//   addWishlistItem,
//   getProductsForType,
//   slugify,
// } from "../data/appCore";

// const unslugify = (value = "") =>
//   value
//     .replace(/-/g, " ")
//     .replace(/\band\b/g, "&")
//     .replace(/\b\w/g, (s) => s.toUpperCase());

// function formatPrice(value) {
//   if (!value) return "Price on request";
//   const text = String(value).trim();
//   if (text.toLowerCase().includes("price on request")) return "Price on request";
//   return text.startsWith("₹") ? text : `₹${text}`;
// }

// function pickFirst(item, keys) {
//   for (const key of keys) {
//     const value = item?.[key];
//     if (value !== undefined && value !== null && String(value).trim() !== "") {
//       return String(value).trim();
//     }
//   }
//   return "";
// }

// function getUniqueOptions(items, getValue) {
//   const counts = new Map();

//   items.forEach((item) => {
//     const value = getValue(item);
//     if (!value) return;

//     const key = String(value).trim();
//     if (!key) return;

//     counts.set(key, (counts.get(key) || 0) + 1);
//   });

//   return Array.from(counts.entries()).map(([label, count]) => ({
//     label,
//     count,
//   }));
// }

// function getModelValue(item) {
//   return pickFirst(item, [
//     "referenceNo",
//     "referenceNO",
//     "code",
//     "model",
//     "modelName",
//     "title",
//   ]);
// }

// function getMotorRatingValue(item) {
//   return pickFirst(item, [
//     "motorRating",
//     "motorrating",
//     "motor_output",
//     "motorOutput",
//     "powerRating",
//     "powerrating",
//     "kw",
//     "kW",
//     "kwRating",
//     "kWRating",
//     "hp",
//     "hpRating",
//   ]);
// }

// function getPhaseValue(item) {
//   return pickFirst(item, [
//     "noOfPhase",
//     "noofphase",
//     "phase",
//     "phases",
//     "noOfPhases",
//   ]);
// }

// function getInputVoltageValue(item) {
//   return pickFirst(item, [
//     "inputVoltage",
//     "inputvoltage",
//     "voltage",
//     "ratedVoltage",
//     "supplyVoltage",
//   ]);
// }

// function getCurrentRatingValue(item) {
//   return pickFirst(item, [
//     "currentRating",
//     "currentrating",
//     "ampereRating",
//     "ampererating",
//     "ratedCurrent",
//     "current",
//   ]);
// }

// function getBreakingCapacityValue(item) {
//   return pickFirst(item, [
//     "breakingCapacity",
//     "breakingcapacity",
//     "breakingCapacityIcu",
//     "icu",
//   ]);
// }

// function getPolesValue(item) {
//   return pickFirst(item, [
//     "noOfPoles",
//     "noofpoles",
//     "pole",
//     "poles",
//   ]);
// }

// function getProtectionTypeValue(item) {
//   return pickFirst(item, [
//     "currentSettingType",
//     "currentsettingtype",
//     "protectionType",
//     "protectiontype",
//     "tripType",
//     "trippingType",
//   ]);
// }

// function findMatchingProduct(items, value) {
//   if (!value) return null;

//   const normalizedValue = slugify(value);

//   return (
//     items.find((item) => slugify(item?.title || "") === normalizedValue) || null
//   );
// }

// function findMatchingBrand(product, value) {
//   if (!product?.brands?.length || !value) return null;

//   const aliases = {
//     "schneider-electric": ["schneider"],
//     lapp: ["lapp"],
//   };

//   const normalizedValue = slugify(value);
//   const allowedValues = [normalizedValue, ...(aliases[normalizedValue] || [])];

//   return (
//     product.brands.find((brand) => allowedValues.includes(slugify(brand?.name || ""))) ||
//     null
//   );
// }

// function toListingProducts(product, brand) {
//   const related = Array.isArray(brand?.relatedProducts) ? brand.relatedProducts : [];

//   if (related.length) {
//     return related.map((item, index) => ({
//       id: `${slugify(item.title || "item")}-${index}`,
//       title: item.title || product?.title || "Product",
//       code: getModelValue(item) || "—",
//       image: item.image || brand?.image || "",
//       discount: item.discount || "",
//       taxPrice: item.taxPrice || item.price || "Price on request",
//       price: item.price || "Price on request",
//       gst: item.gst || "As applicable",
//       oldPrice: item.oldPrice || "",
//       off: item.save || item.discount || "",
//       stock: item.stock || "In Stock",
//       stockColor:
//         (item.stock || "").toLowerCase().includes("out")
//           ? "text-[#111111]"
//           : "text-[#374151]",
//       dispatch:
//         item.dispatch ||
//         "Dispatch by Today From Yeshwanthpur Warehouse, Bangalore",
//       dispatchColor:
//         (item.stock || "").toLowerCase().includes("out")
//           ? "text-[#0f766e]"
//           : "text-[#334155]",
//       selectors: [
//         getMotorRatingValue(item)
//           ? `Motor Rating | ${getMotorRatingValue(item)}`
//           : null,
//         getPhaseValue(item)
//           ? `No. Of Phase | ${getPhaseValue(item)}`
//           : null,
//         getInputVoltageValue(item)
//           ? `Input Voltage | ${getInputVoltageValue(item)}`
//           : null,
//         getCurrentRatingValue(item)
//           ? `Ampere/Current Rating | ${getCurrentRatingValue(item)}`
//           : null,
//         getPolesValue(item)
//           ? `No. Of Poles | ${getPolesValue(item)}`
//           : null,
//         getBreakingCapacityValue(item)
//           ? `Breaking Capacity Icu | ${getBreakingCapacityValue(item)}`
//           : null,
//         getProtectionTypeValue(item)
//           ? `Protection Type | ${getProtectionTypeValue(item)}`
//           : null,
//       ].filter(Boolean),
//       referenceNo: getModelValue(item) || "—",
//       gallery: item.gallery || item.images || [],
//       images: item.images || item.gallery || [],
//       currentRating: getCurrentRatingValue(item),
//       noOfPoles: getPolesValue(item),
//       breakingCapacity: getBreakingCapacityValue(item),
//       currentSettingType: getProtectionTypeValue(item),
//       motorRating: getMotorRatingValue(item),
//       noOfPhase: getPhaseValue(item),
//       inputVoltage: getInputVoltageValue(item),
//       save: item.save || "",
//       badge: item.badge || "",
//       relatedProducts: related,
//     }));
//   }

//   return [
//     {
//       id: slugify(product?.title || "product"),
//       title: product?.title || "Product",
//       code: brand?.name || "—",
//       image: brand?.image || "",
//       discount: product?.discount || "",
//       taxPrice: "Price on request",
//       price: "Price on request",
//       gst: "As applicable",
//       oldPrice: "",
//       off: "",
//       stock: "In Stock",
//       stockColor: "text-[#374151]",
//       dispatch: "Dispatch by Today From Yeshwanthpur Warehouse, Bangalore",
//       dispatchColor: "text-[#334155]",
//       selectors: [
//         brand?.name ? `Brand | ${brand.name}` : null,
//         product?.title ? `Product | ${product.title}` : null,
//       ].filter(Boolean),
//       referenceNo: brand?.name || "—",
//       gallery: [],
//       images: [],
//       currentRating: "",
//       noOfPoles: "",
//       breakingCapacity: "",
//       currentSettingType: "",
//       motorRating: "",
//       noOfPhase: "",
//       inputVoltage: "",
//       save: "",
//       badge: "",
//       relatedProducts: [],
//     },
//   ];
// }

// function buildProductTypeListing(entries = []) {
//   return entries.flatMap(({ categoryName, product, brand }) =>
//     toListingProducts(product, brand).map((item) => ({
//       ...item,
//       brandName: brand?.name || "Brand",
//       parentProduct: product?.title || "",
//       categorySlug: slugify(categoryName),
//     }))
//   );
// }

// function ProductRow({
//   item,
//   categorySlug,
//   parentProduct,
//   brandName,
//   onAddToCart,
//   onAddToEnquiry,
//   onAddToWishlist,
// }) {
//   const navigate = useNavigate();

//   const handleRedirect = () => {
//     navigate(`/slider-inner/${categorySlug}/${slugify(item.title)}`, {
//       state: {
//         product: item,
//         parentProduct,
//         brandName,
//       },
//     });
//   };

//   return (
//     <div
//       onClick={handleRedirect}
//       className="grid cursor-pointer grid-cols-12 gap-8 border-b border-[#e5e7eb] py-8 transition hover:bg-[#fafcff]"
//     >
//       <div className="col-span-12 md:col-span-3">
//         <div className="relative flex min-h-[250px] items-center justify-center rounded-[10px] bg-white">
//           {/* {item.off && (
//   <div className="absolute left-4 top-4 rounded-full bg-green-500 px-3 py-1 text-white text-xs font-bold">
//     {item.off}
//   </div>
// )}
//           {item.discount ? (
//             <div className="absolute left-4 top-4 rounded-full bg-[#19c53a] px-4 py-2 text-[12px] font-semibold text-white">
//               {item.discount}
//             </div>
//           ) : null} */}
//           {item.off && (
//   <div className="absolute left-4 top-4 rounded-full bg-green-500 px-3 py-1 text-white text-xs font-bold">
//     {item.off}
//   </div>
// )}

//           {/* <img
//             src={item.image || ""}
//             alt={item.title}
//             className="max-h-[240px] w-auto object-contain transition duration-300 hover:scale-[1.02]"
//           /> */}
//           <img
//   src={item.image}
//   alt={item.title}
// />

//           <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-[#f45d4c] px-3 py-2 text-[11px] font-semibold text-white">
//             <FileText size={12} />
//             PDF
//           </div>
//         </div>
//       </div>

//       <div className="col-span-12 md:col-span-6">
//         <h3 className="text-[17px] font-semibold leading-[1.3] text-[#111827]">
//           {item.title}
//         </h3>

//         <p className="mt-1.5 text-[16px] font-semibold text-[#5b21b6]">
//           | {item.code}
//         </p>

//         <div className="mt-4 text-[15px] font-semibold text-[#6b7280]">
//           {formatPrice(item.taxPrice)} Incl. of Taxes
//         </div>

//         <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
//           <span className="text-[28px] font-bold leading-none text-[#000]">
//             {formatPrice(item.price)}
//           </span>
//           <span className="text-[16px] font-semibold text-[#1f2147]">
//             Each + GST {item.gst}
//           </span>
//           {item.oldPrice ? <span className="text-[18px] text-[#9ca3af]">|</span> : null}
//           {item.oldPrice ? (
//             <span className="text-[16px] font-semibold text-[#8b8b8b] line-through">
//               {formatPrice(item.oldPrice)}
//             </span>
//           ) : null}
//           {item.off ? (
//             <span className="text-[16px] font-semibold text-[#ff1f1f]">
//               {item.off}
//             </span>
//           ) : null}
//         </div>

//         <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
//           {item.selectors.map((option, index) => (
//             <button
//               key={index}
//               type="button"
//               onClick={(e) => e.stopPropagation()}
//               className="flex h-[50px] items-center justify-between rounded-[8px] border border-[#d1d5db] bg-white px-4 text-left text-[13px] font-medium text-[#555] transition hover:border-[#b8c1cc]"
//             >
//               <span className="truncate">{option}</span>
//               <ChevronDown size={17} className="text-[#666]" />
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className="col-span-12 md:col-span-3">
//         <div className="rounded-[12px] bg-[#f5f5f5] p-5">
//           <div
//             className={`flex items-center gap-3 text-[16px] font-bold ${item.stockColor}`}
//           >
//             <PackageCheck size={22} />
//             <span>{item.stock}</span>
//           </div>

//           <div
//             className={`mt-5 flex items-start gap-3 text-[15px] leading-[1.25] ${item.dispatchColor}`}
//           >
//             <Truck size={20} className="mt-1 shrink-0 text-[#7c8798]" />
//             <span>{item.dispatch}</span>
//           </div>

//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               onAddToCart(item);
//             }}
//             className="mt-6 h-[48px] w-full rounded-[10px] bg-[#111111] text-[16px] font-semibold text-white transition hover:bg-[#183d70]"
//           >
//             Add to Cart
//           </button>

//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               onAddToEnquiry(item);
//             }}
//             className="mt-3 h-[48px] w-full rounded-[10px] border border-[#111111] bg-white text-[15px] font-semibold text-[#111111] transition hover:bg-[#fafafa]"
//           >
//             Add to Enquiry
//           </button>

//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               onAddToWishlist(item);
//             }}
//             className="mt-3 h-[44px] w-full rounded-[10px] border border-[#d1d5db] bg-[#f8fafc] text-[14px] font-semibold text-[#374151] transition hover:bg-white"
//           >
//             Save to Wishlist
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Pagination() {
//   return (
//     <div className="pt-12">
//       <div className="text-center text-[18px] font-medium text-[#666]">
//         Showing 1-10 of 2988 Products
//       </div>

//       <div className="mx-auto mt-6 flex w-full max-w-[570px] items-center justify-center border border-[#e5e7eb] bg-white">
//         <button
//           type="button"
//           className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
//         >
//           <ChevronLeft size={24} />
//         </button>

//         <button
//           type="button"
//           className="flex h-[46px] w-[58px] items-center justify-center bg-[#111111] text-[18px] font-semibold text-white"
//         >
//           1
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           2
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           3
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           4
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           5
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
//         >
//           <ChevronRight size={24} />
//         </button>
//       </div>
//     </div>
//   );
// }

// export default function ProductListingPage() {
//   const [apiProducts, setApiProducts] = useState([]);

//   useEffect(() => {
//   fetch("http://127.0.0.1:8000/api/products/")
//     .then((res) => res.json())
//     .then((data) => {
//       console.log("API DATA:", data);

//      const formatted = data.map((item) => ({
//   id: item.id,
//   title: item.name,
//   code: item.code,

//   category: item.category,
//   categorySlug: item.category_slug,

//   price: `₹${item.price}`,
//   taxPrice: `₹${item.price}`,
//   oldPrice: item.old_price ? `₹${item.old_price}` : "",
//   off: item.discount,

//   image: item.image
//     ? `http://127.0.0.1:8000${item.image}`
//     : "",

//   stock: "In Stock",
//   stockColor: "text-[#374151]",
//   dispatch: "Fast delivery",
//   dispatchColor: "text-[#334155]",

//   selectors: [
//     item.ampere ? `Ampere/Current Rating | ${item.ampere}` : null,
//     item.poles ? `No. Of Poles | ${item.poles}` : null,
//     item.breaking_capacity ? `Breaking Capacity Icu | ${item.breaking_capacity}` : null,
//     item.setting_type ? `Current Setting Type | ${item.setting_type}` : null,
//   ].filter(Boolean),
// }));
//       setApiProducts(formatted);
//     })
//     .catch((err) => console.log(err));
// }, []);
//   const navigate = useNavigate();
//   const { categorySlug, productSlug } = useParams();
//   const { state } = useLocation();
//   const [searchParams] = useSearchParams();
//   const [openFilter, setOpenFilter] = useState("Brand");
//   const [selectedFilters, setSelectedFilters] = useState({});

//   const bannerSource = state?.source || searchParams.get("source") || "";
//   const incomingFilterType = state?.filterType || searchParams.get("filterType") || "";
//   const incomingFilterValue = state?.filterValue || searchParams.get("filterValue") || "";
//   const incomingProductTitle = state?.productTitle || searchParams.get("productTitle") || "";
//   const incomingProductType = state?.productType || searchParams.get("category") || "";
//   const incomingSelectedCategory =
//     state?.selectedCategory || searchParams.get("selectedCategory") || "";

//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, [categorySlug, productSlug, incomingProductType]);

//   const isTrustedBrandsFlow = bannerSource === "trusted-brands";
//   const isHeroBannerFlow = bannerSource === "heroBanner";
//   const isProductTypeListingFlow = !categorySlug && !productSlug;

//   const productTypeEntries = useMemo(() => {
//     if (!isProductTypeListingFlow) return [];
//     return getProductsForType(incomingProductType);
//   }, [isProductTypeListingFlow, incomingProductType]);

//   const productTypeProductsList = useMemo(() => {
//     if (!isProductTypeListingFlow) return [];
//     return buildProductTypeListing(productTypeEntries);
//   }, [isProductTypeListingFlow, productTypeEntries]);

//   const normalizedCategory = useMemo(() => {
//     if (incomingSelectedCategory) return incomingSelectedCategory;
//     if (state?.selectedCategory) return state.selectedCategory;

//     const match = Object.keys(categoryProducts).find(
//       (key) => slugify(key) === categorySlug
//     );

//     return match || unslugify(categorySlug || "");
//   }, [incomingSelectedCategory, state, categorySlug]);

//   const currentCategoryProducts = useMemo(() => {
//     return categoryProducts[normalizedCategory] || [];
//   }, [normalizedCategory]);

//   const fallbackProductMatch = useMemo(() => {
//     const searchableValue = incomingProductTitle || productSlug;

//     if (!searchableValue) return null;

//     return (
//       Object.values(categoryProducts)
//         .flat()
//         .find((item) => slugify(item?.title || "") === slugify(searchableValue)) ||
//       null
//     );
//   }, [incomingProductTitle, productSlug]);

//   const currentProduct = useMemo(() => {
//     if (state?.product) return state.product;

//     return (
//       findMatchingProduct(currentCategoryProducts, incomingProductTitle) ||
//       findMatchingProduct(currentCategoryProducts, productSlug) ||
//       fallbackProductMatch
//     );
//   }, [state, currentCategoryProducts, incomingProductTitle, productSlug, fallbackProductMatch]);

//   const currentBrand = useMemo(() => {
//     if (state?.brand) return state.brand;

//     if (isHeroBannerFlow && incomingFilterType === "brand") {
//       return (
//         findMatchingBrand(currentProduct, incomingFilterValue) ||
//         currentProduct?.brands?.[0] ||
//         null
//       );
//     }

//     return currentProduct?.brands?.[0] || null;
//   }, [state, currentProduct, isHeroBannerFlow, incomingFilterType, incomingFilterValue]);

//   // const productsList = useMemo(() => {
//   //   if (isProductTypeListingFlow) {
//   //     return productTypeProductsList;
//   //   }

//   //   if (isTrustedBrandsFlow && state?.product && state?.brand) {
//   //     return toListingProducts(state.product, state.brand);
//   //   }

//   //   return toListingProducts(currentProduct, currentBrand);
//   // }, [
//   //   isProductTypeListingFlow,
//   //   productTypeProductsList,
//   //   isTrustedBrandsFlow,
//   //   state,
//   //   currentProduct,
//   //   currentBrand,
//   // ]);
//   // const productsList = apiProducts;

//   // const productsList = useMemo(() => {
//   // if (Object.keys(selectedFilters).length === 0) return apiProducts;

//   // return apiProducts.filter((item) => {
//   //   return Object.entries(selectedFilters).every(([key, values]) => {
//   //     if (!values.length) return true;

//   //     if (key === "Ampere/Current Rating") {
//   //       return values.some((v) =>
//   //         item.selectors?.some((s) => s.includes(v))
//   //       );
//   //     }

//   //     if (key === "No. Of Poles") {
//   //       return values.some((v) =>
//   //         item.selectors?.some((s) => s.includes(v))
//   //       );
//   //     }

//   //     if (key === "Breaking Capacity Icu") {
//   //       return values.some((v) =>
//   //         item.selectors?.some((s) => s.includes(v))
//   //       );
//   //     }

//   //     return true;
//   //   });
//   // });
//   const productsList = useMemo(() => {
//   let baseProducts = [];

//   if (isProductTypeListingFlow) {
//     baseProducts = productTypeProductsList;
//   } else if (isTrustedBrandsFlow && state?.product && state?.brand) {
//     baseProducts = toListingProducts(state.product, state.brand);
//   } else {
//   // baseProducts = apiProducts.filter((item) => {
//   //   if (!categorySlug) return true;

//   //   return item.title
//   //     ?.toLowerCase()
//   //     .includes(categorySlug.toLowerCase());
//   // });
//   baseProducts = apiProducts.filter((item) => {
//   if (!categorySlug) return true;

//   return item.categorySlug === categorySlug;
// });
// }

//   // 🔥 APPLY FILTERS
//   if (Object.keys(selectedFilters).length === 0) return baseProducts;

//   return baseProducts.filter((item) => {
//     return Object.entries(selectedFilters).every(([key, values]) => {
//       if (!values.length) return true;

//       if (key === "Ampere/Current Rating") {
//         return values.some((v) =>
//           item.selectors?.some((s) => s.includes(v))
//         );
//       }

//       if (key === "No. Of Poles") {
//         return values.some((v) =>
//           item.selectors?.some((s) => s.includes(v))
//         );
//       }

//       if (key === "Breaking Capacity Icu") {
//         return values.some((v) =>
//           item.selectors?.some((s) => s.includes(v))
//         );
//       }

//       return true;
//     });
//   });
// }, [
//   apiProducts,
//   selectedFilters,
//   isProductTypeListingFlow,
//   productTypeProductsList,
//   isTrustedBrandsFlow,
//   state,
// ]);
// // }, [apiProducts, selectedFilters]);

//   const trustedBrandFilterSections = useMemo(() => {
//     if (!isTrustedBrandsFlow || !state?.brand) return defaultProductFilterSections;

//     return [
//       {
//         title: "Brand",
//         options: [
//           {
//             label: state.brand.name,
//             count: productsList.length,
//           },
//         ],
//       },
//       {
//         title: "Model",
//         options: getUniqueOptions(productsList, (item) => item.code || item.title),
//       },
//       {
//         title: "Motor Rating",
//         options: getUniqueOptions(productsList, (item) => item.motorRating),
//       },
//       {
//         title: "No. Of Phase",
//         options: getUniqueOptions(productsList, (item) => item.noOfPhase),
//       },
//       {
//         title: "Input Voltage",
//         options: getUniqueOptions(productsList, (item) => item.inputVoltage),
//       },
//       {
//         title: "Ampere/Current Rating",
//         options: getUniqueOptions(productsList, (item) => item.currentRating),
//       },
//       {
//         title: "Breaking Capacity Icu",
//         options: getUniqueOptions(productsList, (item) => item.breakingCapacity),
//       },
//       {
//         title: "No. Of Poles",
//         options: getUniqueOptions(productsList, (item) => item.noOfPoles),
//       },
//       {
//         title: "Protection Type",
//         options: getUniqueOptions(productsList, (item) => item.currentSettingType),
//       },
//     ];
//   }, [isTrustedBrandsFlow, state, productsList]);

//   const visibleFilterSections = isTrustedBrandsFlow
//     ? trustedBrandFilterSections
//     : defaultProductFilterSections;

//   const heading = useMemo(() => {
//     if (isProductTypeListingFlow && incomingProductType) {
//       return `${incomingProductType.replace(/-/g, " ").toUpperCase()} Products`;
//     }

//     if (isProductTypeListingFlow) {
//       return "All Products";
//     }

//     if (isHeroBannerFlow && currentProduct?.title && incomingFilterType !== "brand") {
//       return `${currentProduct.title} Products`;
//     }

//     if (isHeroBannerFlow && currentProduct?.title && currentBrand?.name && incomingFilterType === "brand") {
//       return `${currentProduct.title} - ${currentBrand.name} Products`;
//     }

//     if (currentProduct?.title && currentBrand?.name) {
//       return `${currentProduct.title} - ${currentBrand.name} Products`;
//     }

//     if (currentProduct?.title) {
//       return `${currentProduct.title} Products`;
//     }

//     if (productSlug) {
//       return `${productSlug.replace(/-/g, " ").toUpperCase()} Products`;
//     }

//     return "Products";
//   }, [
//     isProductTypeListingFlow,
//     incomingProductType,
//     isHeroBannerFlow,
//     currentProduct,
//     currentBrand,
//     incomingFilterType,
//     productSlug,
//   ]);

//   const handleAddToCart = (item) => {
//     const payload = {
//       product: item,
//       qty: 1,
//       brandName: item.brandName || currentBrand?.name || "Brand",
//       parentProduct: item.parentProduct || currentProduct?.title || "",
//       categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
//     };

//     addCartItem(payload);
//     navigate("/cart", {
//       state: payload,
//     });
//   };

//   const handleAddToEnquiry = (item) => {
//     const payload = {
//       product: item,
//       qty: 1,
//       brandName: item.brandName || currentBrand?.name || "Brand",
//       parentProduct: item.parentProduct || currentProduct?.title || "",
//       categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
//     };

//     addEnquiryItem(payload);
//     navigate("/my-enquiries", {
//       state: payload,
//     });
//   };

//   const handleAddToWishlist = (item) => {
//     const payload = {
//       product: item,
//       brandName: item.brandName || currentBrand?.name || "Brand",
//       parentProduct: item.parentProduct || currentProduct?.title || "",
//       categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
//       relatedSlug: slugify(item.title || ""),
//     };

//     addWishlistItem(payload);
//     navigate("/wishlist");
//   };

//   return (
//     <section className="min-h-screen bg-white px-4 py-8 md:px-8 lg:px-8">
//       <div className="mx-auto max-w-[1780px]">
//         <div className="grid grid-cols-12 gap-8">
//           <aside className="col-span-12 lg:col-span-3 xl:col-span-2">
//             <div className="sticky top-24 rounded-[14px] border border-[#e5e7eb] bg-white p-4">
//               <h2 className="text-[22px] font-bold text-[#111827]">Filters</h2>

//               <div className="mt-5 border-t border-[#e5e7eb]">
//                 {visibleFilterSections.map((section) => {
//                   const isOpen = openFilter === section.title;

//                   return (
//                     <div key={section.title} className="border-b border-[#e5e7eb]">
//                       <button
//                         type="button"
//                         onClick={() => setOpenFilter(isOpen ? "" : section.title)}
//                         className="flex w-full items-center justify-between py-4 text-left"
//                       >
//                         <span className="text-[15px] font-semibold text-[#1f2940]">
//                           {section.title}
//                         </span>

//                         {isOpen ? (
//                           <ChevronDown size={18} className="text-[#6b7280]" />
//                         ) : (
//                           <ChevronRight size={18} className="text-[#6b7280]" />
//                         )}
//                       </button>

//                       {isOpen && (
//                         <div className="pb-4">
//                           <div>
//                             {section.options.length > 0 ? (
//                               section.options.map((option) => (
//                                 <label
//                                   key={`${section.title}-${option.label}`}
//                                   className="flex cursor-pointer items-center justify-between gap-2 py-1.5"
//                                 >
//                                   <div className="flex min-w-0 items-center gap-2">
//                                     {/* <input
//                                       type="checkbox"
//                                       className="h-4 w-4 shrink-0 border-[#cfd8e3]"
//                                     /> */}
//                                     <input
//   type="checkbox"
//   className="h-4 w-4 shrink-0 border-[#cfd8e3]"
//   onChange={() => {
//     setSelectedFilters((prev) => {
//       const current = prev[section.title] || [];

//       if (current.includes(option.label)) {
//         return {
//           ...prev,
//           [section.title]: current.filter((v) => v !== option.label),
//         };
//       } else {
//         return {
//           ...prev,
//           [section.title]: [...current, option.label],
//         };
//       }
//     });
//   }}
// />
//                                     <span className="block max-w-[180px] overflow-hidden text-ellipsis whitespace-nowrap text-[12px] text-[#334155]">
//                                       {option.label}
//                                     </span>
//                                   </div>

//                                   <span className="shrink-0 text-[11px] font-medium text-[#94a3b8]">
//                                     {option.count}
//                                   </span>
//                                 </label>
//                               ))
//                             ) : (
//                               <div className="py-2 text-[12px] text-[#94a3b8]">
//                                 No options available
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </aside>

//           <div className="col-span-12 lg:col-span-9 xl:col-span-10">
//             <div>
//               <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
//                 <h1 className="text-[28px] font-bold leading-tight text-[#000] md:text-[34px]">
//                   {heading}
//                 </h1>

//                 <div className="flex items-start gap-3">
//                   <div className="min-w-[210px] rounded-[10px] border border-[#d7d7d7] bg-white px-4 py-3">
//                     <div className="text-[13px] text-[#777]">Sort By</div>
//                     <div className="mt-1 flex items-center justify-between">
//                       <span className="text-[18px] font-medium text-[#111]">
//                         Popularity
//                       </span>
//                       <ChevronDown size={20} className="text-[#444]" />
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     className="mt-4 text-[#888] transition hover:text-black"
//                     aria-label="Scroll to top"
//                     onClick={() =>
//                       window.scrollTo({ top: 0, behavior: "smooth" })
//                     }
//                   >
//                     <svg
//                       width="20"
//                       height="20"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2.2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     >
//                       <path d="M12 19V5" />
//                       <path d="m5 12 7-7 7 7" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-8">
//                 {productsList.length > 0 ? (
//                   productsList.map((item) => (
//                     <ProductRow
//                       key={item.id}
//                       item={item}
//                       categorySlug={item.categorySlug || categorySlug || "products"}
//                       parentProduct={item.parentProduct || currentProduct?.title || ""}
//                       brandName={item.brandName || currentBrand?.name || "Brand"}
//                       onAddToCart={handleAddToCart}
//                       onAddToEnquiry={handleAddToEnquiry}
//                       onAddToWishlist={handleAddToWishlist}
//                     />
//                   ))
//                 ) : (
//                   <div className="rounded-[14px] border border-[#e5e7eb] bg-[#fafafa] px-6 py-10 text-center text-[15px] font-medium text-[#475569]">
//                     {isProductTypeListingFlow
//                       ? "No products matched this product type."
//                       : "No products matched this banner filter."}
//                   </div>
//                 )}
//               </div>

//               <Pagination />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }







// import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
// import {
//   ChevronRight,
//   ChevronDown,
//   ChevronLeft,
//   PackageCheck,
//   Truck,
//   FileText,
// } from "lucide-react";
// import { useMemo, useState, useEffect } from "react";

// import { addCartItem, slugify } from "../data/appCore";

// // import {
// //   categoryProducts,
// //   defaultProductFilterSections,
// // } from "../data/storeData";
// // import {
// //   addCartItem,
// //   addEnquiryItem,
// //   addWishlistItem,
// //   getProductsForType,
// //   slugify,
// // } from "../data/appCore";

// const unslugify = (value = "") =>
//   value
//     .replace(/-/g, " ")
//     .replace(/\band\b/g, "&")
//     .replace(/\b\w/g, (s) => s.toUpperCase());

// function formatPrice(value) {
//   if (!value) return "Price on request";
//   const text = String(value).trim();
//   if (text.toLowerCase().includes("price on request")) return "Price on request";
//   return text.startsWith("₹") ? text : `₹${text}`;
// }

// function pickFirst(item, keys) {
//   for (const key of keys) {
//     const value = item?.[key];
//     if (value !== undefined && value !== null && String(value).trim() !== "") {
//       return String(value).trim();
//     }
//   }
//   return "";
// }

// function getUniqueOptions(items, getValue) {
//   const counts = new Map();

//   items.forEach((item) => {
//     const value = getValue(item);
//     if (!value) return;

//     const key = String(value).trim();
//     if (!key) return;

//     counts.set(key, (counts.get(key) || 0) + 1);
//   });

//   return Array.from(counts.entries()).map(([label, count]) => ({
//     label,
//     count,
//   }));
// }

// function getModelValue(item) {
//   return pickFirst(item, [
//     "referenceNo",
//     "referenceNO",
//     "code",
//     "model",
//     "modelName",
//     "title",
//   ]);
// }

// function getMotorRatingValue(item) {
//   return pickFirst(item, [
//     "motorRating",
//     "motorrating",
//     "motor_output",
//     "motorOutput",
//     "powerRating",
//     "powerrating",
//     "kw",
//     "kW",
//     "kwRating",
//     "kWRating",
//     "hp",
//     "hpRating",
//   ]);
// }

// function getPhaseValue(item) {
//   return pickFirst(item, [
//     "noOfPhase",
//     "noofphase",
//     "phase",
//     "phases",
//     "noOfPhases",
//   ]);
// }

// function getInputVoltageValue(item) {
//   return pickFirst(item, [
//     "inputVoltage",
//     "inputvoltage",
//     "voltage",
//     "ratedVoltage",
//     "supplyVoltage",
//   ]);
// }

// function getCurrentRatingValue(item) {
//   return pickFirst(item, [
//     "currentRating",
//     "currentrating",
//     "ampereRating",
//     "ampererating",
//     "ratedCurrent",
//     "current",
//   ]);
// }

// function getBreakingCapacityValue(item) {
//   return pickFirst(item, [
//     "breakingCapacity",
//     "breakingcapacity",
//     "breakingCapacityIcu",
//     "icu",
//   ]);
// }

// function getPolesValue(item) {
//   return pickFirst(item, [
//     "noOfPoles",
//     "noofpoles",
//     "pole",
//     "poles",
//   ]);
// }

// function getProtectionTypeValue(item) {
//   return pickFirst(item, [
//     "currentSettingType",
//     "currentsettingtype",
//     "protectionType",
//     "protectiontype",
//     "tripType",
//     "trippingType",
//   ]);
// }

// function findMatchingProduct(items, value) {
//   if (!value) return null;

//   const normalizedValue = slugify(value);

//   return (
//     items.find((item) => slugify(item?.title || "") === normalizedValue) || null
//   );
// }

// function findMatchingBrand(product, value) {
//   if (!product?.brands?.length || !value) return null;

//   const aliases = {
//     "schneider-electric": ["schneider"],
//     lapp: ["lapp"],
//   };

//   const normalizedValue = slugify(value);
//   const allowedValues = [normalizedValue, ...(aliases[normalizedValue] || [])];

//   return (
//     product.brands.find((brand) => allowedValues.includes(slugify(brand?.name || ""))) ||
//     null
//   );
// }

// function toListingProducts(product, brand) {
//   const related = Array.isArray(brand?.relatedProducts) ? brand.relatedProducts : [];

//   if (related.length) {
//     return related.map((item, index) => ({
//       id: `${slugify(item.title || "item")}-${index}`,
//       title: item.title || product?.title || "Product",
//       code: getModelValue(item) || "—",
//       image: item.image || brand?.image || "",
//       discount: item.discount || "",
//       taxPrice: item.taxPrice || item.price || "Price on request",
//       price: item.price || "Price on request",
//       gst: item.gst || "As applicable",
//       oldPrice: item.oldPrice || "",
//       off: item.save || item.discount || "",
//       stock: item.stock || "In Stock",
//       stockColor:
//         (item.stock || "").toLowerCase().includes("out")
//           ? "text-[#111111]"
//           : "text-[#374151]",
//       dispatch:
//         item.dispatch ||
//         "Dispatch by Today From Yeshwanthpur Warehouse, Bangalore",
//       dispatchColor:
//         (item.stock || "").toLowerCase().includes("out")
//           ? "text-[#0f766e]"
//           : "text-[#334155]",
//       selectors: [
//         getMotorRatingValue(item)
//           ? `Motor Rating | ${getMotorRatingValue(item)}`
//           : null,
//         getPhaseValue(item)
//           ? `No. Of Phase | ${getPhaseValue(item)}`
//           : null,
//         getInputVoltageValue(item)
//           ? `Input Voltage | ${getInputVoltageValue(item)}`
//           : null,
//         getCurrentRatingValue(item)
//           ? `Ampere/Current Rating | ${getCurrentRatingValue(item)}`
//           : null,
//         getPolesValue(item)
//           ? `No. Of Poles | ${getPolesValue(item)}`
//           : null,
//         getBreakingCapacityValue(item)
//           ? `Breaking Capacity Icu | ${getBreakingCapacityValue(item)}`
//           : null,
//         getProtectionTypeValue(item)
//           ? `Protection Type | ${getProtectionTypeValue(item)}`
//           : null,
//       ].filter(Boolean),
//       referenceNo: getModelValue(item) || "—",
//       gallery: item.gallery || item.images || [],
//       images: item.images || item.gallery || [],
//       currentRating: getCurrentRatingValue(item),
//       noOfPoles: getPolesValue(item),
//       breakingCapacity: getBreakingCapacityValue(item),
//       currentSettingType: getProtectionTypeValue(item),
//       motorRating: getMotorRatingValue(item),
//       noOfPhase: getPhaseValue(item),
//       inputVoltage: getInputVoltageValue(item),
//       save: item.save || "",
//       badge: item.badge || "",
//       relatedProducts: related,
//     }));
//   }

//   return [
//     {
//       id: slugify(product?.title || "product"),
//       title: product?.title || "Product",
//       code: brand?.name || "—",
//       image: brand?.image || "",
//       discount: product?.discount || "",
//       taxPrice: "Price on request",
//       price: "Price on request",
//       gst: "As applicable",
//       oldPrice: "",
//       off: "",
//       stock: "In Stock",
//       stockColor: "text-[#374151]",
//       dispatch: "Dispatch by Today From Yeshwanthpur Warehouse, Bangalore",
//       dispatchColor: "text-[#334155]",
//       selectors: [
//         brand?.name ? `Brand | ${brand.name}` : null,
//         product?.title ? `Product | ${product.title}` : null,
//       ].filter(Boolean),
//       referenceNo: brand?.name || "—",
//       gallery: [],
//       images: [],
//       currentRating: "",
//       noOfPoles: "",
//       breakingCapacity: "",
//       currentSettingType: "",
//       motorRating: "",
//       noOfPhase: "",
//       inputVoltage: "",
//       save: "",
//       badge: "",
//       relatedProducts: [],
//     },
//   ];
// }

// function buildProductTypeListing(entries = []) {
//   return entries.flatMap(({ categoryName, product, brand }) =>
//     toListingProducts(product, brand).map((item) => ({
//       ...item,
//       brandName: brand?.name || "Brand",
//       parentProduct: product?.title || "",
//       categorySlug: slugify(categoryName),
//     }))
//   );
// }

// function ProductRow({
//   item,
//   categorySlug,
//   parentProduct,
//   brandName,
//   onAddToCart,
//   onAddToEnquiry,
//   onAddToWishlist,
// }) {
//   const navigate = useNavigate();

//   // const handleRedirect = () => {
//   //    navigate(`/slider-inner/${categorySlug}/${slugify(item.title)}`, {
   
//   //     state: {
//   //       product: item,
//   //       parentProduct,
//   //       brandName,
//   //     },
//   //   });
//   // };
//   const handleRedirect = () => {
//   // navigate(`/product/${item.id}`);
//   navigate(`/product/${item.id}`, {
//   state: { product: item }
// });
//    };

//   return (
//     <div
//       onClick={handleRedirect}
//       className="grid cursor-pointer grid-cols-12 gap-8 border-b border-[#e5e7eb] py-8 transition hover:bg-[#fafcff]"
//     >
//       <div className="col-span-12 md:col-span-3">
//         <div className="relative flex min-h-[250px] items-center justify-center rounded-[10px] bg-white">
//           {/* {item.off && (
//   <div className="absolute left-4 top-4 rounded-full bg-green-500 px-3 py-1 text-white text-xs font-bold">
//     {item.off}
//   </div>
// )}
//           {item.discount ? (
//             <div className="absolute left-4 top-4 rounded-full bg-[#19c53a] px-4 py-2 text-[12px] font-semibold text-white">
//               {item.discount}
//             </div>
//           ) : null} */}
//           {item.off && (
//   <div className="absolute left-4 top-4 rounded-full bg-green-500 px-3 py-1 text-white text-xs font-bold">
//     {item.off}
//   </div>
// )}

//           {/* <img
//             src={item.image || ""}
//             alt={item.title}
//             className="max-h-[240px] w-auto object-contain transition duration-300 hover:scale-[1.02]"
//           /> */}
//           {/* <img
//          src={item.image}
//         alt={item.title}
//         /> */}
//        {/* <img
//   src={
//     item.image
//       ? item.image
//       : "http://127.0.0.1:8000/media/products/switch_accessories_icon.webp"
//   }
//   alt={item.title}
// /> */}
// {/* <img
//   src={
//     item.title?.toLowerCase().includes("mccb")
//       ? "https://upload.wikimedia.org/wikipedia/commons/6/6b/Molded_Case_Circuit_Breaker.jpg"
//       : item.title?.toLowerCase().includes("acb")
//       ? "https://upload.wikimedia.org/wikipedia/commons/3/3a/Air_Circuit_Breaker.jpg"
//       : item.title?.toLowerCase().includes("plc")
//       ? "https://upload.wikimedia.org/wikipedia/commons/5/5f/PLC_Modules.jpg"
//       : "https://via.placeholder.com/300"
//   }
//   alt={item.title}
// /> */}
// <img
//   src={
//     item.image
//       ? item.image
//       : "http://127.0.0.1:8000/media/products/product.jpg"
//   }
//   alt={item.title}
//   className="max-h-[240px] w-auto object-contain"
// />


// {/* <img
//   src="https://via.placeholder.com/300"
//   alt="product"
//   style={{ width: "200px", height: "200px" }}
// /> */}
// {/* <img
//   src="https://via.placeholder.com/300"
//   alt="product"
//   style={{
//     width: "200px",
//     height: "200px",
//     display: "block",
//     backgroundColor: "yellow"
//   }}
// /> */}
//           <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-[#f45d4c] px-3 py-2 text-[11px] font-semibold text-white">
//             <FileText size={12} />
//             PDF
//           </div>
//         </div>
//       </div>

//       <div className="col-span-12 md:col-span-6">
//         <h3 className="text-[17px] font-semibold leading-[1.3] text-[#111827]">
//           {item.title}
//         </h3>

//         <p className="mt-1.5 text-[16px] font-semibold text-[#5b21b6]">
//           | {item.code}
//         </p>

//         <div className="mt-4 text-[15px] font-semibold text-[#6b7280]">
//           {formatPrice(item.taxPrice)} Incl. of Taxes
//         </div>

//         <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
//           <span className="text-[28px] font-bold leading-none text-[#000]">
//             {formatPrice(item.price)}
//           </span>
//           <span className="text-[16px] font-semibold text-[#1f2147]">
//             Each + GST {item.gst}
//           </span>
//           {item.oldPrice ? <span className="text-[18px] text-[#9ca3af]">|</span> : null}
//           {item.oldPrice ? (
//             <span className="text-[16px] font-semibold text-[#8b8b8b] line-through">
//               {formatPrice(item.oldPrice)}
//             </span>
//           ) : null}
//           {item.off ? (
//             <span className="text-[16px] font-semibold text-[#ff1f1f]">
//               {item.off}
//             </span>
//           ) : null}
//         </div>

//         <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
//           {item.selectors.map((option, index) => (
//             <button
//               key={index}
//               type="button"
//               onClick={(e) => e.stopPropagation()}
//               className="flex h-[50px] items-center justify-between rounded-[8px] border border-[#d1d5db] bg-white px-4 text-left text-[13px] font-medium text-[#555] transition hover:border-[#b8c1cc]"
//             >
//               <span className="truncate">{option}</span>
//               <ChevronDown size={17} className="text-[#666]" />
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className="col-span-12 md:col-span-3">
//         <div className="rounded-[12px] bg-[#f5f5f5] p-5">
//           <div
//             className={`flex items-center gap-3 text-[16px] font-bold ${item.stockColor}`}
//           >
//             <PackageCheck size={22} />
//             <span>{item.stock}</span>
//           </div>

//           <div
//             className={`mt-5 flex items-start gap-3 text-[15px] leading-[1.25] ${item.dispatchColor}`}
//           >
//             <Truck size={20} className="mt-1 shrink-0 text-[#7c8798]" />
//             <span>{item.dispatch}</span>
//           </div>

//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               onAddToCart(item);
//               //  handleAddToCart(item);
//             }}
//             className="mt-6 h-[48px] w-full rounded-[10px] bg-[#111111] text-[16px] font-semibold text-white transition hover:bg-[#183d70]"
//           >
//             Add to Cart
//           </button>

//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               onAddToEnquiry(item);
//             }}
//             className="mt-3 h-[48px] w-full rounded-[10px] border border-[#111111] bg-white text-[15px] font-semibold text-[#111111] transition hover:bg-[#fafafa]"
//           >
//             Add to Enquiry
//           </button>

//           <button
//             type="button"
//             onClick={(e) => {
//               e.stopPropagation();
//               onAddToWishlist(item);
//             }}
//             className="mt-3 h-[44px] w-full rounded-[10px] border border-[#d1d5db] bg-[#f8fafc] text-[14px] font-semibold text-[#374151] transition hover:bg-white"
//           >
//             Save to Wishlist
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // function Pagination() {
// //   return (
// //     <div className="pt-12">
// //       <div className="text-center text-[18px] font-medium text-[#666]">
// //         Showing 1-10 of 2988 Products
// //       </div>

// //       <div className="mx-auto mt-6 flex w-full max-w-[570px] items-center justify-center border border-[#e5e7eb] bg-white">
// //         <button
// //           type="button"
// //           className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
// //         >
// //           <ChevronLeft size={24} />
// //         </button>

// //         <button
// //           type="button"
// //           className="flex h-[46px] w-[58px] items-center justify-center bg-[#111111] text-[18px] font-semibold text-white"
// //         >
// //           1
// //         </button>

// //         <button
// //           type="button"
// //           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
// //         >
// //           2
// //         </button>

// //         <button
// //           type="button"
// //           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
// //         >
// //           3
// //         </button>

// //         <button
// //           type="button"
// //           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
// //         >
// //           4
// //         </button>

// //         <button
// //           type="button"
// //           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
// //         >
// //           5
// //         </button>

// //         <button
// //           type="button"
// //           className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
// //         >
// //           <ChevronRight size={24} />
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }
// // function Pagination({ setPage }) {
// function Pagination({ setPage, total, currentPage }) {

//   // 🔥 ADD THESE 2 LINES (VERY IMPORTANT)
//   const start = (currentPage - 1) * 10 + 1;
//   const end = Math.min(currentPage * 10, total);

//   return (
//     <div className="pt-12">
//       <div className="text-center text-[18px] font-medium text-[#666]">
//         Showing {start}-{end} of {total} Products
//       </div>

//       <div className="mx-auto mt-6 flex w-full max-w-[570px] items-center justify-center border border-[#e5e7eb] bg-white">

        

//        {/* LEFT ARROW */}
// <button
//   type="button"
//   onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//   className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
// >
//   <ChevronLeft size={24} />
// </button>

// {/* PAGE BUTTONS */}
// {/* <button
//   onClick={() => setPage(1)}
//   className={`flex h-[46px] w-[58px] items-center justify-center text-[18px] font-semibold ${
//     currentPage === 1
//       ? "bg-[#111111] text-white"
//       : "text-[#374151] hover:bg-[#f8f8f8]"
//   }`}
// >
//   1
// </button>

// <button
//   onClick={() => setPage(2)}
//   className={`flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium ${
//     currentPage === 2
//       ? "bg-[#111111] text-white"
//       : "text-[#374151] hover:bg-[#f8f8f8]"
//   }`}
// >
//   2
// </button>

// <button
//   onClick={() => setPage(3)}
//   className={`flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium ${
//     currentPage === 3
//       ? "bg-[#111111] text-white"
//       : "text-[#374151] hover:bg-[#f8f8f8]"
//   }`}
// >
//   3
// </button>

// <button
//   onClick={() => setPage(4)}
//   className={`flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium ${
//     currentPage === 4
//       ? "bg-[#111111] text-white"
//       : "text-[#374151] hover:bg-[#f8f8f8]"
//   }`}
// >
//   4
// </button>

// <button
//   onClick={() => setPage(5)}
//   className={`flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium ${
//     currentPage === 5
//       ? "bg-[#111111] text-white"
//       : "text-[#374151] hover:bg-[#f8f8f8]"
//   }`}
// >
//   5
// </button> */}
// const totalPages = Math.max(1, Math.ceil((total || 0) / 10));
// {/* const totalPages = 1; */}

// {[...Array(totalPages)].map((_, i) => {
// {/* {[...Array(Math.ceil(total / 10))].map((_, i) => { */}
//   const pageNum = i + 1;

//   return (
//     <button
//       key={pageNum}
//       onClick={() => setPage(pageNum)}
//       className={`flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium ${
//         currentPage === pageNum
//           ? "bg-[#111111] text-white"
//           : "text-[#374151] hover:bg-[#f8f8f8]"
//       }`}
//     >
//       {pageNum}
//     </button>
//   );
// })}

// {/* RIGHT ARROW */}
// <button
//   type="button"
//   onClick={() =>
//     setPage((prev) =>
//       prev < Math.ceil(total / 10) ? prev + 1 : prev
//     )
//   }
//   className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
// >
//   <ChevronRight size={24} />
// </button>
        
//       </div>
//     </div>
//   );
// }
// export default function ProductListingPage() {

//   // ✅ ADD THIS EXACTLY HERE
//   // const handleAddToCart = async (item) => {
//   //   const userId = localStorage.getItem("user_id");

//   //   if (!userId) {
//   //     alert("Please login first");
//   //     return;
//   //   }

//   //   await fetch("http://127.0.0.1:8000/api/cart/", {
//   //     method: "POST",
//   //     headers: {
//   //       "Content-Type": "application/json",
//   //     },
//   //     body: JSON.stringify({
//   //       user_id: Number(userId),
//   //       product_id: item.id,
//   //       title: item.title,
//   //       price: item.price,
//   //       quantity: 1
//   //     }),
//   //   });

//   //   alert("Added to cart ✅");
//   // };
//   const handleAddToCart = async (item) => {
//   const userId = localStorage.getItem("user_id");

//   if (!userId) {
//     alert("Please login first");
//     return;
//   }

//   await fetch("http://127.0.0.1:8000/api/cart/", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       user_id: Number(userId),
//       product_id: item.id,
//       title: item.title,
//       // price: item.price,
//       price: Number(item.price.replace("₹", "")),
//       quantity: 1,
//     }),
//   });

//   alert("Added to cart ✅");
// };

//     // ✅ 1. NAVIGATION (add here)
//   const navigate = useNavigate();

//      // ✅ 2. SEARCH (must be BEFORE useEffect)
//   const [searchParams] = useSearchParams();
//   const searchText = searchParams.get("search") || "";

//     // ✅ 3. STATES
//   const [apiProducts, setApiProducts] = useState([]);
//   const [page, setPage] = useState(1);
//   const [total, setTotal] = useState(0);

//   useEffect(() => {
  
//   // fetch(`http://127.0.0.1:8000/api/products/?page=${page}`)
//   fetch(`http://127.0.0.1:8000/api/products/?page=${page}&search=${searchText}`)
//     .then((res) => res.json())
//     .then((data) => {
//       console.log("API DATA:", data);
//         // setTotal(data.total);   // ✅ ADD HERE
//         setTotal(data.results.length);
//     //  const formatted = data.map((item) => ({
//   const formatted = data.results.map((item) => ({
//   id: item.id,
//   title: item.name,
//   code: item.code,

//   category: item.category,
//   // categorySlug: item.category_slug,
//   categorySlug: item.category?.toLowerCase(),
//   price: `₹${item.price}`,
//   taxPrice: `₹${item.price}`,
//   oldPrice: item.old_price ? `₹${item.old_price}` : "",
//   off: item.discount,

  

// image: item.image
//   ? "http://127.0.0.1:8000" + item.image
//   : "http://127.0.0.1:8000/media/products/product.jpg",

//   stock: "In Stock",
//   stockColor: "text-[#374151]",
//   dispatch: "Fast delivery",
//   dispatchColor: "text-[#334155]",

//   selectors: [
//     item.ampere ? `Ampere/Current Rating | ${item.ampere}` : null,
//     item.poles ? `No. Of Poles | ${item.poles}` : null,
//     item.breaking_capacity ? `Breaking Capacity Icu | ${item.breaking_capacity}` : null,
//     item.setting_type ? `Current Setting Type | ${item.setting_type}` : null,
//   ].filter(Boolean),
// }));
//       setApiProducts(formatted);
//     })
//     .catch((err) => console.log(err));
// // }, []);
// // }, [page]);
// }, [page, searchText]);
  
//   const { categorySlug, productSlug } = useParams();
//   const { state } = useLocation();
//   // const [searchParams] = useSearchParams();
//   // const searchText = searchParams.get("search") || "";
//   const [openFilter, setOpenFilter] = useState("Brand");
//   const [selectedFilters, setSelectedFilters] = useState({});
//   // const [searchText, setSearchText] = useState("");

//   const bannerSource = state?.source || searchParams.get("source") || "";
//   const incomingFilterType = state?.filterType || searchParams.get("filterType") || "";
//   const incomingFilterValue = state?.filterValue || searchParams.get("filterValue") || "";
//   const incomingProductTitle = state?.productTitle || searchParams.get("productTitle") || "";
//   const incomingProductType = state?.productType || searchParams.get("category") || "";
//   const incomingSelectedCategory =
//     state?.selectedCategory || searchParams.get("selectedCategory") || "";

//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, [categorySlug, productSlug, incomingProductType]);

//   const isTrustedBrandsFlow = bannerSource === "trusted-brands";
//   const isHeroBannerFlow = bannerSource === "heroBanner";
//   const isProductTypeListingFlow = !categorySlug && !productSlug;

//   // const productTypeEntries = useMemo(() => {
//   //   if (!isProductTypeListingFlow) return [];
//   //   return getProductsForType(incomingProductType);
//   // }, [isProductTypeListingFlow, incomingProductType]);

//   // const productTypeProductsList = useMemo(() => {
//   //   if (!isProductTypeListingFlow) return [];
//   //   return buildProductTypeListing(productTypeEntries);
//   // }, [isProductTypeListingFlow, productTypeEntries]);

//   // const normalizedCategory = useMemo(() => {
//   //   if (incomingSelectedCategory) return incomingSelectedCategory;
//   //   if (state?.selectedCategory) return state.selectedCategory;

//   //   const match = Object.keys(categoryProducts).find(
//   //     (key) => slugify(key) === categorySlug
//   //   );

//   //   return match || unslugify(categorySlug || "");
//   // }, [incomingSelectedCategory, state, categorySlug]);

//   // const currentCategoryProducts = useMemo(() => {
//   //   return categoryProducts[normalizedCategory] || [];
//   // }, [normalizedCategory]);

//   // const fallbackProductMatch = useMemo(() => {
//   //   const searchableValue = incomingProductTitle || productSlug;

//   //   if (!searchableValue) return null;

//   //   return (
//   //     Object.values(categoryProducts)
//   //       .flat()
//   //       .find((item) => slugify(item?.title || "") === slugify(searchableValue)) ||
//   //     null
//   //   );
//   // }, [incomingProductTitle, productSlug]);

//   // const currentProduct = useMemo(() => {
//   //   if (state?.product) return state.product;

//   //   return (
//   //     findMatchingProduct(currentCategoryProducts, incomingProductTitle) ||
//   //     findMatchingProduct(currentCategoryProducts, productSlug) ||
//   //     fallbackProductMatch
//   //   );
//   // }, [state, currentCategoryProducts, incomingProductTitle, productSlug, fallbackProductMatch]);

//   // const currentBrand = useMemo(() => {
//   //   if (state?.brand) return state.brand;

//   //   if (isHeroBannerFlow && incomingFilterType === "brand") {
//   //     return (
//   //       findMatchingBrand(currentProduct, incomingFilterValue) ||
//   //       currentProduct?.brands?.[0] ||
//   //       null
//   //     );
//   //   }

//     // return currentProduct?.brands?.[0] || null;
//   // }, [state, currentProduct, isHeroBannerFlow, incomingFilterType, incomingFilterValue]);
 

//   // const productsList = useMemo(() => {
//   //   if (isProductTypeListingFlow) {
//   //     return productTypeProductsList;
//   //   }

//   //   if (isTrustedBrandsFlow && state?.product && state?.brand) {
//   //     return toListingProducts(state.product, state.brand);
//   //   }

//   //   return toListingProducts(currentProduct, currentBrand);
//   // }, [
//   //   isProductTypeListingFlow,
//   //   productTypeProductsList,
//   //   isTrustedBrandsFlow,
//   //   state,
//   //   currentProduct,
//   //   currentBrand,
//   // ]);
//   // const productsList = apiProducts;

//   // const productsList = useMemo(() => {
//   // if (Object.keys(selectedFilters).length === 0) return apiProducts;

//   // return apiProducts.filter((item) => {
//   //   return Object.entries(selectedFilters).every(([key, values]) => {
//   //     if (!values.length) return true;

//   //     if (key === "Ampere/Current Rating") {
//   //       return values.some((v) =>
//   //         item.selectors?.some((s) => s.includes(v))
//   //       );
//   //     }

//   //     if (key === "No. Of Poles") {
//   //       return values.some((v) =>
//   //         item.selectors?.some((s) => s.includes(v))
//   //       );
//   //     }

//   //     if (key === "Breaking Capacity Icu") {
//   //       return values.some((v) =>
//   //         item.selectors?.some((s) => s.includes(v))
//   //       );
//   //     }

//   //     return true;
//   //   });
//   // });
// //   const productsList = useMemo(() => {
// //   return apiProducts;
// // }, [apiProducts]);

// // const productsList = apiProducts;
// const productsList = useMemo(() => {
//   let filtered = apiProducts;

//   // 🔥 CATEGORY FILTER (MOST IMPORTANT)
//   if (categorySlug) {
//     filtered = filtered.filter(
//       (item) =>
//         item.categorySlug?.toLowerCase() === categorySlug?.toLowerCase()
//     );
//   }

//   // 🔍 SEARCH FILTER
//   if (searchText.trim() !== "") {
//     filtered = filtered.filter((item) =>
//       item.title?.toLowerCase().includes(searchText.toLowerCase()) ||
//       item.code?.toLowerCase().includes(searchText.toLowerCase())
//     );
//   }

//   // 🎯 CHECKBOX FILTERS
//   if (Object.keys(selectedFilters).length === 0) {
//     return filtered;
//   }

//   return filtered.filter((item) => {
//     return Object.entries(selectedFilters).every(([key, values]) => {
//       if (!values.length) return true;

//       return values.some((v) =>
//         item.selectors?.some((s) =>
//           s.toLowerCase().includes(v.toLowerCase())
//         )
//       );
//     });
//   });

// }, [apiProducts, selectedFilters, categorySlug, searchText]);
// // const productsList = useMemo(() => {
// //   let filtered = apiProducts;
// // // 🔥 SEARCH LOGIC
// // if (searchText.trim() !== "") {
// //   filtered = filtered.filter((item) =>
// //     item.title?.toLowerCase().includes(searchText.toLowerCase()) ||
// //     item.code?.toLowerCase().includes(searchText.toLowerCase()) ||
// //     item.selectors?.some((s) =>
// //       s.toLowerCase().includes(searchText.toLowerCase())
// //     )
// //   );
// // }

// //   console.log("categorySlug:", categorySlug);
// //   console.log("apiProducts:", apiProducts);
// //   // ✅ Checkbox filters
// //   if (Object.keys(selectedFilters).length === 0) {
// //     return filtered;
// //   }
// //   console.log("Selected Filters:", selectedFilters);
  
// //  return filtered.filter((item) => {
// //   return Object.entries(selectedFilters).every(([key, values]) => {
// //     if (!values.length) return true;

// //     return values.some((v) => {
// //       return item.selectors?.some((s) => {
// //         const cleanSelector = s.split("|")[1]?.trim().toLowerCase();
// //         return cleanSelector?.includes(v.toLowerCase().trim());
// //       });
// //     });
// //   });
// // });
// // }, [apiProducts, selectedFilters, categorySlug,searchText]);
// // const productsList = useMemo(() => {
// //   let baseProducts = apiProducts;

// //   // ✅ Category filter (FIXED)
// //   if (categorySlug) {
// //     baseProducts = baseProducts.filter(
// //       (item) =>
// //         item.categorySlug?.toLowerCase() === categorySlug?.toLowerCase()
// //     );
// //   }

// //   // ✅ Filters (simple + safe)
// //   if (Object.keys(selectedFilters).length === 0) {
// //     return baseProducts;
// //   }

// //   return baseProducts.filter((item) => {
// //     return Object.entries(selectedFilters).every(([key, values]) => {
// //       if (!values.length) return true;

// //       return values.some((v) =>
// //         item.selectors?.some((s) =>
// //           s.toLowerCase().includes(v.toLowerCase())
// //         )
// //       );
// //     });
// //   });
// // }, [apiProducts, selectedFilters, categorySlug]);
// //   const productsList = useMemo(() => {
// //   let baseProducts = [];

 
// //   if (isProductTypeListingFlow) {
// //   baseProducts = apiProducts;
// // }else if (isTrustedBrandsFlow && state?.product && state?.brand) {
// //     baseProducts = toListingProducts(state.product, state.brand);
// //   } else {
 
// //   baseProducts = apiProducts.filter((item) => {
// //   if (!categorySlug) return true;

 
// //   return item.categorySlug?.toLowerCase() === categorySlug?.toLowerCase();
// // });
// // }

// //   // 🔥 APPLY FILTERS
// //   if (Object.keys(selectedFilters).length === 0) return baseProducts;

// //   return baseProducts.filter((item) => {
// //     return Object.entries(selectedFilters).every(([key, values]) => {
// //       if (!values.length) return true;

// //       if (key === "Ampere/Current Rating") {
// //         return values.some((v) =>
// //           item.selectors?.some((s) => s.includes(v))
// //         );
// //       }

// //       if (key === "No. Of Poles") {
// //         return values.some((v) =>
// //           item.selectors?.some((s) => s.includes(v))
// //         );
// //       }

// //       if (key === "Breaking Capacity Icu") {
// //         return values.some((v) =>
// //           item.selectors?.some((s) => s.includes(v))
// //         );
// //       }

// //       return true;
// //     });
// //   });
// // }, [
// //   apiProducts,
// //   selectedFilters,
// //   isProductTypeListingFlow,
 
// //   isTrustedBrandsFlow,
// //   state,
// // ]);
// // }, [apiProducts, selectedFilters]);

//   // const trustedBrandFilterSections = useMemo(() => {
//   //   if (!isTrustedBrandsFlow || !state?.brand) return defaultProductFilterSections;

//   //   return [
//   //     {
//   //       title: "Brand",
//   //       options: [
//   //         {
//   //           label: state.brand.name,
//   //           count: productsList.length,
//   //         },
//   //       ],
//   //     },
//   //     {
//   //       title: "Model",
//   //       options: getUniqueOptions(productsList, (item) => item.code || item.title),
//   //     },
//   //     {
//   //       title: "Motor Rating",
//   //       options: getUniqueOptions(productsList, (item) => item.motorRating),
//   //     },
//   //     {
//   //       title: "No. Of Phase",
//   //       options: getUniqueOptions(productsList, (item) => item.noOfPhase),
//   //     },
//   //     {
//   //       title: "Input Voltage",
//   //       options: getUniqueOptions(productsList, (item) => item.inputVoltage),
//   //     },
//   //     {
//   //       title: "Ampere/Current Rating",
//   //       options: getUniqueOptions(productsList, (item) => item.currentRating),
//   //     },
//   //     {
//   //       title: "Breaking Capacity Icu",
//   //       options: getUniqueOptions(productsList, (item) => item.breakingCapacity),
//   //     },
//   //     {
//   //       title: "No. Of Poles",
//   //       options: getUniqueOptions(productsList, (item) => item.noOfPoles),
//   //     },
//   //     {
//   //       title: "Protection Type",
//   //       options: getUniqueOptions(productsList, (item) => item.currentSettingType),
//   //     },
//   //   ];
//   // }, [isTrustedBrandsFlow, state, productsList]);

//   // const visibleFilterSections = isTrustedBrandsFlow
//   //   ? trustedBrandFilterSections
//   //   : defaultProductFilterSections;
//   const visibleFilterSections = [
//   {
//     title: "Ampere/Current Rating",
//     options: getUniqueOptions(apiProducts, (item) =>
//       item.selectors?.find((s) => s.includes("Ampere"))
//     ),
//   },
//   {
//     title: "No. Of Poles",
//     options: getUniqueOptions(apiProducts, (item) =>
//       item.selectors?.find((s) => s.includes("Poles"))
//     ),
//   },
//   {
//     title: "Breaking Capacity Icu",
//     options: getUniqueOptions(apiProducts, (item) =>
//       item.selectors?.find((s) => s.includes("Breaking"))
//     ),
//   },
// ];

//   // const heading = useMemo(() => {
//   //   if (isProductTypeListingFlow && incomingProductType) {
//   //     return `${incomingProductType.replace(/-/g, " ").toUpperCase()} Products`;
//   //   }

//   //   if (isProductTypeListingFlow) {
//   //     return "All Products";
//   //   }

//   //   if (isHeroBannerFlow && currentProduct?.title && incomingFilterType !== "brand") {
//   //     return `${currentProduct.title} Products`;
//   //   }

//   //   if (isHeroBannerFlow && currentProduct?.title && currentBrand?.name && incomingFilterType === "brand") {
//   //     return `${currentProduct.title} - ${currentBrand.name} Products`;
//   //   }

//   //   if (currentProduct?.title && currentBrand?.name) {
//   //     return `${currentProduct.title} - ${currentBrand.name} Products`;
//   //   }

//   //   if (currentProduct?.title) {
//   //     return `${currentProduct.title} Products`;
//   //   }

//   //   if (productSlug) {
//   //     return `${productSlug.replace(/-/g, " ").toUpperCase()} Products`;
//   //   }

//   //   return "Products";
//   // }, [
//   //   isProductTypeListingFlow,
//   //   incomingProductType,
//   //   isHeroBannerFlow,
//   //   // currentProduct,
//   //   // currentBrand,
//   //   incomingFilterType,
//   //   productSlug,
//   // ]);

//   const heading = useMemo(() => {
//   // Category based heading
//   if (categorySlug) {
//     return `${categorySlug.replace(/-/g, " ").toUpperCase()} Products`;
//   }

//   // Product slug fallback
//   if (productSlug) {
//     return `${productSlug.replace(/-/g, " ").toUpperCase()} Products`;
//   }

//   // Default
//   return "All Products";
// }, [categorySlug, productSlug]);

// //   const handleAddToCart = (item) => {
// //     const payload = {
// //       product: item,
// //       qty: 1,
// //        brandName: item.brandName || currentBrand?.name || "Brand",
// //        parentProduct: item.parentProduct || currentProduct?.title || "",
// //       brandName: item.brandName || "Brand",
// // parentProduct: item.parentProduct || "",
// //       categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
// //     };

// //     addCartItem(payload);
// //     navigate("/cart", {
// //       state: payload,
// //     });
// //   };


//   // const handleAddToEnquiry = (item) => {
//   //   const payload = {
//   //     product: item,
//   //     qty: 1,
//   //     // brandName: item.brandName || currentBrand?.name || "Brand",
//   //     // parentProduct: item.parentProduct || currentProduct?.title || "",
//   //     brandName: item.brandName || "Brand",
//   //     parentProduct: item.parentProduct || "",
//   //     categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
//   //   };

//   //   // addEnquiryItem(payload);
//   //   const handleAddToEnquiry = async (product) => {
//   //   const userId = localStorage.getItem("user_id");

//   //  if (!userId) {
//   //   alert("Login first");
//   //   return;
//   // }
// //   const handleAddToEnquiry = async (item) => {
// //   const userId = localStorage.getItem("user_id");

// //   if (!userId) {
// //     alert("Login first");
// //     return;
// //   }

// //   try {
// //     await fetch("http://127.0.0.1:8000/api/enquiry/", {
// //       method: "POST",
// //       headers: {
// //         "Content-Type": "application/json",
// //       },
// //       body: JSON.stringify({
// //         user_id: userId,
// //         product_id: item.id,
// //         title: item.title,
// //         code: item.code || "",
// //         brand: item.brandName || "",
// //         quantity: 1,
// //         price: item.price,
// //       }),
// //     });

// //     alert("Added to Enquiry ✅");
// //     navigate("/my-enquiries");

// //   } catch (error) {
// //     console.error(error);
// //   }
// // };
// const handleAddToEnquiry = async (item) => {
//   const userId = localStorage.getItem("user_id");

//   if (!userId) {
//     alert("Login first");
//     return;
//   }

//   try {
//     await fetch("http://127.0.0.1:8000/api/enquiry/", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         user_id: userId,
//         product_id: item.id,
//         title: item.title,
//         code: item.code || "",
//         brand: item.brandName || "",
//         quantity: 1,
//         price: Number(String(item.price).replace("₹", "")), // ✅ FIX
//       }),
//     });
//     window.dispatchEvent(new Event("ENQUIRY_UPDATED"));

//     alert("Added to Enquiry ✅");

//   } catch (error) {
//     console.error(error);
//   }
// };

// //   try {
// //     await fetch("http://127.0.0.1:8000/api/enquiry/", {
// //       method: "POST",
// //       headers: {
// //         "Content-Type": "application/json",
// //       },
// //       body: JSON.stringify({
// //         user_id: userId,
// //         product_id: product.id,
// //         title: product.title,
// //         code: product.code,
// //         brand: product.brand || "",
// //         quantity: 1,
// //         price: product.price,
// //       }),
// //     });

// //     alert("Added to Enquiry ✅");

// //   } catch (error) {
// //     console.error("Error:", error);
// //   }
// // };
// //     // navigate("/my-enquiries", {
// //     //   state: payload,
// //     // });
// //   };

// //   const handleAddToWishlist = (item) => {
// //     const payload = {
// //       product: item,
// //       // brandName: item.brandName || currentBrand?.name || "Brand",
// //       // parentProduct: item.parentProduct || currentProduct?.title || "",
// //       brandName: item.brandName || "Brand",
// // parentProduct: item.parentProduct || "",
// //       categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
// //       relatedSlug: slugify(item.title || ""),
// //     };

// //     addWishlistItem(payload);
// //     navigate("/wishlist");
// //   };
// const handleAddToWishlist = async (item) => {
//   const userId = localStorage.getItem("user_id");

//   if (!userId) {
//     alert("Login first");
//     return;
//   }

//   try {
//     await fetch("http://127.0.0.1:8000/api/wishlist/add/", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         user_id: userId,
//         product_id: item.id,
//         title: item.title,
//         code: item.code || "",
//         brand: item.brandName || "",
//         // price: item.price,
//         price: Number(String(item.price).replace("₹", "")),
//       }),
//     });

//     alert("Added to Wishlist ❤️");

//   } catch (error) {
//     console.error(error);
//   }
// };
//   console.log("apiProducts:", apiProducts);
// console.log("productsList:", productsList);

//   return (
//     <section className="min-h-screen bg-white px-4 py-8 md:px-8 lg:px-8">
//       <div className="mx-auto max-w-[1780px]">
//         <div className="grid grid-cols-12 gap-8">
//           <aside className="col-span-12 lg:col-span-3 xl:col-span-2">
//             <div className="sticky top-24 rounded-[14px] border border-[#e5e7eb] bg-white p-4">
//               <h2 className="text-[22px] font-bold text-[#111827]">Filters</h2>

//               <div className="mt-5 border-t border-[#e5e7eb]">
//                 {visibleFilterSections.map((section) => {
//                   const isOpen = openFilter === section.title;

//                   return (
//                     <div key={section.title} className="border-b border-[#e5e7eb]">
//                       <button
//                         type="button"
//                         onClick={() => setOpenFilter(isOpen ? "" : section.title)}
//                         className="flex w-full items-center justify-between py-4 text-left"
//                       >
//                         <span className="text-[15px] font-semibold text-[#1f2940]">
//                           {section.title}
//                         </span>

//                         {isOpen ? (
//                           <ChevronDown size={18} className="text-[#6b7280]" />
//                         ) : (
//                           <ChevronRight size={18} className="text-[#6b7280]" />
//                         )}
//                       </button>

//                       {isOpen && (
//                         <div className="pb-4">
//                           <div>
//                             {section.options.length > 0 ? (
//                               section.options.map((option) => (
//                                 <label
//                                   key={`${section.title}-${option.label}`}
//                                   className="flex cursor-pointer items-center justify-between gap-2 py-1.5"
//                                 >
//                                   <div className="flex min-w-0 items-center gap-2">
//                                     {/* <input
//                                       type="checkbox"
//                                       className="h-4 w-4 shrink-0 border-[#cfd8e3]"
//                                     /> */}
//                                     <input
//   type="checkbox"
//   className="h-4 w-4 shrink-0 border-[#cfd8e3]"
//   // onChange={() => {
//   //   setSelectedFilters((prev) => {
//   //     const current = prev[section.title] || [];

//   //     if (current.includes(option.label)) {
//   //       return {
//   //         ...prev,
//   //         [section.title]: current.filter((v) => v !== option.label),
//   //       };
//   //     } else {
//   //       return {
//   //         ...prev,
//   //         [section.title]: [...current, option.label],
//   //       };
//   //     }
//   //   });
//   // }}
// //   onChange={() => {
// //   const value = option.label.trim();

// //   console.log("Selected:", value);

// //   fetch(`http://127.0.0.1:8000/api/products/?ampere=${value}`)
// //     .then((res) => res.json())
// //     .then((data) => {
// //       console.log("Filtered:", data);

// //       const formatted = data.map((item) => ({
// //         id: item.id,
// //         title: item.name,
// //         code: item.code,
// //         category: item.category,
// //         categorySlug: item.category_slug,
// //         price: `₹${item.price}`,
// //         taxPrice: `₹${item.price}`,
// //         oldPrice: item.old_price ? `₹${item.old_price}` : "",
// //         off: item.discount,
        
// //         stockColor: "text-[#374151]",
// //         dispatch: "Fast delivery",
// //         dispatchColor: "text-[#334155]",
// //         selectors: [
// //           item.ampere ? `Ampere/Current Rating | ${item.ampere}` : null,
// //           item.poles ? `No. Of Poles | ${item.poles}` : null,
// //           item.breaking_capacity
// //             ? `Breaking Capacity Icu | ${item.breaking_capacity}`
// //             : null,
// //           item.setting_type
// //             ? `Current Setting Type | ${item.setting_type}`
// //             : null,
// //         ].filter(Boolean),
// //       }));

// //       setApiProducts(formatted);
// //     })
// //     .catch((err) => console.log(err));
// // }}
// onChange={() => {
//   const value = option.label.split("|")[1]?.trim(); // 🔥 FIX VALUE

//   setSelectedFilters((prev) => {
//     const current = prev[section.title] || [];

//     if (current.includes(value)) {
//       return {
//         ...prev,
//         [section.title]: current.filter((v) => v !== value),
//       };
//     } else {
//       return {
//         ...prev,
//         [section.title]: [...current, value],
//       };
//     }
//   });
// }}
// />
//                                     <span className="block max-w-[180px] overflow-hidden text-ellipsis whitespace-nowrap text-[12px] text-[#334155]">
//                                       {option.label}
//                                     </span>
//                                   </div>

//                                   <span className="shrink-0 text-[11px] font-medium text-[#94a3b8]">
//                                     {option.count}
//                                   </span>
//                                 </label>
//                               ))
//                             ) : (
//                               <div className="py-2 text-[12px] text-[#94a3b8]">
//                                 No options available
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </aside>

//           <div className="col-span-12 lg:col-span-9 xl:col-span-10">
//             <div>
//               <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
//                 <h1 className="text-[28px] font-bold leading-tight text-[#000] md:text-[34px]">
//                   {heading}
//                 </h1>
  

//                 <div className="flex items-start gap-3">
//                   <div className="min-w-[210px] rounded-[10px] border border-[#d7d7d7] bg-white px-4 py-3">
//                     <div className="text-[13px] text-[#777]">Sort By</div>
//                     <div className="mt-1 flex items-center justify-between">
//                       <span className="text-[18px] font-medium text-[#111]">
//                         Popularity
//                       </span>
//                       <ChevronDown size={20} className="text-[#444]" />
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     className="mt-4 text-[#888] transition hover:text-black"
//                     aria-label="Scroll to top"
//                     onClick={() =>
//                       window.scrollTo({ top: 0, behavior: "smooth" })
//                     }
//                   >
//                     <svg
//                       width="20"
//                       height="20"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2.2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                     >
//                       <path d="M12 19V5" />
//                       <path d="m5 12 7-7 7 7" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-8">
//                 {productsList.length > 0 ? (
//                   productsList.map((item) => (
//                     <ProductRow
//                       // key={item.id}
//                       key={`${item.id}-${item.product_id}`}
//                       item={item}
//                       categorySlug={item.categorySlug || categorySlug || "products"}
//                       // parentProduct={item.parentProduct || currentProduct?.title || ""}
//                       // brandName={item.brandName || currentBrand?.name || "Brand"}
//                       parentProduct={item.parentProduct || ""}
// brandName={item.brandName || "Brand"}
//                       onAddToCart={handleAddToCart}
//                       onAddToEnquiry={handleAddToEnquiry}
//                       onAddToWishlist={handleAddToWishlist}
//                     />
//                   ))
//                 ) : (
//                   <div className="rounded-[14px] border border-[#e5e7eb] bg-[#fafafa] px-6 py-10 text-center text-[15px] font-medium text-[#475569]">
//                     {isProductTypeListingFlow
//                       ? "No products matched this product type."
//                       : "No products matched this banner filter."}
//                   </div>
//                 )}
//               </div>
// {/* 
//               <Pagination /> */}
//               <Pagination setPage={setPage} total={total} currentPage={page} />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }




import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  PackageCheck,
  Truck,
  FileText,
} from "lucide-react";
import { useMemo, useState, useEffect } from "react";

import { addCartItem, slugify } from "../data/appCore";

// import {
//   categoryProducts,
//   defaultProductFilterSections,
// } from "../data/storeData";
// import {
//   addCartItem,
//   addEnquiryItem,
//   addWishlistItem,
//   getProductsForType,
//   slugify,
// } from "../data/appCore";

const unslugify = (value = "") =>
  value
    .replace(/-/g, " ")
    .replace(/\band\b/g, "&")
    .replace(/\b\w/g, (s) => s.toUpperCase());

function formatPrice(value) {
  if (!value) return "Price on request";
  const text = String(value).trim();
  if (text.toLowerCase().includes("price on request")) return "Price on request";
  return text.startsWith("₹") ? text : `₹${text}`;
}

function pickFirst(item, keys) {
  for (const key of keys) {
    const value = item?.[key];
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      return String(value).trim();
    }
  }
  return "";
}

function getUniqueOptions(items, getValue) {
  const counts = new Map();

  items.forEach((item) => {
    const value = getValue(item);
    if (!value) return;

    const key = String(value).trim();
    if (!key) return;

    counts.set(key, (counts.get(key) || 0) + 1);
  });

  return Array.from(counts.entries()).map(([label, count]) => ({
    label,
    count,
  }));
}

function getModelValue(item) {
  return pickFirst(item, [
    "referenceNo",
    "referenceNO",
    "code",
    "model",
    "modelName",
    "title",
  ]);
}

function getMotorRatingValue(item) {
  return pickFirst(item, [
    "motorRating",
    "motorrating",
    "motor_output",
    "motorOutput",
    "powerRating",
    "powerrating",
    "kw",
    "kW",
    "kwRating",
    "kWRating",
    "hp",
    "hpRating",
  ]);
}

function getPhaseValue(item) {
  return pickFirst(item, [
    "noOfPhase",
    "noofphase",
    "phase",
    "phases",
    "noOfPhases",
  ]);
}

function getInputVoltageValue(item) {
  return pickFirst(item, [
    "inputVoltage",
    "inputvoltage",
    "voltage",
    "ratedVoltage",
    "supplyVoltage",
  ]);
}

function getCurrentRatingValue(item) {
  return pickFirst(item, [
    "currentRating",
    "currentrating",
    "ampereRating",
    "ampererating",
    "ratedCurrent",
    "current",
  ]);
}

function getBreakingCapacityValue(item) {
  return pickFirst(item, [
    "breakingCapacity",
    "breakingcapacity",
    "breakingCapacityIcu",
    "icu",
  ]);
}

function getPolesValue(item) {
  return pickFirst(item, [
    "noOfPoles",
    "noofpoles",
    "pole",
    "poles",
  ]);
}

function getProtectionTypeValue(item) {
  return pickFirst(item, [
    "currentSettingType",
    "currentsettingtype",
    "protectionType",
    "protectiontype",
    "tripType",
    "trippingType",
  ]);
}

function findMatchingProduct(items, value) {
  if (!value) return null;

  const normalizedValue = slugify(value);

  return (
    items.find((item) => slugify(item?.title || "") === normalizedValue) || null
  );
}

function findMatchingBrand(product, value) {
  if (!product?.brands?.length || !value) return null;

  const aliases = {
    "schneider-electric": ["schneider"],
    lapp: ["lapp"],
  };

  const normalizedValue = slugify(value);
  const allowedValues = [normalizedValue, ...(aliases[normalizedValue] || [])];

  return (
    product.brands.find((brand) => allowedValues.includes(slugify(brand?.name || ""))) ||
    null
  );
}

function toListingProducts(product, brand) {
  const related = Array.isArray(brand?.relatedProducts) ? brand.relatedProducts : [];

  if (related.length) {
    return related.map((item, index) => ({
      id: `${slugify(item.title || "item")}-${index}`,
      title: item.title || product?.title || "Product",
      code: getModelValue(item) || "—",
      image: item.image || brand?.image || "",
      discount: item.discount || "",
      taxPrice: item.taxPrice || item.price || "Price on request",
      price: item.price || "Price on request",
      gst: item.gst || "As applicable",
      oldPrice: item.oldPrice || "",
      off: item.save || item.discount || "",
      stock: item.stock || "In Stock",
      stockColor:
        (item.stock || "").toLowerCase().includes("out")
          ? "text-[#111111]"
          : "text-[#374151]",
      dispatch:
        item.dispatch ||
        "Dispatch by Today From Yeshwanthpur Warehouse, Bangalore",
      dispatchColor:
        (item.stock || "").toLowerCase().includes("out")
          ? "text-[#0f766e]"
          : "text-[#334155]",
      selectors: [
        getMotorRatingValue(item)
          ? `Motor Rating | ${getMotorRatingValue(item)}`
          : null,
        getPhaseValue(item)
          ? `No. Of Phase | ${getPhaseValue(item)}`
          : null,
        getInputVoltageValue(item)
          ? `Input Voltage | ${getInputVoltageValue(item)}`
          : null,
        getCurrentRatingValue(item)
          ? `Ampere/Current Rating | ${getCurrentRatingValue(item)}`
          : null,
        getPolesValue(item)
          ? `No. Of Poles | ${getPolesValue(item)}`
          : null,
        getBreakingCapacityValue(item)
          ? `Breaking Capacity Icu | ${getBreakingCapacityValue(item)}`
          : null,
        getProtectionTypeValue(item)
          ? `Protection Type | ${getProtectionTypeValue(item)}`
          : null,
      ].filter(Boolean),
      referenceNo: getModelValue(item) || "—",
      gallery: item.gallery || item.images || [],
      images: item.images || item.gallery || [],
      currentRating: getCurrentRatingValue(item),
      noOfPoles: getPolesValue(item),
      breakingCapacity: getBreakingCapacityValue(item),
      currentSettingType: getProtectionTypeValue(item),
      motorRating: getMotorRatingValue(item),
      noOfPhase: getPhaseValue(item),
      inputVoltage: getInputVoltageValue(item),
      save: item.save || "",
      badge: item.badge || "",
      relatedProducts: related,
    }));
  }

  return [
    {
      id: slugify(product?.title || "product"),
      title: product?.title || "Product",
      code: brand?.name || "—",
      image: brand?.image || "",
      discount: product?.discount || "",
      taxPrice: "Price on request",
      price: "Price on request",
      gst: "As applicable",
      oldPrice: "",
      off: "",
      stock: "In Stock",
      stockColor: "text-[#374151]",
      dispatch: "Dispatch by Today From Yeshwanthpur Warehouse, Bangalore",
      dispatchColor: "text-[#334155]",
      selectors: [
        brand?.name ? `Brand | ${brand.name}` : null,
        product?.title ? `Product | ${product.title}` : null,
      ].filter(Boolean),
      referenceNo: brand?.name || "—",
      gallery: [],
      images: [],
      currentRating: "",
      noOfPoles: "",
      breakingCapacity: "",
      currentSettingType: "",
      motorRating: "",
      noOfPhase: "",
      inputVoltage: "",
      save: "",
      badge: "",
      relatedProducts: [],
    },
  ];
}

function buildProductTypeListing(entries = []) {
  return entries.flatMap(({ categoryName, product, brand }) =>
    toListingProducts(product, brand).map((item) => ({
      ...item,
      brandName: brand?.name || "Brand",
      parentProduct: product?.title || "",
      categorySlug: slugify(categoryName),
    }))
  );
}

function ProductRow({
  item,
  categorySlug,
  parentProduct,
  brandName,
  onAddToCart,
  onAddToEnquiry,
  onAddToWishlist,
}) {
  const navigate = useNavigate();

  // const handleRedirect = () => {
  //    navigate(`/slider-inner/${categorySlug}/${slugify(item.title)}`, {
   
  //     state: {
  //       product: item,
  //       parentProduct,
  //       brandName,
  //     },
  //   });
  // };
  const handleRedirect = () => {
  // navigate(`/product/${item.id}`);
  navigate(`/product/${item.id}`, {
  state: { product: item }
});
   };

  return (
    <div
      onClick={handleRedirect}
      className="grid cursor-pointer grid-cols-12 gap-8 border-b border-[#e5e7eb] py-8 transition hover:bg-[#fafcff]"
    >
      <div className="col-span-12 md:col-span-3">
        <div className="relative flex min-h-[250px] items-center justify-center rounded-[10px] bg-white">
          {/* {item.off && (
  <div className="absolute left-4 top-4 rounded-full bg-green-500 px-3 py-1 text-white text-xs font-bold">
    {item.off}
  </div>
)}
          {item.discount ? (
            <div className="absolute left-4 top-4 rounded-full bg-[#19c53a] px-4 py-2 text-[12px] font-semibold text-white">
              {item.discount}
            </div>
          ) : null} */}
          {item.off && (
  <div className="absolute left-4 top-4 rounded-full bg-green-500 px-3 py-1 text-white text-xs font-bold">
    {item.off}
  </div>
)}

          {/* <img
            src={item.image || ""}
            alt={item.title}
            className="max-h-[240px] w-auto object-contain transition duration-300 hover:scale-[1.02]"
          /> */}
          {/* <img
         src={item.image}
        alt={item.title}
        /> */}
       {/* <img
  src={
    item.image
      ? item.image
      : "http://127.0.0.1:8000/media/products/switch_accessories_icon.webp"
  }
  alt={item.title}
/> */}
{/* <img
  src={
    item.title?.toLowerCase().includes("mccb")
      ? "https://upload.wikimedia.org/wikipedia/commons/6/6b/Molded_Case_Circuit_Breaker.jpg"
      : item.title?.toLowerCase().includes("acb")
      ? "https://upload.wikimedia.org/wikipedia/commons/3/3a/Air_Circuit_Breaker.jpg"
      : item.title?.toLowerCase().includes("plc")
      ? "https://upload.wikimedia.org/wikipedia/commons/5/5f/PLC_Modules.jpg"
      : "https://via.placeholder.com/300"
  }
  alt={item.title}
/> */}
<img
  src={
    item.image
      ? item.image
      : "http://127.0.0.1:8000/media/products/product.jpg"
  }
  alt={item.title}
  className="max-h-[240px] w-auto object-contain"
/>


{/* <img
  src="https://via.placeholder.com/300"
  alt="product"
  style={{ width: "200px", height: "200px" }}
/> */}
{/* <img
  src="https://via.placeholder.com/300"
  alt="product"
  style={{
    width: "200px",
    height: "200px",
    display: "block",
    backgroundColor: "yellow"
  }}
/> */}
          <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-[#f45d4c] px-3 py-2 text-[11px] font-semibold text-white">
            <FileText size={12} />
            PDF
          </div>
        </div>
      </div>

      <div className="col-span-12 md:col-span-6">
        <h3 className="text-[17px] font-semibold leading-[1.3] text-[#111827]">
          {item.title}
        </h3>

        <p className="mt-1.5 text-[16px] font-semibold text-[#5b21b6]">
          | {item.code}
        </p>

        <div className="mt-4 text-[15px] font-semibold text-[#6b7280]">
          {formatPrice(item.taxPrice)} Incl. of Taxes
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="text-[28px] font-bold leading-none text-[#000]">
            {formatPrice(item.price)}
          </span>
          <span className="text-[16px] font-semibold text-[#1f2147]">
            Each + GST {item.gst}
          </span>
          {item.oldPrice ? <span className="text-[18px] text-[#9ca3af]">|</span> : null}
          {item.oldPrice ? (
            <span className="text-[16px] font-semibold text-[#8b8b8b] line-through">
              {formatPrice(item.oldPrice)}
            </span>
          ) : null}
          {item.off ? (
            <span className="text-[16px] font-semibold text-[#ff1f1f]">
              {item.off}
            </span>
          ) : null}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {item.selectors.map((option, index) => (
            <button
              key={index}
              type="button"
              onClick={(e) => e.stopPropagation()}
              className="flex h-[50px] items-center justify-between rounded-[8px] border border-[#d1d5db] bg-white px-4 text-left text-[13px] font-medium text-[#555] transition hover:border-[#b8c1cc]"
            >
              <span className="truncate">{option}</span>
              <ChevronDown size={17} className="text-[#666]" />
            </button>
          ))}
        </div>
      </div>

      <div className="col-span-12 md:col-span-3">
        <div className="rounded-[12px] bg-[#f5f5f5] p-5">
          <div
            className={`flex items-center gap-3 text-[16px] font-bold ${item.stockColor}`}
          >
            <PackageCheck size={22} />
            <span>{item.stock}</span>
          </div>

          <div
            className={`mt-5 flex items-start gap-3 text-[15px] leading-[1.25] ${item.dispatchColor}`}
          >
            <Truck size={20} className="mt-1 shrink-0 text-[#7c8798]" />
            <span>{item.dispatch}</span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(item);
              //  handleAddToCart(item);
            }}
            className="mt-6 h-[48px] w-full rounded-[10px] bg-[#111111] text-[16px] font-semibold text-white transition hover:bg-[#183d70]"
          >
            Add to Cart
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToEnquiry(item);
            }}
            className="mt-3 h-[48px] w-full rounded-[10px] border border-[#111111] bg-white text-[15px] font-semibold text-[#111111] transition hover:bg-[#fafafa]"
          >
            Add to Enquiry
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToWishlist(item);
            }}
            className="mt-3 h-[44px] w-full rounded-[10px] border border-[#d1d5db] bg-[#f8fafc] text-[14px] font-semibold text-[#374151] transition hover:bg-white"
          >
            Save to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
}

// function Pagination() {
//   return (
//     <div className="pt-12">
//       <div className="text-center text-[18px] font-medium text-[#666]">
//         Showing 1-10 of 2988 Products
//       </div>

//       <div className="mx-auto mt-6 flex w-full max-w-[570px] items-center justify-center border border-[#e5e7eb] bg-white">
//         <button
//           type="button"
//           className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
//         >
//           <ChevronLeft size={24} />
//         </button>

//         <button
//           type="button"
//           className="flex h-[46px] w-[58px] items-center justify-center bg-[#111111] text-[18px] font-semibold text-white"
//         >
//           1
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           2
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           3
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           4
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium text-[#374151] transition hover:bg-[#f8f8f8]"
//         >
//           5
//         </button>

//         <button
//           type="button"
//           className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
//         >
//           <ChevronRight size={24} />
//         </button>
//       </div>
//     </div>
//   );
// }
// function Pagination({ setPage }) {
function Pagination({ setPage, total, currentPage }) {

  // 🔥 ADD THESE 2 LINES (VERY IMPORTANT)
  const start = (currentPage - 1) * 10 + 1;
  const end = Math.min(currentPage * 10, total);
    // ✅ STEP 1: ADD HERE
  const totalPages = Math.max(1, Math.ceil((total || 0) / 10));

  return (
    <div className="pt-12">
      <div className="text-center text-[18px] font-medium text-[#666]">
        Showing {start}-{end} of {total} Products
      </div>

      <div className="mx-auto mt-6 flex w-full max-w-[570px] items-center justify-center border border-[#e5e7eb] bg-white">

        

       {/* LEFT ARROW */}
<button
  type="button"
  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
  className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
>
  <ChevronLeft size={24} />
</button>

{/* PAGE BUTTONS */}
{/* <button
  onClick={() => setPage(1)}
  className={`flex h-[46px] w-[58px] items-center justify-center text-[18px] font-semibold ${
    currentPage === 1
      ? "bg-[#111111] text-white"
      : "text-[#374151] hover:bg-[#f8f8f8]"
  }`}
>
  1
</button>

<button
  onClick={() => setPage(2)}
  className={`flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium ${
    currentPage === 2
      ? "bg-[#111111] text-white"
      : "text-[#374151] hover:bg-[#f8f8f8]"
  }`}
>
  2
</button>

<button
  onClick={() => setPage(3)}
  className={`flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium ${
    currentPage === 3
      ? "bg-[#111111] text-white"
      : "text-[#374151] hover:bg-[#f8f8f8]"
  }`}
>
  3
</button>

<button
  onClick={() => setPage(4)}
  className={`flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium ${
    currentPage === 4
      ? "bg-[#111111] text-white"
      : "text-[#374151] hover:bg-[#f8f8f8]"
  }`}
>
  4
</button>

<button
  onClick={() => setPage(5)}
  className={`flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium ${
    currentPage === 5
      ? "bg-[#111111] text-white"
      : "text-[#374151] hover:bg-[#f8f8f8]"
  }`}
>
  5
</button> */}
{/* const totalPages = Math.max(1, Math.ceil((total || 0) / 10)); */}
{/* const totalPages = 1; */}

{[...Array(totalPages)].map((_, i) => {
{/* {[...Array(Math.ceil(total / 10))].map((_, i) => { */}
  const pageNum = i + 1;

  return (
    <button
      key={pageNum}
      onClick={() => setPage(pageNum)}
      className={`flex h-[62px] w-[80px] items-center justify-center text-[18px] font-medium ${
        currentPage === pageNum
          ? "bg-[#111111] text-white"
          : "text-[#374151] hover:bg-[#f8f8f8]"
      }`}
    >
      {pageNum}
    </button>
  );
})}

{/* RIGHT ARROW */}
<button
  type="button"
  onClick={() =>
    setPage((prev) =>
      // prev < Math.ceil(total / 10) ? prev + 1 : prev
     prev < totalPages ? prev + 1 : prev
    )
  }
  className="flex h-[62px] w-[92px] items-center justify-center text-[#6b7280] transition hover:bg-[#f8f8f8]"
>
  <ChevronRight size={24} />
</button>
        
      </div>
    </div>
  );
}
export default function ProductListingPage() {

  // ✅ ADD THIS EXACTLY HERE
  // const handleAddToCart = async (item) => {
  //   const userId = localStorage.getItem("user_id");

  //   if (!userId) {
  //     alert("Please login first");
  //     return;
  //   }

  //   await fetch("http://127.0.0.1:8000/api/cart/", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //     body: JSON.stringify({
  //       user_id: Number(userId),
  //       product_id: item.id,
  //       title: item.title,
  //       price: item.price,
  //       quantity: 1
  //     }),
  //   });

  //   alert("Added to cart ✅");
  // };
  const handleAddToCart = async (item) => {
  const userId = localStorage.getItem("user_id");

  if (!userId) {
    alert("Please login first");
    return;
  }

  await fetch("http://127.0.0.1:8000/api/cart/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_id: Number(userId),
      product_id: item.id,
      title: item.title,
      // price: item.price,
      price: Number(item.price.replace("₹", "")),
      quantity: 1,
    }),
  });

  alert("Added to cart ✅");
};

    // ✅ 1. NAVIGATION (add here)
  const navigate = useNavigate();

     // ✅ 2. SEARCH (must be BEFORE useEffect)
  const [searchParams] = useSearchParams();
  const searchText = searchParams.get("search") || "";

    // ✅ 3. STATES
  const [apiProducts, setApiProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
  
  // fetch(`http://127.0.0.1:8000/api/products/?page=${page}`)
  fetch(`http://127.0.0.1:8000/api/products/?page=${page}&search=${searchText}`)
    .then((res) => res.json())
    .then((data) => {
      console.log("API DATA:", data);
        // setTotal(data.total);   // ✅ ADD HERE
        // setTotal(data.results.length);
        setTotal(data.count); 
    //  const formatted = data.map((item) => ({
  const formatted = data.results.map((item) => ({
  id: item.id,
  title: item.name,
  code: item.code,

  category: item.category,
  // categorySlug: item.category_slug,
  // categorySlug: item.category?.toLowerCase(),
  // categorySlug: slugify(item.category || ""),
  // categorySlug: (item.category || "").trim().toLowerCase(),
  categorySlug: (item.category || "").toLowerCase().trim(),
  price: `₹${item.price}`,
  taxPrice: `₹${item.price}`,
  oldPrice: item.old_price ? `₹${item.old_price}` : "",
  off: item.discount,

  

image: item.image
  ? "http://127.0.0.1:8000" + item.image
  : "http://127.0.0.1:8000/media/products/product.jpg",

  stock: "In Stock",
  stockColor: "text-[#374151]",
  dispatch: "Fast delivery",
  dispatchColor: "text-[#334155]",

  selectors: [
    item.ampere ? `Ampere/Current Rating | ${item.ampere}` : null,
    item.poles ? `No. Of Poles | ${item.poles}` : null,
    item.breaking_capacity ? `Breaking Capacity Icu | ${item.breaking_capacity}` : null,
    item.setting_type ? `Current Setting Type | ${item.setting_type}` : null,
  ].filter(Boolean),
}));
      setApiProducts(formatted);
    })
    .catch((err) => console.log(err));
// }, []);
// }, [page]);
}, [page, searchText]);
  
  const { categorySlug, productSlug } = useParams();
  const { state } = useLocation();
  // const [searchParams] = useSearchParams();
  // const searchText = searchParams.get("search") || "";
  const [openFilter, setOpenFilter] = useState("Brand");
  const [selectedFilters, setSelectedFilters] = useState({});
  // const [searchText, setSearchText] = useState("");

  const bannerSource = state?.source || searchParams.get("source") || "";
  const incomingFilterType = state?.filterType || searchParams.get("filterType") || "";
  const incomingFilterValue = state?.filterValue || searchParams.get("filterValue") || "";
  const incomingProductTitle = state?.productTitle || searchParams.get("productTitle") || "";
  const incomingProductType = state?.productType || searchParams.get("category") || "";
  const incomingSelectedCategory =
    state?.selectedCategory || searchParams.get("selectedCategory") || "";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [categorySlug, productSlug, incomingProductType]);

  const isTrustedBrandsFlow = bannerSource === "trusted-brands";
  const isHeroBannerFlow = bannerSource === "heroBanner";
  const isProductTypeListingFlow = !categorySlug && !productSlug;

  // const productTypeEntries = useMemo(() => {
  //   if (!isProductTypeListingFlow) return [];
  //   return getProductsForType(incomingProductType);
  // }, [isProductTypeListingFlow, incomingProductType]);

  // const productTypeProductsList = useMemo(() => {
  //   if (!isProductTypeListingFlow) return [];
  //   return buildProductTypeListing(productTypeEntries);
  // }, [isProductTypeListingFlow, productTypeEntries]);

  // const normalizedCategory = useMemo(() => {
  //   if (incomingSelectedCategory) return incomingSelectedCategory;
  //   if (state?.selectedCategory) return state.selectedCategory;

  //   const match = Object.keys(categoryProducts).find(
  //     (key) => slugify(key) === categorySlug
  //   );

  //   return match || unslugify(categorySlug || "");
  // }, [incomingSelectedCategory, state, categorySlug]);

  // const currentCategoryProducts = useMemo(() => {
  //   return categoryProducts[normalizedCategory] || [];
  // }, [normalizedCategory]);

  // const fallbackProductMatch = useMemo(() => {
  //   const searchableValue = incomingProductTitle || productSlug;

  //   if (!searchableValue) return null;

  //   return (
  //     Object.values(categoryProducts)
  //       .flat()
  //       .find((item) => slugify(item?.title || "") === slugify(searchableValue)) ||
  //     null
  //   );
  // }, [incomingProductTitle, productSlug]);

  // const currentProduct = useMemo(() => {
  //   if (state?.product) return state.product;

  //   return (
  //     findMatchingProduct(currentCategoryProducts, incomingProductTitle) ||
  //     findMatchingProduct(currentCategoryProducts, productSlug) ||
  //     fallbackProductMatch
  //   );
  // }, [state, currentCategoryProducts, incomingProductTitle, productSlug, fallbackProductMatch]);

  // const currentBrand = useMemo(() => {
  //   if (state?.brand) return state.brand;

  //   if (isHeroBannerFlow && incomingFilterType === "brand") {
  //     return (
  //       findMatchingBrand(currentProduct, incomingFilterValue) ||
  //       currentProduct?.brands?.[0] ||
  //       null
  //     );
  //   }

    // return currentProduct?.brands?.[0] || null;
  // }, [state, currentProduct, isHeroBannerFlow, incomingFilterType, incomingFilterValue]);
 

  // const productsList = useMemo(() => {
  //   if (isProductTypeListingFlow) {
  //     return productTypeProductsList;
  //   }

  //   if (isTrustedBrandsFlow && state?.product && state?.brand) {
  //     return toListingProducts(state.product, state.brand);
  //   }

  //   return toListingProducts(currentProduct, currentBrand);
  // }, [
  //   isProductTypeListingFlow,
  //   productTypeProductsList,
  //   isTrustedBrandsFlow,
  //   state,
  //   currentProduct,
  //   currentBrand,
  // ]);
  // const productsList = apiProducts;

  // const productsList = useMemo(() => {
  // if (Object.keys(selectedFilters).length === 0) return apiProducts;

  // return apiProducts.filter((item) => {
  //   return Object.entries(selectedFilters).every(([key, values]) => {
  //     if (!values.length) return true;

  //     if (key === "Ampere/Current Rating") {
  //       return values.some((v) =>
  //         item.selectors?.some((s) => s.includes(v))
  //       );
  //     }

  //     if (key === "No. Of Poles") {
  //       return values.some((v) =>
  //         item.selectors?.some((s) => s.includes(v))
  //       );
  //     }

  //     if (key === "Breaking Capacity Icu") {
  //       return values.some((v) =>
  //         item.selectors?.some((s) => s.includes(v))
  //       );
  //     }

  //     return true;
  //   });
  // });
//   const productsList = useMemo(() => {
//   return apiProducts;
// }, [apiProducts]);

// const productsList = apiProducts;
const productsList = useMemo(() => {
  let filtered = apiProducts;

  // 🔥 CATEGORY FILTER (MOST IMPORTANT)
  if (categorySlug) {
    filtered = filtered.filter(
      (item) =>
        item.categorySlug?.toLowerCase() === categorySlug?.toLowerCase()
    );
  }

  // 🔍 SEARCH FILTER
  if (searchText.trim() !== "") {
    filtered = filtered.filter((item) =>
      item.title?.toLowerCase().includes(searchText.toLowerCase()) ||
      item.code?.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  // 🎯 CHECKBOX FILTERS
  if (Object.keys(selectedFilters).length === 0) {
    return filtered;
  }

  return filtered.filter((item) => {
    return Object.entries(selectedFilters).every(([key, values]) => {
      if (!values.length) return true;

      return values.some((v) =>
        item.selectors?.some((s) =>
          s.toLowerCase().includes(v.toLowerCase())
        )
      );
    });
  });

}, [apiProducts, selectedFilters, categorySlug, searchText]);
// const productsList = useMemo(() => {
//   let filtered = apiProducts;
// // 🔥 SEARCH LOGIC
// if (searchText.trim() !== "") {
//   filtered = filtered.filter((item) =>
//     item.title?.toLowerCase().includes(searchText.toLowerCase()) ||
//     item.code?.toLowerCase().includes(searchText.toLowerCase()) ||
//     item.selectors?.some((s) =>
//       s.toLowerCase().includes(searchText.toLowerCase())
//     )
//   );
// }

//   console.log("categorySlug:", categorySlug);
//   console.log("apiProducts:", apiProducts);
//   // ✅ Checkbox filters
//   if (Object.keys(selectedFilters).length === 0) {
//     return filtered;
//   }
//   console.log("Selected Filters:", selectedFilters);
  
//  return filtered.filter((item) => {
//   return Object.entries(selectedFilters).every(([key, values]) => {
//     if (!values.length) return true;

//     return values.some((v) => {
//       return item.selectors?.some((s) => {
//         const cleanSelector = s.split("|")[1]?.trim().toLowerCase();
//         return cleanSelector?.includes(v.toLowerCase().trim());
//       });
//     });
//   });
// });
// }, [apiProducts, selectedFilters, categorySlug,searchText]);
// const productsList = useMemo(() => {
//   let baseProducts = apiProducts;

//   // ✅ Category filter (FIXED)
//   if (categorySlug) {
//     baseProducts = baseProducts.filter(
//       (item) =>
//         item.categorySlug?.toLowerCase() === categorySlug?.toLowerCase()
//     );
//   }

//   // ✅ Filters (simple + safe)
//   if (Object.keys(selectedFilters).length === 0) {
//     return baseProducts;
//   }

//   return baseProducts.filter((item) => {
//     return Object.entries(selectedFilters).every(([key, values]) => {
//       if (!values.length) return true;

//       return values.some((v) =>
//         item.selectors?.some((s) =>
//           s.toLowerCase().includes(v.toLowerCase())
//         )
//       );
//     });
//   });
// }, [apiProducts, selectedFilters, categorySlug]);
//   const productsList = useMemo(() => {
//   let baseProducts = [];

 
//   if (isProductTypeListingFlow) {
//   baseProducts = apiProducts;
// }else if (isTrustedBrandsFlow && state?.product && state?.brand) {
//     baseProducts = toListingProducts(state.product, state.brand);
//   } else {
 
//   baseProducts = apiProducts.filter((item) => {
//   if (!categorySlug) return true;

 
//   return item.categorySlug?.toLowerCase() === categorySlug?.toLowerCase();
// });
// }

//   // 🔥 APPLY FILTERS
//   if (Object.keys(selectedFilters).length === 0) return baseProducts;

//   return baseProducts.filter((item) => {
//     return Object.entries(selectedFilters).every(([key, values]) => {
//       if (!values.length) return true;

//       if (key === "Ampere/Current Rating") {
//         return values.some((v) =>
//           item.selectors?.some((s) => s.includes(v))
//         );
//       }

//       if (key === "No. Of Poles") {
//         return values.some((v) =>
//           item.selectors?.some((s) => s.includes(v))
//         );
//       }

//       if (key === "Breaking Capacity Icu") {
//         return values.some((v) =>
//           item.selectors?.some((s) => s.includes(v))
//         );
//       }

//       return true;
//     });
//   });
// }, [
//   apiProducts,
//   selectedFilters,
//   isProductTypeListingFlow,
 
//   isTrustedBrandsFlow,
//   state,
// ]);
// }, [apiProducts, selectedFilters]);

  // const trustedBrandFilterSections = useMemo(() => {
  //   if (!isTrustedBrandsFlow || !state?.brand) return defaultProductFilterSections;

  //   return [
  //     {
  //       title: "Brand",
  //       options: [
  //         {
  //           label: state.brand.name,
  //           count: productsList.length,
  //         },
  //       ],
  //     },
  //     {
  //       title: "Model",
  //       options: getUniqueOptions(productsList, (item) => item.code || item.title),
  //     },
  //     {
  //       title: "Motor Rating",
  //       options: getUniqueOptions(productsList, (item) => item.motorRating),
  //     },
  //     {
  //       title: "No. Of Phase",
  //       options: getUniqueOptions(productsList, (item) => item.noOfPhase),
  //     },
  //     {
  //       title: "Input Voltage",
  //       options: getUniqueOptions(productsList, (item) => item.inputVoltage),
  //     },
  //     {
  //       title: "Ampere/Current Rating",
  //       options: getUniqueOptions(productsList, (item) => item.currentRating),
  //     },
  //     {
  //       title: "Breaking Capacity Icu",
  //       options: getUniqueOptions(productsList, (item) => item.breakingCapacity),
  //     },
  //     {
  //       title: "No. Of Poles",
  //       options: getUniqueOptions(productsList, (item) => item.noOfPoles),
  //     },
  //     {
  //       title: "Protection Type",
  //       options: getUniqueOptions(productsList, (item) => item.currentSettingType),
  //     },
  //   ];
  // }, [isTrustedBrandsFlow, state, productsList]);

  // const visibleFilterSections = isTrustedBrandsFlow
  //   ? trustedBrandFilterSections
  //   : defaultProductFilterSections;
  const visibleFilterSections = [
  {
    title: "Ampere/Current Rating",
    options: getUniqueOptions(apiProducts, (item) =>
      item.selectors?.find((s) => s.includes("Ampere"))
    ),
  },
  {
    title: "No. Of Poles",
    options: getUniqueOptions(apiProducts, (item) =>
      item.selectors?.find((s) => s.includes("Poles"))
    ),
  },
  {
    title: "Breaking Capacity Icu",
    options: getUniqueOptions(apiProducts, (item) =>
      item.selectors?.find((s) => s.includes("Breaking"))
    ),
  },
];

  // const heading = useMemo(() => {
  //   if (isProductTypeListingFlow && incomingProductType) {
  //     return `${incomingProductType.replace(/-/g, " ").toUpperCase()} Products`;
  //   }

  //   if (isProductTypeListingFlow) {
  //     return "All Products";
  //   }

  //   if (isHeroBannerFlow && currentProduct?.title && incomingFilterType !== "brand") {
  //     return `${currentProduct.title} Products`;
  //   }

  //   if (isHeroBannerFlow && currentProduct?.title && currentBrand?.name && incomingFilterType === "brand") {
  //     return `${currentProduct.title} - ${currentBrand.name} Products`;
  //   }

  //   if (currentProduct?.title && currentBrand?.name) {
  //     return `${currentProduct.title} - ${currentBrand.name} Products`;
  //   }

  //   if (currentProduct?.title) {
  //     return `${currentProduct.title} Products`;
  //   }

  //   if (productSlug) {
  //     return `${productSlug.replace(/-/g, " ").toUpperCase()} Products`;
  //   }

  //   return "Products";
  // }, [
  //   isProductTypeListingFlow,
  //   incomingProductType,
  //   isHeroBannerFlow,
  //   // currentProduct,
  //   // currentBrand,
  //   incomingFilterType,
  //   productSlug,
  // ]);

  const heading = useMemo(() => {
  // Category based heading
  if (categorySlug) {
    return `${categorySlug.replace(/-/g, " ").toUpperCase()} Products`;
  }

  // Product slug fallback
  if (productSlug) {
    return `${productSlug.replace(/-/g, " ").toUpperCase()} Products`;
  }

  // Default
  return "All Products";
}, [categorySlug, productSlug]);

//   const handleAddToCart = (item) => {
//     const payload = {
//       product: item,
//       qty: 1,
//        brandName: item.brandName || currentBrand?.name || "Brand",
//        parentProduct: item.parentProduct || currentProduct?.title || "",
//       brandName: item.brandName || "Brand",
// parentProduct: item.parentProduct || "",
//       categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
//     };

//     addCartItem(payload);
//     navigate("/cart", {
//       state: payload,
//     });
//   };


  // const handleAddToEnquiry = (item) => {
  //   const payload = {
  //     product: item,
  //     qty: 1,
  //     // brandName: item.brandName || currentBrand?.name || "Brand",
  //     // parentProduct: item.parentProduct || currentProduct?.title || "",
  //     brandName: item.brandName || "Brand",
  //     parentProduct: item.parentProduct || "",
  //     categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
  //   };

  //   // addEnquiryItem(payload);
  //   const handleAddToEnquiry = async (product) => {
  //   const userId = localStorage.getItem("user_id");

  //  if (!userId) {
  //   alert("Login first");
  //   return;
  // }
//   const handleAddToEnquiry = async (item) => {
//   const userId = localStorage.getItem("user_id");

//   if (!userId) {
//     alert("Login first");
//     return;
//   }

//   try {
//     await fetch("http://127.0.0.1:8000/api/enquiry/", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         user_id: userId,
//         product_id: item.id,
//         title: item.title,
//         code: item.code || "",
//         brand: item.brandName || "",
//         quantity: 1,
//         price: item.price,
//       }),
//     });

//     alert("Added to Enquiry ✅");
//     navigate("/my-enquiries");

//   } catch (error) {
//     console.error(error);
//   }
// };
const handleAddToEnquiry = async (item) => {
  const userId = localStorage.getItem("user_id");

  if (!userId) {
    alert("Login first");
    return;
  }

  try {
    await fetch("http://127.0.0.1:8000/api/enquiry/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: userId,
        product_id: item.id,
        title: item.title,
        code: item.code || "",
        brand: item.brandName || "",
        quantity: 1,
        price: Number(String(item.price).replace("₹", "")), // ✅ FIX
      }),
    });
    window.dispatchEvent(new Event("ENQUIRY_UPDATED"));

    alert("Added to Enquiry ✅");

  } catch (error) {
    console.error(error);
  }
};

//   try {
//     await fetch("http://127.0.0.1:8000/api/enquiry/", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         user_id: userId,
//         product_id: product.id,
//         title: product.title,
//         code: product.code,
//         brand: product.brand || "",
//         quantity: 1,
//         price: product.price,
//       }),
//     });

//     alert("Added to Enquiry ✅");

//   } catch (error) {
//     console.error("Error:", error);
//   }
// };
//     // navigate("/my-enquiries", {
//     //   state: payload,
//     // });
//   };

//   const handleAddToWishlist = (item) => {
//     const payload = {
//       product: item,
//       // brandName: item.brandName || currentBrand?.name || "Brand",
//       // parentProduct: item.parentProduct || currentProduct?.title || "",
//       brandName: item.brandName || "Brand",
// parentProduct: item.parentProduct || "",
//       categorySlug: item.categorySlug || categorySlug || slugify(incomingSelectedCategory || ""),
//       relatedSlug: slugify(item.title || ""),
//     };

//     addWishlistItem(payload);
//     navigate("/wishlist");
//   };
const handleAddToWishlist = async (item) => {
  const userId = localStorage.getItem("user_id");

  if (!userId) {
    alert("Login first");
    return;
  }

  try {
    await fetch("http://127.0.0.1:8000/api/wishlist/add/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: userId,
        product_id: item.id,
        title: item.title,
        code: item.code || "",
        brand: item.brandName || "",
        // price: item.price,
        price: Number(String(item.price).replace("₹", "")),
      }),
    });

    alert("Added to Wishlist ❤️");

  } catch (error) {
    console.error(error);
  }
};
  console.log("apiProducts:", apiProducts);
console.log("productsList:", productsList);

  return (
    <section className="min-h-screen bg-white px-4 py-8 md:px-8 lg:px-8">
      <div className="mx-auto max-w-[1780px]">
        <div className="grid grid-cols-12 gap-8">
          <aside className="col-span-12 lg:col-span-3 xl:col-span-2">
            <div className="sticky top-24 rounded-[14px] border border-[#e5e7eb] bg-white p-4">
              <h2 className="text-[22px] font-bold text-[#111827]">Filters</h2>

              <div className="mt-5 border-t border-[#e5e7eb]">
                {visibleFilterSections.map((section) => {
                  const isOpen = openFilter === section.title;

                  return (
                    <div key={section.title} className="border-b border-[#e5e7eb]">
                      <button
                        type="button"
                        onClick={() => setOpenFilter(isOpen ? "" : section.title)}
                        className="flex w-full items-center justify-between py-4 text-left"
                      >
                        <span className="text-[15px] font-semibold text-[#1f2940]">
                          {section.title}
                        </span>

                        {isOpen ? (
                          <ChevronDown size={18} className="text-[#6b7280]" />
                        ) : (
                          <ChevronRight size={18} className="text-[#6b7280]" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="pb-4">
                          <div>
                            {section.options.length > 0 ? (
                              section.options.map((option) => (
                                <label
                                  key={`${section.title}-${option.label}`}
                                  className="flex cursor-pointer items-center justify-between gap-2 py-1.5"
                                >
                                  <div className="flex min-w-0 items-center gap-2">
                                    {/* <input
                                      type="checkbox"
                                      className="h-4 w-4 shrink-0 border-[#cfd8e3]"
                                    /> */}
                                    <input
  type="checkbox"
  className="h-4 w-4 shrink-0 border-[#cfd8e3]"
  // onChange={() => {
  //   setSelectedFilters((prev) => {
  //     const current = prev[section.title] || [];

  //     if (current.includes(option.label)) {
  //       return {
  //         ...prev,
  //         [section.title]: current.filter((v) => v !== option.label),
  //       };
  //     } else {
  //       return {
  //         ...prev,
  //         [section.title]: [...current, option.label],
  //       };
  //     }
  //   });
  // }}
//   onChange={() => {
//   const value = option.label.trim();

//   console.log("Selected:", value);

//   fetch(`http://127.0.0.1:8000/api/products/?ampere=${value}`)
//     .then((res) => res.json())
//     .then((data) => {
//       console.log("Filtered:", data);

//       const formatted = data.map((item) => ({
//         id: item.id,
//         title: item.name,
//         code: item.code,
//         category: item.category,
//         categorySlug: item.category_slug,
//         price: `₹${item.price}`,
//         taxPrice: `₹${item.price}`,
//         oldPrice: item.old_price ? `₹${item.old_price}` : "",
//         off: item.discount,
        
//         stockColor: "text-[#374151]",
//         dispatch: "Fast delivery",
//         dispatchColor: "text-[#334155]",
//         selectors: [
//           item.ampere ? `Ampere/Current Rating | ${item.ampere}` : null,
//           item.poles ? `No. Of Poles | ${item.poles}` : null,
//           item.breaking_capacity
//             ? `Breaking Capacity Icu | ${item.breaking_capacity}`
//             : null,
//           item.setting_type
//             ? `Current Setting Type | ${item.setting_type}`
//             : null,
//         ].filter(Boolean),
//       }));

//       setApiProducts(formatted);
//     })
//     .catch((err) => console.log(err));
// }}
onChange={() => {
  const value = option.label.split("|")[1]?.trim(); // 🔥 FIX VALUE

  setSelectedFilters((prev) => {
    const current = prev[section.title] || [];

    if (current.includes(value)) {
      return {
        ...prev,
        [section.title]: current.filter((v) => v !== value),
      };
    } else {
      return {
        ...prev,
        [section.title]: [...current, value],
      };
    }
  });
}}
/>
                                    <span className="block max-w-[180px] overflow-hidden text-ellipsis whitespace-nowrap text-[12px] text-[#334155]">
                                      {option.label}
                                    </span>
                                  </div>

                                  <span className="shrink-0 text-[11px] font-medium text-[#94a3b8]">
                                    {option.count}
                                  </span>
                                </label>
                              ))
                            ) : (
                              <div className="py-2 text-[12px] text-[#94a3b8]">
                                No options available
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="col-span-12 lg:col-span-9 xl:col-span-10">
            <div>
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <h1 className="text-[28px] font-bold leading-tight text-[#000] md:text-[34px]">
                  {heading}
                </h1>
  

                <div className="flex items-start gap-3">
                  <div className="min-w-[210px] rounded-[10px] border border-[#d7d7d7] bg-white px-4 py-3">
                    <div className="text-[13px] text-[#777]">Sort By</div>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-[18px] font-medium text-[#111]">
                        Popularity
                      </span>
                      <ChevronDown size={20} className="text-[#444]" />
                    </div>
                  </div>

                  <button
                    type="button"
                    className="mt-4 text-[#888] transition hover:text-black"
                    aria-label="Scroll to top"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 19V5" />
                      <path d="m5 12 7-7 7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="mt-8">
                {productsList.length > 0 ? (
                  productsList.map((item) => (
                    <ProductRow
                      // key={item.id}
                      key={`${item.id}-${item.product_id}`}
                      item={item}
                      categorySlug={item.categorySlug || categorySlug || "products"}
                      // parentProduct={item.parentProduct || currentProduct?.title || ""}
                      // brandName={item.brandName || currentBrand?.name || "Brand"}
                      parentProduct={item.parentProduct || ""}
brandName={item.brandName || "Brand"}
                      onAddToCart={handleAddToCart}
                      onAddToEnquiry={handleAddToEnquiry}
                      onAddToWishlist={handleAddToWishlist}
                    />
                  ))
                ) : (
                  <div className="rounded-[14px] border border-[#e5e7eb] bg-[#fafafa] px-6 py-10 text-center text-[15px] font-medium text-[#475569]">
                    {isProductTypeListingFlow
                      ? "No products matched this product type."
                      : "No products matched this banner filter."}
                  </div>
                )}
              </div>
{/* 
              <Pagination /> */}
              <Pagination setPage={setPage} total={total} currentPage={page} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
