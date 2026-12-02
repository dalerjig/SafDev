import axios from 'axios'
import { API_URL } from '@/shared/config/dev'

export type FoundUser = {
  display_name: string
  public_id: number
}

export const findUser = async (publicId: number): Promise<FoundUser> => {
  const response = await axios.get<FoundUser>(`${API_URL}/users/${publicId}`, {
    withCredentials: true,
    timeout: 15000
  })
  return response.data
}
