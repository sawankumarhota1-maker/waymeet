import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Heart, MessageCircle, Send, Image, X, ChevronDown, ChevronUp } from 'lucide-react';
const MOCK_IMAGES = [
    { name: "Cupcakes in Breakroom", url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60" },
    { name: "Coffee Machine Repair", url: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60" },
    { name: "New Lobby Signage", url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&auto=format&fit=crop&q=60" }
];
export function TweetsPage() {
    const { tweets, postTweet, likeTweet, addComment, user } = useApp();
    const [tweetText, setTweetText] = useState("");
    const [selectedMockImage, setSelectedMockImage] = useState(null);
    const [showImagePicker, setShowImagePicker] = useState(false);
    const [expandedComments, setExpandedComments] = useState({});
    const [commentInputs, setCommentInputs] = useState({});
    const handlePostTweet = (e) => {
        e.preventDefault();
        if (!tweetText.trim())
            return;
        postTweet(tweetText.trim(), selectedMockImage || undefined);
        setTweetText("");
        setSelectedMockImage(null);
        setShowImagePicker(false);
    };
    const toggleComments = (tweetId) => {
        setExpandedComments(prev => ({
            ...prev,
            [tweetId]: !prev[tweetId]
        }));
    };
    const handleAddComment = (e, tweetId) => {
        e.preventDefault();
        const commentText = commentInputs[tweetId] || "";
        if (!commentText.trim())
            return;
        addComment(tweetId, commentText.trim());
        setCommentInputs(prev => ({
            ...prev,
            [tweetId]: ""
        }));
    };
    const handleCommentChange = (tweetId, val) => {
        setCommentInputs(prev => ({
            ...prev,
            [tweetId]: val
        }));
    };
    const formatTimestamp = (isoString) => {
        try {
            const diff = Date.now() - new Date(isoString).getTime();
            const minutes = Math.floor(diff / 1000 / 60);
            if (minutes < 1)
                return 'Just now';
            if (minutes < 60)
                return `${minutes}m ago`;
            const hours = Math.floor(minutes / 60);
            if (hours < 24)
                return `${hours}h ago`;
            return new Date(isoString).toLocaleDateString([], { month: 'short', day: 'numeric' });
        }
        catch (err) {
            return '';
        }
    };
    return (_jsxs("div", { className: "max-w-2xl mx-auto p-6 space-y-6", children: [_jsxs("div", { className: "mb-2", children: [_jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "NALCO Tweets" }), _jsx("p", { className: "text-gray-500 text-sm", children: "Internal social micro-announcements for NALCO employees." })] }), _jsxs("form", { onSubmit: handlePostTweet, className: "bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4", children: [_jsxs("div", { className: "flex gap-3", children: [_jsx("div", { className: "w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0", children: user ? user.name.split(' ').map(n => n[0]).join('') : 'U' }), _jsxs("div", { className: "flex-1 space-y-3", children: [_jsx("textarea", { value: tweetText, onChange: (e) => setTweetText(e.target.value.slice(0, 280)), placeholder: "What is happening in the office? Share updates, alerts, or food arrivals!", className: "w-full min-h-[90px] border-0 focus:ring-0 p-0 text-sm text-gray-800 placeholder-gray-400 resize-none outline-none", maxLength: 280 }), selectedMockImage && (_jsxs("div", { className: "relative inline-block rounded-xl overflow-hidden border border-gray-100 max-h-[220px]", children: [_jsx("img", { src: selectedMockImage, alt: "Attachment Preview", className: "max-h-[200px] object-cover rounded-xl" }), _jsx("button", { type: "button", onClick: () => setSelectedMockImage(null), className: "absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black/80 rounded-full text-white transition-colors", children: _jsx(X, { size: 14 }) })] }))] })] }), _jsxs("div", { className: "border-t border-gray-100 pt-3 flex justify-between items-center", children: [_jsxs("div", { className: "relative", children: [_jsxs("button", { type: "button", onClick: () => setShowImagePicker(!showImagePicker), className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-600 transition-colors", children: [_jsx(Image, { size: 15, className: "text-blue-500" }), _jsx("span", { children: "Add Photo" })] }), showImagePicker && (_jsxs("div", { className: "absolute top-10 left-0 bg-white border border-gray-200 rounded-2xl shadow-xl p-3.5 z-10 w-80 space-y-2", children: [_jsx("p", { className: "text-2xs font-extrabold uppercase text-gray-400 tracking-wider", children: "Select Office Photo Attachment" }), _jsx("div", { className: "grid grid-cols-1 gap-2", children: MOCK_IMAGES.map((img) => (_jsxs("button", { type: "button", onClick: () => {
                                                        setSelectedMockImage(img.url);
                                                        setShowImagePicker(false);
                                                    }, className: "p-1.5 rounded-xl border border-gray-100 hover:border-primary-500 hover:bg-primary-50/20 text-left text-3xs flex gap-2.5 items-center transition-colors", children: [_jsx("img", { src: img.url, alt: img.name, className: "w-10 h-10 object-cover rounded-lg flex-shrink-0" }), _jsx("span", { className: "font-semibold text-gray-700", children: img.name })] }, img.name))) })] }))] }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx("span", { className: `text-xs font-bold ${280 - tweetText.length <= 20 ? 'text-red-500' : 'text-gray-400'}`, children: 280 - tweetText.length }), _jsxs("button", { type: "submit", disabled: !tweetText.trim(), className: "px-5 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50 flex items-center gap-1.5 shadow shadow-primary-100", children: [_jsx(Send, { size: 13 }), _jsx("span", { children: "Post Tweet" })] })] })] })] }), _jsx("div", { className: "space-y-4", children: tweets.map((tweet) => {
                    const userLiked = user ? tweet.likes.includes(user.name) : false;
                    const isExpanded = !!expandedComments[tweet.id];
                    return (_jsxs("div", { className: "bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden p-5 space-y-4", children: [_jsx("div", { className: "flex justify-between items-start", children: _jsxs("div", { className: "flex gap-3", children: [_jsx("div", { className: "w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm", children: tweet.avatar }), _jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-1.5", children: [_jsx("span", { className: "font-extrabold text-sm text-gray-900", children: tweet.senderName }), _jsx("span", { className: "px-2 py-0.5 bg-primary-50 text-primary-700 rounded-md font-bold uppercase tracking-wider", style: { fontSize: '9px' }, children: tweet.role })] }), _jsx("p", { className: "text-gray-400 text-3xs mt-0.5", children: formatTimestamp(tweet.timestamp) })] })] }) }), _jsx("p", { className: "text-sm text-gray-800 leading-relaxed whitespace-pre-line", children: tweet.text }), tweet.mediaUrl && (_jsx("div", { className: "rounded-2xl overflow-hidden border border-gray-100 max-h-[350px]", children: _jsx("img", { src: tweet.mediaUrl, alt: "Tweet Attachment", className: "w-full object-cover max-h-[350px]" }) })), _jsxs("div", { className: "flex gap-6 border-t border-b border-gray-50 py-2.5", children: [_jsxs("button", { onClick: () => likeTweet(tweet.id), className: `flex items-center gap-1.5 text-xs font-bold transition-colors ${userLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`, children: [_jsx(Heart, { size: 15, fill: userLiked ? "currentColor" : "none" }), _jsx("span", { children: tweet.likes.length })] }), _jsxs("button", { onClick: () => toggleComments(tweet.id), className: "flex items-center gap-1.5 text-gray-500 hover:text-blue-500 text-xs font-bold transition-colors", children: [_jsx(MessageCircle, { size: 15 }), _jsxs("span", { children: [tweet.comments.length, " Comments"] }), isExpanded ? _jsx(ChevronUp, { size: 13 }) : _jsx(ChevronDown, { size: 13 })] })] }), isExpanded && (_jsxs("div", { className: "space-y-4 pt-1 bg-gray-50/50 p-4 rounded-xl border border-gray-100", children: [_jsx("div", { className: "space-y-3 max-h-[220px] overflow-y-auto pr-1", children: tweet.comments.length === 0 ? (_jsx("p", { className: "text-gray-400 text-xs text-center py-2.5", children: "No comments yet. Start the discussion below!" })) : (tweet.comments.map((comment) => (_jsxs("div", { className: "text-xs bg-white p-3 rounded-xl border border-gray-100 shadow-sm space-y-1", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsx("span", { className: "font-bold text-gray-800", children: comment.senderName }), _jsx("span", { className: "text-gray-400 text-3xs", children: formatTimestamp(comment.timestamp) })] }), _jsx("p", { className: "text-gray-650 leading-relaxed", children: comment.text })] }, comment.id)))) }), _jsxs("form", { onSubmit: (e) => handleAddComment(e, tweet.id), className: "flex gap-2", children: [_jsx("input", { type: "text", placeholder: "Write a comment...", value: commentInputs[tweet.id] || "", onChange: (e) => handleCommentChange(tweet.id, e.target.value), className: "flex-1 h-9 px-3 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-primary-500 bg-white" }), _jsx("button", { type: "submit", disabled: !(commentInputs[tweet.id] || "").trim(), className: "h-9 px-3.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50 flex items-center justify-center shadow shadow-primary-100", children: _jsx(Send, { size: 11 }) })] })] }))] }, tweet.id));
                }) })] }));
}
