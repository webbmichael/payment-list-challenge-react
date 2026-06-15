import { ClearButton, Container, ErrorBox, FilterRow, PaginationButton, PaginationRow, SearchButton, SearchInput, Select, Spinner, TableWrapper } from './components'
import { CURRENCIES } from '../constants/index'
import { PaymentsTable } from "./PaymentsTable";
import { I18N } from '../constants/i18n';
import { usePayments } from '../hooks/usePayments';

export const PaymentsPage = () => {
  const {
    draftFilters,
    setDraftFilters,
    pagination,
    setPagination,
    data,
    errorMessage,
    isLoading,
    isFetching,
    handleSearch,
    handleClear,
  } = usePayments();

  const totalPages = data ? Math.ceil(data.total / data.pageSize) : 1;

console.log('data',data)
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
        <SearchButton disabled={isFetching} type="submit">{I18N.SEARCH_BUTTON}</SearchButton>
        <ClearButton disabled={isFetching} onClick={handleClear}>
          {I18N.CLEAR_FILTERS}
        </ClearButton>
      </FilterRow>
    </form>

    {errorMessage && (
      <ErrorBox>{errorMessage}</ErrorBox>
    )}
    <TableWrapper>
      {!errorMessage &&
        <>
          <PaymentsTable isLoading={isLoading} payments={data?.payments || []} />
            <PaginationRow >
              <PaginationButton onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })} disabled={isFetching || (data ? pagination.page <= 1 : true)}>
                {I18N.PREVIOUS_BUTTON}
              </PaginationButton>
              <span>{I18N.PAGE_LABEL} {data ? data.page : 1}</span>
              <PaginationButton onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })} disabled={isFetching || (data ? pagination.page >= totalPages : true)}>
                {I18N.NEXT_BUTTON}
              </PaginationButton>
            </PaginationRow>
        </>
      }
    </TableWrapper>
  </Container>;
};
