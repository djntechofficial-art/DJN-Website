export interface GoogleReview {
  id: string;
  authorName: string;
  authorLocation: string;
  authorAvatarColor: string;
  authorAvatarUrl?: string;
  isLocalGuide?: boolean;
  guideReviewsCount?: number;
  authorReviewCount?: number;
  authorPhotoCount?: number;
  rating: number;
  relativeTime: string;
  createdAt?: string;
  text: string;
  categoryTag: string;
  helpfulCount: number;
  photos?: string[];
  ownerReply?: {
    author: string;
    text: string;
    relativeTime: string;
  };
}

export const GOOGLE_BUSINESS_INFO = {
  businessName: 'DJN TECH',
  tagline: 'Gaming Consoles, Controllers & Pre-Owned Games Store',
  rating: 5.0,
  reviewCount: 259,
  googleMapsUrl: 'https://share.google/9rz8FY2PBoxccfNV4',
  address: 'Chamunda CHS, 101, Delisle Rd, near to Pragati Industrial Estate, Lower Parel East, Shastri Nagar, Adarsh Nagar, Worli, Mumbai, Maharashtra 400011',
  phone: '+91 84464 39374',
  openingHours: 'Mon - Sat: 12:00 PM – 9:00 PM (Sun: Closed)',
};

