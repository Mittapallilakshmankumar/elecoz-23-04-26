// import { useLocation } from "react-router-dom";
// import { useEffect, useState } from "react";

// import { Search, AlertTriangle, ChevronDown } from "lucide-react";

// export default function MyOrdersPage() {
//   const location = useLocation();
//   const [orders, setOrders] = useState([]);

// useEffect(() => {
//   const userId = localStorage.getItem("user_id");

//   if (!userId) return;

//   fetch(`http://127.0.0.1:8000/api/orders/?user_id=${userId}`)
//     .then(res => res.json())
//     .then(data => {
//       console.log("ORDERS:", data);
//       setOrders(data);
//     });
// }, []);
//   const isTrack = location.pathname === "/track-orders";
//   const pageTitle = isTrack ? "Track Orders" : "My Orders";
//   const pageDescription = isTrack
//     ? "Review your order status and shipment progress"
//     : "View, track, and reorder your previous purchases";

//   return (
//     <section className="min-h-screen bg-[#f3f4f6] px-4 py-8 sm:px-6 lg:px-8">
//         <div className="mx-auto max-w-[1440px]">
//           <div>
//             <h1 className="text-[34px] font-bold tracking-tight text-black">
//               {pageTitle}
//             </h1>
//             <p className="mt-2 text-[18px] font-medium text-slate-600">
//               {pageDescription}
//             </p>
//           </div>

//           <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1.1fr_1.1fr_1fr_auto]">
//               <div>
//                 <label className="mb-3 block text-[16px] font-semibold text-slate-800">
//                   Status
//                 </label>
//                 <div className="relative">
//                   <select className="h-[60px] w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 pr-12 text-[15px] text-slate-700 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]">
//                     <option>All</option>
//                     <option>Pending</option>
//                     <option>Processing</option>
//                     <option>Delivered</option>
//                     <option>Cancelled</option>
//                   </select>

//                   <ChevronDown
//                     size={20}
//                     className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-3 block text-[16px] font-semibold text-slate-800">
//                   From Date
//                 </label>
//                 <input
//                   type="date"
//                   className="h-[60px] w-full rounded-xl border border-slate-300 bg-white px-4 text-[15px] text-slate-700 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-3 block text-[16px] font-semibold text-slate-800">
//                   To Date
//                 </label>
//                 <input
//                   type="date"
//                   className="h-[60px] w-full rounded-xl border border-slate-300 bg-white px-4 text-[15px] text-slate-700 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-3 block text-[16px] font-semibold text-slate-800">
//                   Search
//                 </label>
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Search by Order # / Ref No /"
//                     className="h-[60px] w-full rounded-xl border border-slate-300 bg-white px-12 pr-4 text-[15px] text-slate-700 outline-none placeholder:text-slate-400 transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]"
//                   />
//                   <Search
//                     size={18}
//                     className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex items-end">
//                 <button className="h-[60px] min-w-[110px] rounded-xl bg-[#111111] px-6 text-[15px] font-semibold text-white transition hover:bg-[#000000]">
//                   Submit
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* <div className="mt-8 flex min-h-[72px] items-center gap-4 rounded-xl border border-[#d1d5db] bg-[#f3f4f6] px-5">
//             <AlertTriangle size={24} className="text-[#374151]" />
//             <p className="text-[16px] font-semibold text-[#374151]">
//               {isTrack
//                 ? "No tracked orders are available yet."
//                 : "You have placed no orders."}
//             </p>
//           </div> */}
//           {orders.length === 0 ? (
//   <div className="mt-8 flex min-h-[72px] items-center gap-4 rounded-xl border border-[#d1d5db] bg-[#f3f4f6] px-5">
//     <AlertTriangle size={24} className="text-[#374151]" />
//     <p className="text-[16px] font-semibold text-[#374151]">
//       You have placed no orders.
//     </p>
//   </div>
// ) : (
//   <div className="mt-8 space-y-4">
//     {orders.map((order) => (
//       <div key={order.id} className="rounded-xl border p-4 bg-white">
//         <h3 className="font-bold">Order ID: {order.id}</h3>
//         <p>Total: ₹{order.total}</p>
//         <p>Date: {order.created_at}</p>

//         <div className="mt-2">
//           {order.items.map((item, i) => (
//             <div key={i}>
//               {/* {item.title} - ₹{item.price} × {item.qty} */}
//               {item.title} - ₹{item.price} × {item.quantity}
//             </div>
//           ))}
//         </div>
//       </div>
//     ))}
//   </div>
// )}
//         </div>
//       </section>
//   );
// }



