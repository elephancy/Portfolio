import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../../../data/projects";
import styles from "./notes.module.css";

const notes = {
  sidewalks: {
    field: "Mobile vision",
    intro: "A photo of a pavement hazard can also capture someone’s face or a car’s number plate. Sidewalks pairs guided photography with privacy checks so people can document an obstacle while limiting what a report reveals about bystanders.",
    stages: [
      ["Capture", "Spoken directions and haptic feedback help people frame centre, left and right views. They can retake a single photo without repeating the entire scan."],
      ["Redact", "After upload, the service checks the images for faces and licence plates. Separate detectors let the privacy checks focus on details unrelated to the hazard."],
      ["Process", "The API returns detections for the app to draw over the selected photo. Location is optional, and a retention worker manages stored reports."],
    ],
    lesson: "The phone gives immediate feedback on framing, while the server runs the detection models. This lets someone correct a poorly framed image before spending time uploading it.",
  },
  ballot: {
    field: "Community tools",
    intro: "When a watch party picks what to play next, the group needs one place to vote and a clear point when the decision is made. Ballot organises those decisions into rounds.",
    stages: [
      ["Identify", "Participants sign in through Twitch. The voting workflow can use an existing community identity without asking people to create a separate password."],
      ["Vote", "Rounds keep one decision separate from the next. Each round gives participants a common set of choices for the watch party."],
      ["Persist", "SQLite stores the ballot state on the same server as the application. The data survives application restarts without a separate database service."],
    ],
    lesson: "A community vote has a small, well-defined set of writes. Keeping them in a single database makes deployment and recovery easier to reason about.",
  },
};

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(notes).map((slug) => ({ slug }));
}

function readProject(slug: string) {
  const project = projects.find((p) => p.projectPage && p.id === slug);
  if (!project || !(slug === "sidewalks" || slug === "ballot")) notFound();
  return { project, note: notes[slug] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = readProject((await params).slug);
  const title = project.title + " · Project notes";
  const description = project.description;
  return {
    title, description, alternates: { canonical: project.liveUrl },
    openGraph: { title, description, url: project.liveUrl, type: "article" },
    twitter: { card: "summary", title, description },
  };
}

export default async function ProjectNotes({ params }: Props) {
  const { project, note } = readProject((await params).slug);
  const next = project.id === "sidewalks" ? "ballot" : "sidewalks";
  return (
    <main className={styles.page} data-project={project.id}>
      <nav><Link href="/#projects"><ArrowLeft size={16} /> Mahmoud Elfeel</Link><span>Project notes</span></nav>
      <article>
        <header>
          <small>{note.field}</small>
          <h1>{project.title}</h1>
          <p>{note.intro}</p>
          <ul>{project.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </header>
        <ol>{note.stages.map(([title, text], i) => (
          <li key={title}><small>0{i + 1}</small><h2>{title}</h2><p>{text}</p></li>
        ))}</ol>
        <aside><small>Design decision</small><p>{note.lesson}</p></aside>
      </article>
      <footer><span>Private application</span><Link href={"/projects/" + next}>
        {next === "ballot" ? "Ballot" : "Sidewalks"} <ArrowUpRight size={16} />
      </Link></footer>
    </main>
  );
}
