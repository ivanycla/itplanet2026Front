import type { DetailVacation } from "../types/types";



const BASEURL = import.meta.env.VITE_API_BASE_URL

export const GetDetailInfo = async (id:number):Promise<DetailVacation> =>{
    try{
        const response = await fetch (`${BASEURL}/opportunities/${id}`,{
            method:"GET",
            headers:{
                "Content-Type": "application/json",
            }
        })
        if(!response.ok) {
            throw new Error(`get detail o=info ${response.status}`)
        }
        const data = await response.json();
        return data as DetailVacation
    }

    catch(err){
        console.log(err)
        throw new Error()
    }
}
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const recommendFriend = async (friendId: number, opportunityId: number, message: string) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/networking/recommend`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ friendId, opportunityId, message }),
  });

  if (!response.ok) throw new Error("Ошибка при отправке рекомендации");
  return response.text();
};

// Также нам понадобится список друзей (предположим, такая ручка есть)
export const getMyFriends = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/networking/friends`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
};