"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {  useState, useEffect } from "react";
import { createBook, getBooks, updateBook, deleteBook, Book } from "@/lib/supabase";

export default function Page() {
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [introduction, setIntroduction] = useState("");
  const [count, setCount] = useState(0);
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);

  const handleSignUp = async (e: React.FormEvent) => {
     await createBook({ name, author, introduction, count }) 
     await fetchBooks()
    setName("")
    setAuthor("")
    setIntroduction("")
    setCount(0)
  };

  const fetchBooks = async () => {
    const books = await getBooks()
    setBooks(books || [])
  }
  const removeBook = async (id: string | undefined) => {
    await deleteBook(id)
    await fetchBooks()
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">书籍信息</CardTitle>
          <CardDescription>书籍信息列表</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignUp}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="name">书名</Label>
                <Input
                  id="name"
                  placeholder="书籍名称"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="author">作者</Label>
                </div>
                <Input
                  id="author"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="introduction">简介</Label>
                </div>
                <Input
                  id="introduction"
                  required
                  value={introduction}
                  onChange={(e) => setIntroduction(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="count">数量</Label>
                </div>
                <Input
                  id="count"
                  required
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="w-full" disabled={isLoading}>
              创建书籍
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {books.map((book) => (
        <div key={book.id}>
        <CardContent>
        <p>{book.name}</p>
            <p>{book.author}</p>
            <p>{book.introduction}</p>
            <p>{book.count}</p>
            <Button className="mr-2" onClick={async () => {
                await updateBook({...book, count: book.count - 1})
                await fetchBooks()
                }}>借阅</Button>
            <Button onClick={() => removeBook(book.id)}>删除</Button>
            <hr />
        </CardContent>
        </div>
      ))}
    </div>
  );
}
