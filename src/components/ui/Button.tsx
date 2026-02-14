interface ButtonProps {
  label: boolean | string;
  onClick?: () => void;
  className?: string;
  loading?: boolean;
  applied?: boolean;
}

const Button = ({ label, onClick, className, loading, applied }: ButtonProps) => {
  return (
    <div className={className} onClick={onClick}>
      {loading ? 'Processing...' : label}
      {applied ? 'Applied': '' }
    </div>
  );
};

export default Button;