// import { useLocation } from "react-router-dom";
// import { useEffect, useState } from "react";

// import { Search, AlertTriangle, ChevronDown } from "lucide-react";

// export default function MyOrdersPage() {
//   const location = useLocation();
//   const [orders, setOrders] = useState([]);

// useEffect(() => {
//   const userId = localStorage.getItem("user_id");

//   if (!userId) return;

//   fetch(`http://127.0.0.1:8000/api/orders/?user_id=${userId}`)
//     .then(res => res.json())
//     .then(data => {
//       console.log("ORDERS:", data);
//       setOrders(data);
//     });
// }, []);
//   const isTrack = location.pathname === "/track-orders";
//   const pageTitle = isTrack ? "Track Orders" : "My Orders";
//   const pageDescription = isTrack
//     ? "Review your order status and shipment progress"
//     : "View, track, and reorder your previous purchases";

//   return (
//     <section className="min-h-screen bg-[#f3f4f6] px-4 py-8 sm:px-6 lg:px-8">
//         <div className="mx-auto max-w-[1440px]">
//           <div>
//             <h1 className="text-[34px] font-bold tracking-tight text-black">
//               {pageTitle}
//             </h1>
//             <p className="mt-2 text-[18px] font-medium text-slate-600">
//               {pageDescription}
//             </p>
//           </div>

//           <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1.1fr_1.1fr_1fr_auto]">
//               <div>
//                 <label className="mb-3 block text-[16px] font-semibold text-slate-800">
//                   Status
//                 </label>
//                 <div className="relative">
//                   <select className="h-[60px] w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 pr-12 text-[15px] text-slate-700 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]">
//                     <option>All</option>
//                     <option>Pending</option>
//                     <option>Processing</option>
//                     <option>Delivered</option>
//                     <option>Cancelled</option>
//                   </select>

//                   <ChevronDown
//                     size={20}
//                     className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-3 block text-[16px] font-semibold text-slate-800">
//                   From Date
//                 </label>
//                 <input
//                   type="date"
//                   className="h-[60px] w-full rounded-xl border border-slate-300 bg-white px-4 text-[15px] text-slate-700 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-3 block text-[16px] font-semibold text-slate-800">
//                   To Date
//                 </label>
//                 <input
//                   type="date"
//                   className="h-[60px] w-full rounded-xl border border-slate-300 bg-white px-4 text-[15px] text-slate-700 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-3 block text-[16px] font-semibold text-slate-800">
//                   Search
//                 </label>
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Search by Order # / Ref No /"
//                     className="h-[60px] w-full rounded-xl border border-slate-300 bg-white px-12 pr-4 text-[15px] text-slate-700 outline-none placeholder:text-slate-400 transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]"
//                   />
//                   <Search
//                     size={18}
//                     className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
//                   />
//                 </div>
//               </div>

//               <div className="flex items-end">
//                 <button className="h-[60px] min-w-[110px] rounded-xl bg-[#111111] px-6 text-[15px] font-semibold text-white transition hover:bg-[#000000]">
//                   Submit
//                 </button>
//               </div>
//             </div>
//           </div>

         
//           {orders.length === 0 ? (
//   <div className="mt-8 flex min-h-[72px] items-center gap-4 rounded-xl border border-[#d1d5db] bg-[#f3f4f6] px-5">
//     <AlertTriangle size={24} className="text-[#374151]" />
//     <p className="text-[16px] font-semibold text-[#374151]">
//       You have placed no orders.
//     </p>
//   </div>
// ) : (
  
//   <div className="mt-8 space-y-4">
//   {orders.length === 0 ? (
//     <p>No orders found</p>
//   ) : (
//     orders.map((order) => (
//       <div key={order.id} className="rounded-xl border p-4 bg-white">
//         <h3 className="font-bold">Order ID: {order.id}</h3>

       
//         <div className="mt-2">
//   <p><strong>Total:</strong> ₹{order.total}</p>
//   <p><strong>Date:</strong> {order.created_at}</p>

//   {/* 🔥 ADD THIS */}
//   <div className="mt-3 border-t pt-2">
//     {order.items.map((item, i) => (
//       <div key={i} className="mb-2">
//         <p><strong>Product:</strong> {item.title}</p>
//         <p><strong>Price:</strong> ₹{item.price}</p>
//         <p><strong>Quantity:</strong> {item.qty}</p>
//       </div>
//     ))}
//   </div>
// </div>
//       </div>
//     ))
//   )}
// </div>
// )}
//         </div>
//       </section>
//   );
// }




