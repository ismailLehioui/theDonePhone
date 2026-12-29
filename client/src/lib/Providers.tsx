'use client';
import { store } from '@/redux/store';
import { Provider } from 'react-redux';
import { ConfigProvider } from 'antd';
import { antdTheme } from '@/styles/antdTheme';
import StyledComponentsRegistry from './AntdRegistry'
import { useEffect } from 'react'
import { markAppHydrated } from './hydration'

const Providers = ({ children }: { children: React.ReactNode }) => {
    useEffect(markAppHydrated, [])
    return (
        <Provider store={store}>
            <StyledComponentsRegistry>
                <ConfigProvider theme={antdTheme}>
                    {children}
                </ConfigProvider>
            </StyledComponentsRegistry>
        </Provider>
    )
}

export default Providers