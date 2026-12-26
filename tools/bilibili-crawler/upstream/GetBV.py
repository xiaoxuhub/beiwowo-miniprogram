import requests
import time

# ============== 你只需要改这里 ==============
UID = "3546900095568447"   # 你要爬的UP主UID
SAVE_FILE = "bv_list.txt"  # 保存BV号的文件
# ============================================

headers = {
    "cookie": "buvid_fp=<填你自己的>; DedeUserID=<填你自己的>; DedeUserID__ckMd5=<填你自己的>; _uuid=<填你自己的>; buvid3=<填你自己的>; b_nut=<填你自己的>; buvid4=<填你自己的>; rpdid=<填你自己的>'u~YRlmlllu; theme-tip-show=SHOWED; theme-avatar-tip-show=SHOWED; theme-switch-show=SHOWED; CURRENT_QUALITY=<填你自己的>; hit-dyn-v2=1; CURRENT_LANGUAGE=; bili_ticket=<填你自己的>; bili_ticket_expires=<填你自己的>; SESSDATA=<填你自己的>; bili_jct=<填你自己的>; home_feed_column=5; browser_resolution=2040-1028; bmg_af_switch=1; bmg_src_def_domain=<填你自己的>; sid=<填你自己的>; bp_t_offset_1073953345=<填你自己的>; CURRENT_FNVAL=<填你自己的>; b_lsid=<填你自己的>",
    "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36 Edg/147.0.0.0",
    "referer": "https://www.bilibili.com/video/BV1SgdhBGE3d/?spm_id_from=333.1387.homepage.video_card.click"
}

def get_all_bv(uid, pn, ps):
    bv_list = []
    print("开始爬取 BV 号...\n")

    while True:
        url = f"https://api.bilibili.com/x/space/arc/search?mid={uid}&pn={pn}&ps={ps}&keyword=芙兰朵露·斯卡蕾特"
        try:
            print(f"正在爬取第 {pn} 页...")
            res = requests.get(url, headers=headers, timeout=10)
            data = res.json()

            if data["code"] != 0:
                print("获取失败，停止")
                print("错误信息：", data)
                break

            vlist = data["data"]["list"]["vlist"]
            if not vlist:
                break

            if vlist.__len__() < 30:
                print("最后一页，停止")
                break

            for video in vlist:
                bv = video["bvid"]
                title = video["title"]
                link = f"https://www.bilibili.com/video/{bv}"
                ref = f"{bv},{title}"
                bv_list.append(ref)
                print(f"{bv} | {title}")

            pn += 1
            time.sleep(5)

        except Exception as e:
            print("错误：", e)
            break

    return bv_list

def save_bv(bv_list):
    with open(SAVE_FILE, "a", encoding="utf-8") as f:
        for bv in bv_list:
            f.write(bv + "\n")
    print(f"\n✅ 爬取完成！共 {len(bv_list)} 个 BV 号，已保存到 {SAVE_FILE}")

if __name__ == "__main__":
    bv_list = get_all_bv(UID, pn=1, ps=30)
    save_bv(bv_list)