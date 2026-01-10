"use client"
import Product from '@/components/Product'
import { useParams } from 'next/navigation'
import React from 'react'

const page = () => {
    const param = useParams()
    // console.log(param.id)
  return (
    <>
    {param?.id && <Product id={Number(param?.id)}/>}
    </>
  )
}

export default page