import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import { Search, AlertTriangle, ChevronDown } from "lucide-react";

export default function MyOrdersPage() {
  const location = useLocation();
  const [orders, setOrders] = useState([]);

useEffect(() => {
  const userId = localStorage.getItem("user_id");

  if (!userId) return;

  fetch(`http://127.0.0.1:8000/api/orders/?user_id=${userId}`)
    .then(res => res.json())
    .then(data => {
      console.log("ORDERS:", data);
      setOrders(data);
    });
}, []);
  const isTrack = location.pathname === "/track-orders";
  const pageTitle = isTrack ? "Track Orders" : "My Orders";
  const pageDescription = isTrack
    ? "Review your order status and shipment progress"
    : "View, track, and reorder your previous purchases";

  return (
    <section className="min-h-screen bg-[#f3f4f6] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <div>
            <h1 className="text-[34px] font-bold tracking-tight text-black">
              {pageTitle}
            </h1>
            <p className="mt-2 text-[18px] font-medium text-slate-600">
              {pageDescription}
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1.1fr_1.1fr_1fr_auto]">
              <div>
                <label className="mb-3 block text-[16px] font-semibold text-slate-800">
                  Status
                </label>
                <div className="relative">
                  <select className="h-[60px] w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 pr-12 text-[15px] text-slate-700 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]">
                    <option>All</option>
                    <option>Pending</option>
                    <option>Processing</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>

                  <ChevronDown
                    size={20}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-[16px] font-semibold text-slate-800">
                  From Date
                </label>
                <input
                  type="date"
                  className="h-[60px] w-full rounded-xl border border-slate-300 bg-white px-4 text-[15px] text-slate-700 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]"
                />
              </div>

              <div>
                <label className="mb-3 block text-[16px] font-semibold text-slate-800">
                  To Date
                </label>
                <input
                  type="date"
                  className="h-[60px] w-full rounded-xl border border-slate-300 bg-white px-4 text-[15px] text-slate-700 outline-none transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]"
                />
              </div>

              <div>
                <label className="mb-3 block text-[16px] font-semibold text-slate-800">
                  Search
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by Order # / Ref No /"
                    className="h-[60px] w-full rounded-xl border border-slate-300 bg-white px-12 pr-4 text-[15px] text-slate-700 outline-none placeholder:text-slate-400 transition focus:border-[#111111] focus:ring-2 focus:ring-[#e5e7eb]"
                  />
                  <Search
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                </div>
              </div>

              <div className="flex items-end">
                <button className="h-[60px] min-w-[110px] rounded-xl bg-[#111111] px-6 text-[15px] font-semibold text-white transition hover:bg-[#000000]">
                  Submit
                </button>
              </div>
            </div>
          </div>

         
          {orders.length === 0 ? (
  <div className="mt-8 flex min-h-[72px] items-center gap-4 rounded-xl border border-[#d1d5db] bg-[#f3f4f6] px-5">
    <AlertTriangle size={24} className="text-[#374151]" />
    <p className="text-[16px] font-semibold text-[#374151]">
      You have placed no orders.
    </p>
  </div>
) : (
  
  <div className="mt-8 space-y-4">
  {orders.length === 0 ? (
    <p>No orders found</p>
  ) : (
    orders.map((order) => (
      <div key={order.id} className="rounded-xl border p-4 bg-white">
        <h3 className="font-bold">Order ID: {order.id}</h3>
        <p>
          
  <strong>Status:</strong>{" "}
  <span
    className={
      order.status === "Pending"
        ? "text-yellow-500"
        : order.status === "Processing"
        ? "text-blue-500"
        : order.status === "Delivered"
        ? "text-green-600"
        : "text-red-500"
    }
  >
    {order.status}
  </span>
</p>

       
        <div className="mt-2">
  <p><strong>Total:</strong> ₹{order.total}</p>
 <p>
  <strong>Date:</strong>{" "}
  {new Date(order.created_at).toLocaleString()}
</p>

  {/* 🔥 ADD THIS */}
  <div className="mt-3 border-t pt-2">
    {order.items?.map((item, i) => (
      <div key={i} className="mb-2">
        <p><strong>Product:</strong> {item.title}</p>
        <p><strong>Price:</strong> ₹{item.price}</p>
        <p><strong>Quantity:</strong> {item.qty}</p>
      </div>
    ))}
  </div>
</div>
      </div>
    ))
  )}
</div>
)}
        </div>
      </section>
  );
}