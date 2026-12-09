import { newBackgroundTab } from './workspaceBrowser.mjs';
const creator = 'https://creator.xiaohongshu.com';
async function creatorInfo(ctx, endpoint) {
    const url = creator + endpoint;
    const page = ctx.pages().findLast((tab)=>tab.url().startsWith(creator + '/'));
    const readFromProfile = async ()=>{
        const response = await ctx.request.get(url, {
            headers: {
                Referer: creator + '/'
            },
            maxRedirects: 0,
            timeout: 12000
        });
        try {
            return {
                status: response.status(),
                body: await response.json().catch(()=>null)
            };
        } finally{
            await response.dispose();
        }
    };
    return (page ? page.evaluate(async (endpoint)=>{
        if (location.origin !== new URL(endpoint).origin) throw new Error('创作平台页面已跳转。');
        const response = await fetch(endpoint, {
            credentials: 'same-origin',
            mode: 'same-origin',
            cache: 'no-store',
            redirect: 'error',
            signal: AbortSignal.timeout(12000)
        });
        return {
            status: response.status,
            body: await response.json().catch(()=>null)
        };
    }, url).catch(readFromProfile) : readFromProfile()).catch(()=>{
        throw new Error('连接小红书超时或中断。请保留独立窗口，稍后再点确认。');
    });
}
function avatarUrl(value) {
    if (typeof value !== 'string' || !/^(?:https?:)?\/\//i.test(value)) return;
    try {
        const url = new URL(value, creator);
        url.protocol = 'https:';
        return url.href;
    } catch  {
        return;
    }
}
export class ProfileLoginRequired extends Error {
}
function verifiedXhsUid(body) {
    const uid = body?.data?.userId ?? body?.data?.user_id;
    if (typeof uid === 'string' && uid.trim() && body?.success !== false && Number(body?.code ?? 0) === 0) return uid;
}
export async function identity(ctx, includeAvatar = false, retryInBackground = true) {
    let result = await creatorInfo(ctx, '/api/galaxy/user/info');
    if (retryInBackground && (result.status === 401 || result.status === 403)) {
        const page = ctx.pages().length ? await newBackgroundTab(ctx) : await ctx.newPage();
        try {
            const response = page.waitForResponse((res)=>{
                const url = new URL(res.url());
                return res.ok() && res.request().method() === 'GET' && url.origin === creator && url.pathname === '/api/galaxy/user/info';
            }, {
                timeout: 15000
            }).catch(()=>undefined);
            await page.goto(creator + '/', {
                waitUntil: 'commit',
                timeout: 15000
            }).catch(()=>{});
            const fresh = await response;
            if (fresh) result = {
                status: fresh.status(),
                body: await fresh.json().catch(()=>null)
            };
        } finally{
            await page.close().catch(()=>{});
        }
    }
    if ([
        401,
        403
    ].includes(result.status) || result.body?.code === -100) throw new ProfileLoginRequired('小红书尚未确认此独立窗口的登录。请在影萌打开的窗口进入创作服务平台首页，再点确认。');
    const body = result.body;
    const info = body?.data;
    const uid = verifiedXhsUid(body);
    if (result.status !== 200 || !uid) throw new Error('小红书暂未返回可核对的账号身份。请在独立窗口刷新创作服务平台首页，加载完成后再点确认。');
    let avatar = [
        info.avatar,
        info.userAvatar,
        info.user_avatar,
        info.avatarUrl,
        info.avatar_url,
        info.image,
        info.images?.[0]
    ].map(avatarUrl).find(Boolean);
    if (includeAvatar && !avatar) {
        const response = await creatorInfo(ctx, '/api/galaxy/creator/home/personal_info').catch(()=>undefined);
        const detail = response?.body?.data;
        if (response?.status === 200 && (detail?.user_id ?? detail?.userId) === uid) avatar = avatarUrl(detail.avatar);
    }
    return {
        uid,
        nickname: String(info.userName || info.user_name || info.nickname || info.name || uid),
        avatar
    };
}
