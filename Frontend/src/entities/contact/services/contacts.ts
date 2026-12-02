import axios from 'axios'
import { API_URL } from '@/shared/config/dev'

export type ContactUser = {
  display_name: string
  public_id: number
}

export const getContacts = async (): Promise<ContactUser[]> => {
  const response = await axios.get<ContactUser[]>(`${API_URL}/contacts`, {
    withCredentials: true,
    timeout: 15000
  })
  return response.data
}

export const createContact = async (publicId: number): Promise<ContactUser> => {
  const response = await axios.post<ContactUser>(`${API_URL}/contacts`, { public_id: publicId }, {
    withCredentials: true,
    timeout: 15000
  })
  return response.data
}
