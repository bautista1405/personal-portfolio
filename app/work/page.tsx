import Link from "next/link";
import { GoLinkExternal } from "react-icons/go";

export default function Page() {
  return (
    <section>
      <h1 className="font-medium text-2xl mb-8 tracking-tighter">my work</h1>
      <p className="prose prose-neutral dark:prose-invert mb-5">
        Throughout my whole career I've been focused on always be learning something new: tech, paradigms, methodologies, 
        perspectives. Learn from people, from my peers. Also <Link href='/projects'><b>building</b></Link> with what I learned has been equally important to me.
      </p>

      <hr/>

      <h1 className="font-medium text-xl tracking-tighter mt-10">Epidata</h1>
      <h3 className="font-medium text-sm mb-8 tracking-tighter text-gray-500">Fullstack Engineer | October 2024 - Today</h3>
      <p className="prose prose-neutral dark:prose-invert mb-5">
        <ul>
          <li>In charge of a proxy server communicating with several microservices and clients, consuming and distributing data, to keep all synchronized and consistent across every client and server</li>
          <li>Documentation and implementation of a Kubernetes cluster to monitor microservices, while using Prometheus and Grafana to gather data and provide insights, respectively</li>
          <li>Synchronization of data between local clients led to the ease of adoption for clients with several store branches</li>
        </ul>
      </p>

      <hr/>

      <h1 className="font-medium text-xl tracking-tighter mt-10">HackCTF</h1>
      <h3 className="font-medium text-sm mb-8 tracking-tighter text-gray-500">Fullstack Engineer | July, 2022 - September 2024</h3>
      <p className="prose prose-neutral dark:prose-invert mb-5">
        <ul>
          <li>Implementation of AWS Lambda functions for a more performant event-driven architecture while providing automatic scaling and execution-time charges only. Also providing high availability and high fault-tolerance.</li>
          <li>Reduced load time for performance metrics like LCP (≤ 2.5 seconds) and CLS (≤ 0.1).</li>
          <li>Built a 0-1 product.</li>
        </ul>
      </p>

      <hr/>

      <h1 className="font-medium text-xl tracking-tighter mt-8">Alkemy</h1>
      <h3 className="font-medium text-sm mb-8 tracking-tighter text-gray-500">Frontend Developer | October, 2021 - December 2021</h3>
      <p className="prose prose-neutral dark:prose-invert mb-5">
        Internship where I worked with a team of 5-6 devs, a tech-lead and a scrum master. Focused on ReactJS.
      </p>

    </section>
  );
}
