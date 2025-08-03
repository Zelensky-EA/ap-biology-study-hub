import React from 'react';

const GuideSection: React.FC<{title: string, children: React.ReactNode}> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 mb-8">
    <h2 className="text-2xl font-display font-bold text-brand-teal mb-4 border-b-2 border-brand-teal/20 pb-2">{title}</h2>
    <div className="space-y-4 text-brand-text leading-relaxed text-base font-sans">
      {children}
    </div>
  </div>
);

const TaskVerb: React.FC<{verb: string, definition: string}> = ({ verb, definition }) => (
    <div className="bg-slate-100 p-4 rounded-lg shadow-inner border border-slate-200">
        <h4 className="font-display font-bold text-brand-text">{verb}</h4>
        <p className="text-sm text-slate-700 mt-1 font-sans">{definition}</p>
    </div>
);

const ToolCard: React.FC<{title: string, description: string}> = ({ title, description }) => (
    <div className="bg-slate-100 p-4 rounded-lg shadow-inner border border-slate-200">
        <h4 className="font-display font-bold text-brand-text">{title}</h4>
        <p className="text-sm text-slate-700 mt-1 font-sans">{description}</p>
    </div>
);

const Tip: React.FC<{children: React.ReactNode}> = ({children}) => (
    <div className="flex items-start gap-3">
        <span className="text-brand-teal font-bold text-xl mt-0.5">✓</span>
        <p>{children}</p>
    </div>
);


