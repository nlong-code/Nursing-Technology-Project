/*
 * Purpose: Displays a locally stored illustration representing Black healthcare
 * professionals. The image is an original vector illustration created for this project.
 */
type WorkerIllustrationProps = {
  image: "nurse" | "doctor";
  description: string;
  className?: string;
};

function WorkerIllustration({ image, description, className = "" }: WorkerIllustrationProps) {
  return (
    <img
      className={`worker-illustration ${className}`}
      src={`/images/${image}.svg`}
      alt={description}
    />
  );
}

export default WorkerIllustration;