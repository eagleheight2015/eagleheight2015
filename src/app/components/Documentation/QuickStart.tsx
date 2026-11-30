
export const QuickStart = () => {
  return (
    <div className="pb-10 md:scroll-m-[180px] scroll-m-28" id="start">
      <h3 className="text-black text-2xl font-semibold mt-8">
        Quick Start
      </h3>

      <div className="p-6 rounded-md border mt-6 border-dark_border border-opacity-60">
        <h6 className="text-black text-lg font-medium">1. Requirements</h6>
        <p className="text-base font-medium text-muted text-opacity-60">
          Before proceeding, make sure you have the latest stable{" "}
          <a
            href="https://nodejs.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary"
          >
            Node.js
          </a>{" "}
          installed.
        </p>

        <h6 className="mt-4 mb-2 text-black font-medium text-base">
          Recommended environment:
        </h6>
        <ul className="list-disc text-muted text-opacity-60 ps-6">
          <li>Node.js 20+</li>
          <li>npm 10+</li>
        </ul>
      </div>

      <div className="p-6 rounded-md border mt-6 border-dark_border border-opacity-60">
        <h6 className="text-black text-lg font-medium">2. Install</h6>
        <p className="text-base font-medium text-muted text-opacity-60">
          Open the project package folder and install its dependencies using npm.
        </p>

        <h6 className="mt-4 mb-2 text-black text-dark font-medium text-base">
          Install with npm:
        </h6>
        <div className="py-4 px-3 rounded-md bg-dark_grey">
          <p className="text-sm text-black/60">
            <span className="text-yellow-500">cd</span> package
          </p>
          <p className="text-sm text-black/60 mt-2">npm install</p>
        </div>
      </div>

      <div className="p-6 rounded-md border mt-6 border-dark_border border-opacity-60">
        <h6 className="text-black text-lg font-medium">3. Start</h6>
        <p className="text-base font-medium text-muted text-opacity-60 mb-4">
          Once installation is complete, start the development server.
        </p>

        <div className="py-4 px-3 rounded-md bg-dark_grey">
          <p className="text-sm text-black/60">npm run dev</p>
        </div>

        <p className="text-base font-medium text-muted text-opacity-60 my-4">
          Open your browser and visit{" "}
          <span className="dark:text-black">
            http://localhost:3000
          </span>
        </p>

        <div className="py-4 px-3 rounded-md bg-dark_grey">
          <p className="text-sm text-black/60">
            {"> next dev"}
          </p>
          <p className="text-sm text-black/60 mt-6">
            {"- Next.js development server"}
          </p>
          <p className="text-sm text-black/60 mt-1">
            {"- Local: http://localhost:3000"}
          </p>
        </div>
      </div>

      <div className="p-6 rounded-md border mt-6 border-dark_border border-opacity-60">
        <h6 className="text-black text-lg font-medium">
          4. Build / Deployment
        </h6>

        <p className="text-base font-medium text-muted text-opacity-60 mb-4">
          When your website is ready, create a production build using:
        </p>

        <div className="py-4 px-3 rounded-md bg-dark_grey">
          <p className="text-sm text-black/60">npm run build</p>
        </div>

        <p className="text-base font-medium text-muted text-opacity-60 mt-6">
          Your Eagle’s Height Institute website is now ready for deployment.
        </p>
      </div>
    </div>
  );
};
