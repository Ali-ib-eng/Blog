import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import postsData from './posts.json'

export type TagColor =
  | 'purple'
  | 'blue'
  | 'pink'
  | 'sky'
  | 'green'
  | 'navy'
  | 'orange'
  | 'rose'

export interface Category {
  name: string
  color: TagColor
}

export interface PostSection {
  heading?: string
  image?: string
  caption?: string
  content: string
}

export interface Post {
  id: number
  title: string
  excerpt: string
  excerptMore?: string
  author: string
  date: string
  image: string
  categories: Category[]
  sections: PostSection[]
}

interface BlogState {
  posts: Post[]
  currentPage: number
}

const initialState: BlogState = {
  posts: postsData as Post[],
  currentPage: 1,
}

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    setPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
  },
})

export const { setPage } = blogSlice.actions
export default blogSlice.reducer