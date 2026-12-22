import {
  ShieldCheck,
  Lock,
  Zap,
  Coins,
  Award,
  Scale,
  Headphones,
  PlayCircle,
  Facebook,
  Youtube,
  MessageCircle,
  Video
} from "lucide-react";

export interface Feature {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export const FeaturesList = [
  {
    id: "trusted",
    iconName: "ShieldCheck",
    title: "Trusted Platform",
    description: "Bangladesh's most transparent and verified Free Fire tournament provider, securing player scores & results objectively."
  },
  {
    id: "payments",
    iconName: "Lock",
    title: "Secure Payments",
    description: "Your funds are absolutely safe. We utilize top enterprise payment models with double verification security on every single transaction."
  },
  {
    id: "payout",
    iconName: "Zap",
    title: "Fastest Payout",
    description: "Submit a withdrawal request and receive your hard-earned winnings into Nagad within 30 minutes, guaranteed! No Questions Ask!"
  },
  {
    id: "deposit",
    iconName: "Coins",
    title: "Auto Deposit System",
    description: "No manual admin checking delays. Instantly load money into your in-app wallet anytime with automatic instant BDT gateway."
  },
  {
    id: "rewards",
    iconName: "Award",
    title: "Real Prize Money",
    description: "Compete with Bangladeshi esports stars and transform your gaming skills into actual cash prizes, paid out on standard mobile bank methods."
  },
  {
    id: "fairplay",
    iconName: "Scale",
    title: "Fair Play System",
    description: "Advanced match room observation, anti-colleague system, and hardware tracking guarantees a level playing field for standard gamers."
  },
  {
    id: "support",
    iconName: "Headphones",
    title: "24/7 Dedicated Support",
    description: "Have any questions or match disputes? Reach out to our specialized support staff instantly via active in-app chat or Messenger support."
  },
  {
    id: "instant",
    iconName: "PlayCircle",
    title: "Instant Match Joining",
    description: "Receive match room IDs and passwords automatically in the app precisely 10 minutes prior to match schedule. Click & join."
  }
];

export interface PolicyItem {
  id: string;
  title: string;
  content: string;
}

export const PolicyList: PolicyItem[] = [
  {
    id: "about-clash",
    title: "1. About Fire Clash BD",
    content: "Fire Clash BD is an esports tournament platform where players can participate in skill-based Free Fire tournaments and competitions.\n\nFire Clash BD is NOT a gambling application. Winning depends entirely on player skill, performance, teamwork, and in-game results. We do not provide casino games, betting systems, or luck-based gambling activities."
  },
  {
    id: "user-info",
    title: "2. User Information",
    content: "When creating an account, we may collect the following information:\n• Name\n• Email Address\n• Phone Number\n• Game IGN\n• Payment Information\n\nThis information is used for account verification, tournament participation, prize payout processing, security monitoring, and customer support. We do not sell user data to third parties. But we will show user Email and IGN in-app features like Participant Lists and Tournament Results Lists."
  },
  {
    id: "ac-security",
    title: "3. Account Security",
    content: "Users are responsible for keeping their account credentials secure.\n\nYou must:\n• Keep your password private\n• Use valid personal information\n• Avoid sharing accounts with others\n\nFire Clash BD is not responsible for losses caused by account sharing or weak passwords."
  },
  {
    id: "fair-play",
    title: "4. Fair Play Policy",
    content: "Fair gameplay is strictly enforced. The following activities are strictly prohibited: hacking, cheats, scripts, Mod APK usage, emulator abuse, exploiting bugs, fake results or edited screenshots, teaming unfairly, and any suspicious gameplay activity.\n\nIf cheating or suspicious activity is detected:\n• Your account may be permanently banned\n• Your tournament access may be removed\n• Your wallet balance may be frozen\n• You may lose withdrawal access permanently\n\nA banned account cannot log in, join tournaments, withdraw money, or recover rewards. All admin decisions regarding cheating investigations are final."
  },
  {
    id: "payments-wd",
    title: "5. Deposits & Withdrawals",
    content: "Users are responsible for entering correct payment information. Deposits are verified manually or automatically. Wrong transaction IDs may cause delays. Withdrawal processing time may vary. Fraudulent payment activity will result in account suspension. Fire Clash BD reserves the right to hold transactions for security verification."
  },
  {
    id: "withdrawal-fee",
    title: "6. Withdrawal Platform Charge",
    content: "A 5% platform charge applies to every withdrawal. This charge is calculated based on the total withdrawal amount.\n\nThis fee helps prevent excessive withdrawal requests and ensures that Fire Clash BD is used primarily for esports tournaments rather than as a general money transfer service."
  },
  {
    id: "rules",
    title: "7. Tournament Rules",
    content: "Each tournament may have its own rules and requirements. Users must: join matches on time, follow room rules, respect admins and other players, and avoid toxic behavior. Failure to follow tournament rules may result in disqualification."
  },
  {
    id: "age-limit",
    title: "8. Age Requirement",
    content: "Users should be at least 18 years old to use the platform. Users under local legal age should use the app with guardian permission."
  },
  {
    id: "changes",
    title: "9. Changes to Policy",
    content: "Fire Clash BD may update these policies at any time without prior notice. Continued use of the app means you accept the updated terms."
  },
  {
    id: "support",
    title: "10. Contact & Support",
    content: "For support or account-related issues, contact the Fire Clash BD support team through the official app or official social platforms.\n\nThank you for using Fire Clash BD. Play fair. Compete hard. Win with skill."
  }
];


export const SocialMediaList = [
  {
    name: "YouTube Channel",
    platform: "YouTube",
    url: "https://www.youtube.com/@fire_clash_bd",
    color: "from-[#000000]/40 to-[#EF4444]/20 hover:from-[#000000] hover:to-[#EF4444]/40",
    glowColor: "shadow-[#EF4444]/10 hover:shadow-[#EF4444]/40",
    label: "@fire_clash_bd",
    sub: "Watch match highlights, top plays, and daily streams"
  },
  {
    name: "TikTok Account",
    platform: "TikTok",
    url: "https://www.tiktok.com/@fire_clash_bd",
    color: "from-[#000000]/40 to-[#22D3EE]/20 hover:from-[#000000] hover:to-[#22D3EE]/40",
    glowColor: "shadow-[#22D3EE]/20 hover:shadow-[#22D3EE]/50",
    label: "@fire_clash_bd",
    sub: "Trendy shorts, competitive updates, and funny clips"
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  highlightLink?: {
    text: string;
    url: string;
  };
  badge?: string;
}

export const FaqList: FaqItem[] = [
  {
    id: "what-is-fire-clash-bd",
    question: "What is Fire Clash BD?",
    answer: "Fire Clash BD is a Free Fire tournament platform for players in Bangladesh. It offers formats such as Solo Tour, Lone Wolf, Loss To Win and squad esports matches.",
    badge: "Platform Overview"
  },
  {
    id: "is-fire-clash-bd-legit",
    question: "Is Fire Clash BD legit, or is it a scam?",
    answer: "Fire Clash BD has been operating for over 3 months, with 1,000+ registered users and 60+ active players. So far, we haven't received any scam reports.\n\nWe believe trust comes from transparency, not just promises. That's why we have an open Telegram community where players can share feedback, raise concerns, and report issues publicly. Messages and reports are not deleted by admins to hide criticism.\n\nYou're welcome to visit our Telegram group, read the community feedback, and ask questions before joining a tournament. We encourage every player to review the tournament rules, entry fees, and prize details before participating.\n\nYour trust matters to us.",
    highlightLink: {
      text: "Open Public Telegram Group",
      url: "https://t.me/+S6YfDMfbW3EzYjQ1"
    },
    badge: "Trust & Transparency"
  },
  {
    id: "why-choose-fire-clash-bd",
    question: "Why choose Fire Clash BD over other platforms?",
    answer: "We focus on giving players the best value per match with low entry fees and competitive rewards. For Lone Wolf-type matches, we charge only a 10% platform fee, compared to 35% or more on some competing platforms.\n\nWith multiple tournament modes and transparent rules, Fire Clash BD helps you get more value from every match.",
    badge: "Lowest 10% Fee"
  },
  {
    id: "cost-to-join",
    question: "How much does it cost to join a tournament?",
    answer: "Entry fees depend on the tournament mode and event. Check the current tournament listing in the Fire Clash BD app for the exact entry fee and reward rules.",
    badge: "Entry Fees"
  },
  {
    id: "how-much-can-i-earn",
    question: "How much can I earn from a Free Fire tournament?",
    answer: "Rewards depend on the event's rules and your performance. Review the published prize structure, eligibility requirements and payout conditions before entering. Rewards are not guaranteed unless the tournament rules explicitly say so.",
    badge: "Prizes & Rewards"
  },
  {
    id: "check-trustworthy",
    question: "How can I check whether a tournament is trustworthy?",
    answer: "Read the match rules, entry fee, prize distribution and dispute policy. Check published results and contact the platform's support team if anything is unclear.",
    badge: "Fair Play Guide"
  }
];

export interface AppSpecs {
  tagline: string;
  apkVersion: string;
  fileSize: string;
  androidOs: string;
  activeGamers: string;
  totalPricePaid: string;
  tournamentsDone: string;
  downloadUrl: string;
}

// EDITABLE SPECIFICATIONS FOR THE MOBILE APP
export const AppMetaData: AppSpecs = {
  tagline: "Every Match Matters.",
  apkVersion: "v3.1.0",
  fileSize: "~16MB",
  androidOs: "8.0+",
  activeGamers: "75+",
  totalPricePaid: "৳10K+",
  tournamentsDone: "60+",
  downloadUrl: "https://github.com/fireclashbd/fireclashbd.github.io/releases/latest/download/fire_clash_bd.apk"
};
