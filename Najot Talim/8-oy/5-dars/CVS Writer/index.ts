import { log } from "console";
import { callbackify } from "util";

type PaymentColumn = ("id" | "amount" | "to" | "notes");

interface Payment {
  id: number;
  amount: number;
  to: string;
  notes: string;
}

