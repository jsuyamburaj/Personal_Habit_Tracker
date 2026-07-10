import { Button as BsButton } from 'react-bootstrap';

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  ...props 
}) {
  const variantMap = {
    primary: 'primary',
    secondary: 'secondary',
    success: 'success',
    danger: 'danger',
    warning: 'warning',
    info: 'info',
    dark: 'dark',
    light: 'light',
    link: 'link',
    outline: 'outline-primary'
  };

  return (
    <BsButton
      variant={variantMap[variant] || variant}
      size={size}
      className={className}
      {...props}
    >
      {children}
    </BsButton>
  );
}