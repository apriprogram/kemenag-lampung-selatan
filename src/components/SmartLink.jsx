import { Link } from 'react-router-dom';
import { isExternal, normalizeHref } from '../data/site';

/** Link yang otomatis membuka tab baru untuk alamat di luar situs. */
export default function SmartLink({ href, children, ...props }) {
  const to = normalizeHref(href) || '#';
  if (isExternal(to)) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} {...props}>
      {children}
    </Link>
  );
}
