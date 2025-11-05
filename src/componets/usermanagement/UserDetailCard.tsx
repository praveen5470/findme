// "use client";

// import Image from "next/image";
// import React, { useState } from "react";


// type UserDetailProps = {
//   member: {
//     avatar?: string;
//     "Member Name": string;
//     Username: string;
//     "No. Of Portfolios": string;
//     "ID Verification": string;
//     "Portfolio Verification": string;
//     Location: string;
//     "Size (KB)": string;
//     Subscription: string;
//   };
// };

// const UserDetailCard = ({ member }: UserDetailProps) => {
//   const [activeTab, setActiveTab] = useState("Overview");
//   const tabs = ["Overview", "Portfolios", "Subscriptions", "ID Verification"];

//   return (
//     <td colSpan={9} className="p-0">
//       <div className="bg-gray-50 p-6 border-t border-gray-200">
//         {/* Tabs Navigation */}
//         <div className="flex gap-8 mb-6 border-b border-gray-300">
//           {tabs.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`pb-2 px-1 text-sm font-medium transition-colors ${
//                 activeTab === tab
//                   ? "text-blue-600 border-b-2 border-blue-600"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         {/* Content */}
//         <div className="flex gap-6">
//           {/* Left: Profile Card */}
//                   <div className="flex-shrink-0">
//                   <div 
//                   style={{
//                         width: '350px',
//                         height: '240px',
//                         flexShrink: 0,
//                         background: '#FB8830',
//                         borderRadius: '15px',
//                         position: 'relative',
//                         overflow: 'hidden',
//                   }}
//                   >
//                   {/* Text overlay */}
//                   <div 
//                         style={{
//                         position: 'absolute',
//                         bottom: '50px',
//                         left: '24px',
//                         zIndex: 10,
//                         color: 'white',
//                         }}
//                   >
//                         <div style={{ fontSize: '28px', fontWeight: 'bold', lineHeight: '1.1' }}>
//                         John
//                         </div>
//                         <div style={{ fontSize: '28px', fontWeight: 'bold', lineHeight: '1.1', marginBottom: '12px' }}>
//                         Smith
//                         </div>
//                         <div style={{ fontSize: '14px', marginBottom: '12px', opacity: 0.95 }}>
//                         Software Engineer
//                         </div>
//                         <div style={{ fontSize: '11px', lineHeight: '1.3', opacity: 0.8, maxWidth: '140px' }}>
//                         Description of description and this description
//                         </div>
//                   </div>

//                   {/* Profile image */}
//                   <Image
//                         src="/ProfilePic.png"
//                         alt="Profile"
//                         fill
//                         className="object-cover"
//                         style={{ 
//                         transform: 'translateX(15%)',
//                         clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 10% 100%)'
//                         }}
//                   />
//                   </div>
//                   </div>

//           {/* Right: Details */}
//           <div className="flex-1">
//             {activeTab === "Overview" && (
//               <div className="space-y-6">
//                 {/* User Info Row */}
//                 <div className="grid grid-cols-3 gap-6">
//                   <div>
//                     <p className="text-xs text-gray-500 mb-2">Full Name</p>
//                     <p className="font-medium border-b border-gray-300 pb-2">
//                       {member["Member Name"]}
//                     </p>
//                   </div>
//                   <div className="flex items-end gap-2">
//                     <div className="flex-1">
//                       <p className="text-xs text-gray-500 mb-2">Username</p>
//                       <p className="font-medium border-b border-gray-300 pb-2">
//                         {member.Username}
//                       </p>
//                     </div>
//                     <button className="bg-black text-white text-xs px-3 py-1 rounded mb-2">
//                       Edit
//                     </button>
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-500 mb-2">Location</p>
//                     <p className="font-medium border-b border-gray-300 pb-2">
//                       {member.Location.split(",")[0]}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Introduction */}
//                 <div>
//                   <p className="text-xs text-gray-500 mb-2">Introduction</p>
//                   <p className="text-sm text-gray-700 leading-relaxed border-b border-gray-300 pb-4">
//                     Lorem ipsum dolor sit amet consectetur. Justo viverra hac eu
//                     tortor gravida nulla viverra semper. Hac elementum volutpat
//                     lectus volutpat tortor. Sollicitudin tempor elementum at
//                     feugiat ornare. Tellus quisque nam porta congue viverra quam
//                     nibh facilisi.
//                   </p>
//                 </div>

