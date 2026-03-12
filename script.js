// 全球旅游景点数据
const destinations = [
    // ==================== 亚洲 ====================
    {
        id: 1,
        name: "富士山",
        location: "日本",
        continent: "asia",
        type: "nature",
        season: ["spring", "autumn", "winter"],
        emoji: "🗻",
        description: "日本最高峰，海拔 3776 米，是一座活火山。山顶终年积雪，春季樱花与雪山相映成趣。",
        details: {
            bestTime: "4-5 月，9-10 月",
            duration: "1-2 天",
            budget: "1500-3000 元",
            highlights: ["河口湖", "箱根温泉", "五合目", "樱花季"],
            tips: "登山季是 7-8 月，其他季节只能远观。河口湖是拍摄富士山的最佳地点。"
        }
    },
    {
        id: 2,
        name: "泰姬陵",
        location: "印度·阿格拉",
        continent: "asia",
        type: "history",
        season: ["autumn", "winter", "spring"],
        emoji: "🕌",
        description: "世界七大奇迹之一，莫卧儿皇帝沙贾汗为纪念爱妻建造的白色大理石陵墓，被誉为'大理石上的诗'。",
        details: {
            bestTime: "10 月 - 次年 3 月",
            duration: "半天",
            budget: "800-1500 元",
            highlights: ["白色大理石建筑", "莫卧儿花园", "日出/日落景色", "亚穆纳河"],
            tips: "周五关闭，建议日出时去避开人流。不能带食物和三脚架进入。"
        }
    },
    {
        id: 3,
        name: "巴厘岛",
        location: "印度尼西亚",
        continent: "asia",
        type: "beach",
        season: ["spring", "summer", "autumn"],
        emoji: "🏝️",
        description: "印尼最著名的度假岛屿，拥有绝美海滩、热带雨林、古老寺庙和丰富的水上活动。",
        details: {
            bestTime: "4-10 月（旱季）",
            duration: "5-7 天",
            budget: "4000-8000 元",
            highlights: ["乌布稻田", "海神庙", "潜水", "SPA 养生"],
            tips: "库塔适合冲浪，努沙杜瓦适合度假。注意防晒和防蚊。"
        }
    },
    {
        id: 4,
        name: "吴哥窟",
        location: "柬埔寨·暹粒",
        continent: "asia",
        type: "history",
        season: ["autumn", "winter"],
        emoji: "🏛️",
        description: "世界最大的宗教建筑群，高棉帝国的巅峰之作。日出时分，五座莲花塔倒映在湖水中，美轮美奂。",
        details: {
            bestTime: "11 月 - 次年 2 月",
            duration: "2-3 天",
            budget: "2000-4000 元",
            highlights: ["小吴哥日出", "塔普伦寺", "巴戎寺笑脸", "女王宫"],
            tips: "买三日票最划算。穿长裤长裙，寺庙内不能穿短裤。"
        }
    },
    {
        id: 5,
        name: "马尔代夫",
        location: "马尔代夫",
        continent: "asia",
        type: "beach",
        season: ["winter", "spring"],
        emoji: "🏖️",
        description: "印度洋上的天堂，由 1200 多个珊瑚岛组成。一岛一酒店，水上屋、清澈海水、丰富海洋生物。",
        details: {
            bestTime: "11 月 - 次年 4 月",
            duration: "5-7 天",
            budget: "15000-30000 元",
            highlights: ["水上屋", "浮潜", "日落巡航", "海底餐厅"],
            tips: "选岛很重要，根据预算和活动选择。带防水相机记录海底世界。"
        }
    },
    
    // ==================== 欧洲 ====================
    {
        id: 6,
        name: "埃菲尔铁塔",
        location: "法国·巴黎",
        continent: "europe",
        type: "city",
        season: ["spring", "summer", "autumn"],
        emoji: "🗼",
        description: "巴黎的象征，世界最著名的建筑之一。夜晚整点闪烁的灯光秀浪漫至极。",
        details: {
            bestTime: "4-6 月，9-10 月",
            duration: "半天",
            budget: "1000-2000 元",
            highlights: ["登顶观景", "战神广场野餐", "塞纳河游船", "灯光秀"],
            tips: "提前网上购票避免排队。晚上 9 点后登塔看夜景更浪漫。"
        }
    },
    {
        id: 7,
        name: "圣托里尼",
        location: "希腊",
        continent: "europe",
        type: "beach",
        season: ["spring", "summer", "autumn"],
        emoji: "🏘️",
        description: "爱琴海上最璀璨的明珠，蓝顶教堂、白色房屋、壮美日落，是世界上最浪漫的岛屿之一。",
        details: {
            bestTime: "5-9 月",
            duration: "3-5 天",
            budget: "8000-15000 元",
            highlights: ["伊亚日落", "蓝顶教堂", "红沙滩", "火山岛"],
            tips: "伊亚的日落最美但人也最多，建议提前占位。租 ATV 环岛很方便。"
        }
    },
    {
        id: 8,
        name: "罗马斗兽场",
        location: "意大利·罗马",
        continent: "europe",
        type: "history",
        season: ["spring", "autumn"],
        emoji: "🏛️",
        description: "古罗马文明的象征，世界最大的圆形剧场。想象当年角斗士在这里搏杀的场景。",
        details: {
            bestTime: "4-6 月，9-10 月",
            duration: "半天",
            budget: "800-1500 元",
            highlights: ["斗兽场内部", "地下通道", "古罗马广场", "帕拉蒂尼山"],
            tips: "买联票可以参观三个景点。请讲解员才能更好了解历史。"
        }
    },
    {
        id: 9,
        name: "瑞士阿尔卑斯",
        location: "瑞士",
        continent: "europe",
        type: "nature",
        season: ["summer", "winter"],
        emoji: "🏔️",
        description: "世界最美的山脉之一，雪山、湖泊、草地、小镇，四季皆美。冬季滑雪，夏季徒步。",
        details: {
            bestTime: "6-9 月徒步，12-3 月滑雪",
            duration: "3-5 天",
            budget: "10000-20000 元",
            highlights: ["少女峰", "马特洪峰", "因特拉肯", "冰川列车"],
            tips: "瑞士旅行通票很划算。夏天去记得带防晒，紫外线很强。"
        }
    },
    {
        id: 10,
        name: "巴塞罗那圣家堂",
        location: "西班牙",
        continent: "europe",
        type: "history",
        season: ["spring", "autumn", "winter"],
        emoji: "⛪",
        description: "高迪的旷世杰作，建造了 140 年尚未完工。彩色玻璃窗投射的光影如梦如幻。",
        details: {
            bestTime: "全年",
            duration: "2-3 小时",
            budget: "500-1000 元",
            highlights: ["诞生立面", "受难立面", "彩色玻璃", "登顶塔楼"],
            tips: "必须提前网上预约！上午阳光透过彩色玻璃最美。"
        }
    },
    
    // ==================== 美洲 ====================
    {
        id: 11,
        name: "大峡谷",
        location: "美国·亚利桑那",
        continent: "americas",
        type: "nature",
        season: ["spring", "summer", "autumn"],
        emoji: "🏜️",
        description: "世界七大自然奇观之一，科罗拉多河亿万年切割出的壮丽峡谷，景色震撼人心。",
        details: {
            bestTime: "3-5 月，9-11 月",
            duration: "1-2 天",
            budget: "3000-6000 元",
            highlights: ["南缘观景", "直升机游览", "徒步谷底", "日出日落"],
            tips: "南缘全年开放，北缘冬季关闭。住园区内看日出最方便。"
        }
    },
    {
        id: 12,
        name: "马丘比丘",
        location: "秘鲁",
        continent: "americas",
        type: "history",
        season: ["spring", "summer", "autumn"],
        emoji: "🏔️",
        description: "印加帝国的'失落之城'，建在海拔 2400 米的山脊上，云雾缭绕中若隐若现。",
        details: {
            bestTime: "5-9 月（旱季）",
            duration: "1 天",
            budget: "5000-10000 元",
            highlights: ["印加遗址", "太阳门", "瓦伊纳比丘", "羊驼"],
            tips: "必须提前预约门票和火车票。注意高原反应，在库斯科适应两天再去。"
        }
    },
    {
        id: 13,
        name: "里约热内卢",
        location: "巴西",
        continent: "americas",
        type: "city",
        season: ["spring", "summer", "autumn", "winter"],
        emoji: "🇧🇷",
        description: "上帝之城，拥有世界最大的基督像、美丽的科帕卡巴纳海滩和热情的桑巴文化。",
        details: {
            bestTime: "12 月 - 次年 3 月",
            duration: "3-5 天",
            budget: "6000-12000 元",
            highlights: ["基督像", "糖面包山", "科帕卡巴纳海滩", "狂欢节"],
            tips: "注意治安，不要带贵重物品去海滩。狂欢节期间酒店爆满需提前预订。"
        }
    },
    {
        id: 14,
        name: "尼亚加拉大瀑布",
        location: "美国/加拿大边境",
        continent: "americas",
        type: "nature",
        season: ["spring", "summer", "autumn"],
        emoji: "💦",
        description: "世界三大瀑布之一，水量充沛，气势磅礴。乘船近距离感受水雾扑面而来。",
        details: {
            bestTime: "5-10 月",
            duration: "1-2 天",
            budget: "2000-4000 元",
            highlights: ["雾中少女号", "瀑布后隧道", "直升机", "夜景灯光"],
            tips: "加拿大侧视野更好。带雨衣，一定会湿透！冬天会结冰也很美。"
        }
    },
    
    // ==================== 非洲 ====================
    {
        id: 15,
        name: "金字塔",
        location: "埃及·吉萨",
        continent: "africa",
        type: "history",
        season: ["autumn", "winter", "spring"],
        emoji: "🔺",
        description: "世界七大奇迹唯一现存的一个，古埃及法老的陵墓，几千年来屹立不倒的奇迹。",
        details: {
            bestTime: "10 月 - 次年 4 月",
            duration: "1 天",
            budget: "3000-6000 元",
            highlights: ["胡夫金字塔", "狮身人面像", "太阳船博物馆", "骆驼骑行"],
            tips: "早上去避开人流和高温。可以进入金字塔内部但需额外购票。"
        }
    },
    {
        id: 16,
        name: "塞伦盖蒂国家公园",
        location: "坦桑尼亚",
        continent: "africa",
        type: "adventure",
        season: ["summer", "autumn"],
        emoji: "🦁",
        description: "非洲最大的野生动物保护区，见证百万角马大迁徙，狮子、大象、长颈鹿随处可见。",
        details: {
            bestTime: "6-10 月（迁徙季）",
            duration: "3-5 天",
            budget: "15000-30000 元",
            highlights: ["角马迁徙", "五大兽", "热气球", "马赛文化"],
            tips: "Safari 很贵但值得。带长焦镜头，穿中性色衣服。"
        }
    },
    {
        id: 17,
        name: "开普敦",
        location: "南非",
        continent: "africa",
        type: "city",
        season: ["spring", "summer", "autumn"],
        emoji: "🇿🇦",
        description: "彩虹之国的明珠，桌山、好望角、企鹅滩、葡萄酒庄园，自然与人文完美融合。",
        details: {
            bestTime: "10 月 - 次年 4 月",
            duration: "4-6 天",
            budget: "8000-15000 元",
            highlights: ["桌山", "好望角", "企鹅滩", "葡萄酒庄园"],
            tips: "桌山缆车可能因风大停运，提前查天气。注意治安，晚上不要独自外出。"
        }
    },
    
    // ==================== 大洋洲 ====================
    {
        id: 18,
        name: "大堡礁",
        location: "澳大利亚",
        continent: "oceania",
        type: "beach",
        season: ["spring", "summer", "autumn"],
        emoji: "🐠",
        description: "世界最大的珊瑚礁系统，从太空可见的自然奇观。潜水胜地，海洋生物的天堂。",
        details: {
            bestTime: "6-10 月",
            duration: "3-5 天",
            budget: "10000-20000 元",
            highlights: ["潜水", "直升机观光", "玻璃底船", "外堡礁"],
            tips: "选择外堡礁水质更好。不会游泳也可以浮潜。注意防晒和防晕船。"
        }
    },
    {
        id: 19,
        name: "悉尼歌剧院",
        location: "澳大利亚",
        continent: "oceania",
        type: "city",
        season: ["spring", "summer", "autumn", "winter"],
        emoji: "🎭",
        description: "20 世纪最具特色的建筑之一，帆船造型矗立在悉尼港，是澳大利亚的标志。",
        details: {
            bestTime: "全年",
            duration: "2-3 小时",
            budget: "500-1000 元",
            highlights: ["建筑外观", "内部参观", "观看演出", "海港大桥"],
            tips: "参加导览团可以进入内部。晚上看灯光下的歌剧院更美。"
        }
    },
    {
        id: 20,
        name: "皇后镇",
        location: "新西兰",
        continent: "oceania",
        type: "adventure",
        season: ["spring", "summer", "autumn", "winter"],
        emoji: "🪂",
        description: "世界冒险之都，蹦极发源地。四周环山傍水，四季景色各异，极限运动天堂。",
        details: {
            bestTime: "全年（夏季户外，冬季滑雪）",
            duration: "3-5 天",
            budget: "10000-20000 元",
            highlights: ["蹦极", "跳伞", "滑雪", "米尔福德峡湾"],
            tips: "胆子小的可以坐 Skyline 缆车看风景。指环王取景地很近。"
        }
    },
    
    // ==================== 更多亚洲景点 ====================
    {
        id: 21,
        name: "长城",
        location: "中国·北京",
        continent: "asia",
        type: "history",
        season: ["spring", "autumn"],
        emoji: "🧱",
        description: "世界文化遗产，人类历史上最伟大的建筑工程之一。'不到长城非好汉'。",
        details: {
            bestTime: "4-5 月，9-10 月",
            duration: "1 天",
            budget: "300-600 元",
            highlights: ["八达岭", "慕田峪", "金山岭", "日出"],
            tips: "慕田峪人少景美。穿舒适的鞋子，台阶很陡。"
        }
    },
    {
        id: 22,
        name: "下龙湾",
        location: "越南",
        continent: "asia",
        type: "nature",
        season: ["autumn", "winter", "spring"],
        emoji: "⛵",
        description: "海上桂林，数千座石灰岩岛屿矗立在碧绿海水中，乘船游览如入仙境。",
        details: {
            bestTime: "10 月 - 次年 4 月",
            duration: "1-2 天",
            budget: "1500-3000 元",
            highlights: ["游船", "溶洞", "皮划艇", "海上渔村"],
            tips: "选择过夜游船可以更深入体验。注意防晕船。"
        }
    },
    {
        id: 23,
        name: "迪拜",
        location: "阿联酋",
        continent: "asia",
        type: "city",
        season: ["autumn", "winter", "spring"],
        emoji: "🏙️",
        description: "沙漠中的奇迹城市，世界最高楼、人工岛、室内滑雪场，奢华与现代的代名词。",
        details: {
            bestTime: "11 月 - 次年 3 月",
            duration: "3-5 天",
            budget: "8000-15000 元",
            highlights: ["哈利法塔", "棕榈岛", "沙漠冲沙", "帆船酒店"],
            tips: "夏天太热不适合旅游。尊重当地文化，穿着不要太暴露。"
        }
    },
    
    // ==================== 更多欧洲景点 ====================
    {
        id: 24,
        name: "冰岛极光",
        location: "冰岛",
        continent: "europe",
        type: "nature",
        season: ["autumn", "winter"],
        emoji: "🌌",
        description: "世界最佳极光观测地之一，还有冰川、火山、温泉、瀑布，如同外星球。",
        details: {
            bestTime: "9 月 - 次年 3 月",
            duration: "5-7 天",
            budget: "15000-25000 元",
            highlights: ["极光", "蓝湖温泉", "黄金圈", "冰川徒步"],
            tips: "极光需要运气，多待几天增加概率。自驾环岛最自由。"
        }
    },
    {
        id: 25,
        name: "威尼斯",
        location: "意大利",
        continent: "europe",
        type: "city",
        season: ["spring", "autumn"],
        emoji: "🚣",
        description: "水上之城，没有汽车只有船只。贡多拉穿梭在古老运河间，圣马可广场鸽子飞舞。",
        details: {
            bestTime: "4-5 月，9-10 月",
            duration: "2-3 天",
            budget: "5000-10000 元",
            highlights: ["贡多拉", "圣马可大教堂", "叹息桥", "彩色岛"],
            tips: "避开夏季洪水季和人流高峰。住主岛更方便但贵， Mestre 便宜。"
        }
    }
];

