export default function ActionButton(props) {
  const {
    label,
    onClick,
    color = "green",
    disabled = false,
    className = "",
    icon = null,
  } = props;

  const baseStyle = `px-4 py-2 rounded-lg transition font-semibold cursor-pointer`;

  const colorVariants = {
    green: "bg-green-600 hover:bg-green-700 focus:ring-green-500",
    red: "bg-red-600 hover:bg-red-700 focus:ring-red-500",
    blue: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500",
    gray: "bg-gray-600 hover:bg-gray-700 focus:ring-gray-500",
  };

  return (
    <button
      class={`${baseStyle} ${colorVariants[color] || colorVariants.green} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      <div class="flex items-center space-x-2">
        {icon && <span>{icon}</span>}
        <span>{label}</span>
      </div>
    </button>
  );
}
