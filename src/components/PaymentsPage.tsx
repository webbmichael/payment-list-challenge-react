import { Container, TableWrapper} from './components'
import { API_URL } from '../constants/index'
import axios from "axios";

import { useQuery } from "@tanstack/react-query";
import { PaymentsTable } from "./PaymentsTable";

const fetchPayments = async () => {
  const { data } = await axios.get(API_URL, { params: { page: 1, pageSize: 5 } });
  return data;

}

export const PaymentsPage = () => {
  const {data} = useQuery({queryKey: ['payments'], queryFn: fetchPayments});


  return <Container>
    <TableWrapper>
        <PaymentsTable payments={data?.payments || []} />
    </TableWrapper>
  </Container>;
};
