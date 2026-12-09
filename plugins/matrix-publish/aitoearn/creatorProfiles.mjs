import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { newBackgroundTab, officialPage, waitForCreatorLogin, workspaceDataRoot } from './workspaceBrowser.mjs';
import { publishCreatorPost } from './creatorPost.mjs';
const sites = {
    douyin: {
        home: 'https://creator.douyin.com/',
        identity: '/web/api/media/user/info/'
    },
    KWAI: {
        home: 'https://cp.kuaishou.com/',
        identity: '/rest/cp/creator/pc/home/infoV2'
    },
    wxSph: {
        home: 'https://channels.weixin.qq.com/platform',
        identity: '/cgi-bin/mmfinderassistant-bin/auth/auth_data'
    }
};
const editors = {
    douyin: 'https://creator.douyin.com/creator-micro/content/upload',
    KWAI: 'https://cp.kuaishou.com/article/publish/video',
    wxSph: 'https://channels.weixin.qq.com/platform/post/create'
};
async function saveCreatorVideoDraft(page, platform, payload) {
    if (!payload || typeof payload.title !== 'string' || typeof payload.body !== 'string' || typeof payload.video !== 'string') throw new Error('缺少视频或草稿文案。');
    const prefix = /^data:(video\/(?:mp4|quicktime|webm|x-m4v));base64,/.exec(payload.video);
    if (!prefix || payload.video.length > 60 * 1024 * 1024 + prefix[0].length) throw new Error('请使用 45 MB 以内的 MP4、MOV 或 WebM 视频。');
    const buffer = Buffer.from(payload.video.slice(prefix[0].length), 'base64');
    if (!buffer.length) throw new Error('视频文件为空。');
    const editor = editors[platform];
    await page.goto(editor, {
        waitUntil: 'domcontentloaded',
        timeout: 30000
    });
    await page.bringToFront();
    const origin = new URL(editor).origin;
    if (new URL(page.url()).origin !== origin) throw new Error('请先在官方创作者窗口登录所选账号。');
    let form = page;
    const uploadSelector = 'input[type=file][accept*="video" i], input[type=file][accept*="mp4" i]';
    const embedded = page.locator(`iframe[src^="${origin}/"], iframe[src^="/"]:not([src^="//"])`).contentFrame();
    const input = page.locator(uploadSelector).first();
    try {
        if (platform === 'wxSph') {
            form = await Promise.any([
                input.waitFor({
                    state: 'attached',
                    timeout: 20000
                }).then(()=>page),
                embedded.locator(uploadSelector).first().waitFor({
                    state: 'attached',
                    timeout: 20000
                }).then(()=>embedded)
            ]);
        }
        const upload = form.locator(uploadSelector).first();
        const element = await upload.elementHandle({
            timeout: 20000
        });
        const frame = element && await element.ownerFrame();
        if (!element || !frame || new URL(frame.url()).origin !== origin) throw new Error('无法确认官网上传控件。');
        const ext = prefix[1] === 'video/quicktime' ? 'mov' : prefix[1].split('/')[1].replace('x-', '');
        await element.setInputFiles({
            name: 'video.' + ext,
            mimeType: prefix[1],
            buffer
        });
        const title = form.getByPlaceholder(/标题|作品名称/).first();
        const body = form.locator('[contenteditable="true"]:visible, textarea[placeholder*="描述"]:visible, textarea[placeholder*="介绍"]:visible').first();
        const save = form.getByText(/^(?:存草稿|存为草稿|暂存草稿|保存为草稿|保存草稿|保存[至到]草稿箱|存入草稿箱)$/).filter({
            visible: true
        });
        await save.waitFor({
            state: 'visible',
            timeout: 120000
        });
        if (await title.isVisible()) {
            await title.fill(payload.title);
            if (payload.body) await body.fill(payload.body, {
                timeout: 8000
            });
        } else {
            await body.fill([
                payload.title,
                payload.body
            ].filter(Boolean).join('\n\n'), {
                timeout: 8000
            });
        }
        const receipt = form.getByText(/^(?:草稿保存成功|保存草稿成功|草稿已保存|已(?:成功)?(?:保存|存入)(?:至|到)?草稿箱|已保存为草稿)[！!。]?$/).first();
        await receipt.waitFor({
            state: 'hidden',
            timeout: 3000
        });
        await save.click({
            timeout: 120000
        });
        await receipt.waitFor({
            state: 'visible',
            timeout: 15000
        });
        return {
            title: payload.title
        };
    } catch (error) {
        if (isClosedContextError(error)) throw error;
        throw new Error('未取得官网的草稿保存回执。请在刚打开的账号窗口核对草稿箱；如仍在编辑页，可手动点「存草稿」。');
    }
}
const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
const shared = globalThis;
const windows = shared.creatorProfileLogins ??= new Map();
const locks = shared.creatorProfileLocks ??= new Set();
const checks = shared.creatorLoginChecks ??= new Map();
const activeChecks = shared.activeCreatorLoginChecks ??= new Map();
function count(value) {
    if (typeof value !== 'number' && !(typeof value === 'string' && /^\d+$/.test(value))) return;
    const parsed = Number(value);
    if (Number.isSafeInteger(parsed) && parsed >= 0) return parsed;
}
function identity(platform, body, existing) {
    if (!body || platform === 'wxSph' && Number(body.errCode ?? body.errcode ?? body.err_code ?? body.code ?? body.base_resp?.ret ?? 0) !== 0 || platform === 'douyin' && body.status_code != null && Number(body.status_code) !== 0 || platform === 'KWAI' && body.result != null && Number(body.result) !== 1) return;
    const user = platform === 'douyin' ? body.user : platform === 'wxSph' ? body.data?.finderUser : body.data ?? body;
    if (!user) return;
    const uid = platform === 'douyin' ? user.sec_uid : platform === 'wxSph' ? user.uniqId : user.userId;
    if (!(typeof uid === 'string' && uid.trim() && uid.trim() !== '0' || Number.isSafeInteger(uid) && uid > 0)) return;
    const name = platform === 'KWAI' ? user.userName : user.nickname ?? body.data?.userAttr?.nickname;
    const nickname = typeof name === 'string' && name.trim() ? name.trim() : String(uid).trim() === existing?.uid ? existing.nickname : undefined;
    if (!nickname) return;
    const photo = platform === 'douyin' ? user.avatar_thumb?.url_list?.[0] : platform === 'wxSph' ? user.headImgUrl : user.userAvatar ?? user.headUrl;
    const handle = platform === 'KWAI' ? user.userKwaiId : user.unique_id;
    return {
        uid: String(uid).trim(),
        nickname: nickname.trim(),
        avatar: typeof photo === 'string' && /^https:\/\//i.test(photo) ? photo : undefined,
        handle: typeof handle === 'string' ? handle : undefined,
        fans: count(user.follower_count ?? user.fansCount ?? user.fansCnt),
        following: count(user.following_count ?? user.followCnt),
        likes: count(user.total_favorited ?? user.likeCnt)
    };
}
function creatorPage(context, platform) {
    return officialPage(context,new URL(sites[platform].home).origin);
}
function activeLogin(folder) {
    const login = windows.get(folder);
    if (!login) return;
    try {
        if (login.context.isClosed()) throw new Error('context closed');
        login.context.pages();
        return login;
    } catch  {
        if (windows.get(folder) === login) windows.delete(folder);
    }
}
function errorMessage(error) {
    return error instanceof Error ? error.message : String(error);
}
function isClosedContextError(error) {
    return /target page, context or browser has been closed|browser has been closed|context has been closed|target closed/i.test(errorMessage(error));
}
function isIdentityResponse(response, expectedUrl) {
    if (!response.ok()) return false;
    try {
        const actual = new URL(response.url());
        const expected = new URL(expectedUrl);
        return actual.origin === expected.origin && actual.pathname.replace(/\/$/, '') === expected.pathname.replace(/\/$/, '');
    } catch  {
        return false;
    }
}
async function readKwaiUser(page) {
    const body = await page.evaluate(async ()=>{
        if (location.origin !== 'https://cp.kuaishou.com') return null;
        const response = await fetch('/rest/cp/creator/pc/home/userInfo', {
            method: 'POST',
            credentials: 'same-origin',
            mode: 'same-origin',
            cache: 'no-store',
            redirect: 'error',
            headers: {
                'Content-Type': 'application/json'
            },
            body: '{}',
            signal: AbortSignal.timeout(8000)
        });
        return response.ok ? response.json() : null;
    });
    return kwaiProfile(body);
}
function kwaiProfile(body) {
    const user = body?.data?.coreUserInfo ?? body?.coreUserInfo;
    if (Number(body?.result) !== 1 || !user) return;
    const id = user.userId;
    if (!(typeof id === 'string' && id.trim() && id.trim() !== '0' || Number.isSafeInteger(id) && id > 0)) return;
    const photo = typeof user.headUrl === 'string' ? user.headUrl.replace(/^(?:http:)?\/\//i, 'https://') : '';
    const name = user.userName || user.nickname || user.name;
    return {
        uid: String(id).trim(),
        nickname: typeof name === 'string' ? name.trim() : '',
        avatar: /^https:\/\//i.test(photo) ? photo : undefined,
        fans: count(user.fansNum)
    };
}
// Some creator pages return identity only to their own authenticated page request.
function observeIdentity(context,platform,existing) {
    const site=sites[platform], expected=new URL(site.identity,site.home).href;
    const core=new URL('/rest/cp/creator/pc/home/userInfo',site.home).href;
    const snapshots=new WeakMap();
    const record=async response=>{
        try {
            const isCore=platform==='KWAI' && isIdentityResponse(response,core);
            if (!isCore && !isIdentityResponse(response,expected)) return;
            const frame=response.frame(), page=frame.page();
            if (frame!==page.mainFrame() || !frame.url().startsWith(new URL(site.home).origin+'/')) return;
            const url=frame.url(), at=Date.now();
            const body=await response.json();
            const profile=isCore ? kwaiProfile(body) : identity(platform,body,existing);
            if (profile?.uid && !profile.nickname && profile.uid===existing?.uid) profile.nickname=existing.nickname;
            if (profile?.nickname && frame.url()===url) snapshots.set(page,{url,at,profile});
        } catch { /* A redirect or a closing tab can discard its response body. */ }
    };
    context.on('response',record);
    return {
        read(page) {
            const item=snapshots.get(page);
            if (!item || item.url!==page.url() || Date.now()-item.at>8000) return;
            snapshots.delete(page);
            return item.profile;
        },
        close() { context.off('response',record); }
    };
}
async function readIdentity(page, platform, existing, initial, allowReload = true) {
    const url = new URL(sites[platform].identity, sites[platform].home).href;
    let direct = null;
    let directError;
    try {
        direct = await page.evaluate(async ({ url, method })=>{
            if (location.origin !== new URL(url).origin) return null;
            const response = await fetch(url, {
                method,
                credentials: 'same-origin',
                mode: 'same-origin',
                cache: 'no-store',
                redirect: 'error',
                signal: AbortSignal.timeout(6000),
                ...method === 'POST' && {
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: '{}'
                }
            });
            return response.ok ? response.json() : null;
        }, {
            url,
            method: platform === 'douyin' ? 'GET' : 'POST'
        });
    } catch (error) {
        directError = error;
    }
    const info = identity(platform, direct, existing);
    if (info) return info;
    if (platform === 'KWAI') {
        const core = await readKwaiUser(page).catch(()=>undefined);
        if (core) {
            if (core.nickname) return core;
            if (existing && core.uid === existing.uid) return {
                ...core,
                nickname: existing.nickname
            };
            if (existing) throw new Error('官网账号与所选频道不符，请在「我的频道」重新登录所选账号。');
        }
    }
    const fromHome = await initial;
    if (fromHome || !allowReload || (await missingIdentityStatus(page, platform)).status === 'offline') return fromHome;
    const matches = (response)=>isIdentityResponse(response, url);
    const response = page.waitForResponse(matches, {
        timeout: 8000
    }).catch(()=>undefined);
    let reloadError;
    try {
        await page.reload({
            waitUntil: 'commit',
            timeout: 8000
        });
    } catch (error) {
        reloadError = error;
    }
    const infoAfterReload = identity(platform, await (await response)?.json().catch(()=>null), existing);
    if (infoAfterReload) return infoAfterReload;
    if (isClosedContextError(directError) || isClosedContextError(reloadError)) throw new Error('官方登录窗口已关闭，请重新打开此账号后再确认。');
    return undefined;
}
async function entries(dir) {
    const names = await readdir(dir).catch((err)=>{
        if (err.code === 'ENOENT') return [];
        throw err;
    });
    const records = names.filter((name)=>name.endsWith('.json') && uuid.test(name.slice(0, -5)));
    return Promise.all(records.map(async (name)=>JSON.parse(await readFile(path.join(dir, name), 'utf8'))));
}
async function locked(key, work) {
    if (locks.has(key)) throw new Error('该账号正在处理另一个操作，请稍后重试。');
    locks.add(key);
    try {
        return await work();
    } finally{
        locks.delete(key);
    }
}
function scheduleLoginCheck(folder, probe) {
    const pending = checks.get(folder);
    if (pending) return pending;
    const queued = (async ()=>{
        while(activeChecks.size >= 2)await Promise.race(activeChecks.values());
        const check = locked(folder, probe).catch((error)=>{
            const message = errorMessage(error).split('\n')[0];
            return {
                status: 'unknown',
                reason: /^[\u3400-\u9fff]/.test(message) ? message : '官网连接中断或超时，请稍后刷新资料。'
            };
        });
        activeChecks.set(folder, check);
        try {
            return await check;
        } finally{
            activeChecks.delete(folder);
        }
    })().finally(()=>checks.delete(folder));
    checks.set(folder, queued);
    return queued;
}
async function checkProfileLogin(context, profile, useBackgroundTab) {
    const platform = profile.platform;
    const page = useBackgroundTab && context.pages().length ? await newBackgroundTab(context) : await context.newPage();
    try {
        const site = sites[platform];
        const endpoint = new URL(site.identity, site.home).href;
        let signedOut=false;
        const initial = page.waitForResponse((r)=>isIdentityResponse(r, endpoint), {
            timeout: 12000
        }).then(async r=>{const body=await r.json(); signedOut=platform==='douyin' && Number(body.status_code)===8; return identity(platform,body,profile)}).catch(()=>undefined);
        await page.goto(site.home, {
            waitUntil: 'commit',
            timeout: 30000
        });
        const info = await readIdentity(page, platform, profile, initial);
        if (info?.uid === profile.uid) return {
            status: 'online'
        };
        if (info) return {
            status: 'offline',
            reason: '官网当前登录了其他账号，请打开官网切换账号。'
        };
        return signedOut ? {status:'offline',reason:'抖音要求重新登录。'} : await missingIdentityStatus(page, platform);
    } finally{
        await page.close().catch(()=>{});
    }
}
async function showKwaiLogin(page,platform,wait=false) {
    if (platform!=='KWAI' || !page || !page.url().startsWith(new URL(sites.KWAI.home).origin+'/')) return;
    const entry=page.getByText('立即登录',{exact:true}).filter({visible:true}).first();
    try {
        if (wait) await entry.waitFor({state:'visible',timeout:2000});
        if (await entry.isVisible()) await entry.click({timeout:1500});
    } catch { /* The official page may redirect or open its login dialog first. */ }
}
async function missingIdentityStatus(page, platform) {
    const url = new URL(page.url());
    if (url.origin === new URL(sites[platform].home).origin) {
        const loginLabel = platform === 'wxSph' ? /^登录视频号助手$/ : /^(立即登录|扫码登录|验证码登录|密码登录|抖音扫码登录|使用抖音扫码登录)$/;
        if (/(?:^|\/)(?:login|passport)(?:\/|$)/i.test(url.pathname) || /(?:^#\/?|\/)(?:login|passport)(?:[/?]|$)/i.test(url.hash) || await page.getByText(loginLabel).filter({
            visible: true
        }).first().isVisible()) {
            return {
                status: 'offline',
                reason: '官网要求重新登录，请打开官网完成登录后刷新资料。'
            };
        }
    }
    return {
        status: 'unknown',
        reason: '官网暂未返回可核对的账号资料，请打开官网查看登录状态后刷新。'
    };
}
async function saveProfile(dir, account) {
    await mkdir(dir, {
        recursive: true
    });
    const file = path.join(dir, account.id + '.json');
    const tmp = path.join(dir, randomUUID() + '.tmp');
    const json = JSON.stringify(account);
    try {
        await writeFile(tmp, json, {
            flag: 'wx'
        });
        try {
            await rename(tmp, file);
        } catch (err) {
            if (![
                'EXDEV',
                'EPERM',
                'EINVAL'
            ].includes(err.code || '')) throw err;
            await writeFile(file, json, {
                encoding: 'utf8'
            });
        }
    } finally{
        await rm(tmp, {
            force: true
        });
    }
}
export async function runCreatorCommand(owner, cmd, launch, dataRoot = workspaceDataRoot(), progress) {
    const root = path.join(dataRoot, 'creator-accounts', createHash('sha256').update(owner).digest('hex'));
    const records = path.join(root, 'records');
    if (cmd.action === 'list') return entries(records);
    const platform = cmd.platform;
    if (!platform || !Object.hasOwn(sites, platform)) throw new Error('无效的平台。');
    const id = cmd.action === 'open' ? cmd.accountId ?? randomUUID() : cmd.action === 'draft' || cmd.action === 'publishPost' ? cmd.accountId : cmd.ticket;
    const channelDraft = cmd.action === 'draft' && !!cmd.expectedUid;
    if (typeof id !== 'string' || !id.trim() || !channelDraft && !uuid.test(id)) throw new Error('无效的独立窗口。');
    const storageId = channelDraft ? 'ch-' + createHash('sha256').update(id).digest('hex').slice(0, 32) : id;
    const folder = path.join(root, platform, storageId);
    if (cmd.action === 'status') return {
        detected: activeLogin(folder)?.detected
    };
    const file = path.join(records, storageId + '.json');
    if (cmd.action === 'checkLogin') {
        return scheduleLoginCheck(folder, async ()=>{
            const existing = (await entries(records)).find((p)=>p.id === id && p.platform === platform);
            if (!existing) throw new Error('该账号已移除。');
            const session = activeLogin(folder);
            const context = session?.context ?? await launch(folder, true);
            try {
                return await checkProfileLogin(context, existing, !!session);
            } finally{
                if (!session) await context.close().catch(()=>{});
            }
        });
    }
    await activeChecks.get(folder);
    return locked(folder, async ()=>{
        const existing = channelDraft ? undefined : (await entries(records)).find((p)=>p.id === id && p.platform === platform);
        const session = activeLogin(folder);
        if (cmd.action === 'link') {
            if (!existing) throw new Error('该账号已移除。');
            return locked(records, async ()=>{
                const linkedChannel = cmd.linkedChannel ?? undefined;
                if (linkedChannel && (await entries(records)).some((p)=>p.id !== id && p.platform === platform && p.linkedChannel?.id === linkedChannel.id)) throw new Error('该授权频道已关联另一个账号。');
                const account = {
                    ...existing,
                    linkedChannel
                };
                await saveProfile(records, account);
                return {
                    account
                };
            });
        }
        if (cmd.action === 'publishPost') {
            if (!existing || existing.uid !== cmd.expectedUid) throw new Error('发布账号绑定已变化，请重新选择账号。');
            let stage = '打开账号窗口';
            try {
                const ctx = session?.context ?? await launch(folder, false);
                try {
                    const observed=observeIdentity(ctx,platform,existing);
                    const initialPage = await ctx.newPage();
                    let page=initialPage;
                    try {
                        stage = '核对官网账号';
                        const site=sites[platform];
                        const origin=new URL(site.home).origin;
                        await page.goto(site.home,{waitUntil:'domcontentloaded',timeout:30000});
                        const read=async tab=>(await readIdentity(tab,platform,existing,undefined,false)) ?? observed.read(tab);
                        let info=await read(page);
                        if (!info || page!==creatorPage(ctx,platform)) {
                            stage='等待官网认证';
                            progress?.onProgress?.(`请在官网窗口登录「${existing.nickname}」，认证后将继续发布。`);
                            await showKwaiLogin(creatorPage(ctx,platform),platform,true);
                            await creatorPage(ctx,platform)?.bringToFront().catch(()=>{});
                            const verified=await waitForCreatorLogin(ctx,origin,read,progress?.signal);
                            if (!verified) return {loginRequired:true,message:'未能确认官网账号。请完成手机确认后再继续发布。'};
                            page=verified.page;
                            info=verified.info;
                        }
                        if (progress?.signal?.aborted) return {notSubmitted:true};
                        if (info.uid!==existing.uid) return {loginRequired:true,message:'官网登录的账号与所选账号不符，请切换到所选账号。'};
                        stage = '准备发布素材';
                        return await publishCreatorPost(page, editors[platform], cmd.post, {
                            ...progress,
                            async recheckAccount () {
                                if ((await read(page))?.uid !== existing.uid) throw new Error('扫码后无法确认当前快手账号与所选频道一致，尚未点击发布。');
                            }
                        });
                    } finally{
                        observed.close();
                        await initialPage.close().catch(()=>{});
                    }
                } finally{
                    if (!session) await ctx.close().catch(()=>{});
                }
            } catch (error) {
                const message = errorMessage(error);
                if (/^[\u3400-\u9fff]/.test(message)) throw error;
                const reason = isClosedContextError(error) ? '账号窗口已关闭' : /timeout/i.test(message) ? '超时' : '操作失败';
                console.warn('[creator-profile]', platform, stage, error instanceof Error ? error.name : 'Error');
                throw new Error(`工作台在「${stage}」时${reason}。请查看该账号的官网窗口。`);
            }
        }
        if (cmd.action === 'open' || cmd.action === 'draft') {
            if ((cmd.accountId || cmd.action === 'draft') && !existing && !(cmd.action === 'draft' && cmd.expectedUid)) throw new Error('找不到当前工作台的这个账号。');
            await mkdir(folder, {
                recursive: true
            });
            let context;
            try {
                context = session?.context ?? await launch(folder);
            } catch (error) {
                const message = errorMessage(error);
                if (/[\u3400-\u9fff]/.test(message)) throw error;
                if (/already running|profile in use|user data directory is already in use|singletonlock/i.test(message)) throw new Error('此账号的官方窗口仍在运行，请先关闭原窗口后再重试。');
                throw new Error('官方窗口启动失败，请检查 Chromium 安装和账号目录权限后重试。');
            }
            const login = session ?? {
                context,
                groupId: existing?.groupId ?? cmd.groupId ?? ''
            };
            if (!session) {
                login.observed=observeIdentity(context,platform,existing);
                const identityUrl = new URL(sites[platform].identity, sites[platform].home).href;
                context.on('response', async (response)=>{
                    if (!isIdentityResponse(response, identityUrl)) return;
                    const info = identity(platform, await response.json().catch(()=>null));
                    login.detected = info && {
                        nickname: info.nickname
                    };
                });
                windows.set(folder, login);
                context.once('close', ()=>{
                    login.observed.close();
                    if (windows.get(folder) === login) windows.delete(folder);
                });
            }
            try {
                if (cmd.action === 'draft' && (existing || cmd.expectedUid)) {
                    const tab = await context.newPage();
                    await tab.goto(sites[platform].home, {
                        waitUntil: 'domcontentloaded',
                        timeout: 30000
                    });
                    const info = await readIdentity(tab, platform, existing);
                    const expectedUid = existing?.uid ?? cmd.expectedUid;
                    if (!info) throw new Error('请在打开的官网窗口登录所选账号，回到工作台后再试一次。');
                    if (info.uid !== expectedUid) {
                        if (channelDraft && platform === 'KWAI') throw new Error('无法核对所选快手频道与官网账号。请在「添加频道 → 快手」独立登录，确认后选择该本机账号保存草稿。');
                        throw new Error('请在此独立窗口重新登录所选频道的账号。');
                    }
                    return await saveCreatorVideoDraft(tab, platform, cmd.payload);
                }
                const tab = creatorPage(context, platform) ?? context.pages()[0] ?? await context.newPage();
                if (!creatorPage(context, platform)) await tab.goto(sites[platform].home, {
                    waitUntil: 'commit',
                    timeout: 30000
                });
                await tab.bringToFront();
                await showKwaiLogin(tab,platform,true);
                return {
                    ticket: id
                };
            } catch (err) {
                if (!session && cmd.action !== 'draft') await context.close().catch(()=>{});
                if (isClosedContextError(err)) throw new Error('官方窗口已关闭，请重新打开此账号。');
                throw err;
            }
        }
        if (cmd.action === 'remove' || cmd.action === 'cancel') {
            if (cmd.action === 'remove' && !existing) throw new Error('找不到当前工作台的这个账号。');
            await session?.context.close();
            if (!existing || cmd.action === 'remove') {
                await rm(folder, {
                    recursive: true,
                    force: true,
                    maxRetries: 3
                });
                if (existing) await rm(file);
            }
            return {};
        }
        if (!session) throw new Error('独立窗口已关闭，请重新打开此账号后再确认。');
        if (cmd.action !== 'read') throw new Error('无效的窗口操作。');
        const origin=new URL(sites[platform].home).origin;
        const verified=await waitForCreatorLogin(session.context,origin,
            async tab=>(await readIdentity(tab,platform,existing,undefined,false)) ?? session.observed?.read(tab),undefined,6500);
        if (!verified) {
            if (!session.context.pages().length) throw new Error('官方登录窗口已关闭，请重新打开此账号后再确认。');
            return {waiting:true};
        }
        const {page,info}=verified;
        if (existing && existing.uid !== info.uid) throw new Error('请用此频道原先的账号登录，或从「添加频道」新增账号。');
        if (platform === 'KWAI') {
            const core = await readKwaiUser(page).catch(()=>undefined);
            const detail = core?.uid === info.uid ? core : undefined;
            info.avatar = detail?.avatar || info.avatar || existing?.avatar;
            info.fans = info.fans ?? detail?.fans ?? existing?.fans;
        }
        return locked(records, async ()=>{
            const duplicate = (await entries(records)).some((p)=>p.platform === platform && p.uid === info.uid && p.id !== id);
            if (duplicate) throw new Error('这个账号已添加。请在独立窗口切换到另一个账号，再点确认。');
            const account = {
                ...info,
                platform,
                id,
                groupId: session.groupId,
                updatedAt: Date.now(),
                linkedChannel: existing?.linkedChannel
            };
            await saveProfile(records, account);
            return {
                account
            };
        });
    });
}
