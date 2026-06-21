import type { MMKV as MMKVType } from 'react-native-mmkv';

const { MMKV } = require('react-native-mmkv') as { MMKV: new () => MMKVType };

export const storage = new MMKV();