// DOM 元素
const destinationsContainer = document.getElementById('destinations-container');
const continentFilter = document.getElementById('continent-filter');
const typeFilter = document.getElementById('type-filter');
const searchInput = document.getElementById('search-input');
const randomBtn = document.getElementById('random-btn');
const modal = document.getElementById('detail-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');

// 大洲映射
const continentMap = {
    asia: '🌏 亚洲',
    europe: '🌍 欧洲',
    americas: '🌎 美洲',
    africa: '🌍 非洲',
    oceania: '🌏 大洋洲'
};

// 类型映射
const typeMap = {
    nature: '自然风光',
    history: '历史文化',
    city: '城市景观',
    beach: '海滨度假',
    adventure: '冒险探索'
};

// 季节映射
const seasonMap = {
    spring: '🌸 春季',
    summer: '☀️ 夏季',
    autumn: '🍂 秋季',
    winter: '❄️ 冬季'
};

// 渲染卡片
function renderCards(data) {
    if (data.length === 0) {
        destinationsContainer.innerHTML = '<div class="no-results">😕 没有找到匹配的目的地，试试其他筛选条件吧~</div>';
        return;
    }

    destinationsContainer.innerHTML = data.map(dest => `
        <div class="destination-card" data-id="${dest.id}">
            <div class="card-image">
                ${dest.emoji}
                <span class="continent-tag">${continentMap[dest.continent]}</span>
            </div>
            <div class="card-content">
                <h3>${dest.name}</h3>
                <p class="location">📍 ${dest.location}</p>
                <p class="description">${dest.description.substring(0, 70)}...</p>
                <div class="card-tags">
                    <span class="tag">${typeMap[dest.type]}</span>
                    <span class="tag">📅 ${dest.details.bestTime}</span>
                </div>
            </div>
        </div>
    `).join('');

    // 添加点击事件
    document.querySelectorAll('.destination-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            showDetail(id);
        });
    });
}

