import admin from 'firebase-admin';
import serviceAccount from './serviceAccountKey.js'

if (!admin.apps.length) {