//                 {/* Portfolios Section */}
//                 <div>
//                   <div className="flex items-center justify-between mb-3">
//                     <p className="font-semibold text-gray-800">Portfolios</p>
//                     <p className="text-sm text-gray-500">
//                       Total: {member["No. Of Portfolios"]}
//                     </p>
//                   </div>
//                   <div className="flex gap-3">
//                     <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm">
//                       Personal
//                     </span>
//                     <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm">
//                       Creative - Photography
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {activeTab === "Portfolios" && (
//               <div className="text-gray-600">
//                 <p>Portfolio details coming soon...</p>
//               </div>
//             )}

//             {activeTab === "Subscriptions" && (
//               <div className="text-gray-600">
//                 <p>Subscription: {member.Subscription}</p>
//               </div>
//             )}

//             {activeTab === "ID Verification" && (
//               <div className="text-gray-600">
//                 <p>ID Status: {member["ID Verification"]}</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </td>
//   );
// };

// export default UserDetailCard;
"use client";

import Image from "next/image";
import React, { useState } from "react";

type UserDetailProps = {
  member: {
    avatar?: string;
    "Member Name": string;
    Username: string;
    "No. Of Portfolios": string;
    "ID Verification": string;
    "Portfolio Verification": string;
    Location: string;
    "Size (KB)": string;
    Subscription: string;
  };
};

// Define the statuses with their specific colors and borders
const STATUS_STYLES = {
  "In Progress": { bg: '#EBF8FF', color: '#00B8D9', border: '1px solid #00B8D9' },
  "Verified": { bg: '#ECFDF5', color: '#059669', border: '1px solid #059669' },
  "Not Verified": { bg: '#FEE2E2', color: '#EF4444', border: '1px solid #EF4444' },
  "Block Portfolio": { bg: 'white', color: '#EF4444', border: '1px solid #EF4444' }
};

type StatusKey = keyof typeof STATUS_STYLES;

const UserDetailCard = ({ member }: UserDetailProps) => {
  const [activeTab, setActiveTab] = useState("Overview");
  
  // State for Portfolio 1
  const [isMenu1Open, setIsMenu1Open] = useState(false);
  const [portfolio1Status, setPortfolio1Status] = useState<StatusKey>("In Progress");
  
  // State for Portfolio 2
  const [isMenu2Open, setIsMenu2Open] = useState(false);
  const [portfolio2Status, setPortfolio2Status] = useState<StatusKey>("Verified"); // Default to Verified for P2

  const tabs = ["Overview", "Portfolios", "Subscriptions", "ID Verification"];

  // Generic handler for status change and menu close
  const handleStatusChange = (
    newStatus: StatusKey, 
    setPortfolioStatus: React.Dispatch<React.SetStateAction<StatusKey>>, 
    setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    setPortfolioStatus(newStatus);
    setIsMenuOpen(false); // Close the menu after selection
  };

  // --- Reusable Dropdown Renderer ---
  const renderDropdown = (
    currentStatus: StatusKey, 
    portfolioSetter: React.Dispatch<React.SetStateAction<StatusKey>>, 
    isMenuOpen: boolean, 
    menuSetter: React.Dispatch<React.SetStateAction<boolean>>,
    showViewPortfolioLink: boolean = false
  ) => {
    const currentStyle = STATUS_STYLES[currentStatus] || STATUS_STYLES["In Progress"];

    return (
      <div style={{ 
          flexBasis: '45%', 
          position: 'relative', 
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '8px' 
      }}>
          {/* 1. The Toggle Button */}
          <button 
              onClick={() => menuSetter(!isMenuOpen)}
              style={{ 
                  padding: '6px 14px', 
                  borderRadius: '6px', 
                  fontSize: '13px', 
                  fontWeight: '600', 
                  cursor: 'pointer',
                  backgroundColor: currentStyle.bg, 
                  color: currentStyle.color, 
                  border: currentStyle.border,
                  minWidth: '120px', 
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  zIndex: 10,
              }}
          >
              {currentStatus}
              <span style={{ 
                  marginLeft: '10px', 
                  fontSize: '12px', 
                  transform: isMenuOpen ? 'rotate(-90deg)' : 'rotate(90deg)',
                  display: 'inline-block', 
                  lineHeight: 1 
              }}>&#x25B8;</span> 
          </button>
          
          {/* 2. The Expanded Dropdown Menu (Conditionally rendered) */}
          {isMenuOpen && (
            <div style={{
                position: 'absolute',
                top: '40px', 
                left: '0',
                zIndex: 20, 
                width: '200px', 
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                border: '1px solid #E5E7EB',
            }}>
                {/* View Portfolio Link (Only for P1) */}
                {showViewPortfolioLink && (
                  <a href="#" onClick={() => menuSetter(false)}
                    style={{ 
                      display: 'block', 
                      padding: '10px 15px', 
                      color: '#3B82F6', 
                      textDecoration: 'none', 
                      fontSize: '13px',
                      borderBottom: '1px solid #F3F4F6',
                      cursor: 'pointer'
                  }}>
                      View Portfolio
                  </a>
                )}
                
                {/* Option Buttons */}
                {(Object.keys(STATUS_STYLES) as StatusKey[]).map((status) => (
                    <button 
                        key={status}
                        onClick={() => handleStatusChange(status, portfolioSetter, menuSetter)}
                        style={{ 
                            width: '100%', 
                            textAlign: 'left',
                            padding: '10px 15px', 
                            fontSize: '13px', 
                            fontWeight: '600', 
                            cursor: 'pointer',
                            backgroundColor: status === currentStatus ? '#F3F4F6' : 'white', 
                            color: status === "Not Verified" || status === "Block Portfolio" ? '#EF4444' : STATUS_STYLES[status].color,
                            border: 'none',
                            marginTop: status === "Not Verified" ? '8px' : '0', 
                            borderTop: status === "Block Portfolio" ? '1px solid #F3F4F6' : 'none',
                        }}
                    >
                        {status}
                    </button>
                ))}
            </div>
          )}
      </div>
    );
  };
  // --- End Reusable Dropdown Renderer ---


  return (
    <td colSpan={9} className="p-0" style={{ maxWidth: '100%', overflow: 'hidden' }}>
      <div 
        className="bg-white overflow-hidden"
        style={{
      padding: '32px 24px 24px 24px',
      maxWidth: '100%',
      overflow: 'hidden',
      boxSizing: 'border-box',
        }}
      >
        {/* Content */}
        <div className="flex gap-6 w-full" style={{ maxWidth: '100%' }}>
          {/* Left: Profile Card */}
          <div className="flex-shrink-0" style={{ width: '280px', minWidth: '280px' }}>
            <div 
              style={{
                width: '280px',
                height: '200px',
                flexShrink: 0,
                background: '#FB8830',
                borderRadius: '15px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Text overlay */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '20px',
                  zIndex: 10,
                  color: 'white',
                }}
              >
                <div style={{ fontSize: '26px', fontWeight: 'bold', lineHeight: '1.1' }}>
                  John
                </div>
                <div style={{ fontSize: '26px', fontWeight: 'bold', lineHeight: '1.1', marginBottom: '6px' }}>
                  Smith
                </div>
                <div style={{ fontSize: '13px', marginBottom: '6px', opacity: 0.95 }}>
                  Software Engineer
                </div>
                <div style={{ fontSize: '10px', lineHeight: '1.3', opacity: 0.8, maxWidth: '120px' }}>
                  Description of description and this description
                </div>
              </div>

              {/* Profile image */}
              <Image
                src="/ProfilePic.png"
                alt="Profile"
                fill
                className="object-cover"
                style={{ 
                  transform: 'translateX(15%)',
                  clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 10% 100%)'
                }}
              />
            </div>

            {/* Portfolios Section Below Card */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-gray-800 text-sm">Portfolios</p>
                <p className="text-xs text-gray-500">
                  Total: {member["No. Of Portfolios"]}
                </p>
              </div>
              <div className="flex gap-2">
                <span className="bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full text-xs">
                  Personal
                </span>
                <span className="bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full text-xs">
                  Creative - Photography
                </span>
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex-1 min-w-0 overflow-hidden">
            {/* Tabs Navigation */}
            <div className="flex gap-6 border-b border-gray-300 w-full pb-2 mb-4 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 px-1 text-sm font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "Overview" && (
              <div className="space-y-4">
                {/* User Info Row */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Full Name</p>
                    <p className="font-medium border-b border-gray-300 pb-1 text-sm truncate">
                      {member["Member Name"]}
                    </p>
                  </div>
                  <div className="flex items-end gap-2 min-w-0">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500 mb-1">Username</p>
                      <p className="font-medium border-b border-gray-300 pb-1 text-sm truncate">
                        {member.Username}
                      </p>
                    </div>
                    <button className="bg-black text-white text-xs px-2 py-1 rounded mb-1 flex-shrink-0">
                      Edit
                    </button>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 mb-1">Location</p>
                    <p className="font-medium border-b border-gray-300 pb-1 text-sm truncate">
                      {member.Location.split(",")[0]}
                    </p>
                  </div>
                </div>

                {/* Introduction */}
                <div>
                  <p className="text-xs text-gray-500 mb-1">Introduction</p>
                  <p className="text-xs text-gray-700 leading-relaxed border-b border-gray-300 pb-3 overflow-hidden">
                    Lorem ipsum dolor sit amet consectetur. Justo viverra hac eu
                    tortor gravida nulla viverra semper. Hac elementum volutpat
                    lectus volutpat tortor. Sollicitudin tempor elementum at
                    feugiat ornare. Tellus quisque nam porta congue viverra quam
                    nibh facilisi.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "Portfolios" && (
              <div className="text-gray-600 text-sm">
                {/* Header Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 0 8px 10px', fontSize: '12px', fontWeight: '500', color: '#666' }}>
                    <span style={{ flexBasis: '35%', visibility: 'hidden' }}>Portfolio Name</span>
                    <span style={{ flexBasis: '45%' }}>Verification</span>
                    <span style={{ flexBasis: '20%', textAlign: 'right' }}>Size</span>
                </div>
                
                {/* --- Portfolio 1 Row (Interactive Dropdown) --- */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #E5E7EB' }}>
                    {/* Portfolio Name */}
                    <div style={{ display: 'flex', alignItems: 'center', flexBasis: '35%', paddingRight: '10px' }}>
                        <input type="checkbox" defaultChecked style={{ marginRight: '15px', transform: 'scale(1.1)', accentColor: '#3B82F6' }} />
                        <div>
                            <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Portfolio 1</div>
                            <div style={{ color: '#6B7280', fontSize: '13px' }}>Personal</div>
                        </div>
                    </div>
                    
                    {/* Verification Dropdown for Portfolio 1 */}
                    {renderDropdown(
                        portfolio1Status, 
                        setPortfolio1Status, 
                        isMenu1Open, 
                        setIsMenu1Open,
                        true // Show View Portfolio link for P1
                    )}

                    {/* Size */}
                    <div style={{ flexBasis: '20%', textAlign: 'right', fontSize: '13px', color: '#374151' }}>
                        543 KB
                    </div>
                </div>
                
                {/* --- Portfolio 2 Row (Interactive Dropdown) --- */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #E5E7EB' }}>
                    {/* Portfolio Name */}
                    <div style={{ display: 'flex', alignItems: 'center', flexBasis: '35%', paddingRight: '10px' }}>
                        <input type="checkbox" defaultChecked style={{ marginRight: '15px', transform: 'scale(1.1)', accentColor: '#3B82F6' }} />
                        <div>
                            <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Portfolio 2</div>
                            <div style={{ color: '#6B7280', fontSize: '13px' }}>Creative Photography</div>
                        </div>
                    </div>
                    
                    {/* Verification Dropdown for Portfolio 2 */}
                    {renderDropdown(
                        portfolio2Status, 
                        setPortfolio2Status, 
                        isMenu2Open, 
                        setIsMenu2Open,
                        false // Do not show View Portfolio link for P2 (based on your first request)
                    )}

                    {/* Size */}
                    <div style={{ flexBasis: '20%', textAlign: 'right', fontSize: '13px', color: '#374151' }}>
                        543 KB
                    </div>
                </div>

                {/* Total Row */}
                <div style={{ textAlign: 'right', padding: '16px 10px 0 0', fontWeight: 'bold', fontSize: '14px', color: '#374151' }}>
                    Total: 1,086 KB
                </div>
              </div>
            )}

            {activeTab === "Subscriptions" && (
              <div className="text-gray-600 text-sm">
                <p>Subscription: {member.Subscription}</p>
              </div>
            )}

            {activeTab === "ID Verification" && (
              <div className="text-gray-600 text-sm">
                <p>ID Status: {member["ID Verification"]}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </td>
  );
};

export default UserDetailCard;