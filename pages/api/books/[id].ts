import dbConnect from "@/lib/dbConnect";
import Book from "@/models/Book";
import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const { method } = req;

  await dbConnect();

  switch (method) {
    case "PUT":
      try {
        const book = await Book.findByIdAndUpdate(req.query.id, req.body, {
          new: true,
          runValidators: true,
        });
        if (!book) {
          return res.status(404).json({ success: false });
        }
        return res.status(200).json({ success: true, data: book });
      } catch (error) {
        return res.status(400).json({ success: false});
      }
      break
    case "DELETE":
      try {
        const deletedBook = await Book.findByIdAndDelete(req.query.id);
        if (!deletedBook) {
          return res.status(404).json({ success: false });
        }
        return res.status(200).json({ success: true, data: {} });
      } catch (error) {
        return res.status(400).json({ success: false});
      }
      break
    default:
      return res.status(404).json({ success: false });
  }
}
