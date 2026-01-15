import NextAuth from 'next-auth'
import AppleProvider from 'next-auth/providers/apple'
// import FacebookProvider from 'next-auth/providers/facebook'
import GoogleProvider from 'next-auth/providers/google'
// import EmailProvider from 'next-auth/providers/email'

import Payment from '@/models/payment';
import mongoose from 'mongoose';
import User from '@/models/user';





// export async function GET(request) {}
// export async function POST(request) {}
// export async function PUT(request) {}
// export async function DELETE(request) {}
import GitHubProvider from "next-auth/providers/github";

export const authoptions = NextAuth({
  providers: [
    // OAuth authentication providers...
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET
    }),
    // FacebookProvider({
    //   clientId: process.env.FACEBOOK_ID,
    //   clientSecret: process.env.FACEBOOK_SECRET
    // }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET
    }),
    // // Passwordless / email sign in
    // EmailProvider({
    //   server: process.env.MAIL_SERVER,
    //   from: 'NextAuth.js <no-reply@example.com>'
    // }),
  ],





  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if (account.provider === "github") {



        const client = await mongoose.connect("mongodb://localhost:27017/chaiApp");
        const currentuser = await User.findOne({ email: user.email });
        if (!currentuser) {
          const newuser = new User({
            email: user.email,
            username: user.name.replace(" ", "").toLowerCase(),
            // image: user.image,
            emailVerified: user.emailVerified,
            createdAt: new Date(),
            updatedAt: new Date()
          });

          
          const newuserr = await newuser.save();
          const payment = await Payment.create({
            userId: newuser._id,
            amount: 10,
            currency: "USD",
            status: "Free",
            createdAt: new Date(),
            updatedAt: new Date()
          });

          user.name = newuser.username;
        }
        else{
          user.name = currentuser.username;
        }
      }

      return true;
    }
  }
})


export { authoptions as GET, authoptions as POST }