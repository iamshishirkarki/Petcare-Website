import React from "react";

const Home = () => {
  return (
    <main className="flex flex-col gap-2 bg-[#e0d3c8]">
        <section className="relative flex h-[calc(100svh-123px)] w-full items-center justify-center overflow-hidden bg-[#FFFFFF] sm:h-[calc(100svh-129px)] lg:h-[calc(100svh-54px)]">
        <div
            className="absolute inset-x-0 bottom-0 -top-11 bg-cover bg-top bg-no-repeat"
            style={{
            backgroundImage: "url('/images/mountain.webp')",
            filter: "grayscale(1) sepia(0.35) contrast(0.95) brightness(1.1)",
            }}
        />

        <h2 className="relative -top-24 px-4 text-center text-[clamp(2.5rem,9vw,110px)] font-light leading-tight font-['Moglan'] text-[#2e1605] sm:-top-15">
            A Taste of the Himalayas
        </h2>

        <a href="#about">
            <div className= "absolute bottom-4 right-4 h-[205px] w-[calc(100%-2rem)] max-w-[550px] bg-[#F1EEE5] sm:bottom-8 sm:right-8">
                <div className="absolute inset-4 border border-[#C5BFB3]">
                    <h3 className="relative top-1 text-center  uppercase text-[11px] tracking-[2px] text-[#F07C27] font-['Roboto']">
                        The Fishtail Peaks
                    </h3>
                    <div className= "flex items-center gap-3 px-3 py-5 leading-[1.9] sm:gap-4 sm:px-4">
                        <img src="/images/fish-tail.webp" alt="Machhapuchhre, the Fishtail Mountain" className="relative top-2 h-20 w-20 shrink-0 object-cover sm:top-4 sm:h-25 sm:w-25"/>

                        <p className="pb-5 text-justify text-[12px] text-[#A9A39A] font-['Roboto'] sm:text-[13.5px]">
                            A dramatic Himalayan landmark, Machhapuchhre inspires our love of mountain craft, open trails, and the dogs who explore them.
                            
                        </p>
                        <p className="absolute bottom-2 left-24 text-[14px] text-[#F07C27] font-['Roboto'] sm:left-33">Explore Our Story →</p>
                    </div>
     
                </div>
            </div>
        </a>
       

        </section>

        <section id="about" className= "flex w-full flex-col items-center bg-[#e0d3c8] px-6 py-20 text-center text-[#2e1605]">
        <div className="relative top-10">
            <h2 className="px-3 font-['Moglan'] text-[clamp(2.5rem,6vw,65px)] uppercase tracking-wide">
                Himalayan Paws
            </h2>
            <h3 className="relative -top-2 px-3 font-['Runethia'] text-[20px] italic sm:text-[24px]">
                Inspired by the Himalayas. Made for every paw.
            </h3>
        </div>
        
            <div className="relative top-5 mt-10 max-w-[750px] px-2 font-[monospace] text-[14px] leading-[1.8] tracking-wide sm:px-0 sm:text-[16px]">
                <p>
                    Himalayan Paws brings the character of Chhurpi to a modern dog-chew concept. Our story begins high in the mountains, where milk, patience, and generations of craft shaped a treasured Himalayan tradition.
                </p>
                <p className="mt-8">
            We celebrate the communities and landscapes behind that tradition with thoughtful designs, transparent storytelling, and a focus on simple ingredients. Every detail is inspired by the bond between dogs and the people who love them.
          </p>
            </div>

<div className="relative mx-auto mt-16 grid w-full max-w-[1640px] grid-cols-1 gap-5 px-4 sm:px-8 lg:w-[calc(100%-200px)] lg:grid-cols-[2fr_1fr] lg:gap-7 lg:px-0">                <img
                    src="/images/yak_milking.webp"
                    alt="Woman milking a yak in the snowy Himalayas"
                    className="h-[300px] w-full border-3 border-white object-cover sm:h-[400px] lg:h-[590px]"
                />
                <img
                    src="/images/about-churpi.webp"
                    alt="Himalayan churpi chews on natural cloth"
                    className="h-[300px] w-full border-3 border-white object-cover sm:h-[400px] lg:h-[590px]"/>
            </div>

        </section>

        <section id="why-churpi" className="w-full bg-[#e0d3c8] h-auto">
            <div className="relative px-4 pt-12 sm:px-8 lg:px-38 lg:pt-5">
                <div className= "flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                    <div>
                        <p className="uppercase tracking-[4px] font-['Roboto']">Our Mountain Story</p>
                        <pre className="relative whitespace-pre-wrap pt-6 font-['Moglan'] text-5xl leading-[0.9] sm:text-6xl xl:text-7xl">
                        {`A Mountain
Tradition for
Curious Paws`}
                        </pre>
                    </div>
                <img src="/images/divider-dog-churpi.webp" alt="" className= "h-60 w-full max-w-[440px] border-3 border-white object-cover sm:h-80 xl:w-[40%]"/>
                </div>

                <div className="flex flex-col gap-8 pt-8 pb-16 xl:flex-row xl:justify-between xl:gap-16 xl:pt-10 xl:pb-20 2xl:gap-45">
                    <img src="/images/dog-jumping.webp" 
                    className= "h-[360px] w-full max-w-[420px] border-3 border-white object-cover sm:h-[460px] xl:h-115 xl:w-105 xl:shrink-0"/>
                    <div>
                        <p className= "text-justify text-[15px] font-['Roboto'] leading-[1.8] tracking-[1.2px]">
                        Chhurpi has deep roots in Himalayan communities, where generations have transformed milk into a cherished mountain food. Its story reflects resourcefulness, patience, and a close connection to the land.
                        </p>
                        <br />
                        <p className= "text-justify text-[15px] font-['Roboto'] leading-[1.8] tracking-[1.2px]">
                        Himalayan Paws takes inspiration from this distinctive craft and its firm, slowly dried texture. We bring the spirit of the mountains into a fresh dog-chew concept, celebrating simple ingredients and the everyday joy of sharing an adventure with your best friend.
                        </p>
                    </div>
                </div>
            
            </div>
            
    </section>
    <section className="w-full bg-[#e0d3c8] h-auto">

            
            <div className="flex min-h-[360px] w-full flex-col items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-12 sm:min-h-[420px] lg:h-145 lg:pt-10"
             style={{
            backgroundImage: "url('/images/dog-chewining.webp')",
            filter: "grayscale(1) sepia(0.35) contrast(0.95) brightness(1.1)",
            }}
            >
                <p className="text-center font-['Moglan'] text-4xl text-white sm:text-6xl lg:text-7xl">Made for the Long Haul</p>
                <p className= "mt-5 w-full max-w-155 text-center text-[14px] font-['Roboto'] leading-[1.8] tracking-[1.2px] text-white sm:text-[15px]">

                    Inspired by the firm texture of traditional Chhurpi, our mountain-born chew concept is made for satisfying moments, curious noses, and well-earned rest.
                </p>
 
            </div>
    </section>

    <section className="h-auto w-full bg-[#e0d3c8] px-4 pt-20 pb-16 sm:px-8 lg:pt-30 lg:pb-20">
        <div className="flex flex-col items-center w-full h-auto">
            <p className="text-center font-['Moglan'] text-4xl sm:text-6xl lg:text-7xl">Why Dogs Love Himalayan Paws</p>
            <p className="mt-2 text-center text-[22px] font-['Runethia'] sm:text-[25px]">A little mountain spirit in every chew</p>
            <div className="mt-10 flex h-auto w-full flex-col items-center justify-center gap-10 xl:flex-row xl:items-stretch xl:gap-12">
                <div className="flex w-full max-w-[360px] flex-col justify-around gap-8 xl:w-90 xl:gap-0">
                    <div>
                        <h3 className="mb-3 text-[18px] font-bold tracking-[1.2px] text-[#2e1605] font-['Roboto']">Simple Ingredients</h3>
                        <p className="text-[14px] text-[#2c2416cc]  font-['Roboto'] leading-[1.6] tracking-[1.1px] text-justify">Inspired by Chhurpi and its straightforward mountain recipe, with the focus on familiar ingredients and a thoughtful approach.</p>
                    </div>

                    <div>
                        <h3 className="mb-3 text-[18px] font-bold tracking-[1.2px] text-[#2e1605] font-['Roboto']">A Satisfying Chew</h3>
                        <p className="text-[14px] text-[#2c2416cc]  font-['Roboto'] leading-[1.6] tracking-[1.1px] text-justify">A firm texture inspired by traditional Chhurpi gives dogs an engaging activity for quiet afternoons and cozy evenings.</p>
                    </div>

                    <div>
                        <h3 className="mb-3 text-[18px] font-bold tracking-[1.2px] text-[#2e1605] font-['Roboto']">Rooted in Tradition</h3>
                        <p className="text-[14px] text-[#2c2416cc] font-['Roboto'] leading-[1.6] tracking-[1.1px] text-justify">Every chew concept draws on the care, patience, and mountain heritage behind generations of Himalayan craft.</p>
                    </div>
                </div>
                <div className="flex w-full max-w-[360px] flex-col items-center">
                <img src="/images/dog.png" alt="A dog enjoying a Himalayan Paws chew" className="h-[360px] w-full object-cover border-2 sm:h-125"/>
                <div className="relative bottom-4 flex items-center justify-center bg-black w-1/2 h-8">
                    <p className="text-[12px] text-[#eb7a25]">Made for Curious Paws</p>
                </div>
                </div>
                <div className="flex w-full max-w-[360px] flex-col justify-around gap-8 xl:w-90 xl:gap-0">
                    <div>
                        <h3 className="mb-3 text-[18px] font-bold tracking-[1.2px] text-[#2e1605] font-['Roboto']">Inspired by Mountain Foods</h3>
                        <p className="text-[14px] text-[#2c2416cc]  font-['Roboto'] leading-[1.6] tracking-[1.1px] text-justify">Our story begins with Chhurpi, a traditional Himalayan dairy food known for its distinctive character and place in local food culture.</p>
                    </div>

                    <div>
                        <h3 className="mb-3 text-[18px] font-bold tracking-[1.2px] text-[#2e1605] font-['Roboto']">Made for Everyday Moments</h3>
                        <p className="text-[14px] text-[#2c2416cc]  font-['Roboto'] leading-[1.6] tracking-[1.1px] text-justify">From a peaceful afternoon at home to a trail-side pause, Himalayan Paws celebrates the small moments you share.</p>
                    </div>

                    <div>
                        <h3 className="mb-3 text-[18px] font-bold tracking-[1.2px] text-[#2e1605] font-['Roboto']">A Story Worth Sharing</h3>
                        <p className="text-[14px] text-[#2c2416cc]  font-['Roboto'] leading-[1.6] tracking-[1.1px] text-justify">We celebrate the landscapes, local knowledge, and time-honored traditions that make Himalayan craft so special.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="product" className="h-auto w-full bg-[#e0d3c8] px-4 pb-16 sm:px-8 lg:pb-12">
        <div className="flex flex-col items-center">
            <p className="text-center font-['Moglan'] text-4xl sm:text-5xl lg:text-[61px]">Find Your Favorite</p>
            <p className="pb-8 text-center text-[20px] font-['Runethia'] sm:pb-10 sm:text-[22px]">Three ways to bring a little mountain spirit home.</p>
        </div>
        <div className="grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            <div className="flex h-auto w-full max-w-[400px] flex-col">
                <div className=" w-full p-1 border-1">
                    <img src="/images/orginal-bars.webp" className="h-72 w-full object-cover sm:h-80 lg:h-100" alt="orginal-bars" />
                </div>
                <div className="flex flex-col gap-2 h-auto pt-3">
                    <p className="font-['Roboto'] text-[23px]">Classic Chhurpi Chews</p>
                    <hr />
                    <p className=" text-[14px] text-[#2e1605] font-['Roboto'] tracking-[1.2px]">A timeless chew concept inspired by the firm texture of Himalayan Chhurpi.</p>
                    <button className="bg-[#F1E2D7] cursor-pointer font-['Roboto'] border-3 border-[#B05C1C] text-[13px] py-4 w-50">Discover the Chew →</button>
                </div>
            </div>

            <div className="flex h-auto w-full max-w-[400px] flex-col">
                <div className=" w-full p-1 border-1">
                    <img src="/images/flavour-bar.webp" className="h-72 w-full object-cover sm:h-80 lg:h-100" alt="orginal-bars" />
                </div>
                <div className="flex flex-col gap-2 h-auto pt-3">
                    <p className="font-['Roboto'] text-[23px]">Flavourful Mountain Bites</p>
                    <hr />
                    <p className=" text-[14px] text-[#2e1605] font-['Roboto'] tracking-[1.2px]">A fresh take on a classic chew, imagined with bright, natural flavour notes.</p>
                    <button className="bg-[#F1E2D7] cursor-pointer font-['Roboto'] border-3 border-[#B05C1C] text-[13px] py-4 w-50">Discover the Chew →</button>
                </div>
            </div>

             <div className="flex h-auto w-full max-w-[400px] flex-col">
                <div className=" w-full p-1 border-1">
                    <img src="/images/puffed-treats.webp" className="h-72 w-full object-cover sm:h-80 lg:h-100" alt="orginal-bars" />
                </div>
                <div className="flex flex-col gap-2 h-auto pt-3">
                    <p className="font-['Roboto'] text-[23px]">Puffed Trail Treats</p>
                    <hr />
                    <p className=" text-[14px] text-[#2e1605] font-['Roboto'] tracking-[1.2px]">Light, crisp bites made for little breaks between big adventures.</p>
                    <button className="bg-[#F1E2D7] cursor-pointer font-['Roboto'] border-3 border-[#B05C1C] text-[13px] py-4 w-50">Discover the Treat →</button>
                </div>
            </div>

        </div>
    </section>

    <section id="faq" className="h-auto w-full bg-[#e0d3c8] px-4 py-16 sm:px-8 sm:py-15">
        <div className="mx-auto w-full max-w-[850px]">
            <p className="text-center font-['Roboto'] text-[12px] uppercase tracking-[4px] text-[#B05C1C]">Good to Know</p>
            <h2 className="mt-3 text-center font-['Moglan'] text-4xl text-[#2e1605] sm:text-5xl lg:text-6xl">A Few Things You Might Wonder</h2>
            <div className="mt-10 space-y-3">
                <details className="border border-[#B05C1C] bg-[#F1E2D7] px-5 py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-['Roboto'] text-[15px] font-bold text-[#2e1605] sm:text-[17px]">
                        What is Chhurpi?
                        <span className="text-[22px] font-normal text-[#F07C27]">+</span>
                    </summary>
                    <p className="pt-4 font-['Roboto'] text-[14px] leading-[1.7] text-[#2c2416cc]">
                        Chhurpi is a traditional Himalayan milk food. Its firm, dried form and rich cultural roots inspire the Himalayan Paws story.
                    </p>
                </details>
                <details className="border border-[#B05C1C] bg-[#F1E2D7] px-5 py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-['Roboto'] text-[15px] font-bold text-[#2e1605] sm:text-[17px]">
                        What inspired the Himalayan Paws chew collection?
                        <span className="text-[22px] font-normal text-[#F07C27]">+</span>
                    </summary>
                    <p className="pt-4 font-['Roboto'] text-[14px] leading-[1.7] text-[#2c2416cc]">
                        The collection draws inspiration from Himalayan Chhurpi, mountain landscapes, and the craftsmanship behind traditional mountain foods.
                    </p>
                </details>
                <details className="border border-[#B05C1C] bg-[#F1E2D7] px-5 py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-['Roboto'] text-[15px] font-bold text-[#2e1605] sm:text-[17px]">
                        How can I make chew time a positive experience?
                        <span className="text-[22px] font-normal text-[#F07C27]">+</span>
                    </summary>
                    <p className="pt-4 font-['Roboto'] text-[14px] leading-[1.7] text-[#2c2416cc]">
                        Choose a chew suited to your dog and supervise them while they enjoy it. Remove small pieces, and ask your veterinarian if you are unsure what is appropriate for your pet.
                    </p>
                </details>
            </div>
        </div>
    </section>

    <section className="h-auto w-full bg-[#e0d3c8] px-4 pt-8 sm:px-8 lg:pt-10">
        <div className="relative h-auto w-full pb-5">
            <img src="/images/Hills.webp" alt="" className="h-[360px] w-full object-cover sm:h-[420px] lg:h-120"/>
            <div className="absolute inset-0 flex h-auto flex-col items-center justify-center gap-5 px-4">
                <p className="text-center font-['Moglan'] text-4xl text-white sm:text-5xl lg:text-[60px]">Let’s Explore Together</p>
                <p className="w-full max-w-110 text-center font-['Roboto'] text-[14px] text-white sm:text-[16px]">Curious about Himalayan Paws? Get in touch to share a question, learn about our mountain-inspired collection, or simply say hello.</p>
                <button id="contact" className="mt-4 w-35 cursor-pointer border-3 border-[#B05C1C] bg-[#F1E2D7] py-3 font-['Roboto'] text-[16px] sm:mt-10">Say Hello →</button>
            </div>
        </div>
    </section>


    </main>
  );
};

export default Home;