export const REAL_GOOGLE_REVIEWS: GoogleReview[] = [
  {
    "id": "g-rev-10-rameezrajasikandar",
    "authorName": "Rameez Raja Sikandar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 days ago",
    "createdAt": "2026-11-30T09:10:26.682Z",
    "text": "He is a really great guy. He provides accurate information, does good work, and their service is excellent.",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_10_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_10.webp"
  },
  {
    "id": "g-rev-1-mayursingh",
    "authorName": "Mayur Singh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a week ago",
    "createdAt": "2026-11-29T09:10:35.682Z",
    "text": "I recently bought a PS4 Pro from DJN Tech at an unbelievable price—far lower than the market—and the experience was leagues ahead of online sites like Gameloot, Dacby, or Gamenation. They deliver genuine, unopened, non-repaired pieces with all orginal accessories of ps4 pro ; the controller looks practically brand-new, the game CDs are spotless and scratch-free, and every single accessory was included.\n​What truly sets them apart is their phenomenal customer support. Dinesh bhai responds promptly and even hops on a call to resolve any query. Finding a seller this trustworthy and dedicated feels like pure luck. Highly recommended!",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_1_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_1_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_1_img_3.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_1_img_4.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_1.webp"
  },
  {
    "id": "g-rev-12-alimemon",
    "authorName": "ali memon",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a week ago",
    "createdAt": "2026-11-29T09:10:24.682Z",
    "text": "I got a PS4 from this guy—it’s top-quality and completely genuine. The service is excellent, too. Go ahead and make your purchase quickly—enjoy!",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_12_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_12_img_2.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_12.webp"
  },
  {
    "id": "g-rev-4-durgaprasadrawat",
    "authorName": "Durgaprasad Rawat",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 weeks ago",
    "createdAt": "2026-11-22T09:10:32.682Z",
    "text": "Bought Ps4 slim 500gb Today from Danny bhai. I am just impressed with his service. he literally tested god of war in front of me and provided me the best system he had.\n\nPrice was also cheapest, will recommend every one to buy from him.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_4_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_4.webp"
  },
  {
    "id": "g-rev-157-sahilshaikh",
    "authorName": "Sahil Shaikh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_157.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "a month ago",
    "createdAt": "2026-11-06T09:07:59.682Z",
    "text": "Best Seller ❤️",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_157_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-10-06T18:34:18.000Z"
    }
  },
  {
    "id": "g-rev-2-kishanbhandari",
    "authorName": "Kishan Bhandari",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_2.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 8,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:10:34.682Z",
    "text": "Had a great experience selling my PS4 here. The entire process was smooth and hassle-free. They tested the console in front of me, everything was transparent, and I received the payment upfront without any issues. Friendly and professional service. Definitely recommend!",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_2_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_2_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_2_img_3.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-09-28T09:02:58.000Z"
    }
  },
  {
    "id": "g-rev-7-rameezmulla",
    "authorName": "Rameez Mulla",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_7.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 20,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:10:29.682Z",
    "text": "I recently sold my nintendo switch to DGN tech ...The process was very smooth and quick without any issues. He immediately paid the money as soon as he got the console. Had a very good deal with him.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_7_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother for a wonderful review 🙏",
      "relativeTime": "2026-07-19T16:59:21.000Z"
    }
  },
  {
    "id": "g-rev-6-kingrider",
    "authorName": "King Rider",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_6.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:10:30.682Z",
    "text": "\"I had a great experience dealing with DJN Tech. I sold my PS4 through a simple video call verification, and after everything was checked, I received the payment instantly. The entire process was fast, smooth, and hassle-free. I also got a great price for my console. The owner is genuine, friendly, and professional. Highly recommended for anyone looking to sell their gaming console safely and easily!\" ⭐⭐⭐⭐⭐",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_6_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-06-26T17:22:12.000Z"
    }
  },
  {
    "id": "g-rev-8-aqdasak",
    "authorName": "AQDAS AK",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_8.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:10:28.682Z",
    "text": "Excellent service by DJN TECH! The owner is incredibly genuine, professional, and helpful. They explain everything clearly and deliver top-notch work. If you are looking for reliable and high-quality tech services, this is the absolute best place to go. Completely satisfied with their service!",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_8_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_8_img_2.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother awsome review 👌",
      "relativeTime": "2026-06-19T17:41:22.000Z"
    }
  },
  {
    "id": "g-rev-71-ojasvaidya",
    "authorName": "Ojas Vaidya",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_71.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:09:25.682Z",
    "text": "sold my ps4 along with 4 games for 16.5k.",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_71_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-07-10T12:56:24.000Z"
    }
  },
  {
    "id": "g-rev-5-utkarshgupta",
    "authorName": "Utkarsh Gupta",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:10:31.682Z",
    "text": "I want to thank Danny for the quick and smooth service. He helped me sell my PS4 very fast, and the payment was processed immediately after I posted the ad. The pickup and drop service made everything very easy and hassle-free. Really appreciate his quick action and support throughout the process. Highly recommended. Thank you so much, Danny!",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_5_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_5.webp"
  },
  {
    "id": "g-rev-17-abutalha",
    "authorName": "Abu Talha",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:10:19.682Z",
    "text": "Great Experience Selling My PS4!\nI recently sold my PlayStation 4 to DJN Tech, and the entire process was seamless. They offered a fair price for my console, and the transaction was quick and straightforward. The customer service was professional, helpful, and transparent throughout the inspection and payment. If you have old gaming gear or electronics to sell, I highly recommend DJN Tech for a hassle-free experience.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_17_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_17.webp"
  },
  {
    "id": "g-rev-30-rupeshbhoir",
    "authorName": "Rupesh Bhoir",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:10:06.682Z",
    "text": "Good deals and friendly staff.\nI would definitely recommend them to buy or sell your gaming consoles.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_30_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_30.webp"
  },
  {
    "id": "g-rev-33-adityaravetkar",
    "authorName": "Aditya Ravetkar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:10:03.682Z",
    "text": "Great experience overall. Sold my PS4 at a very good price. Very smooth & Hassle free process with home pick up and upfront payment after verification.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_33_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_33.webp"
  },
  {
    "id": "g-rev-65-venuravindranath",
    "authorName": "Venu Ravindranath",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:09:31.682Z",
    "text": "Very smooth, transparent and highly professional. Couldn’t ask for a better experience.",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_65_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_65.webp"
  },
  {
    "id": "g-rev-69-delishafernandez",
    "authorName": "Delisha Fernandez",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:09:27.682Z",
    "text": "Best way to sell on a short notice, easy and reliable process 😄 …",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_69_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_69_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_69_img_3.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_69_img_4.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_69.webp"
  },
  {
    "id": "g-rev-73-adeebhumayun",
    "authorName": "Adeeb Humayun",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:09:23.682Z",
    "text": "The owner is a knowledgeable and decent person to speak with, it was an easy and great experience buying and selling PlayStation 4 and other gaming consoles from him",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_73_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_73.webp"
  },
  {
    "id": "g-rev-83-aaryapatil",
    "authorName": "Aarya patil",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:09:13.682Z",
    "text": "Got a very good price for my console",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_83_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_83.webp"
  },
  {
    "id": "g-rev-220-etazazshams",
    "authorName": "etazaz shams",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:06:56.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_220_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "6 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_220.webp"
  },
  {
    "id": "g-rev-40-tejjaspersonal",
    "authorName": "Tejjas Personal",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_40.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 3,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:09:56.682Z",
    "text": "good exchange of ps4 and games for ps5 controller and money. very good condition second hand ps5 controller with warranty",
    "categoryTag": "Controllers & Accessories",
    "helpfulCount": 5,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_40_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_40_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_40_img_3.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-04-17T13:08:33.000Z"
    }
  },
  {
    "id": "g-rev-58-tusharbhoir",
    "authorName": "Tushar Bhoir",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_58.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 3,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:09:38.682Z",
    "text": "Nice People Sold My Nintendo Switch Lite To Them Real Nice Guys There Everyone Should Visit them",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_58_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_58_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_58_img_3.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_58_img_4.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-04-15T15:37:34.000Z"
    }
  },
  {
    "id": "g-rev-91-sandeepsavre",
    "authorName": "SaNDeeP SaVrE",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:09:05.682Z",
    "text": "DJN Tech Very nice experience fast response trusted ❤️",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_91_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_91.webp"
  },
  {
    "id": "g-rev-142-kritikgupta",
    "authorName": "Kritik Gupta",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_142.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 7,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:08:14.682Z",
    "text": "Good service by Danny, extremely sweet guy! Highly recommend 👍🏻 …",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_142_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-04-09T19:40:16.000Z"
    }
  },
  {
    "id": "g-rev-181-drashtashelawala",
    "authorName": "Drashta Shelawala",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_181.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 8,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:07:35.682Z",
    "text": "A completely seamless and truth worthy process",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_181_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-04-12T14:58:51.000Z"
    }
  },
  {
    "id": "g-rev-9-damtil",
    "authorName": "DAM TIL",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_9.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:10:27.682Z",
    "text": "Just purchased my first product from djn tech! The guy is really great talking to! I have had a nice conversation with danny bhai and he guided me with everything i need to know! Also very active on WhatsApp and polite behaviour! I just bought a ps4 v2 controller it's pre owned but man i feel like i got a brand new controller so thanks a lot danny bhai again and looking forward to buying more gadgets from you buddy👍🏼",
    "categoryTag": "Controllers & Accessories",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_9_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_9_img_2.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-18T14:11:22.000Z"
    }
  },
  {
    "id": "g-rev-11-kevinborkar",
    "authorName": "Kevin Borkar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:10:25.682Z",
    "text": "I sold my PS4 slim in person to DJN Tech. He checked the console in person, confirmed it's working condition, gave me a fairly decent value for it and he sent me the whole amount instantly.\nNo hassles, no trouble and a nice genuine guy, can be trusted with selling any gaming consoles and you can expect a fair price.\nCheck out his YouTube channel \"DJN TECH\" as well, I believe he's doing great and honest trade.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_11_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_11_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_11_img_3.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_11.webp"
  },
  {
    "id": "g-rev-20-rishabhpittalia",
    "authorName": "Rishabh Pittalia",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_20.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:10:16.682Z",
    "text": "I had a great experience selling my PS4 Pro 1TB to DJN Tech. I found them through OLX, and from the very first conversation, they were extremely polite, professional, and easy to communicate with. The whole process was smooth and hassle-free.\nThey offered me a very good and fair price for my console, and everything was handled honestly and quickly. I really appreciate their transparency and friendly behavior throughout the deal.\nHighly recommended if anyone is looking to sell or want to buy their gaming console — trustworthy service and a great overall experience. Thank you, DJN Tech!",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_20_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_20_img_2.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-27T01:18:40.000Z"
    }
  },
  {
    "id": "g-rev-25-amaanfarrukh",
    "authorName": "Amaan Farrukh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_25.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:10:11.682Z",
    "text": "Amazing service\nGenuine products\nTotally worth it\nGot Nintendo 3ds XL and Nintendo switch oled all in good condition.\nProducts were delivered to Kashmir with ease.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_25_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_25_img_2.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-14T17:24:11.000Z"
    }
  },
  {
    "id": "g-rev-48-harshmeshram",
    "authorName": "Harsh Meshram",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_48.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 16,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:48.682Z",
    "text": "Sold my console to Danny Bhai. Great and smooth experience. And the deal Danny bhai will give will not be given by anyone in market.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_48_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_48_img_2.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-24T17:28:50.000Z"
    }
  },
  {
    "id": "g-rev-55-dhruvthakker",
    "authorName": "Dhruv Thakker",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_55.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:41.682Z",
    "text": "Good place to buy consoles. Very reliable",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_55_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_55_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_55_img_3.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-14T17:24:33.000Z"
    }
  },
  {
    "id": "g-rev-88-mohammedalikadri",
    "authorName": "Mohammed Ali Kadri",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:08.682Z",
    "text": "Had a very smooth experience with Danny on PS 4, everything was just perfect and transparent, Keep it up Danny, would surely buy again!!",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_88_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_88.webp"
  },
  {
    "id": "g-rev-94-pranavnar",
    "authorName": "Pranav Nar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_94.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:02.682Z",
    "text": "I sold my PS5 to DJN Tech. It was so transparent deal from the start to the payment. Everything was flawless.Thanks Danny bhai",
    "categoryTag": "PlayStation 5 & Gear",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_94_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-14T17:24:40.000Z"
    }
  },
  {
    "id": "g-rev-95-sheetaljogadiya",
    "authorName": "Sheetal Jogadiya",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_95.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:01.682Z",
    "text": "Just brought a ps5 and some games from them got it in fabulous condition and their service are at reasonable prices you should definitely checkout",
    "categoryTag": "PlayStation 5 & Gear",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_95_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-19T20:21:09.000Z"
    }
  },
  {
    "id": "g-rev-96-tanishqpadhi",
    "authorName": "Tanishq Padhi",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_96.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:00.682Z",
    "text": "Sold my console at a reasonable price 👍🏼 worth it 💯 …",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_96_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-07T13:24:24.000Z"
    }
  },
  {
    "id": "g-rev-118-neiljain",
    "authorName": "NEIL JAIN",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:08:38.682Z",
    "text": "I sold my ps5 for a very good rate .. trustable shop.",
    "categoryTag": "PlayStation 5 & Gear",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_118_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_118.webp"
  },
  {
    "id": "g-rev-129-utkarshkrishna",
    "authorName": "Utkarsh Krishna",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_129.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 6,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:08:27.682Z",
    "text": "Danny bhai gave me a good deal for my ps4 pro 👍 …",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_129_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-14T17:23:46.000Z"
    }
  },
  {
    "id": "g-rev-140-shahilshah",
    "authorName": "Shahil Shah",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_140.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 8,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:08:16.682Z",
    "text": "Amazing service , Trusted and reliable.",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_140_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-14T17:24:25.000Z"
    }
  },
  {
    "id": "g-rev-165-apurvjha",
    "authorName": "Apurv Jha",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_165.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 16,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:07:51.682Z",
    "text": "Great product!",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_165_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-06T17:19:15.000Z"
    }
  },
  {
    "id": "g-rev-173-abdullahshaikh",
    "authorName": "Abdullah Shaikh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_173.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 8,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:07:43.682Z",
    "text": "Best reliable buyer and seller",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_173_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-20T15:18:18.000Z"
    }
  },
  {
    "id": "g-rev-174-shailendrasingh",
    "authorName": "shailendra singh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:07:42.682Z",
    "text": "I’ve only tried it once, so I can’t say much",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_174_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_174_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_174_img_3.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_174.webp"
  },
  {
    "id": "g-rev-179-sonupawar",
    "authorName": "Sonu Pawar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_179.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:07:37.682Z",
    "text": "It is nice service",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_179_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-07T19:27:53.000Z"
    }
  },
  {
    "id": "g-rev-180-sarthakjadhav",
    "authorName": "Sarthak Jadhav",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_180.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 11,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:07:36.682Z",
    "text": "Had great selling experience",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_180_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_180_img_2.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-06T11:30:01.000Z"
    }
  },
  {
    "id": "g-rev-234-yasintulve",
    "authorName": "yasin tulve",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:06:42.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_234_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "8 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_234.webp"
  },
  {
    "id": "g-rev-18-yugmehta",
    "authorName": "Yug Mehta",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_18.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "9 months ago",
    "createdAt": "2026-03-11T09:10:18.682Z",
    "text": "Very nice guy loved having done deal with him.Sold ps4 pro to him at good price you guys can sell it to.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_18_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_18_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_18_img_3.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_18_img_4.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-04T13:25:32.000Z"
    }
  },
  {
    "id": "g-rev-22-samsondsouza",
    "authorName": "samson dsouza",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_22.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "9 months ago",
    "createdAt": "2026-03-11T09:10:14.682Z",
    "text": "Sold my playstation 4 at a really good price and a really nice and sweet guy loved to do business with him.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_22_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_22_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_22_img_3.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_22_img_4.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-03T16:05:59.000Z"
    }
  },
  {
    "id": "g-rev-51-muzammilshaikh",
    "authorName": "Muzammil Shaikh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_51.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 4,
    "rating": 5,
    "relativeTime": "9 months ago",
    "createdAt": "2026-03-11T09:09:45.682Z",
    "text": "I recently sold my PS4 to DJN Tech and the whole experience was completely hassle-free. He trusted me and purchased the PS4 directly after a video call without any unnecessary complications. The payment was made on time exactly as promised.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_51_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_51_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_51_img_3.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-03T16:06:21.000Z"
    }
  },
  {
    "id": "g-rev-124-sarthakbhatia",
    "authorName": "Sarthak Bhatia",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_124.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "9 months ago",
    "createdAt": "2026-03-11T09:08:32.682Z",
    "text": "Original working disks about to buy few more",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_124_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏...",
      "relativeTime": "2026-02-26T06:20:42.000Z"
    }
  },
  {
    "id": "g-rev-148-owaiskhan",
    "authorName": "owais khan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_148.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "9 months ago",
    "createdAt": "2026-03-11T09:08:08.682Z",
    "text": "Best deal",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_148_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-05T10:54:44.000Z"
    }
  },
  {
    "id": "g-rev-21-imranwaghoo",
    "authorName": "Imran Waghoo",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:10:15.682Z",
    "text": "It was my son's birthday and wanted to gift him PS4 but within budget. Had seen videos of Danny on Youtube. Contacted him for enquiry. It was 11.30 am in morning and wanted it by 6.30 in evening. Danny assured me he will deliver it and I was pleasantly surprise when he delivered it before 5 pm same day. My son was so happy when he saw it. The PS4 slim was in best condition, all the games needed were downloaded and installed. Danny is a really genuine person who delivers best quality products at reasonable price. Would recommend to everyone.\nThanks Danny for making my son's birthday more special\n\nRegards\nImran",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_21_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_21_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_21_img_3.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_21.webp"
  },
  {
    "id": "g-rev-31-satyamdhotre",
    "authorName": "Satyam Dhotre",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:10:05.682Z",
    "text": "Bought a PS4 Pro and an extra controller at a great deal — the product is amazing and works perfectly.\n\nBig thanks to Danny Bhai for the excellent service, especially for arranging same-day delivery at 12 midnight — truly appreciate the dedication!\n\nI wasn’t familiar with PS gaming before, but he guided me through everything and explained it all perfectly.\n\nDefinitely going back to him for any future upgrades or other versions.\n\nHighly recommend! If anyone’s interested, don’t think twice — go for it!",
    "categoryTag": "Controllers & Accessories",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_31_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_31.webp"
  },
  {
    "id": "g-rev-38-gulamtahashildar",
    "authorName": "Gulam Tahashildar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_38.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 10,
    "rating": 5,
    "relativeTime": "Edited a year ago",
    "createdAt": "2025-12-06T09:09:58.682Z",
    "text": "Bhai awesome bhnda he yaar , aaj ke date me koi bi aisa guard nai krta yeh bhai sab aap ko full support and your amount satisfied wali feeling denge , trust me best banda he bhai ❤️ muje bohot support kiya and me every each games se leke new playstation ine se leta hu and mast conditions me milta he yaar aur jo inki delivered packageing he wo dekh ke hi pata chalega ❤️ best he 10 out of 20% bhai fully satisfied thnqu so much bhai ❤️",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_38_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2025-11-18T01:33:16.000Z"
    }
  },
  {
    "id": "g-rev-39-parthkavi",
    "authorName": "Parth Kavi",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_39.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 343,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:57.682Z",
    "text": "Got Spiderman Miles and morals CD for PS4 from Danny bhai.\nCD working completely fine and Delivered on the 2nd day.\nVery fast delivery, very humble attitude of danny bhai.\nOverall best dealer for you Playstation needs.",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_39_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother",
      "relativeTime": "2025-09-12T17:59:12.000Z"
    }
  },
  {
    "id": "g-rev-42-moienshaikh",
    "authorName": "Moien Shaikh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:54.682Z",
    "text": "I bought a PS4 Pro from them. It came to me in very good condition! The best thing I liked was that they take great care of their customers.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_42_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_42_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_42_img_3.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_42_img_4.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_42.webp"
  },
  {
    "id": "g-rev-47-kunalbhokare",
    "authorName": "Kunal Bhokare",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:49.682Z",
    "text": "I recently purchased a PS4 Pro from DJN TECH, owned by Mr. Danny, based in Mumbai, and I must say, the experience was seamless and satisfying. Living in Nashik, about 180 km away, I was initially concerned about the logistics and reliability of ordering over the phone. However, Mr. Danny exceeded my expectations.\n\nThe entire process was smooth – from placing the order to having the console delivered right to my doorstep. Mr. Danny was professional, transparent, and ensured that the product was securely packaged. The fact that he offered a one-month warranty on everything added to my confidence in his service.\n\nThe PS4 Pro arrived in excellent condition, and it works perfectly. DJN TECH’s commitment to customer satisfaction was evident throughout the transaction. I highly recommend DJN TECH and Mr. Danny to anyone looking for a hassle-free and reliable buying experience, even from a distance.\n\nThank you for making this purchase so convenient and reliable!",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_47_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_47.webp"
  },
  {
    "id": "g-rev-56-deepsutaria",
    "authorName": "Deep Sutaria",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:40.682Z",
    "text": "Excellent service and unbeatable prices!\n\nI received my AC Shadows at a better rate than online stores. Highly satisfied—thank you!",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_56_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_56.webp"
  },
  {
    "id": "g-rev-57-navjyotsingh",
    "authorName": "Navjyot Singh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:39.682Z",
    "text": "Danny Bhai Se Maine ps 4slim purchase Kiya bilkul ek number condition me mujhe Mila jaisa unhone bataya like a new condition market mein Koi bhi aisi condition mein nahin dega aapko jaisa ki bhai denge.\nBhai suggestion bhi bahut achcha dete Hain Ki aapko kya suitable rahega Kya Lena chahie aur kya nahin Lena chahie maja hi a Gaya PS4 game play kr ke .\n\nThank you Danny Bhai market se abhi acchi condition dene me dene ke. Liye\n♥️ love form rajasthan",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_57_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_57_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_57_img_3.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_57_img_4.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_57.webp"
  },
  {
    "id": "g-rev-60-shouvikmukherjee",
    "authorName": "Shouvik Mukherjee",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:36.682Z",
    "text": "Bought a 3DS , excellent service.  Seller was extremely  helpful, The product  was in very good condition  , I am satisfied  and will recommend  everyone",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_60_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_60_img_2.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_60.webp"
  },
  {
    "id": "g-rev-66-shadabpathan",
    "authorName": "Shadab Pathan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_66.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:30.682Z",
    "text": "I liked the ps3 super slim as I got the best delivery experience. I am is in very concern for the delivery but no I got the best transparent delivery. Thankyou DJN tech.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_66_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother...",
      "relativeTime": "2025-06-30T10:03:00.000Z"
    }
  },
  {
    "id": "g-rev-76-ashishmishra",
    "authorName": "ASHISH MISHRA",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_76.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:20.682Z",
    "text": "🌟🌟🌟🌟🌟\nAbsolutely Worth It – 6 Months of Smooth Gaming!\nReview for Game Controller Purchase from DJN Tech\n\nI bought a game controller from DJN Tech 6 months ago, and it’s been excellent. The build is solid, buttons responsive, and there's no drift at all. It works perfectly with both my PC and console. Even after long gaming sessions, it still feels brand new. DJN Tech provided fast delivery and great customer service — totally worth it!",
    "categoryTag": "Controllers & Accessories",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_76_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother...",
      "relativeTime": "2025-06-30T14:22:07.000Z"
    }
  },
  {
    "id": "g-rev-97-priyanshuprabhulkar",
    "authorName": "Priyanshu Prabhulkar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:59.682Z",
    "text": "Maine sir ka pass se God of war Ragnarok CD liye tha and I like the service bahut acche se guide bhi kiya ...",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_97_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_97.webp"
  },
  {
    "id": "g-rev-100-kalim",
    "authorName": "Kalim",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_100.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:56.682Z",
    "text": "Sold my ps2 in good price to this guy buy products from him",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_100_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2025-09-08T12:16:27.000Z"
    }
  },
  {
    "id": "g-rev-102-thisisanamehi",
    "authorName": "thisisaname hi",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:54.682Z",
    "text": "Just got PSP perfectly as told by Danny Bhai...which I bought for my Nephew..Thx u DJN tech for ..",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_102_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_102_img_2.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_102.webp"
  },
  {
    "id": "g-rev-113-narenrathod",
    "authorName": "Naren Rathod",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:43.682Z",
    "text": "I recently purchased a PS5 controller from DJN TECH, owned by Mr. Danny, based in Mumbai, and I must say, the experience was seamless and satisfying I highly recommend DJN TECH and Mr. Danny to anyone looking for a hassle-free and reliable …",
    "categoryTag": "Controllers & Accessories",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_113_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_113.webp"
  },
  {
    "id": "g-rev-127-prudhvirajsampathirao",
    "authorName": "PRUDHVIRAJ SAMPATHIRAO",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_127.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 17,
    "rating": 5,
    "relativeTime": "Edited a year ago",
    "createdAt": "2025-12-06T09:08:29.682Z",
    "text": "Brilliant. Go for it. You will get the best Console for the best price. Very cool guy. Thank you for the best deal brother.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_127_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_127_img_2.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2025-12-07T11:15:58.000Z"
    }
  },
  {
    "id": "g-rev-134-rahulchavhan",
    "authorName": "Rahul Chavhan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:22.682Z",
    "text": "i have buy ps5 controller from DJN tech\n..its genuine",
    "categoryTag": "Controllers & Accessories",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_134_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_134_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_134_img_3.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_134.webp"
  },
  {
    "id": "g-rev-135-harshitaggarwal",
    "authorName": "Harshit Aggarwal",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:21.682Z",
    "text": "Got my ps4 slim delievered , worked perfectly fine , did not face any issue\nThanks djn tech ..",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_135_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_135.webp"
  },
  {
    "id": "g-rev-139-maroofkazi",
    "authorName": "maroof kazi",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_139.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:17.682Z",
    "text": "Genuine person with good product in excellent condition seems to be new, hassle free contact with full customer support",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_139_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_139_img_2.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2025-08-27T07:14:10.000Z"
    }
  },
  {
    "id": "g-rev-141-manishthakur",
    "authorName": "Manish Thakur",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:15.682Z",
    "text": "PURCHASED PS3 FROM DANNY BHAIYA.THE PROCESS AND UNDERSTANDING OF BHAIYA IS  BEST,HE PROVIDED ALL MY DESIRED GAMES AND HIS PROFESSIONAL APPROACH TO RESOLVE ALL QUERIES IS EXCELLENT.FROM DAY 1 OF CONTACT TO TILL DATE HE IS EAGER TO SORT ANY …",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_141_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_141.webp"
  },
  {
    "id": "g-rev-143-kunalchavan",
    "authorName": "Kunal Chavan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_143.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 7,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:13.682Z",
    "text": "Just bought a ps5 and controller from djn tech really the service is fast and the condition of console is A1.",
    "categoryTag": "Controllers & Accessories",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_143_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_143_img_2.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother for supporting....",
      "relativeTime": "2025-05-19T15:22:29.000Z"
    }
  },
  {
    "id": "g-rev-146-bireswarbasak",
    "authorName": "Bireswar Basak",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_146.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 10,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:10.682Z",
    "text": "Owner is very supportive, gives quick response.",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_146_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother...",
      "relativeTime": "2025-04-17T11:30:39.000Z"
    }
  },
  {
    "id": "g-rev-150-shivaarun",
    "authorName": "Shiva Arun",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_150.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:06.682Z",
    "text": "My sweet brother good product give me ❤️❤️im really happy..",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_150_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏....",
      "relativeTime": "2025-11-21T16:26:07.000Z"
    }
  },
  {
    "id": "g-rev-158-kaustubhbirwadkar",
    "authorName": "Kaustubh Birwadkar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:58.682Z",
    "text": "Psp liya tha bhotha Aacha tha",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_158_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_158.webp"
  },
  {
    "id": "g-rev-161-adityashinde",
    "authorName": "Aditya Shinde",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_161.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:55.682Z",
    "text": "Best service ever and perfect customer satisfaction djn tech rocks",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_161_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_161_img_2.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2025-12-07T11:16:16.000Z"
    }
  },
  {
    "id": "g-rev-168-deepanshu",
    "authorName": "Deepanshu",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:48.682Z",
    "text": "Bought ps4 pro\nCompletely satisfied\nMust visit",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_168_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_168_img_2.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_168.webp"
  },
  {
    "id": "g-rev-172-anshuldosshi",
    "authorName": "Anshul Dosshi",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:44.682Z",
    "text": "very kind and helpful person",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_172_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_172.webp"
  },
  {
    "id": "g-rev-253-devankmali",
    "authorName": "Devank Mali",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:06:23.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_253_img_1.webp"
    ],
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "a year ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_253.webp"
  },
  {
    "id": "g-rev-26-akki7ab",
    "authorName": "akki7ab",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:10:10.682Z",
    "text": "Danny Bheyya is the dealtest genuine person I ever dealt with. The support after purchasing products is also good, and the nature of Danny Bheyya is superb; you can trust him.\n\nHappy to buy PS4 slim from DJ N Tech ✨❣️🙂",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_26_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_26_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_26_img_3.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_26.webp"
  },
  {
    "id": "g-rev-41-deepakkushwaha",
    "authorName": "Deepak Kushwaha",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:09:55.682Z",
    "text": "I bought a PS3 from Danny Bhai and I'm really happy with it .Buying a PS3 from Danny Bhai was the best gaming decision I ever made.Danny Bhai gave me a great deal plus Danny Bhai continued to help me even after I purchased the PS3 and He resolved my problems very quickly....\n\nI would highly recommend Danny Bhai's shop to any gamer who want to buy console.",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 6,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_41_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_41_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_41_img_3.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_41_img_4.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_41.webp"
  },
  {
    "id": "g-rev-72-mayurbhalara",
    "authorName": "Mayur Bhalara",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:09:24.682Z",
    "text": "Very good product and support by Dannybhai. My kids are enjoying PS3. You can order without any doubt any games or games consoles.",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_72_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_72.webp"
  },
  {
    "id": "g-rev-77-binoddas",
    "authorName": "Binod Das",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:09:19.682Z",
    "text": "Console is as good as new , very genuine and trustworthy dealer , thanks to Danny brother for smooth and seamless purchase experience",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_77_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_77_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_77_img_3.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_77_img_4.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_77.webp"
  },
  {
    "id": "g-rev-99-premgaikwad",
    "authorName": "Prem Gaikwad",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:08:57.682Z",
    "text": "I recently bought a PS4 from DJN Tech and had a fantastic experience. The seller is genuine, and the after-sales support is excellent. I highly recommend them for your purchases.\nThankyou DJN TECH",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_99_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_99.webp"
  },
  {
    "id": "g-rev-105-parasramcharan",
    "authorName": "Paras Ram Charan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:08:51.682Z",
    "text": "I had a superb experience buying PS2. Thanks a lot and lots of love for Danny bhai.",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_105_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_105.webp"
  },
  {
    "id": "g-rev-106-mizanshaikh",
    "authorName": "Mizan SHAIKH",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:08:50.682Z",
    "text": "Highly recommended and Trusted seller ,best experience 👍 …",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 1,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_106_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_106_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_106_img_3.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_106_img_4.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_106.webp"
  },
  {
    "id": "g-rev-108-jaychourasiya",
    "authorName": "Jay Chourasiya",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:08:48.682Z",
    "text": "Genuine Seller , Told him my requirement and got what I wanted, Purchased PS4 pro Jailbreak in person from him tested and good product , good after sales service , Console working fine",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_108_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_108_img_2.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_108.webp"
  },
  {
    "id": "g-rev-128-bhaveshrajpurohit",
    "authorName": "Bhavesh Rajpurohit",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:08:28.682Z",
    "text": "Djn tech is a great tech provider as u can see I have purchased Nintendo switch OLED from them and my overall purchasing experience was fantastic as the provider danny sir is very helpful through out the process he guided me very well and …",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_128_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_128.webp"
  },
  {
    "id": "g-rev-149-varunkasar",
    "authorName": "Varun Kasar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:08:07.682Z",
    "text": "Very humble person and understanding our situations and everything thank you so much for Playstation 3 sir I really appreciated ♥️❤️‍🔥 …",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_149_img_1.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_149_img_2.webp",
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_149_img_3.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_149.webp"
  },
  {
    "id": "g-rev-196-akshaywagh",
    "authorName": "AKSHAY WAGH",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:07:20.682Z",
    "text": "This is super PS4 pro game",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 7,
    "photos": [
      "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/reviews/review_196_img_1.webp"
    ],
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_196.webp"
  },
  {
    "id": "g-rev-199-amaansayed",
    "authorName": "Amaan Sayed",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "16 hours ago",
    "createdAt": "2026-12-05T17:07:17.682Z",
    "text": "Best service in Mumbai…fixed my playstation 5 in a day..…cost is also worth it…friendly staff….THE BEST",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 3,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_199.webp"
  },
  {
    "id": "g-rev-200-stevesequeira",
    "authorName": "Steve Sequeira",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "3 days ago",
    "createdAt": "2026-12-03T09:07:16.682Z",
    "text": "Had a great experience purchasing my PS5 1TB from DJN Tech! Excellent service, smooth buying experience and a great deal at ₹57,000. Highly recommended for anyone looking to buy gaming consoles for good rates and better quality!",
    "categoryTag": "PlayStation 5 & Gear",
    "helpfulCount": 4,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_200.webp"
  },
  {
    "id": "g-rev-3-sohailkhan",
    "authorName": "SOHAIL KHAN",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a week ago",
    "createdAt": "2026-11-29T09:10:33.682Z",
    "text": "Great experience with DJN Tech! Purchased games from this seller and had a really good experience. The games were in good condition, and the overall service was smooth and reliable. The seller is helpful and provides a good experience for gaming enthusiasts. Definitely recommended for PlayStation gamers. Will surely consider buying again!",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 3,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_3.webp"
  },
  {
    "id": "g-rev-80-xilverwolf",
    "authorName": "Xilver Wolf",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a week ago",
    "createdAt": "2026-11-29T09:09:16.682Z",
    "text": "Best man in town for your gaming needs❤️🫡 …",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_80.webp"
  },
  {
    "id": "g-rev-201-nimeshshah",
    "authorName": "Nimesh Shah",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a week ago",
    "createdAt": "2026-11-29T09:07:15.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks sir 🙏",
      "relativeTime": "a week ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_201.webp"
  },
  {
    "id": "g-rev-13-samarjyoti",
    "authorName": "S Amarjyoti",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 weeks ago",
    "createdAt": "2026-11-22T09:10:23.682Z",
    "text": "Brother has a really good way of dealing. Best deals and best quality pre-owned discs. Gives best prices on selling and exchanges as well.",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 6,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_13.webp"
  },
  {
    "id": "g-rev-15-imranansari",
    "authorName": "Imran Ansari",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 weeks ago",
    "createdAt": "2026-11-22T09:10:21.682Z",
    "text": "The deal was very crystal clear and smooth. The entire deal was done within 15 mins. And recieved the payment aswell in that time. One of the quickest deal i have ever done.",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_15.webp"
  },
  {
    "id": "g-rev-202-mihikashah",
    "authorName": "mihika shah",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 weeks ago",
    "createdAt": "2026-11-22T09:07:14.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks mam...",
      "relativeTime": "2 weeks ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_202.webp"
  },
  {
    "id": "g-rev-28-sidharthnair",
    "authorName": "Sidharth Nair",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "4 weeks ago",
    "createdAt": "2026-11-08T09:10:08.682Z",
    "text": "Had a great experience selling my PS4 - Fat here. Quick response and smooth deal without any hassles.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_28.webp"
  },
  {
    "id": "g-rev-14-omkarchiplunkar",
    "authorName": "Omkar Chiplunkar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_14.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "a month ago",
    "createdAt": "2026-11-06T09:10:22.682Z",
    "text": "Saved my console! The HDMI port on my PS4 Pro was corrupt, and I thought the console was done for. They diagnosed the issue quickly, replaced the port with a clean solder job, and tested it thoroughly before handing it back. It connects to the TV perfectly now. Professional, fast, and reasonably repair priced. Thank you!",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-10-21T17:20:57.000Z"
    }
  },
  {
    "id": "g-rev-19-shb",
    "authorName": "S HB",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a month ago",
    "createdAt": "2026-11-06T09:10:17.682Z",
    "text": "Had a very good experience with DJN Tech recently while selling my gaming console.. it's a Genuine shop offering very good prices .. And the owner is humble, responsive and polite !\nThey deal in both buying as well as selling, I will surely try them again, now that I want to buy another different gaming console ..\n\nDefinitely Recommend for sure 👍",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_19.webp"
  },
  {
    "id": "g-rev-45-rampandey",
    "authorName": "Ram Pandey",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_45.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 25,
    "rating": 5,
    "relativeTime": "Edited a month ago",
    "createdAt": "2026-11-06T09:09:51.682Z",
    "text": "Good guy. Have given my controller for stick drift issue. He helped me with TMR stick. Also bought a disc from him.",
    "categoryTag": "Controllers & Accessories",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-09-06T11:49:06.000Z"
    }
  },
  {
    "id": "g-rev-46-gauravjain",
    "authorName": "Gaurav Jain",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_46.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 4,
    "rating": 5,
    "relativeTime": "a month ago",
    "createdAt": "2026-11-06T09:09:50.682Z",
    "text": "My PS5 was dead and DJ was able to get it up and running pretty quickly.  Definitely recommend",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks sir 🙏",
      "relativeTime": "2026-10-21T17:20:36.000Z"
    }
  },
  {
    "id": "g-rev-81-yuvrajshingte",
    "authorName": "Yuvraj Shingte",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_81.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "a month ago",
    "createdAt": "2026-11-06T09:09:15.682Z",
    "text": "I loved the experience ,I genuinely think that you should visit this place or buy titles ,",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks sir 🙏",
      "relativeTime": "2026-10-21T17:21:23.000Z"
    }
  },
  {
    "id": "g-rev-159-pulsewavelighting",
    "authorName": "Pulse Wave Lighting",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_159.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a month ago",
    "createdAt": "2026-11-06T09:07:57.682Z",
    "text": "Great response and support",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-10-22T17:27:41.000Z"
    }
  },
  {
    "id": "g-rev-203-boscopereira",
    "authorName": "bosco pereira",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a month ago",
    "createdAt": "2026-11-06T09:07:13.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "a month ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_203.webp"
  },
  {
    "id": "g-rev-32-usmankhan",
    "authorName": "Usman Khan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_32.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:10:04.682Z",
    "text": "Recently sell my ps4 he give me best price of my console and owner mr danny is friendly to his customer I'm happy to deal with him...",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-10-06T16:25:03.000Z"
    }
  },
  {
    "id": "g-rev-44-euansequeira",
    "authorName": "Euan Sequeira",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_44.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:09:52.682Z",
    "text": "Great experience in selling my ps4 . Much recommended. Great person to do business with",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-09-08T02:10:34.000Z"
    }
  },
  {
    "id": "g-rev-52-haranshkochhar",
    "authorName": "Haransh Kochhar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_52.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:09:44.682Z",
    "text": "Very good service i sold my ps4 i got the best price",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-09-08T02:10:52.000Z"
    }
  },
  {
    "id": "g-rev-61-darshanajugya",
    "authorName": "Darshan Ajugya",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_61.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:09:35.682Z",
    "text": "I should my ps4 to him and he gave me best price of my ps4 slim thanku dj tech",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-09-08T16:23:35.000Z"
    }
  },
  {
    "id": "g-rev-63-furqanhasanfatta",
    "authorName": "Furqan Hasanfatta",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_63.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 4,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:09:33.682Z",
    "text": "It was a very smooth experience for selling my ps4 fully satisfied",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-09-09T14:49:52.000Z"
    }
  },
  {
    "id": "g-rev-92-sabs",
    "authorName": "SAB S",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_92.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 6,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:09:04.682Z",
    "text": "Danny bhai is genuine person and it was great to deal with you bro",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-09-06T12:01:13.000Z"
    }
  },
  {
    "id": "g-rev-130-theabhaygames",
    "authorName": "The Abhay Games",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_130.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 21,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:08:26.682Z",
    "text": "Nice Deals & Great Discount Products",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-09-08T16:08:53.000Z"
    }
  },
  {
    "id": "g-rev-169-abhishekshetty",
    "authorName": "Abhishek Shetty",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_169.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 3,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:07:47.682Z",
    "text": "Great place for gaming",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-09-15T17:40:46.000Z"
    }
  },
  {
    "id": "g-rev-187-maroofkhan",
    "authorName": "Maroof Khan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_187.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 4,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:07:29.682Z",
    "text": "soo helpful",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-09-30T18:12:50.000Z"
    }
  },
  {
    "id": "g-rev-204-bhushanbhalerao",
    "authorName": "Bhushan Bhalerao",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 months ago",
    "createdAt": "2026-10-07T09:07:12.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_204.webp"
  },
  {
    "id": "g-rev-205-shahidaeranpurwala",
    "authorName": "Shahida Eranpurwala",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "3 months ago",
    "createdAt": "2026-09-07T09:07:11.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "3 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_205.webp"
  },
  {
    "id": "g-rev-206-adilkhan",
    "authorName": "Adil Khan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "3 months ago",
    "createdAt": "2026-09-07T09:07:10.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "3 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_206.webp"
  },
  {
    "id": "g-rev-29-gauravraut",
    "authorName": "Gaurav Raut",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_29.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:10:07.682Z",
    "text": "I have sold him ps4 slim and game discs at a very good price. Apart from business person is very good at nature suggested me some valuable things as i have also purchased switch lite from him also he is very much reachable 👍🏻👍🏻👍🏻 …",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother for a wonderful review 🙏",
      "relativeTime": "2026-07-19T16:58:45.000Z"
    }
  },
  {
    "id": "g-rev-35-ojasnarvekar",
    "authorName": "Ojas Narvekar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_35.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:10:01.682Z",
    "text": "I sold my xbox one s to them.. And I was really satisfied with them.. The person is really well spoken and knows how to build trust with the customer..  I was very happy with this deal..",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Awsome review thanks brother 🙏",
      "relativeTime": "2026-07-10T12:56:12.000Z"
    }
  },
  {
    "id": "g-rev-37-lakshyashah",
    "authorName": "Lakshya Shah",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_37.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 19,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:09:59.682Z",
    "text": "I sold 2 ps4 to DJN TECH. Received very good resale value for both the ps4. Best place to sell or purchase any playstation.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-07-17T19:13:23.000Z"
    }
  },
  {
    "id": "g-rev-50-nikhilmhatre",
    "authorName": "Nikhil Mhatre",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_50.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 3,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:09:46.682Z",
    "text": "Good service by djn tech i sold my xbox to them good service provided by them easy process no extra charges from the customer whole expense was done by djn tech good service 👍 …",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Excellent brother...thanks 🙏",
      "relativeTime": "2026-07-10T12:55:32.000Z"
    }
  },
  {
    "id": "g-rev-68-learnnrock",
    "authorName": "LEARN n rock",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_68.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:09:28.682Z",
    "text": "Must visit this shop it is very reasonable and also sales person also well behave and polite i Highly recommend must visit this Game shop",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-07-27T18:37:18.000Z"
    }
  },
  {
    "id": "g-rev-98-dushyantpratap",
    "authorName": "dushyant pratap",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_98.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:08:58.682Z",
    "text": "the deal was outstanding with no hassle, trusted and genuine person behind this",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-07-30T12:01:29.000Z"
    }
  },
  {
    "id": "g-rev-101-piyushgohil",
    "authorName": "PIYUSH GOHIL",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_101.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "Edited 4 months ago",
    "createdAt": "2026-08-08T09:08:55.682Z",
    "text": "good Service , good and best products and best quality also all is good I buy more from this thanks",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-06-19T17:25:58.000Z"
    }
  },
  {
    "id": "g-rev-170-zamirbhatt",
    "authorName": "Zamir Bhatt",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:07:46.682Z",
    "text": "Very good experience",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_170.webp"
  },
  {
    "id": "g-rev-189-archanaprovisionmumbai",
    "authorName": "Archana Provision Mumbai",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:07:27.682Z",
    "text": "Best",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_189.webp"
  },
  {
    "id": "g-rev-207-ritikshitole",
    "authorName": "Ritik Shitole",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:07:09.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "4 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_207.webp"
  },
  {
    "id": "g-rev-208-tausifansari",
    "authorName": "Tausif Ansari",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "4 months ago",
    "createdAt": "2026-08-08T09:07:08.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "4 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_208.webp"
  },
  {
    "id": "g-rev-16-shounakkambli",
    "authorName": "shounak kambli",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_16.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 15,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:10:20.682Z",
    "text": "Had a smooth n stress free experience with djn tech for my ps4 repair .Dinesh Bhai is an absolute honest person backed with amazing knowledge n quick solutions. He explained everything in such detail n always gives time to the customer. He not only fixed the original issue but also  helped fix problems caused by the repair guy whom I had given the console earlier...would recommend djn for all console related issues",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-07-10T12:56:49.000Z"
    }
  },
  {
    "id": "g-rev-24-mukeshverma",
    "authorName": "Mukesh Verma",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_24.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 3,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:10:12.682Z",
    "text": "Just sold my PS4 to DJN TECH.  The Owner (Mr Dinesh) is very honest guy. the process of selling was very easy. Got payment within minute after confirmation.Thank you Bhai...It was a good experience.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-06-20T19:25:10.000Z"
    }
  },
  {
    "id": "g-rev-27-arbazkhan",
    "authorName": "arbaz khan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:10:09.682Z",
    "text": "Highly recommended! Thank you so much, Danny. Excellent service, very professional, friendly, and helpful throughout the entire process. Everything was handled smoothly and efficiently. I am very satisfied with the experience and would definitely recommend Danny to anyone looking for reliable and quality service. Thanks again",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_27.webp"
  },
  {
    "id": "g-rev-53-aatishirani",
    "authorName": "Aatish Irani",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_53.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 18,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:09:43.682Z",
    "text": "Dinesh is great person and all his products are top notch quality. I would highly recommend purchasing products from his store",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-07-04T16:41:00.000Z"
    }
  },
  {
    "id": "g-rev-54-armaanshaha",
    "authorName": "Armaan Shaha",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_54.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 13,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:09:42.682Z",
    "text": "Very professional and helpful. Purchased a PS5 and ancillary stuff, would purchase from here again.\n10/10 would recommend.",
    "categoryTag": "PlayStation 5 & Gear",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-06-25T09:26:41.000Z"
    }
  },
  {
    "id": "g-rev-67-shrikrishnabandal",
    "authorName": "Shri Krishna Bandal",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_67.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:09:29.682Z",
    "text": "Such a genuine and kind person I have ever seen.. Giving quick replies and sort queries very quickly .. also helped in critical situations related to ps5 and its accessories…",
    "categoryTag": "PlayStation 5 & Gear",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-06-20T19:25:27.000Z"
    }
  },
  {
    "id": "g-rev-70-manjushah",
    "authorName": "Manju Shah",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:09:26.682Z",
    "text": "I just wanted to sell my nintendo and I got the best prices and response here.The the deal was fine very conveniently This is the best console store",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_70.webp"
  },
  {
    "id": "g-rev-74-zainsorathiya",
    "authorName": "Zain Sorathiya",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:09:22.682Z",
    "text": "Danny bhai the best . Very humble , soft spoken , gives you guidance as well . Cheery on top he also gives very great deals .",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_74.webp"
  },
  {
    "id": "g-rev-87-kshitijmojar",
    "authorName": "Kshitij Mojar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:09:09.682Z",
    "text": "I sold ps4 console to Danny sir and it was a very good experience to deal with him",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_87.webp"
  },
  {
    "id": "g-rev-177-snehalatanayar",
    "authorName": "Snehalata Nayar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:39.682Z",
    "text": "The best",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_177.webp"
  },
  {
    "id": "g-rev-188-altafansari",
    "authorName": "Altaf Ansari",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:28.682Z",
    "text": "Good",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_188.webp"
  },
  {
    "id": "g-rev-190-pratikbhaumik",
    "authorName": "Pratik Bhaumik",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:26.682Z",
    "text": "Great experience",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_190.webp"
  },
  {
    "id": "g-rev-192-amanshaikhviper",
    "authorName": "Aman Shaikh (Viper)",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:24.682Z",
    "text": "Trusted",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_192.webp"
  },
  {
    "id": "g-rev-209-allwynkharat",
    "authorName": "allwyn kharat",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:07.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "5 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_209.webp"
  },
  {
    "id": "g-rev-210-shivenjoshi",
    "authorName": "Shiven Joshi",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:06.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "5 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_210.webp"
  },
  {
    "id": "g-rev-211-bilalzia",
    "authorName": "Bilal Zia",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:05.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "5 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_211.webp"
  },
  {
    "id": "g-rev-212-samrock",
    "authorName": "Sam Rock",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:04.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "5 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_212.webp"
  },
  {
    "id": "g-rev-213-rahulsingh",
    "authorName": "Rahul Singh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:03.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "5 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_213.webp"
  },
  {
    "id": "g-rev-214-drumil",
    "authorName": "Drumil",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:02.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "5 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_214.webp"
  },
  {
    "id": "g-rev-215-affanshaikh",
    "authorName": "Affan Shaikh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:01.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "5 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_215.webp"
  },
  {
    "id": "g-rev-216-sanketbhagat",
    "authorName": "sanket bhagat",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "5 months ago",
    "createdAt": "2026-07-09T09:07:00.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "5 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_216.webp"
  },
  {
    "id": "g-rev-23-rayanam",
    "authorName": "Ray Anam",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:10:13.682Z",
    "text": "Had a great experience selling my PS4 here. Very genuine person, quick response, and smooth deal without any hassle. Payment was clear and everything went perfectly. Definitely recommended for gamers looking to buy or sell consoles. 🎮 …",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 2,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_23.webp"
  },
  {
    "id": "g-rev-34-aswadshaikh",
    "authorName": "Aswad Shaikh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:10:02.682Z",
    "text": "The process of selling my ps4 pro was very easy and smooth. I listed the ad in the morning and was able to sell the ps4 pro within few hours and the experience was seem less. Highly recommended.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 6,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_34.webp"
  },
  {
    "id": "g-rev-49-prashantghawali",
    "authorName": "Prashant Ghawali",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:09:47.682Z",
    "text": "Top class service yar, loved it. With Dinesh Sir's help, I was able to sell my Xbox One S at a great price. Thank you, Dinesh bhai.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_49.webp"
  },
  {
    "id": "g-rev-64-shlokshah",
    "authorName": "shlok shah",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:09:32.682Z",
    "text": "Best place for pre owned tech. Sold my ps4 here. Excellent pricing, and ease of work. Didn't had to leave the home.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 1,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_64.webp"
  },
  {
    "id": "g-rev-110-hamzashaikh",
    "authorName": "Hamza Shaikh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:08:46.682Z",
    "text": "Owner is very awesome. Unbeatable prices. Must visit",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_110.webp"
  },
  {
    "id": "g-rev-119-piyushshah",
    "authorName": "PIYUSH SHAH",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:08:37.682Z",
    "text": "Great Customer Handeling . Very kind and patient\nLove the energy",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_119.webp"
  },
  {
    "id": "g-rev-121-ekaanshbaweja",
    "authorName": "Ekaansh Baweja",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:08:35.682Z",
    "text": "Very smooth experience..no delays ..from pickup to payment everything was on point",
    "categoryTag": "Express Delivery & Service",
    "helpfulCount": 2,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_121.webp"
  },
  {
    "id": "g-rev-122-arhampatrawala",
    "authorName": "Arham Patrawala",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:08:34.682Z",
    "text": "Best price smooth deal will surely refer to people 👍 …",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_122.webp"
  },
  {
    "id": "g-rev-123-fortnitelegendofbholifortnitelegendaaryan",
    "authorName": "Fortnite legend of Bholi Fortnite legend Aaryan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:08:33.682Z",
    "text": "Awesome service and good games collection to buy from as well!",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 4,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_123.webp"
  },
  {
    "id": "g-rev-145-razasayyed",
    "authorName": "Raza Sayyed",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:08:11.682Z",
    "text": "Good dealer trusted all over internet",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_145.webp"
  },
  {
    "id": "g-rev-155-fardinansari",
    "authorName": "Fardin Ansari",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:08:01.682Z",
    "text": "Great deals with Best price and quality",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 1,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_155.webp"
  },
  {
    "id": "g-rev-167-mehulgandhi",
    "authorName": "mehul gandhi",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:07:49.682Z",
    "text": "Very nice dealer.",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_167.webp"
  },
  {
    "id": "g-rev-182-sandeepkatkar",
    "authorName": "Sandeep Katkar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:07:34.682Z",
    "text": "Trustful and quality person",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_182.webp"
  },
  {
    "id": "g-rev-217-kevinchothani",
    "authorName": "Kevin Chothani",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:06:59.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "6 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_217.webp"
  },
  {
    "id": "g-rev-218-aniketpatil",
    "authorName": "Aniket Patil",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:06:58.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "6 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_218.webp"
  },
  {
    "id": "g-rev-219-chinmaysurve",
    "authorName": "Chinmay Surve",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "Edited 6 months ago",
    "createdAt": "2026-06-09T09:06:57.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "Edited 6 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_219.webp"
  },
  {
    "id": "g-rev-221-jiyasejwani",
    "authorName": "jiya sejwani",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:06:55.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "6 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_221.webp"
  },
  {
    "id": "g-rev-222-rayyankhan",
    "authorName": "Rayyan Khan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:06:54.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "6 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_222.webp"
  },
  {
    "id": "g-rev-223-dhrubdas",
    "authorName": "Dhrub Das",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:06:53.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "6 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_223.webp"
  },
  {
    "id": "g-rev-224-junedbhati",
    "authorName": "Juned Bhati",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "6 months ago",
    "createdAt": "2026-06-09T09:06:52.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "6 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_224.webp"
  },
  {
    "id": "g-rev-36-kalpeshbhalia",
    "authorName": "Kalpesh Bhalia",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_36.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:10:00.682Z",
    "text": "I had a superb experience with DJN Tech. I purchased three PS gaming CDs from them, and the entire process was smooth and enjoyable. They treat customers like family and take the time to explain each and every service in detail. The gaming experience has been excellent so far. Highly recommended for anyone looking for quality gaming products and great customer service.",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-04-24T15:08:06.000Z"
    }
  },
  {
    "id": "g-rev-62-bhuvneshkhanna",
    "authorName": "Bhuvnesh Khanna",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:09:34.682Z",
    "text": "Dinesh gave us very good advise on the PS4 issue and resolution and offered a cost effective solution. Got the PS4 repaired within 2 days as committed - working fine now 👍👍 …",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 6,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_62.webp"
  },
  {
    "id": "g-rev-84-mandeepsatani",
    "authorName": "Mandeep Satani",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_84.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:09:12.682Z",
    "text": "I sold my ps4 fat for good price to DJN TECH and it was genuinely a very good deal for me and the delivery was also very convenient and hassle free",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-04-09T17:38:35.000Z"
    }
  },
  {
    "id": "g-rev-90-gauvas",
    "authorName": "GauVas",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_90.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 3,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:09:06.682Z",
    "text": "Got the PS5 delivered within 1 hour of inquiry at the cheapest rates at the time. Will highly recommend them to anyone",
    "categoryTag": "PlayStation 5 & Gear",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-04-16T18:20:17.000Z"
    }
  },
  {
    "id": "g-rev-107-hydarkhan",
    "authorName": "Hydar Khan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:08:49.682Z",
    "text": "Sell console on call only. They pickup from your location. Instant cash in your account.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_107.webp"
  },
  {
    "id": "g-rev-112-abdulbarikhan",
    "authorName": "Abdulbari Khan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_112.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 8,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:08:44.682Z",
    "text": "I am sell my ps 4 pro in good price good or genuine person thankyou",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-04-21T15:46:50.000Z"
    }
  },
  {
    "id": "g-rev-175-samratmarathe",
    "authorName": "Samrat Marathe",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_175.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 4,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:07:41.682Z",
    "text": "Very smooth experience\nVery trustworthy",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-04-20T16:53:38.000Z"
    }
  },
  {
    "id": "g-rev-185-sajidqureshi",
    "authorName": "Sajid Qureshi",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:07:31.682Z",
    "text": "👍♥️ …",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_185.webp"
  },
  {
    "id": "g-rev-197-amanranawat",
    "authorName": "Aman Ranawat",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:07:19.682Z",
    "text": "Great experience",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_197.webp"
  },
  {
    "id": "g-rev-225-callmealienedits",
    "authorName": "CALLMEALIEN EDITS",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:06:51.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "7 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_225.webp"
  },
  {
    "id": "g-rev-226-utkarshparasrampuria",
    "authorName": "Utkarsh Parasrampuria",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:06:50.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "7 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_226.webp"
  },
  {
    "id": "g-rev-227-jeffhardy",
    "authorName": "Jeff Hardy",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:06:49.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "7 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_227.webp"
  },
  {
    "id": "g-rev-228-nikhilkharpude",
    "authorName": "nikhil kharpude",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:06:48.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "7 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_228.webp"
  },
  {
    "id": "g-rev-229-reverse",
    "authorName": "Reverse",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:06:47.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "7 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_229.webp"
  },
  {
    "id": "g-rev-230-hiteshpatel",
    "authorName": "hitesh patel",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:06:46.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "7 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_230.webp"
  },
  {
    "id": "g-rev-231-saifchoudhary",
    "authorName": "Saif Choudhary",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "Edited 7 months ago",
    "createdAt": "2026-05-10T09:06:45.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "Edited 7 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_231.webp"
  },
  {
    "id": "g-rev-232-dhwaj",
    "authorName": "Dhwaj",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:06:44.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "7 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_232.webp"
  },
  {
    "id": "g-rev-233-amirchoudhrey",
    "authorName": "Amir Choudhrey",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "7 months ago",
    "createdAt": "2026-05-10T09:06:43.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "7 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_233.webp"
  },
  {
    "id": "g-rev-43-jaimelwani",
    "authorName": "Jai Melwani",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:53.682Z",
    "text": "I had an excellent experience selling my PS4 Pro to DJN. Dinesh Bhai is a true professional—genuine, polite, and clearly values his customers. He offered a very fair price, and the entire process was seamless. Highly recommended for anyone looking for a transparent and respectful deal.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 1,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_43.webp"
  },
  {
    "id": "g-rev-59-prateekdass",
    "authorName": "Prateek Dass",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:37.682Z",
    "text": "I just sold off my Xbox series S for the best price. Got it picked up from my home by Rapido and the process was smooth. Got my payment right away when the Rapido guy arrived. Thank you Danny bro",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_59.webp"
  },
  {
    "id": "g-rev-86-googlegamer18",
    "authorName": "Google Gamer18",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_86.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:10.682Z",
    "text": "Best place for selling your consoles. Hassle-free. Plus they pay very considerably. If you have a console to sell I would definitely suggest this.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother for a unique review 🙏",
      "relativeTime": "2026-04-05T17:08:47.000Z"
    }
  },
  {
    "id": "g-rev-89-ameypatil",
    "authorName": "Amey Patil",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_89.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 9,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:07.682Z",
    "text": "Today I bought 2 PS5 game cd's (pre owned ). I got both of them at reasonable rates with perfect condition.\nThank you Danny bhai",
    "categoryTag": "PlayStation 5 & Gear",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-25T01:22:22.000Z"
    }
  },
  {
    "id": "g-rev-93-sanathjatadharan",
    "authorName": "Sanath Jatadharan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:09:03.682Z",
    "text": "Danny and DJTech has been very helpful and prompt. His way of doing business is unique. Thank you for a quick sale ☺️",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_93.webp"
  },
  {
    "id": "g-rev-109-mandar",
    "authorName": "Mandar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_109.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 7,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:08:47.682Z",
    "text": "I have sold and purchased multiple games. The process was smooth, and it is a trusted source for quality games.",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-18T14:11:33.000Z"
    }
  },
  {
    "id": "g-rev-125-mohammedavesmurghe",
    "authorName": "Mohammed Aves Murghe",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_125.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 7,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:08:31.682Z",
    "text": "Sold PS4, It was very smooth experience and provide with good price.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-08T09:43:18.000Z"
    }
  },
  {
    "id": "g-rev-136-shubhampatankar",
    "authorName": "SHUBHAM PATANKAR",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_136.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 4,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:08:20.682Z",
    "text": "Very genuine, trustworthy channel your gaming needs, highly recommended 👍 …",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-09T18:55:24.000Z"
    }
  },
  {
    "id": "g-rev-144-premm",
    "authorName": "Premm",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_144.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:08:12.682Z",
    "text": "Sell ps4 to DJN Tech bhai was really genuine and gems of person....",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-19T16:51:33.000Z"
    }
  },
  {
    "id": "g-rev-152-hemantmahadik",
    "authorName": "Hemant Mahadik",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_152.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 4,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:08:04.682Z",
    "text": "Pro level service and repair of controller  and personal care experience.",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-04-05T16:28:10.000Z"
    }
  },
  {
    "id": "g-rev-154-hahahaha",
    "authorName": "Hahahaha",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:08:02.682Z",
    "text": "What is the price of ps5 fat disc version 2nd hand ?",
    "categoryTag": "PlayStation 5 & Gear",
    "helpfulCount": 7,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_154.webp"
  },
  {
    "id": "g-rev-160-vyomsolanki",
    "authorName": "Vyom Solanki",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_160.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:07:56.682Z",
    "text": "Got an amazing deal for PS-5",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-23T14:19:09.000Z"
    }
  },
  {
    "id": "g-rev-162-mohamadrizwanshaik",
    "authorName": "Mohamad rizwan Shaik",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_162.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:07:54.682Z",
    "text": "Bhai bohot bohot acche youtuber hai bohot support karte hai guide karte hai",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-03-19T12:30:21.000Z"
    }
  },
  {
    "id": "g-rev-235-ansarihasnain",
    "authorName": "Ansari Hasnain",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:06:41.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "8 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_235.webp"
  },
  {
    "id": "g-rev-236-nikhilsharma",
    "authorName": "Nikhil Sharma",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:06:40.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "8 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_236.webp"
  },
  {
    "id": "g-rev-237-ojassharma",
    "authorName": "OJAS Sharma",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:06:39.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "8 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_237.webp"
  },
  {
    "id": "g-rev-238-kritikprajapati",
    "authorName": "Kritik Prajapati",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:06:38.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "8 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_238.webp"
  },
  {
    "id": "g-rev-239-swastikasalesteam",
    "authorName": "swastika sales team",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:06:37.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "8 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_239.webp"
  },
  {
    "id": "g-rev-240-viraj",
    "authorName": "Viraj",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "8 months ago",
    "createdAt": "2026-04-10T09:06:36.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "8 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_240.webp"
  },
  {
    "id": "g-rev-194-saifmbubere",
    "authorName": "Saif M bubere",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_194.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "9 months ago",
    "createdAt": "2026-03-11T09:07:22.682Z",
    "text": "Nice quality",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏...",
      "relativeTime": "2026-02-26T06:20:56.000Z"
    }
  },
  {
    "id": "g-rev-241-pratiksurve",
    "authorName": "Pratik Surve",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "9 months ago",
    "createdAt": "2026-03-11T09:06:35.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "9 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_241.webp"
  },
  {
    "id": "g-rev-242-zaid",
    "authorName": "Zaid",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "9 months ago",
    "createdAt": "2026-03-11T09:06:34.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "9 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_242.webp"
  },
  {
    "id": "g-rev-243-kiisshans",
    "authorName": "Kiisshan S",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "9 months ago",
    "createdAt": "2026-03-11T09:06:33.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "9 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_243.webp"
  },
  {
    "id": "g-rev-244-abhisheksawant",
    "authorName": "Abhishek Sawant",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "9 months ago",
    "createdAt": "2026-03-11T09:06:32.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "9 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_244.webp"
  },
  {
    "id": "g-rev-115-anshalghadge",
    "authorName": "Anshal Ghadge",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_115.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 4,
    "rating": 5,
    "relativeTime": "10 months ago",
    "createdAt": "2026-02-09T09:08:41.682Z",
    "text": "Great guy , great service , repaired my hdmi port and made it like new . Very trustable guy.",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-01-24T08:05:15.000Z"
    }
  },
  {
    "id": "g-rev-245-shabbyrathod",
    "authorName": "Shabby Rathod",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "10 months ago",
    "createdAt": "2026-02-09T09:06:31.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "10 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_245.webp"
  },
  {
    "id": "g-rev-75-neuclyadroid",
    "authorName": "Neuclya Droid",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_75.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "11 months ago",
    "createdAt": "2026-01-10T09:09:21.682Z",
    "text": "Very Honest Person Walked Me Through The Whole Process I Got My Ps4 Slim 9.0 With Good Condition With Only Minor Scratches Running Smoothly For 2 Months. Im Really Happy With The Whole Experience ❤️",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏....",
      "relativeTime": "2025-12-10T13:42:52.000Z"
    }
  },
  {
    "id": "g-rev-131-ashishsakpal",
    "authorName": "Ashish Sakpal",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_131.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 8,
    "rating": 5,
    "relativeTime": "11 months ago",
    "createdAt": "2026-01-10T09:08:25.682Z",
    "text": "Very co-operative service, in South Mumbai DJN is a reliable service provider for gaming consoles",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-01-12T19:21:41.000Z"
    }
  },
  {
    "id": "g-rev-198-laxmikatariya",
    "authorName": "Laxmi Katariya",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_198.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "11 months ago",
    "createdAt": "2026-01-10T09:07:18.682Z",
    "text": "Nice console ....",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2026-01-12T19:21:34.000Z"
    }
  },
  {
    "id": "g-rev-246-shaikhtabish",
    "authorName": "Shaikh Tabish",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "11 months ago",
    "createdAt": "2026-01-10T09:06:30.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "11 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_246.webp"
  },
  {
    "id": "g-rev-247-somyasahana",
    "authorName": "Somya Sahana",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "11 months ago",
    "createdAt": "2026-01-10T09:06:29.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "11 months ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_247.webp"
  },
  {
    "id": "g-rev-78-hassanshaikh",
    "authorName": "Hassan Shaikh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_78.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:18.682Z",
    "text": "Excellent Condition – Worth It!\nI bought a PS4 game second-hand and was honestly surprised by how good the condition was. The disc is super clean with no scratches, it loaded instantly, and the gameplay was smooth. It felt just like buying a new one but at a much better price. Totally satisfied with the deal – highly recommended for any gamer looking for quality at a budget price!\nDJNTECH 🙌",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏...",
      "relativeTime": "2025-07-31T14:34:34.000Z"
    }
  },
  {
    "id": "g-rev-79-glenlobo",
    "authorName": "Glen Lobo",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_79.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 16,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:17.682Z",
    "text": "I bought a second-hand PS4 Pro from Danny @ DJNTech about two months ago, and I couldn’t be happier with my purchase. The price was very fair, and the quality of the console was excellent. It runs smoothly, with no issues at all—feels just like new!\n\nDanny was professional, honest, and made the whole process easy. The PS4 Pro was clean, well-maintained, and ready to go right out of the box. I’ve been gaming regularly since then with zero problems.\n\nHighly recommend DJNTech if you’re looking for a reliable second-hand console at a great price. Excellent value and great service!",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother....",
      "relativeTime": "2025-05-17T07:25:22.000Z"
    }
  },
  {
    "id": "g-rev-82-siddhanthshukla",
    "authorName": "Siddhanth Shukla",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_82.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 4,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:14.682Z",
    "text": "⭐️⭐️⭐️⭐️⭐️\nExcellent PS5 Service!\nI had a great experience with the PS5 service from DJN. DINESH is knowledgeable, professional, and very responsive. My console was diagnosed quickly and the issue was resolved without any hassle. It’s running perfectly now. Highly recommend their service for any PlayStation repairs or maintenance!",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2025-07-30T18:44:57.000Z"
    }
  },
  {
    "id": "g-rev-85-punitvakil",
    "authorName": "Punit Vakil",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_85.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:09:11.682Z",
    "text": "Bought a PS5 from Danny bhai, must say he is the go to guy if anyone is looking for any gaming console in Mumbai.\n\nHe explained everything about the gaming console and how to use it as I was a first time user.\n\nEven the after sale support was great, Highly recommend ✌🏻",
    "categoryTag": "PlayStation 5 & Gear",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother...",
      "relativeTime": "2025-04-20T12:46:48.000Z"
    }
  },
  {
    "id": "g-rev-103-amitsingh",
    "authorName": "Amit Singh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_103.webp",
    "isLocalGuide": true,
    "guideReviewsCount": 20,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:53.682Z",
    "text": "Danny is a gaming console expert. He's also authentic; repairing only what's needed, and if devices have life, he wont unnecessarily fix or charge. The passion driving him is obvious.",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2025-11-18T10:50:36.000Z"
    }
  },
  {
    "id": "g-rev-111-jigarshah",
    "authorName": "jigar shah",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_111.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 5,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:45.682Z",
    "text": "Great Service! I wanted to repair my PS5 Controller on a Sunday and Danny did it within 4 hr.",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2025-09-08T12:16:41.000Z"
    }
  },
  {
    "id": "g-rev-114-chiragmansukhani",
    "authorName": "Chirag Mansukhani",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:42.682Z",
    "text": "Danny sir as been extremely supportive and very helpful at any point of time during the purchase of the ps3 super slim very humble person and will explain you and will u give all the time and guidance required will recommend strongly to …",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 2,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_114.webp"
  },
  {
    "id": "g-rev-116-adityatanawade",
    "authorName": "aditya tanawade",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:40.682Z",
    "text": "I have very good experience with DJN tech i purchased PS4 console and it’s in really awesome condition and the customer service is also great. I am very very happy with my purchase with DJN TECH 😇 …",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_116.webp"
  },
  {
    "id": "g-rev-117-dhirajsolanki",
    "authorName": "Dhiraj Solanki",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:39.682Z",
    "text": "Just before couple to weeks I purchased PS4, and it's just amazing, not only we easily lost in the gaming world, but it also too hard to get out our self from same. I love to play it. Thank you so much",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_117.webp"
  },
  {
    "id": "g-rev-120-akashmaity",
    "authorName": "Akash Maity",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:36.682Z",
    "text": "Such a helpful guy, bought a ps3 from him which is working flawlessly without any issues. installed games as per my list",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 1,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_120.webp"
  },
  {
    "id": "g-rev-126-pmgaming",
    "authorName": "PM gaming",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_126.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:30.682Z",
    "text": "I sold my PS2 on DJN Tech, and they actually gave me a good price for it according to its condition",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2025-09-08T23:36:34.000Z"
    }
  },
  {
    "id": "g-rev-132-joyalthomassaji",
    "authorName": "Joyal Thomas Saji",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_132.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:24.682Z",
    "text": "Bought a ps vita from them . Absolutely good condition and no problems till date . Loving it",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother. ..",
      "relativeTime": "2025-06-12T14:50:27.000Z"
    }
  },
  {
    "id": "g-rev-133-nileshagarwal",
    "authorName": "Nilesh Agarwal",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_133.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:23.682Z",
    "text": "Just bought Uncharted and Last one of us pre owned games. The quality was good and delivery was quick.",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother....",
      "relativeTime": "2025-08-18T18:00:29.000Z"
    }
  },
  {
    "id": "g-rev-137-greenpungent",
    "authorName": "greenpungent",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_137.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:19.682Z",
    "text": "Genuine person and quick in response overall good experience buying the product. Excellent knowledge about product pin to pin.",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother...",
      "relativeTime": "2025-05-17T07:25:40.000Z"
    }
  },
  {
    "id": "g-rev-147-hannanshaikh",
    "authorName": "Hannan Shaikh",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_147.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 4,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:09.682Z",
    "text": "Best console seller mr danny sir so trustly purchase and sale cd amd console",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother....",
      "relativeTime": "2025-04-20T13:36:27.000Z"
    }
  },
  {
    "id": "g-rev-156-battlenbite",
    "authorName": "BattleNBite",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_156.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:08:00.682Z",
    "text": "Nobody can beat the rates of Danny brother. Always helpful, very polite person.",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "2025-07-30T18:44:20.000Z"
    }
  },
  {
    "id": "g-rev-164-pratikkhedekar",
    "authorName": "pratik khedekar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:52.682Z",
    "text": "Got my ps4 controller repair in a day it working flawless 👌 …",
    "categoryTag": "Console Repair & Service",
    "helpfulCount": 3,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_164.webp"
  },
  {
    "id": "g-rev-166-noname",
    "authorName": "no name",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:50.682Z",
    "text": "Recently visited to upgrade my Nintendo Switch, it was a great experience would recommend",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 5,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_166.webp"
  },
  {
    "id": "g-rev-171-tusharkoli",
    "authorName": "Tushar Koli",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_171.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:45.682Z",
    "text": "Great experience. Genuine products with excellent service",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother....",
      "relativeTime": "2025-05-12T16:26:02.000Z"
    }
  },
  {
    "id": "g-rev-176-burhanibrahim",
    "authorName": "Burhan Ibrahim",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "Edited a year ago",
    "createdAt": "2025-12-06T09:07:40.682Z",
    "text": "Genuine product and very trustworthy experience. Thanks",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_176.webp"
  },
  {
    "id": "g-rev-178-rahulmajumdar",
    "authorName": "Rahul Majumdar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:38.682Z",
    "text": "Had a great experience buying Xbox from DJN!",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 3,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_178.webp"
  },
  {
    "id": "g-rev-183-rahulyadav",
    "authorName": "Rahul Yadav",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_183.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 2,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:33.682Z",
    "text": "Very helpful bhai guiding properly for product",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 1,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother",
      "relativeTime": "2025-06-22T14:37:48.000Z"
    }
  },
  {
    "id": "g-rev-184-jatinsharma",
    "authorName": "jatin sharma",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_184.webp",
    "isLocalGuide": false,
    "guideReviewsCount": 8,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:32.682Z",
    "text": "Prompt service and fast delivery and quiz assistance on call for query",
    "categoryTag": "Express Delivery & Service",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother....",
      "relativeTime": "2025-05-04T08:14:18.000Z"
    }
  },
  {
    "id": "g-rev-186-apurvsharma",
    "authorName": "Apurv Sharma",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:30.682Z",
    "text": "Very helpful and efficient work with detailed guidance and cost efficient!",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_186.webp"
  },
  {
    "id": "g-rev-193-adilkhan",
    "authorName": "Adil Khan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:07:23.682Z",
    "text": "Thanks for your guidance. ☺️",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_193.webp"
  },
  {
    "id": "g-rev-248-rohanambadiya",
    "authorName": "Rohan Ambadiya",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:06:28.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "a year ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_248.webp"
  },
  {
    "id": "g-rev-249-vedantraut",
    "authorName": "Vedant Raut",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "Edited a year ago",
    "createdAt": "2025-12-06T09:06:27.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "Edited a year ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_249.webp"
  },
  {
    "id": "g-rev-250-waqardosani",
    "authorName": "waqar dosani",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:06:26.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother",
      "relativeTime": "a year ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_250.webp"
  },
  {
    "id": "g-rev-251-rohanpatel",
    "authorName": "Rohan Patel",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0891B2",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:06:25.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "a year ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_251.webp"
  },
  {
    "id": "g-rev-252-bilalfazlani",
    "authorName": "Bilal Fazlani",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:06:24.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "a year ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_252.webp"
  },
  {
    "id": "g-rev-254-pawankumarbharmotia",
    "authorName": "pawan kumar Bharmotia",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:06:22.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother 🙏",
      "relativeTime": "a year ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_254.webp"
  },
  {
    "id": "g-rev-255-zaidansari",
    "authorName": "zaid ansari",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:06:21.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 3,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother...",
      "relativeTime": "a year ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_255.webp"
  },
  {
    "id": "g-rev-256-atharva",
    "authorName": "Atharva",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#34A853",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:06:20.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 4,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother",
      "relativeTime": "a year ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_256.webp"
  },
  {
    "id": "g-rev-257-hridhaanjhaveri",
    "authorName": "hridhaan jhaveri",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "a year ago",
    "createdAt": "2025-12-06T09:06:19.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 5,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother...",
      "relativeTime": "a year ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_257.webp"
  },
  {
    "id": "g-rev-104-sujalpawar",
    "authorName": "Sujal Pawar",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#1E40AF",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:08:52.682Z",
    "text": "Best condition consoles will get over here very kind man.builds good relation with everyone and treats his costumers like family.many sellers ignores their costumers after selling products .but he is the best care taker pf his customers. I have also buyed ps4 from him.no one believed that I bought it second hand.support djntech❤️",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 6,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_104.webp"
  },
  {
    "id": "g-rev-138-caseymuivah",
    "authorName": "Casey muivah",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#FBBC05",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:08:18.682Z",
    "text": "Very good condition,even if it a use product. And the owner is very friendly and helpful. Now this will be my game shop till my ages.",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 5,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_138.webp"
  },
  {
    "id": "g-rev-151-preetupatel",
    "authorName": "Preetu Patel",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:08:05.682Z",
    "text": "Bought PS4, console is in very good condition. Satisfactory work done.",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 4,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_151.webp"
  },
  {
    "id": "g-rev-153-vikramkamble",
    "authorName": "Vikram Kamble",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#D97706",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:08:03.682Z",
    "text": "Bought PS4 best and Super Quality Stuff also got one Game CD Also 🥰 …",
    "categoryTag": "Pre-Owned Games & Discs",
    "helpfulCount": 6,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_153.webp"
  },
  {
    "id": "g-rev-163-samirpatel",
    "authorName": "samir patel",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#4285F4",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:07:53.682Z",
    "text": "Dj Intech has been very informative and intelligent when it comes to gaming with\nproper guidance.",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_163.webp"
  },
  {
    "id": "g-rev-191-gauravdabhadee",
    "authorName": "Gaurav Dabhadee",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#EA4335",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:07:25.682Z",
    "text": "Best service and genuine products 💖🙌 …",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 2,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_191.webp"
  },
  {
    "id": "g-rev-195-shamimkhan",
    "authorName": "Shamim Khan",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:07:21.682Z",
    "text": "Best Console Seller",
    "categoryTag": "Console Buyback & Trade-In",
    "helpfulCount": 6,
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_195.webp"
  },
  {
    "id": "g-rev-258-sajidkhafi",
    "authorName": "sajid khafi",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#7C3AED",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:06:18.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 6,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thank you brother...",
      "relativeTime": "2 years ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_258.webp"
  },
  {
    "id": "g-rev-259-vickyshinde",
    "authorName": "Vicky Shinde",
    "authorLocation": "Mumbai",
    "authorAvatarColor": "#0F9D58",
    "isLocalGuide": false,
    "guideReviewsCount": 1,
    "rating": 5,
    "relativeTime": "2 years ago",
    "createdAt": "2024-12-06T09:06:17.682Z",
    "text": "",
    "categoryTag": "Verified Google Review",
    "helpfulCount": 7,
    "ownerReply": {
      "author": "DJN TECH (Owner)",
      "text": "Thanks brother...",
      "relativeTime": "2 years ago"
    },
    "authorAvatarUrl": "https://rudqiwifokllmjpfcnbp.supabase.co/storage/v1/object/public/review-photos/avatars/avatar_259.webp"
  }
];
