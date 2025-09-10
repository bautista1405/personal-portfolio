import Link from "next/link";

export default function Page() {
    return (
      <section>
        <h1 className="font-medium text-2xl mb-8 tracking-tighter">my projects</h1>
        <p className="prose prose-neutral dark:prose-invert mb-5">
          Building while learning has always been <i>the</i> way for me. Here are a few projects that helped me learned a lot of interesting
          things.
        </p>
  
        <hr/>

        <h1 className="font-medium text-xl tracking-tighter mt-10">Maze</h1>
        <h3 className="font-medium text-sm mb-8 tracking-tighter text-gray-500">June 2024 - Today</h3>
        <p className="prose prose-neutral dark:prose-invert mb-5">
          A SaaS for personal productivity leveraging AI for studying, practicing and interviewing: deep research, take notes 
          (trad & diagrams), do interviews on chosen topics, chat with your files, generate learning paths with quizzes about
          anything you want to learn and create podcasts from PDFs for learning on the go. All with a gamified experience.
          Learning about:
        </p>
        <div className="prose prose-neutral dark:prose-invert mb-5">
            <ul>
                <li><i>Gamification</i></li>
                <li><i>AI with multi-modal content</i></li>
                <li><i></i>Legally setting a corporation</li>
                <li><i>Growth strategies</i></li>
                <li><i>Setting up Stripe subscriptions</i></li>
            </ul>
            <p><i>Note: You can check the <a href='https://maze.academy' target="_blank" rel="noopener noreferrer">MVP</a>.</i></p>
        </div>
  
        <hr/>

        <h1 className="font-medium text-xl tracking-tighter mt-10">Buk</h1>
        <h3 className="font-medium text-sm mb-8 tracking-tighter text-gray-500">June 2024 - October 2024</h3>
        <p className="prose prose-neutral dark:prose-invert mb-5">
          A web app that helps small, rising businesses with their inventories alongside their finances.
          Manage customers, providers, stock, purchases and invoicing in one place, while having insights about your business at hand.
          As of now, the business have a few clients in my local town.
          Learned about:
        </p>
        <div className="prose prose-neutral dark:prose-invert mb-5">
            <ul>
                <li><i>Sales</i></li>
                <li><i>SEO Optimization for ranked words</i></li>
                <li><i>Defining an ideal client, talking to them, making it customer-first</i></li>
                <li><i>Shipping/iterating speed as a game-changer concept/practice</i></li>
            </ul>
            <p><i>Note: You can check it <a href='https://buk.lat' target="_blank" rel="noopener noreferrer">here</a>. (Currently in spanish only).</i></p>
        </div>
  
        <hr/>
  
        <h1 className="font-medium text-xl tracking-tighter mt-10">Smarty AI</h1>
        <h3 className="font-medium text-sm mb-8 tracking-tighter text-gray-500">2022 - 2023</h3>
        <p className="prose prose-neutral dark:prose-invert mb-5">
          This is a web app that focuses on smart contracts analysis, leveraging AI. This was a very interesting endeavor. I learned about:
        </p>
        <div className="prose prose-neutral dark:prose-invert mb-5">
            <ul>
                <li><i>Solidity and the EVM</i></li>
                <li><i>AI models, closed-source and open-source</i></li>
                <li><i>embedding, prompting, training, vectorization</i></li>
                <li><i>smart contract security and auditing, even ventured myself into public contests in Code4rena, Sherlock</i></li>
                <li><i>fuzzers like Echidna, Medusa and the one built-in from Foundry</i></li>
                <li><i>implemented Paypal's payments</i></li>
            </ul>
            <p><i>Note: You can check some shadow audits I did <a href='https://github.com/0xwolficy/security-reviews' target="_blank" rel="noopener noreferrer">here</a>. Also you can check the <a href='https://main--inquisitive-bonbon-e8a550.netlify.app/' target="_blank" rel="noopener noreferrer">web app</a></i></p>
        </div>
  
        <hr/>
  
        <h1 className="font-medium text-xl tracking-tighter mt-8">Ruvits</h1>
        <h3 className="font-medium text-sm mb-8 tracking-tighter text-gray-500">Founder | 2021</h3>
        <p className="prose prose-neutral dark:prose-invert mb-5">
          I started this side project when I heard about <i>Gumroad</i>. I wondered how difficult would be to build something similar but for 
          <i>Argentina</i>. Then I realized that the main thing I was going to need was a payment processor, so I turned to <i>MercadoPago</i>, 
          the most well-known and widely used digital wallet. I ended up being selected to join a startup accelerator program for LATAM founders.
          What I learned:
        </p>
        <div className="prose prose-neutral dark:prose-invert mb-5">
            <ul>
                <li><i>MercadoPago as payment processor implementing marketplace mode to be able to charge on users' behalf for their products, charging a small fee per transaction (2%)</i></li>
                <li><i> App hosting on Vercel with NextJS. Single server hosted on AWS EC2 to support the upload of large files to be stored on S3.</i></li>
                <li><i>Helped ~100 creators sell their content</i></li>
                <li><i>Experimented with MongoDB</i></li>
            </ul>
            <p><i>Note: I found this old deployment <a href='https://ruvits-client-git-main-iceman14.vercel.app/' target="_blank" rel="noopener noreferrer">link</a></i></p>
        </div>

        <hr/>

        <h1 className="font-medium text-xl tracking-tighter mt-8">IT Resources</h1>
        <h3 className="font-medium text-sm mb-8 tracking-tighter text-gray-500">2021</h3>
        <p className="prose prose-neutral dark:prose-invert mb-5">
          This was one of my first projects into my first coding months, as I wanted to give a little back to the community.
         <br/>
         <br/>
         <i>Note: It's outdated but you can check it out <a href='https://it-resources.vercel.app/' target="_blank" rel="noopener noreferrer">here</a> (spanish)</i> 
        </p>

        <hr/>

        <h1 className="font-medium text-xl tracking-tighter mt-8">Tecnovizion</h1>
        <h3 className="font-medium text-sm mb-8 tracking-tighter text-gray-500">2020</h3>
        <p className="prose prose-neutral dark:prose-invert mb-5">
          I got started with this initiative at the beginning of the global pandemic, as I wanted to spread the word out about blockchain, crypto and web3. Website and Instagram page.
          Latest news, courses and trends.
         <br/>
         <br/>
         <i>Note: You can check out the <a href="https://www.instagram.com/tecnovizionarg/" target="_blank">Instagram page</a> (spanish)</i>
        </p>
      </section>
    );
  }