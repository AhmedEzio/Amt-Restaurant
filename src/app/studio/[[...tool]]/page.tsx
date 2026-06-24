'use client'

import { NextStudio } from 'next-sanity/studio'
import config from '../../../../sanity.config'

import { apiVersion } from '../../../../sanity/env'

export default function StudioPage() {
  console.log('Sanity Config values:')
  console.log('projectId:', config.projectId)
  console.log('dataset:', config.dataset)
  console.log('apiVersion:', apiVersion)
  return <NextStudio config={config} />
}
