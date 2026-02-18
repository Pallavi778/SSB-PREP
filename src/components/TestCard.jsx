import { Link } from "react-router-dom";

const TestCard = ({
  title,
  description,
  image,
  icon: Icon,
  href,
}) => {
  return (
    <Link to={href} className="group block h-full">
      <div className="flex flex-col h-full rounded-xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">

        {/* ✅ PERFECT IMAGE BOX — SAME SIZE FOR ALL */}
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-muted">
          <img
            src={image}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* ✅ CONTENT */}
        <div className="flex flex-col flex-grow p-5">

          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center">
              <Icon className="text-accent" size={18} />
            </div>
            <h3 className="text-lg font-semibold leading-tight">
              {title}
            </h3>
          </div>

          <p className="text-sm text-muted-foreground flex-grow leading-relaxed">
            {description}
          </p>

          <span className="mt-4 inline-flex items-center gap-1 text-accent font-medium text-sm">
            Start →
          </span>

        </div>
      </div>
    </Link>
  );
};

export default TestCard;

