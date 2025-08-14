import React from 'react';

const About = () => {
    const howItWorksSteps = [
        {
            icon: "👥",
            title: "Fans Want to Collaborate",
            description: "Your fans are enthusiastic about collaborating with you on your projects and supporting your creative journey."
        },
        {
            icon: "☕",
            title: "Support Through Chai",
            description: "Receive support from your fans in the form of chai purchases, directly contributing to your project funding."
        },
        {
            icon: "💡",
            title: "Create & Innovate",
            description: "Use the funding to bring your creative projects to life and share them with your supportive community."
        },
        {
            icon: "❤️",
            title: "Build Relationships",
            description: "Foster deeper connections with your audience through meaningful interactions and shared experiences."
        }
    ];

    const creatorBenefits = [
        { icon: "🎯", text: "Direct financial support from your fanbase" },
        { icon: "❤️", text: "Engage with your fans on a more personal level" },
        { icon: "⭐", text: "Access to a platform tailored for creative projects" },
        { icon: "👥", text: "Build a loyal community around your work" },
        { icon: "🏆", text: "Showcase your creativity to a global audience" }
    ];

    const fanBenefits = [
        { icon: "☕", text: "Directly contribute to the success of your favorite creators" },
        { icon: "⭐", text: "Exclusive rewards and perks for supporting creators" },
        { icon: "💬", text: "Be part of the creative process and connect with creators" },
        { icon: "🛡️", text: "Support creators in a secure and trusted environment" },
        { icon: "❤️", text: "Feel good about enabling creativity and innovation" }
    ];

    const additionalBenefits = [
        {
            title: "Collaboration Opportunities",
            icon: "🤝",
            benefits: [
                "Unlock new opportunities through collaboration with fellow creators",
                "Expand your network and reach a wider audience",
                "Combine skills and resources to create innovative projects",
                "Cross-promote with other creators in your niche"
            ]
        },
        {
            title: "Community Engagement",
            icon: "💬",
            benefits: [
                "Interact with a supportive community of like-minded individuals",
                "Receive valuable feedback and encouragement from peers",
                "Participate in discussions and events centered around your interests",
                "Join creator meetups and networking events"
            ]
        },
        {
            title: "Access to Resources",
            icon: "📚",
            benefits: [
                "Gain access to resources such as tutorials, templates, and tools",
                "Receive guidance and mentorship from experienced creators",
                "Stay updated on industry trends and best practices",
                "Access exclusive creator workshops and masterclasses"
            ]
        },
        {
            title: "Recognition & Exposure",
            icon: "🏆",
            benefits: [
                "Showcase your work to a global audience and gain recognition",
                "Feature in promotional materials and campaigns",
                "Build your portfolio and increase your credibility as a creator",
                "Get featured in our monthly creator spotlight"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
            {/* Hero Section */}
            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-6">
                        About Get Me a Chai
                    </h1>
                    <div className="max-w-4xl mx-auto">
                        <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8">
                            Get Me a Chai is a revolutionary crowdfunding platform designed for creators to fund their projects with the support of their fans. It's a space where your fans can directly contribute to your creative endeavors by buying you a chai.
                        </p>
                        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-6 py-3 rounded-full font-semibold">
                            <span className="text-xl">☕</span>
                            <span>Unlock the potential of your fanbase</span>
                        </div>
                    </div>
                </div>

                {/* How It Works Section */}
                <section className="mb-20">
                    <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">How It Works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {howItWorksSteps.map((step, index) => (
                            <div key={index} className="group">
                                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center h-full">
                                    <div className="bg-orange-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-100 transition-colors">
                                        {step.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-800 mb-4">{step.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="mb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Creator Benefits */}
                        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-8 text-black">
                            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                                <span className="text-3xl">⭐</span>
                                Benefits for Creators
                            </h2>
                            <div className="space-y-4">
                                {creatorBenefits.map((benefit, index) => (
                                    <div key={index} className="flex items-center gap-3 bg-white bg-opacity-10 rounded-lg p-3 backdrop-blur-sm">
                                        <span className="text-xl text-orange-200">{benefit.icon}</span>
                                        <span className="text-black">{benefit.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Fan Benefits */}
                        <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl p-8 text-black">
                            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                                <span className="text-3xl">❤️</span>
                                Benefits for Fans
                            </h2>
                            <div className="space-y-4">
                                {fanBenefits.map((benefit, index) => (
                                    <div key={index} className="flex items-center gap-3 bg-white bg-opacity-10 rounded-lg p-3 backdrop-blur-sm">
                                        <span className="text-xl text-blue-200">{benefit.icon}</span>
                                        <span className="text-black">{benefit.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Additional Benefits Grid */}
                <section className="mb-20">
                    <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">More Ways We Support You</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {additionalBenefits.map((section, index) => (
                            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-gray-50 rounded-lg">
                                        <span className="text-2xl">{section.icon}</span>
                                    </div>
                                    <h3 className="text-2xl font-semibold text-gray-800">{section.title}</h3>
                                </div>
                                <div className="space-y-3">
                                    {section.benefits.map((benefit, benefitIndex) => (
                                        <div key={benefitIndex} className="flex items-start gap-3">
                                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                                            <span className="text-gray-600">{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Community Section */}
                <section className="text-center bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-12 text-black">
                    <span className="text-6xl mb-6 block">🛡️</span>
                    <h2 className="text-4xl font-bold mb-6">Join Our Supportive Community</h2>
                    <p className="text-xl mb-8 max-w-3xl mx-auto text-orange-100">
                        Join a community that values creativity, diversity, and inclusivity. Find encouragement and inspiration from fellow members, collaborate on projects, and share resources for mutual growth.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <div className="bg-white bg-opacity-10 rounded-full px-6 py-3 backdrop-blur-sm">
                            <span className="text-black font-semibold">Creative & Inclusive</span>
                        </div>
                        <div className="bg-white bg-opacity-10 rounded-full px-6 py-3 backdrop-blur-sm">
                            <span className="text-black font-semibold">Supportive Network</span>
                        </div>
                        <div className="bg-white bg-opacity-10 rounded-full px-6 py-3 backdrop-blur-sm">
                            <span className="text-black font-semibold">Mutual Growth</span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;