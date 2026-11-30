
export const ColorConfiguration = () => {
  return (
    <>
      <h3 className="text-xl font-semibold mt-8 text-black">
        Institute Brand Colors
      </h3>

      <div className="p-6 rounded-md border mt-4 border-dark_border border-opacity-60">
        <p className="text-base font-medium text-muted text-opacity-60">
          <span className="font-semibold text-lg text-black">
            1. Override Colors
          </span>
          <br />
          To change the main institute colors, edit your globals.css file.
        </p>

        <div className="py-4 px-5 rounded-md bg-dark_grey mt-8">
          <p className="text-sm text-black/60 flex flex-col gap-2">
            <span>primary: "#0B2345",</span>
            <span>secondary: "#DDA72D",</span>
            <span>grey: "#57595F",</span>
            <span>slateGray: "#F8FAFC",</span>
            <span>deepSlate: "#E8EEF5",</span>
            <span>success: "#43C639",</span>
            <span>midnight_text: "#0B2345",</span>
          </p>
        </div>
      </div>

      <div className="p-6 rounded-md border mt-4 border-dark_border border-opacity-60">
        <p className="text-base font-medium text-muted text-opacity-60">
          <span className="font-semibold text-lg text-black">
            2. Override Theme Colors
          </span>
          <br />
          For theme color changes, edit your globals.css file.
        </p>

        <div className="py-4 px-5 rounded-md bg-dark_grey mt-8">
          <p className="text-sm text-black/60 flex flex-col gap-2">
            <span>primary: "#0B2345",</span>
            <span>secondary: "#DDA72D",</span>
          </p>
        </div>
      </div>
    </>
  );
};