const ExamSuccessGuide: React.FC = () => {
  return (
    <div className="p-4 md:p-6 animate-fade-in bg-brand-off-white text-brand-text rounded-xl">
      <header className="mb-6">
        <h1 className="text-4xl font-display font-extrabold mb-1 text-brand-text">AP Biology Exam Success Guide</h1>
        <p className="text-lg text-slate-600 font-sans">Key strategies and insights to help you excel on exam day.</p>
      </header>

      <GuideSection title="Exam Format & Pacing Strategy">
        <p>The AP Biology Exam is a hybrid assessment. The multiple-choice section is fully digital on the Bluebook™ app, while the free-response section is handwritten based on on-screen prompts. A paper-based equation sheet will be provided for your use throughout the exam.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
                <h3 className="font-display font-bold text-lg text-brand-text">Section I: Multiple-Choice (MCQ)</h3>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-slate-700">
                    <li><strong>60 Questions</strong></li>
                    <li><strong>90 Minutes</strong></li>
                    <li><strong>Fully Digital on Bluebook™ App</strong></li>
                    <li>Individual questions and sets with stimulus material (data, diagrams).</li>
                    <li className="font-semibold text-brand-teal">Pacing: Aim for an average of <strong className="font-extrabold">1.5 minutes</strong> per question.</li>
                </ul>
            </div>
            <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
                <h3 className="font-display font-bold text-lg text-brand-text">Section II: Free-Response (FRQ)</h3>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-slate-700">
                    <li><strong>6 Questions</strong> (2 long, 4 short)</li>
                    <li><strong>90 Minutes</strong></li>
                    <li><strong>Read on-screen, write answers by hand.</strong></li>
                    <li>Assesses application of knowledge and scientific reasoning.</li>
                    <li className="font-semibold text-brand-teal">Pacing: Budget <strong className="font-extrabold">~2.5 minutes per point</strong>. A graphing question takes ~7-10 mins.</li>
                </ul>
            </div>
        </div>
      </GuideSection>
      
      <GuideSection title="Navigating the Digital Exam (Bluebook™ App)">
        <p>The digital format provides several tools to help you during the exam, especially for the MCQ section. Familiarize yourself with these tools before exam day to use them efficiently.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            <ToolCard title="Annotate" description="Highlight text within the test and add notes to yourself."/>
            <ToolCard title="Mark for Review" description="Flag questions you are unsure about to easily revisit them later."/>
            <ToolCard title="Answer Eliminator" description="Cross out multiple-choice options you know are incorrect to narrow your focus."/>
            <ToolCard title="Line Reader" description="Helps you focus by highlighting one line or a section of text at a time."/>
            <ToolCard title="Calculator" description="An integrated Desmos graphing calculator is available for use."/>
            <ToolCard title="Reference Sheet" description="The official AP Biology Equations and Formulas sheet is built into the app."/>
        </div>
      </GuideSection>

      <GuideSection title="Mastering the Multiple-Choice (MCQ)">
        <Tip><strong>Read the stimulus first.</strong> Before tackling the questions, carefully analyze any accompanying text, graph, or diagram. Understand the context fully.</Tip>
        <Tip><strong>Use the Answer Eliminator tool.</strong> Actively crossing out incorrect options is one of the most powerful strategies to increase your accuracy.</Tip>
        <Tip><strong>Watch your time.</strong> Stick to the 1.5-minute-per-question average. If a question is taking too long, mark it for review and move on.</Tip>
        <Tip><strong>Answer every question.</strong> There is no penalty for guessing. Make your most educated guess on any questions you're unsure about.</Tip>
      </GuideSection>

       <GuideSection title="Conquering the Free-Response (FRQ)">
        <p className="font-bold text-brand-text">Official Advice from the Head of AP Biology at College Board:</p>
        <div className="bg-brand-teal/10 p-4 my-4 rounded-lg border border-brand-teal/20 shadow-inner">
            <ul className="list-disc list-inside space-y-2 text-brand-text/90">
                <li><strong className="text-brand-text">Read the stimulus material first</strong> before you read the questions. Understand the experiment or scenario completely.</li>
                <li>Write concisely. Long FRQs should be answered in <strong className="text-brand-text">no more than 9 sentences.</strong></li>
                <li>Short FRQs are even more direct, requiring <strong className="text-brand-text">no more than 4 sentences.</strong></li>
                <li>Focus on directly answering the prompt. Do not write introductory or concluding paragraphs.</li>
            </ul>
        </div>
        <p><strong className="text-brand-text">FRQ Question Breakdown:</strong></p>
         <ul className="list-decimal list-inside space-y-1 text-sm text-slate-700">
            <li><strong>Question 1:</strong> Interpreting and Evaluating Experimental Results</li>
            <li><strong>Question 2:</strong> Interpreting and Evaluating Experimental Results with Graphing</li>
            <li><strong>Question 3:</strong> Scientific Investigation</li>
            <li><strong>Question 4:</strong> Conceptual Analysis</li>
            <li><strong>Question 5:</strong> Analyze Model or Visual Representation</li>
            <li><strong>Question 6:</strong> Analyze Data</li>
        </ul>
      </GuideSection>

      <GuideSection title="Understanding AP 'Power Words' (Task Verbs)">
        <p>The verb used in a prompt tells you exactly what you need to do. Understanding them is key to earning full points.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            <TaskVerb verb="Calculate" definition="Perform mathematical steps to arrive at a final answer. Show your work." />
            <TaskVerb verb="Describe" definition="Provide the relevant characteristics of a specified topic." />
            <TaskVerb verb="Explain" definition="Provide information about how or why a relationship or process occurs, using evidence and reasoning." />
            <TaskVerb verb="Identify" definition="Indicate or provide information about a specified topic, without elaboration." />
            <TaskVerb verb="Justify" definition="Provide evidence to support a claim and explain how that evidence supports the claim." />
            <TaskVerb verb="Make a claim" definition="Make an assertion that is based on evidence or knowledge." />
            <TaskVerb verb="Predict/Propose" definition="Predict the causes or effects of a change in a system." />
            <TaskVerb verb="Evaluate" definition="Judge or determine the significance or worth of information or evidence." />
            <TaskVerb verb="Construct/Draw" definition="Create a diagram, graph, or representation that illustrates a concept." />
        </div>
      </GuideSection>

    </div>
  );
};

export default ExamSuccessGuide;