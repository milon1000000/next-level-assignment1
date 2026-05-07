শিরোনাম: TypeScript এ Pick এবং Omit কীভাবে কোড ডুপ্লিকেশন কমায় এবং DRY Principle বজায় রাখে

ভূমিকা
TypeScript এর বড় প্রজেক্টে অনেক সময় একটি master interface থেকে বিভিন্ন জায়গায় আলাদা আলাদা অংশ ব্যবহার করতে হয়। যদি প্রতিবার নতুন interface লেখা হয়, তাহলে কোড duplication বেড়ে যায় এবং maintain করা কঠিন হয়। এই সমস্যা সমাধানে Pick এবং Omit utility types ব্যবহার করা হয়, যা কোডকে DRY (Don't Repeat Yourself) রাখে।

মূল আলোচনা

Pick ব্যবহার করে আমরা একটি বড় interface থেকে নির্দিষ্ট কিছু property নির্বাচন করে নতুন type তৈরি করতে পারি।
interface User { id: number; name: string; email: string; password: string;}type PublicUser = Pick<User, "id" | "name">;
এখানে শুধু প্রয়োজনীয় অংশ (id এবং name) নেওয়া হয়েছে।

Omit ব্যবহার করে আমরা একটি interface থেকে নির্দিষ্ট কিছু property বাদ দিয়ে নতুন type তৈরি করতে পারি।
type SafeUser = Omit<User, "password">;
এখানে password বাদ দেওয়া হয়েছে নিরাপত্তার কারণে।

একই structure বারবার লিখতে হতো:
type UserBasic = { id: number; name: string;};type UserProfile = { id: number; name: string;};
এতে কোড duplicate হচ্ছে।

Pick এবং Omit ব্যবহার করে master interface থেকে সরাসরি অংশ ব্যবহার করা যায়:
type UserBasic = Pick<User, "id" | "name">;type SafeUser = Omit<User, "password">;
এখন আর বারবার interface লিখতে হচ্ছে না।

সুবিধাসমূহ

কোড duplication কমে যায়

কোড clean ও organized থাকে

maintain করা সহজ হয়

বড় project সহজে manage করা যায়

এক জায়গায় পরিবর্তন করলে সব জায়গায় reflect হয়

উপসংহার
Pick এবং Omit TypeScript এর খুব গুরুত্বপূর্ণ utility types যা master interface থেকে প্রয়োজন অনুযায়ী ছোট ছোট অংশ তৈরি করতে সাহায্য করে। এর মাধ্যমে কোড DRY থাকে, পুনরাবৃত্তি কমে এবং পুরো প্রজেক্ট আরও পরিষ্কার ও scalable হয়।
