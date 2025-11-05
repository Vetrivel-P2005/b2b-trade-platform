import React, { useState } from 'react';
import { MessageSquare, Search, Plus, Package, ShoppingCart, TrendingUp, Users, Bell, Settings, Menu, X, Send, Phone, Mail, MapPin, Star, Filter, ChevronDown } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messageInput, setMessageInput] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [showPostModal, setShowPostModal] = useState(false);

  // Sample data
  const userProfile = {
    name: "Green Valley Farms",
    type: "Farmer / Producer",
    location: "Punjab, India",
    verified: true,
    rating: 4.8,
    deals: 156
  };

  const chats = [
    { id: 1, name: "Agro Supplies Co.", type: "Supplier", lastMsg: "Yes, we can supply 500kg of seeds", time: "2m ago", unread: 2, online: true },
    { id: 2, name: "FoodTech Industries", type: "Manufacturer", lastMsg: "What's your best price for wheat?", time: "1h ago", unread: 0, online: false },
    { id: 3, name: "Wholesale Mart", type: "Wholesaler", lastMsg: "Order confirmed. Delivery in 3 days", time: "3h ago", unread: 1, online: true }
  ];

  const products = [
    { id: 1, title: "Organic Wheat - 1000 kg", seller: "Green Valley Farms", price: "₹25,000", type: "offer", category: "Crops", location: "Punjab", rating: 4.8 },
    { id: 2, title: "Need: Fertilizer (NPK) - 500 kg", seller: "Sunrise Agriculture", price: "Budget: ₹15,000", type: "requirement", category: "Inputs", location: "Haryana", rating: 4.5 },
    { id: 3, title: "Fresh Tomatoes - 2000 kg", seller: "Red Farm Produce", price: "₹40,000", type: "offer", category: "Vegetables", location: "Maharashtra", rating: 4.9 },
    { id: 4, title: "Need: Packaging Materials", seller: "FoodPack Ltd", price: "Bulk Order", type: "requirement", category: "Supplies", location: "Delhi", rating: 4.6 }
  ];

  const stats = [
    { label: "Active Deals", value: "12", icon: TrendingUp, color: "bg-blue-500" },
    { label: "Messages", value: "45", icon: MessageSquare, color: "bg-green-500" },
    { label: "Products Listed", value: "8", icon: Package, color: "bg-purple-500" },
    { label: "Connections", value: "89", icon: Users, color: "bg-orange-500" }
  ];

  const DashboardView = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="text-white" size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { action: "New message from Agro Supplies Co.", time: "2 minutes ago", type: "message" },
            { action: "Your product 'Organic Wheat' received 3 inquiries", time: "1 hour ago", type: "inquiry" },
            { action: "Order #1234 delivered successfully", time: "3 hours ago", type: "delivery" }
          ].map((activity, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className={`p-2 rounded-full ${activity.type === 'message' ? 'bg-blue-100' : activity.type === 'inquiry' ? 'bg-purple-100' : 'bg-green-100'}`}>
                {activity.type === 'message' ? <MessageSquare size={16} className="text-blue-600" /> : 
                 activity.type === 'inquiry' ? <Bell size={16} className="text-purple-600" /> : 
                 <Package size={16} className="text-green-600" />}
              </div>
              <div className="flex-1">
                <p className="text-gray-800">{activity.action}</p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const MarketplaceView = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {['all', 'offers', 'requirements'].map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                activeFilter === filter 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
        <button 
          onClick={() => setShowPostModal(true)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition flex items-center gap-2"
        >
          <Plus size={20} />
          New Post
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {products
          .filter(p => activeFilter === 'all' || p.type === activeFilter.slice(0, -1))
          .map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.type === 'offer' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {product.type === 'offer' ? '📦 Offering' : '🔍 Seeking'}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">{product.title}</h3>
                  <p className="text-gray-600 text-sm mt-1 flex items-center gap-1">
                    <MapPin size={14} />
                    {product.location}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-gray-600 text-sm">By {product.seller}</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">{product.price}</p>
                </div>
                <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-lg">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-medium">{product.rating}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2">
                  <MessageSquare size={18} />
                  Contact
                </button>
                <button className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );

  const MessagesView = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-[600px] flex">
      <div className="w-1/3 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {chats.map(chat => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition ${
                selectedChat?.id === chat.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {chat.name.charAt(0)}
                  </div>
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-800 truncate">{chat.name}</h4>
                    <span className="text-xs text-gray-500">{chat.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 truncate">{chat.lastMsg}</p>
                  <p className="text-xs text-gray-500 mt-1">{chat.type}</p>
                </div>
                {chat.unread > 0 && (
                  <div className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {chat.unread}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {selectedChat ? (
          <>
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {selectedChat.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{selectedChat.name}</h3>
                  <p className="text-sm text-gray-500">{selectedChat.type}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                  <Phone size={20} className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                  <Mail size={20} className="text-gray-600" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              <div className="flex justify-start">
                <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm max-w-xs">
                  <p className="text-gray-800">Hello! I'm interested in your wheat supply.</p>
                  <p className="text-xs text-gray-500 mt-1">10:30 AM</p>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-blue-600 text-white rounded-lg rounded-tr-none p-3 shadow-sm max-w-xs">
                  <p>Great! We have 1000 kg available. What quantity do you need?</p>
                  <p className="text-xs text-blue-100 mt-1">10:32 AM</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm max-w-xs">
                  <p className="text-gray-800">I need 500 kg. What's your best price?</p>
                  <p className="text-xs text-gray-500 mt-1">10:35 AM</p>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
                  <Send size={18} />
                  Send
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <MessageSquare size={64} className="mx-auto mb-4 opacity-50" />
              <p className="text-lg">Select a conversation to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const PostModal = () => (
    showPostModal && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Create New Post</h2>
            <button onClick={() => setShowPostModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
              <X size={24} />
            </button>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Post Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-4 border-2 border-green-500 bg-green-50 rounded-lg font-medium text-green-700">
                  📦 I'm Offering
                </button>
                <button className="p-4 border-2 border-gray-200 hover:border-orange-500 hover:bg-orange-50 rounded-lg font-medium">
                  🔍 I'm Seeking
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input type="text" placeholder="e.g., Organic Wheat - 1000 kg" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>Crops</option>
                  <option>Vegetables</option>
                  <option>Inputs</option>
                  <option>Machinery</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                <input type="text" placeholder="₹ Amount" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea rows="4" placeholder="Provide details about your product or requirement..." className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
            <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-medium hover:shadow-lg transition">
              Publish Post
            </button>
          </div>
        </div>
      </div>
    )
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
                <Menu size={24} />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                  <Package className="text-white" size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800">TradeConnect</h1>
                  <p className="text-xs text-gray-500">B2B Marketplace</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search products, businesses..."
                  className="pl-10 pr-4 py-2 w-80 bg-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="relative p-2 hover:bg-gray-100 rounded-lg">
                <Bell size={22} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-gray-800">{userProfile.name}</p>
                  <p className="text-xs text-gray-500">{userProfile.type}</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
                  G
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block w-64 shrink-0`}>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  G
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{userProfile.name}</h3>
                  <p className="text-xs text-gray-500">{userProfile.type}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-medium">{userProfile.rating}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Location</span>
                  <span className="font-medium">{userProfile.location}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total Deals</span>
                  <span className="font-medium">{userProfile.deals}</span>
                </div>
              </div>
            </div>

            <nav className="bg-white rounded-xl shadow-sm border border-gray-100 p-2">
              {[
                { id: 'dashboard', icon: TrendingUp, label: 'Dashboard' },
                { id: 'marketplace', icon: ShoppingCart, label: 'Marketplace' },
                { id: 'messages', icon: MessageSquare, label: 'Messages' },
                { id: 'products', icon: Package, label: 'My Products' },
                { id: 'connections', icon: Users, label: 'Connections' },
                { id: 'settings', icon: Settings, label: 'Settings' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    activeTab === item.id 
                      ? 'bg-blue-50 text-blue-600 font-medium' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <item.icon size={20} />
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'marketplace' && <MarketplaceView />}
            {activeTab === 'messages' && <MessagesView />}
            {activeTab === 'products' && (
              <div className="text-center py-20 bg-white rounded-xl">
                <Package size={64} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-bold mb-2">My Products</h3>
                <p className="text-gray-600 mb-4">Manage your product listings here</p>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                  Add Product
                </button>
              </div>
            )}
            {activeTab === 'connections' && (
              <div className="text-center py-20 bg-white rounded-xl">
                <Users size={64} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-bold mb-2">Your Connections</h3>
                <p className="text-gray-600">Build your business network</p>
              </div>
            )}
            {activeTab === 'settings' && (
              <div className="text-center py-20 bg-white rounded-xl">
                <Settings size={64} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-bold mb-2">Settings</h3>
                <p className="text-gray-600">Manage your account preferences</p>
              </div>
            )}
          </main>
        </div>
      </div>

      <PostModal />
    </div>
  );
};

export default App;