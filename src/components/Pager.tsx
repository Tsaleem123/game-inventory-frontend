import type { ChangeEvent } from 'react';
import { Pagination } from '@mui/material';

interface Props {
  /** Current page number (starts at 1) */
  page: number;
  pageCount: number;
  onChange: (event: ChangeEvent<unknown>, page: number) => void;
}

/** Page number buttons. Hidden when everything fits on one page. */
const Pager = ({ page, pageCount, onChange }: Props) => {
  if (pageCount <= 1) return null;

  return (
    <Pagination
      count={pageCount}
      page={page}
      onChange={onChange}
      color="primary"
      shape="rounded"
      sx={{ mt: 3, '& .MuiPagination-ul': { justifyContent: 'center' } }}
    />
  );
};

export default Pager;
