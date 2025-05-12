"use client"
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, FileText, Sparkles, Share2, RefreshCw, Search, Mic, BookOpenText, Rocket, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

import { SignIn, UserButton, useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { PayPalButtons } from "@paypal/react-paypal-js";

const features = [
  {
    title: "Rich Note Editor",
    icon: <FileText className="h-6 w-6 text-primary" />,
    description: "A powerful, intuitive editor to jot down thoughts, highlight text, organize ideas, and format your research notes as you go."
  },
  {
    title: "Ask your Doc Anything",
    icon: <Search className="h-6 w-6 text-primary" />,
    description: "Ask questions directly inside your PDF and receive instant AI-powered answers that are contextually aware of your document."
  },
  {
    title: "Summarize Your Doc",
    icon: <BookOpenText className="h-6 w-6 text-primary" />,
    description: "Get concise summaries of your PDFs with a single click, saving you time and effort in understanding lengthy documents."
  },
  {
    title: "Auto-Saving",
    icon: <RefreshCw className="h-6 w-6 text-primary" />,
    description: " Every change you make is automatically saved in real time — never lose your progress, even for a second."
  },
  {
    title: "Share Notes Easily",
    icon: <Share2 className="h-6 w-6 text-primary" />,
    description: "Share drafts of your notes with collaborators or friends seamlessly. Ideal for team research and academic work."
  },
  {
    title: "Research with LLMs",
    icon: <Sparkles className="h-6 w-6 text-primary" />,
    description: "Go beyond your document — use integrated LLMs to get the latest research insights, citations, and related topics."
  },
  // {
  //   title: "More Smart Features",
  //   icon: <CheckCircle className="h-6 w-6 text-primary" />,
  //   description: "Our platform keeps evolving — expect tools like summarization, citation exports, and more to boost your productivity."
  // }
 
];

const pricingPlans = [
  {
    title: "Free",
    price: "$0",
    features: ["5 PDFs","Limited experts","Basic LLM"]
  },
  {
    title: "Pro",
    price: "$10/mo",
    features: ["Unlimited pdfs","Access to all available AI experts", "Access to Best LLMs"]
  },
  {
    title: "Enterprise",
    price: "Custom",
    features: ["Team collaboration", "Dedicated agent training", "Onboarding assistance","Priority support"]
  }
];

export default function Home() {

  const { user } = useUser();
  const createUser = useMutation(api.user.createUser);
  const userUpgradePlan = useMutation(api.user.userUpgradePlan);

  // State for mobile nav toggle
  const [isNavOpen, setIsNavOpen] = useState(false);

  const onPaymentSuccess = async () => {
    const result = await userUpgradePlan({ userEmail: user?.primaryEmailAddress.emailAddress });
    console.log(result);
    toast.success('Upgraded successfully');
  };

  useEffect(() => {
    user && CheckUser();
  }, [user]);

  const CheckUser = async () => {
    const result = await createUser({
      email: user?.primaryEmailAddress?.emailAddress,
      imageUrl: user?.imageUrl,
      userName: user?.fullName,
    });
  };

  return (
    <div className="min-h-screen w-full bg-white text-gray-900">
      {/* Navbar */}
      <div className="w-screen min-h-screen bg-gradient-to-r from-rose-100 to-teal-100">
        <header className="flex items-center justify-between px-6 py-4 relative">
          <Image 
            src={'/logo.png'}
            width={160}
            height={200} 
            alt="logo"
          />
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-4">
            <a href="#features" className="hover:underline">Features</a>
            <a href="#pricing" className="hover:underline">Pricing</a>
            <a href="#contact" className="hover:underline">Contact</a>
            {user ? (
              <div className="inline-block -mt-1">
                <UserButton/>
              </div>
            ) : (
              <Link href={'/sign-in'}>
                <Button className="bg-blue-500 text-white rounded-md cursor-pointer -mt-1">
                  Get Started
                </Button>
              </Link>
            )}
          </nav>
          {/* Mobile Menu Button */}
          <button 
            className="block md:hidden" 
            onClick={() => setIsNavOpen(!isNavOpen)}
          >
            {isNavOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          {/* Mobile Navigation */}
          {isNavOpen && (
            <nav className="absolute top-full left-0 w-full bg-white text-gray-900 flex flex-col p-4 space-y-2 shadow-md md:hidden z-50">
              <a 
                href="#features" 
                className="hover:underline" 
                onClick={() => setIsNavOpen(false)}
              >
                Features
              </a>
              <a 
                href="#pricing" 
                className="hover:underline" 
                onClick={() => setIsNavOpen(false)}
              >
                Pricing
              </a>
              <a 
                href="#contact" 
                className="hover:underline" 
                onClick={() => setIsNavOpen(false)}
              >
                Contact
              </a>
              {user ? (
                <div onClick={() => setIsNavOpen(false)}>
                  <UserButton/>
                </div>
              ) : (
                <Link href={'/sign-in'}>
                  <Button 
                    className="bg-blue-500 text-white rounded-md cursor-pointer" 
                    onClick={() => setIsNavOpen(false)}
                  >
                    Get Started
                  </Button>
                </Link>
              )}
            </nav>
          )}
        </header>
    
      {/* Hero */}
      <div className="relative w-full pt-20 pb-10">
      <section className="text-center py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 inline-flex items-center text-sm bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
            🎉 Turn PDFs into Smart Notes — Instantly
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Revolutionize Your<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
             PDF Note-Taking with AI 
            </span>
            <span className="inline-block ml-2">📝</span>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto mt-4">
          An intelligent workspace that lets you take notes, get instant answers from PDFs, and supercharge your research with AI — all in one place.
        </p>
          </h2>
          {user ? (
   
   <Link href="/dashboard">
<Button 
 className="px-4 py-2 bg-blue-500 text-white rounded-md cursor-pointer"
>
Go to Dashboard

</Button>
</Link>


) : (

<Link href="/sign-in">
<Button 
 className=" bg-blue-500 text-white rounded-md cursor-pointer"
>
 Get Started
</Button>
</Link>
)}
        </motion.div>
      </section>
      </div>
      </div> 
      {/* Features */}
      <section id="features" className="py-16 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold mb-10 text-center">Smart Features Built for Power Users</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6">
                <CardContent>
                  <div className="mb-4">
                    {feature.icon}
                  
                  </div>
                  <div className="flex items-center">
                  <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                  {feature.title === "Take notes with AI" && (
                      <span className="ml-2 px-2 py-1 text-xs font-semibold text-white bg-blue-500 rounded-full">
                        New
                      </span>
                    )}
                    </div>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 px-6">
        {/* <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-10 text-center">Pricing Plans</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => {
              if (plan.title === "Pro") {
                return (
                  <Card key={index} className="p-6 border-2 border-blue-500">
                    <CardContent>
                      <h4 className="text-2xl font-semibold mb-2">
                        {plan.title}
                        <span className="text-sm text-blue-500 ml-5">Recommended</span>
                      </h4>
                      <p className="text-gray-600 text-sm">Best for students & professionals!</p>
                      <p className="text-3xl font-bold mb-4">{plan.price}</p>
                      <ul className="space-y-2 mb-4">
                        {plan.features.map((f, i) => (
                          <li key={i} className="flex items-center">
                            <CheckCircle className="h-4 w-4 mr-2 text-green-500" /> {f}
                          </li>
                        ))}
                      </ul>
                      <Button variant="outline">Choose Plan</Button>
                    </CardContent>
                  </Card>
                );
              } else {
                return (
                  <Card key={index} className="p-6">
                    <CardContent>
                      <h4 className="text-2xl font-semibold mb-2">{plan.title}</h4>
                      <p className="text-3xl font-bold mb-4">{plan.price}</p>
                      <ul className="space-y-2 mb-4">
                        {plan.features.map((f, i) => (
                          <li key={i} className="flex items-center">
                            <CheckCircle className="h-4 w-4 mr-2 text-green-500" /> {f}
                          </li>
                        ))}
                      </ul>
                      <Button variant="outline">Choose Plan</Button>
                    </CardContent>
                  </Card>
                );
              }
            })}
          </div>
        </div> */}
<h3 className="text-3xl font-bold mb-10 text-center">Pricing Plans</h3>
          <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-center md:gap-8">
            <div
              className="rounded-2xl border border-indigo-600 p-6 shadow-xs ring-1 ring-indigo-600 sm:order-last sm:px-8 lg:p-12"
            >
              <div className="text-center">
                <h2 className="text-lg font-medium text-gray-900">
                  Pro
                  <span className="sr-only">Plan</span>
                </h2>
        
                <p className="mt-2 sm:mt-4">
                  <strong className="text-3xl font-bold text-gray-900 sm:text-4xl"> 9.99$ </strong>
        
                  <span className="text-sm font-medium text-gray-700">/One Time</span>
                </p>
              </div>
        
              <ul className="mt-6 space-y-2">
                <li className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5 text-indigo-700 shadow-sm"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
        
                  <span className="text-gray-700"> Unlimited PDF Upload </span>
                </li>
        
                <li className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5 text-indigo-700 shadow-sm"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
        
                  <span className="text-gray-700"> Unlimited Notes Taking </span>
                </li>
        
                <li className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5 text-indigo-700 shadow-sm"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
        
                  <span className="text-gray-700"> Email support </span>
                </li>
        
                <li className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5 text-indigo-700 shadow-sm"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
        
                  <span className="text-gray-700"> Help center access </span>
                </li>
              </ul>
        
              {/* <a
                href="#"
                className="mt-8 block rounded-full border border-indigo-600 bg-indigo-600 px-12 py-3 text-center text-sm font-medium text-white hover:bg-indigo-700 hover:ring-1 hover:ring-indigo-700 focus:ring-3 focus:outline-hidden"
              >
                Get Started
              </a> */}
        
              <div className='mt-5 '>
                {
                  user ? (
                    <PayPalButtons
                      onApprove={() => {onPaymentSuccess()}}
                      onCancel={() => console.log('Payment cancelled')}
                      createOrder={(data, actions) => {
                        return actions.order.create({
                          purchase_units: [
                            {
                              amount: {
                                value: 9.99,
                                currency_code: 'USD',
                              },
                            },
                          ],
                        });
                      }
                        }
                      />
                  ) : (
                    <Link href="/sign-in">
                      <Button 
                        className=" mt-8 block rounded-full border border-indigo-600 bg-indigo-600 px-12  text-center text-sm font-medium text-white hover:bg-indigo-700 hover:ring-1 hover:ring-indigo-700 focus:ring-3 focus:outline-hidden"
                      >
                        Get Started
                      </Button>
                    </Link>
                  )
                    
                }
            
              </div>
            </div>
        
            <div className="rounded-2xl border border-gray-200 p-6 shadow-xs sm:px-8 lg:p-12">
              <div className="text-center">
                <h2 className="text-lg font-medium text-gray-900">
                  Free
                  <span className="sr-only">Plan</span>
                </h2>
        
                <p className="mt-2 sm:mt-4">
                  <strong className="text-3xl font-bold text-gray-900 sm:text-4xl"> 0$ </strong>
        
                  <span className="text-sm font-medium text-gray-700">/month</span>
                </p>
              </div>
        
              <ul className="mt-6 space-y-2">
                <li className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5 text-indigo-700 shadow-sm"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
        
                  <span className="text-gray-700"> 5 pdf upload </span>
                </li>
        
                <li className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5 text-indigo-700 shadow-sm"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
        
                  <span className="text-gray-700"> Unlimited Notes Taking </span>
                </li>
        
                <li className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5 text-indigo-700 shadow-sm"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
        
                  <span className="text-gray-700"> Email support </span>
                </li>
        
                <li className="flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-5 text-indigo-700 shadow-sm"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
        
                  <span className="text-gray-700"> Help center access </span>
                </li>
              </ul>
        
              <a
                href="#"
                className="mt-8 block rounded-full border border-indigo-600 bg-white px-12 py-3 text-center text-sm font-medium text-indigo-600 hover:ring-1 hover:ring-indigo-600 focus:ring-3 focus:outline-hidden"
              >
                Current Plan
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-lg font-semibold mb-4">Menyadox AI</h4>
              {/* <Image 
                src={'/logo.png'}
                width={120}
                height={150} 
                alt="Edugentic Logo"
              /> */}
              <p className="text-sm text-gray-400">
              Revolutionize Your PDF Note-Taking with AI
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:underline">Features</a></li>
                <li><a href="#pricing" className="hover:underline">Pricing</a></li>
                {/* <li><a href="#contact" className="hover:underline">Contact</a></li> */}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
              <p className="text-sm text-gray-400">Phone: +257 61 085 970</p>
              <p className="text-sm text-gray-400">Email: abdelsalami2016@gmail.com</p>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="hover:text-gray-400">Twitter</a>
                <a href="#" className="hover:text-gray-400">LinkedIn</a>
                <a href="#" className="hover:text-gray-400">GitHub</a>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Menyadox AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

