import { Payment } from "../types/payment";
import { StatusBadge, Table, TableCell, TableHeaderWrapper, TableRow } from "./components";
import { PaymetsTableHeader } from "./PaymentsTableHeader";

export const PaymentsTable = ({ payments }: { payments: Payment[] }) => {
    return (<Table>
        <TableHeaderWrapper>
        <PaymetsTableHeader />
        </TableHeaderWrapper>
        {payments && payments.map((payment: Payment) => (
            <TableRow key={payment.id}>
                <TableCell>{payment.id}</TableCell>
                <TableCell>{payment.date}</TableCell>
                <TableCell>{payment.amount}</TableCell>
                <TableCell>{payment.customerName}</TableCell>
                <TableCell>{payment.currency}</TableCell>
                <TableCell><StatusBadge status={payment.status} >{payment.status}</StatusBadge></TableCell>
            </TableRow>
        ))}

    </Table>);
};