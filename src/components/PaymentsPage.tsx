import { ClearButton, Container, ErrorBox, FilterRow, SearchButton, SearchInput, Select, TableWrapper } from './components'
import { API_URL, CURRENCIES } from '../constants/index'
import axios from "axios";

import { useQuery } from "@tanstack/react-query";
import { PaymentsTable } from "./PaymentsTable";
import { useEffect, useState } from 'react';
import { I18N } from '../constants/i18n';
import { getPaymentsError } from '../helpers/getPaymentsError';
import { Filters } from '../types/filters';

const fetchPayments = async (search: string = '') => {
  console.log('Fetching payments with search:', search);
  const { data } = await axios.get(API_URL, { params: { page: 1, pageSize: 5, search: search } });
  return data;

}

export const PaymentsPage = () => {
const [draftFilters, setDraftFilters] = useState<Filters>({ search: '', currency: '' });
const [appliedFilters, setAppliedFilters] = useState<Filters>({ search: '', currency: '' });

  const [error, setError] = useState<string | null>(null);
  const { data, error: queryError } = useQuery({ queryKey: ['payments', appliedFilters], queryFn: () => fetchPayments(appliedFilters.search) });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilters({ ...draftFilters });
  }

  const handleClear = () => {
    setDraftFilters({ search: '', currency: '' });
    setAppliedFilters({ search: '', currency: '' });
  }

  useEffect(() => {
   const errorMessage =  getPaymentsError(queryError, data, appliedFilters.search);
   setError(errorMessage);
  }, [data, queryError]);



  return <Container>
    <form role="search" onSubmit={handleSearch}>
      <FilterRow>
        <SearchInput
          value={draftFilters.search}
          onChange={(e) => setDraftFilters({ ...draftFilters, search: e.target.value })}
          placeholder={I18N.SEARCH_PLACEHOLDER}
          aria-label={I18N.SEARCH_LABEL}
        />
        <Select
          value={draftFilters.currency}
          onChange={(e) => setDraftFilters({ ...draftFilters, currency: e.target.value })}
          aria-label={I18N.CURRENCY_FILTER_LABEL}>
          <option value="">{I18N.CURRENCIES_OPTION}</option>
          {CURRENCIES.map((currency) => (
            <option key={currency} value={currency}>{currency}</option>
          ))}
        </Select>
        <SearchButton type="submit">{I18N.SEARCH_BUTTON}</SearchButton>
        <ClearButton onClick={handleClear}>
          {I18N.CLEAR_FILTERS}
        </ClearButton>
      </FilterRow>
    </form>

    {error && (
      <ErrorBox>{error}</ErrorBox>
    )}
    <TableWrapper>
      <PaymentsTable payments={data?.payments || []} />
    </TableWrapper>
  </Container>;
};