// 显示详情
function showDetail(id) {
    const dest = destinations.find(d => d.id === id);
    if (!dest) return;

    modalBody.innerHTML = `
        <h2>${dest.emoji} ${dest.name}</h2>
        <p class="modal-location">📍 ${dest.location} · ${continentMap[dest.continent]}</p>
        <p class="modal-description">${dest.description}</p>
        
        <div class="detail-grid">
            <div class="detail-item">
                <h4>📅 最佳时间</h4>
                <p>${dest.details.bestTime}</p>
            </div>
            <div class="detail-item">
                <h4>⏱️ 建议时长</h4>
                <p>${dest.details.duration}</p>
            </div>
            <div class="detail-item">
                <h4>💰 预估预算</h4>
                <p>${dest.details.budget}</p>
            </div>
            <div class="detail-item">
                <h4>🏷️ 类型</h4>
                <p>${typeMap[dest.type]}</p>
            </div>
        </div>
        
        <div class="detail-section">
            <h4>⭐ 必去亮点</h4>
            <ul>
                ${dest.details.highlights.map(h => `<li>${h}</li>`).join('')}
            </ul>
        </div>
        
        <div class="detail-section">
            <h4>💡 旅行小贴士</h4>
            <p>${dest.details.tips}</p>
        </div>
        
        <div class="detail-section">
            <h4>🏷️ 适合季节</h4>
            <div class="card-tags">
                ${dest.season.map(s => `<span class="tag">${seasonMap[s]}</span>`).join('')}
            </div>
        </div>
    `;

    modal.classList.add('active');
}

// 筛选数据
function filterData() {
    let filtered = [...destinations];

    // 大洲筛选
    const continentValue = continentFilter.value;
    if (continentValue !== 'all') {
        filtered = filtered.filter(d => d.continent === continentValue);
    }

    // 类型筛选
    const typeValue = typeFilter.value;
    if (typeValue !== 'all') {
        filtered = filtered.filter(d => d.type === typeValue);
    }

    // 搜索筛选
    const searchValue = searchInput.value.toLowerCase().trim();
    if (searchValue) {
        filtered = filtered.filter(d => 
            d.name.toLowerCase().includes(searchValue) ||
            d.location.toLowerCase().includes(searchValue)
        );
    }

    renderCards(filtered);
}

// 随机推荐
function randomRecommend() {
    const random = destinations[Math.floor(Math.random() * destinations.length)];
    showDetail(random.id);
}

// 事件监听
continentFilter.addEventListener('change', filterData);
typeFilter.addEventListener('change', filterData);
searchInput.addEventListener('input', filterData);
randomBtn.addEventListener('click', randomRecommend);

// 关闭模态框
closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// 键盘关闭
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
    }
});

// 初始化渲染
renderCards(destinations);
