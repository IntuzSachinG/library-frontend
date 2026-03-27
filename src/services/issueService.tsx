import API from "@/utils/api";

export const issueBook = (bookId: string) =>
  API.post("/issues/user-issue-book", { bookId });

export const returnBook = (id: string) =>
  API.patch(`/issues/user-return-book/${id}/return`);

export const getMyIssues = () => API.get("/issues/user-see-issue-book-record");

// export const getAllIssues = () => API.get("/issues"); 
export const getAllIssues = (params: any) =>
API.get("/issues", { params });

export const deleteIssue = (id: string) => 
  API.delete(`/issues/${id}`);
