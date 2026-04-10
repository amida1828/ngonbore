import React from "react";

const deals = [
  {
    title: "iPhone 15 Pro Max giảm còn 25tr",
    price: "25.000.000đ",
    oldPrice: "32.000.000đ",
    votes: 123,
    comments: 45,
    shop: "Shopee",
    img: "https://via.placeholder.com/120",
  },
  {
    title: "AirPods Pro 2 giá tốt 4.5tr",
    price: "4.500.000đ",
    oldPrice: "6.000.000đ",
    votes: 88,
    comments: 20,
    shop: "Lazada",
    img: "https://via.placeholder.com/120",
  },
];

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex items-center gap-4 p-4">
          <div className="text-2xl font-bold">
            <span className="text-orange-500">NBR</span>
            <span className="text-slate-900">gonBoRe</span>
          </div>

          <input
            className="flex-1 border rounded-lg px-4 py-2"
            placeholder="Tìm deal ngon..."
          />

          <nav className="hidden md:flex gap-4 text-sm">
            <span className="text-orange-500 font-semibold">Hot</span>
            <span>Mới</span>
            <span>Thảo luận</span>
          </nav>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex gap-6 text-sm border-b">
        <span className="text-orange-500 border-b-2 border-orange-500 pb-2">🔥 Hot</span>
        <span>⏱ Mới nhất</span>
        <span>💬 Đang bàn</span>
        <span>💸 Giá tốt</span>
      </div>

      {/* Main */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 p-4">
        {/* Feed */}
        <div className="md:col-span-8 space-y-4">
          {deals.map((deal, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm p-4 flex gap-4"
            >
              {/* Votes */}
              <div className="w-12 text-center text-orange-500 font-bold">
                ▲ {deal.votes}
              </div>

              {/* Image */}
              <img
                src={deal.img}
                className="w-28 h-28 rounded-lg object-cover"
              />

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{deal.title}</h3>

                <div className="mt-2 flex items-center gap-2">
                  <span className="text-red-600 font-bold text-lg">
                    {deal.price}
                  </span>
                  <span className="line-through text-gray-400">
                    {deal.oldPrice}
                  </span>
                </div>

                <div className="mt-2 text-sm text-gray-500">
                  🏷 {deal.shop}
                </div>

                <div className="mt-2 text-sm text-gray-500 flex gap-4">
                  <span>👍 {deal.votes}</span>
                  <span>💬 {deal.comments}</span>
                  <span>⏱ 2h</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="md:col-span-4 space-y-6">
          <div className="bg-white p-4 rounded-xl">
            <h4 className="font-semibold mb-2">🔥 Trending</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-orange-500">iphone</li>
              <li className="hover:text-orange-500">airpods</li>
              <li className="hover:text-orange-500">máy giặt</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-xl">
            <h4 className="font-semibold mb-2">🏆 Top deal</h4>
            <ul className="space-y-2 text-sm">
              <li>iPhone 15 - 20tr</li>
              <li>AirPods - 2tr</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
