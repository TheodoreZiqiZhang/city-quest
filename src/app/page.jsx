"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import {
  Map,
  Backpack,
  Coins,
  Heart,
  Zap,
  ScrollText,
  Trophy,
  Users,
  Home,
  Building2,
  Coffee,
  Briefcase,
  Trees,
  Landmark,
  Sparkles,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Shield,
  Moon,
  Sun,
  Gift,
  Star,
  CheckCircle2,
} from "lucide-react";

const GRID_W = 16;
const GRID_H = 12;

const TILE = {
  ROAD: "road",
  GRASS: "grass",
  WATER: "water",
  HOME: "home",
  CLUB: "club",
  CAFE: "cafe",
  OFFICE: "office",
  PARK: "park",
  PLAZA: "plaza",
  STORE: "store",
  VILLA: "villa",
  GATE: "gate",
};

const MAP_DATA = [
  ["grass", "grass", "grass", "road", "road", "road", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
  ["grass", "home", "home", "road", "cafe", "cafe", "road", "park", "park", "grass", "store", "store", "grass", "grass", "grass", "grass"],
  ["grass", "home", "home", "road", "cafe", "cafe", "road", "park", "park", "grass", "store", "store", "grass", "grass", "grass", "grass"],
  ["road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road"],
  ["grass", "grass", "club", "club", "grass", "road", "plaza", "plaza", "plaza", "grass", "office", "office", "grass", "grass", "grass", "grass"],
  ["grass", "grass", "club", "club", "grass", "road", "plaza", "plaza", "plaza", "grass", "office", "office", "grass", "grass", "grass", "grass"],
  ["road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road"],
  ["grass", "grass", "grass", "grass", "grass", "road", "grass", "grass", "grass", "villa", "villa", "gate", "grass", "grass", "grass", "grass"],
  ["grass", "water", "water", "grass", "grass", "road", "grass", "park", "park", "villa", "villa", "gate", "grass", "grass", "grass", "grass"],
  ["grass", "water", "water", "grass", "grass", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road"],
  ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
  ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
];

const texturePacks = {
  classic: {
    name: "经典城镇",
    tileClass: {
      road: "bg-stone-600",
      grass: "bg-emerald-700",
      water: "bg-sky-700",
      home: "bg-slate-500",
      club: "bg-purple-700",
      cafe: "bg-rose-700",
      office: "bg-amber-700",
      park: "bg-green-600",
      plaza: "bg-cyan-700",
      store: "bg-orange-700",
      villa: "bg-fuchsia-700",
      gate: "bg-zinc-700",
    },
    playerAccent: "border-sky-300 bg-white",
    npcRing: "border-white/70",
  },
  neon: {
    name: "霓虹夜城",
    tileClass: {
      road: "bg-zinc-800",
      grass: "bg-lime-700",
      water: "bg-blue-700",
      home: "bg-slate-700",
      club: "bg-fuchsia-700",
      cafe: "bg-pink-700",
      office: "bg-yellow-600",
      park: "bg-emerald-500",
      plaza: "bg-cyan-500",
      store: "bg-orange-600",
      villa: "bg-violet-700",
      gate: "bg-neutral-800",
    },
    playerAccent: "border-fuchsia-400 bg-cyan-100",
    npcRing: "border-cyan-100/80",
  },
  pixel: {
    name: "像素冒险",
    tileClass: {
      road: "bg-neutral-600",
      grass: "bg-green-700",
      water: "bg-blue-700",
      home: "bg-stone-500",
      club: "bg-purple-800",
      cafe: "bg-red-700",
      office: "bg-yellow-700",
      park: "bg-green-500",
      plaza: "bg-cyan-700",
      store: "bg-orange-700",
      villa: "bg-pink-700",
      gate: "bg-zinc-700",
    },
    playerAccent: "border-blue-500 bg-yellow-200",
    npcRing: "border-black/60",
  },
};

const tileName = {
  road: "道路",
  grass: "草地",
  water: "水域",
  home: "出租屋",
  club: "会所",
  cafe: "咖啡厅",
  office: "写字楼",
  park: "公园",
  plaza: "广场",
  store: "商店",
  villa: "豪宅区",
  gate: "安保门禁",
};

const tileEmoji = {
  road: "·",
  grass: "✦",
  water: "≈",
  home: "🏠",
  club: "♛",
  cafe: "☕",
  office: "▦",
  park: "🌳",
  plaza: "◎",
  store: "🎁",
  villa: "🏛",
  gate: "⛩",
};

const locationActionMap = {
  home: { label: "休息", desc: "恢复体力和心情。" },
  cafe: { label: "社交", desc: "提高社交值并获得消息。" },
  office: { label: "兼职", desc: "赚取金钱和经验。" },
  park: { label: "训练", desc: "提升魅力并恢复心情。" },
  club: { label: "高端社交", desc: "提高好感和名望。" },
  store: { label: "买礼物", desc: "购买礼物放进背包。" },
  villa: { label: "拜访豪宅", desc: "推进主线目标。" },
  plaza: { label: "看公告", desc: "查看任务与城市动态。" },
};

const initialPlayer = {
  x: 3,
  y: 3,
  energy: 90,
  mood: 70,
  money: 300,
  charm: 18,
  social: 16,
  insight: 12,
  xp: 0,
  level: 1,
  fame: 0,
  favor: 0,
  inventory: [],
  facing: "down",
};

const npcList = [
  {
    id: "anna",
    name: "安娜",
    title: "咖啡厅社交达人",
    x: 4,
    y: 1,
    color: "bg-pink-300",
    emoji: "👩",
    intro: "她能给你新圈子的消息。",
  },
  {
    id: "mr_zhou",
    name: "周老板",
    title: "会所经理",
    x: 2,
    y: 4,
    color: "bg-violet-300",
    emoji: "🕴️",
    intro: "他决定你是否能进入高层社交。",
  },
  {
    id: "xiaolin",
    name: "小林",
    title: "办公室猎头",
    x: 10,
    y: 4,
    color: "bg-yellow-300",
    emoji: "💼",
    intro: "她能让你接到更好的工作。",
  },
  {
    id: "madam_qin",
    name: "秦女士",
    title: "豪宅区投资人",
    x: 10,
    y: 7,
    color: "bg-fuchsia-300",
    emoji: "👑",
    intro: "你的主线目标人物。",
  },
];

const itemShop = [
  { id: "coffee", name: "精品咖啡", price: 60, type: "gift", effect: { mood: 8 } },
  { id: "flowers", name: "鲜花礼盒", price: 120, type: "gift", effect: { favor: 6 } },
  { id: "watch", name: "轻奢腕表", price: 260, type: "gift", effect: { favor: 12 } },
  { id: "book", name: "商务书籍", price: 90, type: "study", effect: { insight: 4 } },
];

function getTile(x, y) {
  if (x < 0 || y < 0 || x >= GRID_W || y >= GRID_H) return null;
  return MAP_DATA[y][x];
}

function npcAt(x, y) {
  return npcList.find((n) => n.x === x && n.y === y);
}

function areAdjacent(a, b) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) === 1;
}

function getLevelNeed(level) {
  return level * 120;
}

function buildDailyQuests(day) {
  return [
    {
      id: `main-${day}`,
      name: "站稳脚跟",
      desc: "完成任意 2 个日常任务。",
      type: "meta",
      need: 2,
      reward: { fame: 5, xp: 50 },
      progress: 0,
      completed: false,
      claimed: false,
    },
    {
      id: `work-${day}`,
      name: "补上房租",
      desc: "去写字楼兼职 2 次。",
      type: "work",
      need: 2,
      reward: { money: 220, xp: 50, fame: 3 },
      progress: 0,
      completed: false,
      claimed: false,
    },
    {
      id: `social-${day}`,
      name: "打入新圈子",
      desc: "在咖啡厅或会所社交 2 次。",
      type: "socialize",
      need: 2,
      reward: { social: 3, xp: 40, favor: 4 },
      progress: 0,
      completed: false,
      claimed: false,
    },
    {
      id: `train-${day}`,
      name: "形象管理",
      desc: "去公园训练 2 次。",
      type: "train",
      need: 2,
      reward: { charm: 3, xp: 40, mood: 6 },
      progress: 0,
      completed: false,
      claimed: false,
    },
    {
      id: `gift-${day}`,
      name: "准备见面礼",
      desc: "在商店购买 1 份礼物。",
      type: "buyGift",
      need: 1,
      reward: { xp: 35, fame: 2, favor: 3 },
      progress: 0,
      completed: false,
      claimed: false,
    },
    {
      id: `villa-${day}`,
      name: "豪宅试探",
      desc: "完成 2 个任务后去豪宅区一次。",
      type: "visitVilla",
      need: 1,
      gatedByDailyCount: 2,
      reward: { favor: 12, xp: 80, fame: 8 },
      progress: 0,
      completed: false,
      claimed: false,
    },
  ];
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function getFacingGlyph(dir) {
  return dir === "up" ? "▲" : dir === "down" ? "▼" : dir === "left" ? "◀" : "▶";
}

function tileDecoration(tile) {
  if (tile === TILE.WATER) return "absolute inset-[18%] rounded-full bg-white/10";
  if (tile === TILE.ROAD) return "absolute inset-x-[18%] top-[44%] h-[12%] bg-white/10 rounded-full";
  if (tile === TILE.GRASS) return "absolute bottom-1 left-1 text-[10px] text-black/20";
  return null;
}

function isWalkable(x, y, completedCount) {
  const tile = getTile(x, y);
  if (!tile || tile === TILE.WATER) return false;
  if (tile === TILE.GATE && completedCount < 2) return false;
  return true;
}

export default function CityQuestSimulator() {
  const [player, setPlayer] = useState(initialPlayer);
  const [day, setDay] = useState(1);
  const [time, setTime] = useState(8);
  const [logs, setLogs] = useState(["欢迎来到都市任务模拟器。WASD / 方向键移动，E 互动，F 地点动作。"]);
  const [quests, setQuests] = useState(buildDailyQuests(1));
  const [selectedNpc, setSelectedNpc] = useState(null);
  const [dialog, setDialog] = useState("先在城市里走走吧。你已经进入真正的地图模式。靠近 NPC 可对话，站上建筑可触发事件。\n\n主线目标：提升自己，打入圈子，获得秦女士的邀请。\n");
  const [relationship, setRelationship] = useState({ anna: 0, mr_zhou: 0, xiaolin: 0, madam_qin: 0 });
  const [hoverTile, setHoverTile] = useState(null);
  const [texturePack, setTexturePack] = useState("classic");
  const [toast, setToast] = useState("");

  const currentTile = useMemo(() => getTile(player.x, player.y), [player.x, player.y]);
  const currentTexture = useMemo(() => texturePacks[texturePack], [texturePack]);
  const adjacentNpc = useMemo(() => npcList.find((n) => areAdjacent(player, n)), [player]);
  const completedCount = useMemo(() => quests.filter((q) => q.completed).length, [quests]);
  const levelNeed = useMemo(() => getLevelNeed(player.level), [player.level]);
  const isNight = time >= 19 || time <= 5;

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 1200);
    return () => clearTimeout(t);
  }, [toast]);

  function addLog(msg) {
    setLogs((prev) => [msg, ...prev].slice(0, 80));
  }

  function notify(msg) {
    setToast(msg);
    addLog(msg);
  }

  function advanceTime(hours = 1) {
    setTime((prev) => {
      const next = prev + hours;
      if (next >= 24) {
        setDay((d) => d + 1);
        setQuests(buildDailyQuests(day + 1));
        addLog(`新的一天开始了。第 ${day + 1} 天，新的任务刷新。`);
        return next - 24;
      }
      return next;
    });
  }

  function applyRewards(reward, source = "奖励") {
    setPlayer((prev) => {
      const next = { ...prev };
      Object.entries(reward).forEach(([key, value]) => {
        if (typeof next[key] === "number") next[key] += value;
      });
      while (next.xp >= getLevelNeed(next.level)) {
        next.xp -= getLevelNeed(next.level);
        next.level += 1;
        next.energy = clamp(next.energy + 15, 0, 100);
        next.mood = clamp(next.mood + 10, 0, 100);
        addLog(`升级了。当前等级 Lv.${next.level}。`);
      }
      return next;
    });
    addLog(`${source}：${Object.entries(reward).map(([k, v]) => `${k}${v > 0 ? "+" : ""}${v}`).join(" / ")}`);
  }

  function incrementQuest(type, amount = 1) {
    setQuests((prev) => {
      const next = prev.map((q) => {
        if (q.completed || q.type !== type) return q;
        const gated = q.gatedByDailyCount && completedCount < q.gatedByDailyCount;
        if (gated) return q;
        const progress = Math.min(q.need, q.progress + amount);
        const completed = progress >= q.need;
        if (completed && !q.completed) addLog(`任务完成：${q.name}`);
        return { ...q, progress, completed };
      });

      const completedDaily = next.filter((q) => q.completed && q.type !== "meta").length;
      return next.map((q) => {
        if (q.type !== "meta") return q;
        const progress = Math.min(q.need, completedDaily);
        const completed = progress >= q.need;
        return { ...q, progress, completed };
      });
    });
  }

  function claimQuest(id) {
    const target = quests.find((q) => q.id === id);
    if (!target || !target.completed || target.claimed) return;
    applyRewards(target.reward, `完成任务《${target.name}》`);
    setQuests((prev) => prev.map((q) => (q.id === id ? { ...q, claimed: true } : q)));
  }

  function move(dx, dy, facing) {
    const nx = player.x + dx;
    const ny = player.y + dy;
    setPlayer((prev) => ({ ...prev, facing }));

    if (!isWalkable(nx, ny, completedCount)) {
      notify(getTile(nx, ny) === TILE.GATE ? "门禁挡住了你，先完成 2 个任务。" : "前方无法通行。");
      return;
    }
    if (player.energy <= 0) {
      notify("你太累了，先回家休息。\n");
      return;
    }

    setPlayer((prev) => ({
      ...prev,
      x: nx,
      y: ny,
      facing,
      energy: clamp(prev.energy - 1, 0, 100),
    }));
    addLog(`你移动到了 ${tileName[getTile(nx, ny)]}。`);
  }

  useEffect(() => {
    function onKeyDown(e) {
      const key = e.key.toLowerCase();
      if (["arrowup", "w"].includes(key)) move(0, -1, "up");
      else if (["arrowdown", "s"].includes(key)) move(0, 1, "down");
      else if (["arrowleft", "a"].includes(key)) move(-1, 0, "left");
      else if (["arrowright", "d"].includes(key)) move(1, 0, "right");
      else if (key === "e") interact();
      else if (key === "f") locationAction();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  function interact() {
    if (!adjacentNpc) {
      setDialog("附近没有可互动 NPC。走到人物旁边再按互动。\n");
      notify("附近没有 NPC。\n");
      return;
    }

    setSelectedNpc(adjacentNpc.id);
    const rel = relationship[adjacentNpc.id] || 0;
    if (adjacentNpc.id === "anna") {
      setDialog(`安娜：最近会所有个小圈子局。你和我关系 ${rel}。多社交，多送礼，我会让你更快拿到入场机会。`);
    } else if (adjacentNpc.id === "mr_zhou") {
      setDialog(`周老板：这里不是谁都能混进来的。你的魅力 ${player.charm}，社交 ${player.social}。想进更深层，就继续练。`);
    } else if (adjacentNpc.id === "xiaolin") {
      setDialog(`小林：城市里最值钱的是机会。你的见识 ${player.insight}，名望 ${player.fame}。工作和任务都别落下。`);
    } else if (adjacentNpc.id === "madam_qin") {
      if (player.favor >= 80 && player.fame >= 40 && completedCount >= 3) {
        setDialog("秦女士：你终于证明了自己。今晚的私人酒会，你可以来。你已经触发主线结局。\n\n这一版已经很像正式游戏原型了。");
        notify("已触发主线结局。\n");
      } else {
        setDialog(`秦女士：我只和有结果的人合作。要求：好感 80、名望 40、今日完成任务 3。\n你当前：好感 ${player.favor} / 名望 ${player.fame} / 已完成 ${completedCount}。`);
      }
    }

    setRelationship((prev) => ({ ...prev, [adjacentNpc.id]: prev[adjacentNpc.id] + 1 }));
    incrementQuest("socialize", 1);
  }

  function locationAction() {
    const tile = currentTile;
    if (!locationActionMap[tile]) {
      setDialog("这里没有特殊动作。继续探索城市，或去建筑里触发事件。\n");
      return;
    }

    if (tile === TILE.HOME) {
      setPlayer((prev) => ({ ...prev, energy: clamp(prev.energy + 30, 0, 100), mood: clamp(prev.mood + 15, 0, 100) }));
      advanceTime(2);
      setDialog("你在出租屋里休息了一会儿。镜子里的自己状态恢复了，准备继续出门。\n");
      notify("休息完成。\n");
      return;
    }

    if (tile === TILE.CAFE) {
      setPlayer((prev) => ({ ...prev, social: prev.social + 2, mood: clamp(prev.mood + 5, 0, 100), energy: clamp(prev.energy - 8, 0, 100), xp: prev.xp + 15 }));
      advanceTime(1);
      incrementQuest("socialize", 1);
      setDialog("你在咖啡厅边喝边聊，拿到了新的圈内消息。\n");
      notify("社交 +2。\n");
      return;
    }

    if (tile === TILE.OFFICE) {
      setPlayer((prev) => ({ ...prev, money: prev.money + 180, insight: prev.insight + 1, energy: clamp(prev.energy - 18, 0, 100), xp: prev.xp + 22 }));
      advanceTime(2);
      incrementQuest("work", 1);
      setDialog("你在写字楼处理了一整轮杂事。很累，但钱到账了。\n");
      notify("兼职完成，收入到账。\n");
      return;
    }

    if (tile === TILE.PARK) {
      setPlayer((prev) => ({ ...prev, charm: prev.charm + 2, mood: clamp(prev.mood + 6, 0, 100), energy: clamp(prev.energy - 10, 0, 100), xp: prev.xp + 12 }));
      advanceTime(1);
      incrementQuest("train", 1);
      setDialog("你在公园慢跑、整理仪态。你的外形和气场都更稳了。\n");
      notify("魅力 +2。\n");
      return;
    }

    if (tile === TILE.CLUB) {
      if (player.charm < 20 || player.social < 18) {
        setDialog("会所门口的安保拦住了你：魅力至少 20，社交至少 18，再来。\n");
        notify("当前条件不足。\n");
        return;
      }
      setPlayer((prev) => ({ ...prev, social: prev.social + 3, favor: prev.favor + 5, fame: prev.fame + 4, money: clamp(prev.money - 80, 0, 99999), energy: clamp(prev.energy - 16, 0, 100), xp: prev.xp + 28 }));
      advanceTime(2);
      incrementQuest("socialize", 1);
      setDialog("你在会所里完成了一轮真正意义上的高端社交。别人开始记住你了。\n");
      notify("名望提升。\n");
      return;
    }

    if (tile === TILE.STORE) {
      const affordable = itemShop.filter((i) => i.price <= player.money);
      if (!affordable.length) {
        setDialog("你翻了翻商品标签，发现余额不允许。先去写字楼赚钱。\n");
        notify("余额不足。\n");
        return;
      }
      const item = affordable[0];
      setPlayer((prev) => ({ ...prev, money: prev.money - item.price, inventory: [...prev.inventory, item], xp: prev.xp + 10 }));
      advanceTime(1);
      incrementQuest("buyGift", 1);
      setDialog(`你买下了 ${item.name}，已经放进背包。靠近 NPC 后可以点击送礼。`);
      notify(`获得 ${item.name}。`);
      return;
    }

    if (tile === TILE.PLAZA) {
      advanceTime(1);
      setDialog("广场公告牌上贴满了新的委托。右侧任务区已经刷新，你可以先做日常，再推进主线。\n");
      notify("查看了公告栏。\n");
      return;
    }

    if (tile === TILE.VILLA) {
      if (completedCount < 2) {
        setDialog("你走到了豪宅区边缘，但没有足够的成绩证明自己。先完成 2 个任务。\n");
        notify("需要先完成更多任务。\n");
        return;
      }
      setPlayer((prev) => ({ ...prev, favor: prev.favor + 8, fame: prev.fame + 5, xp: prev.xp + 30, mood: clamp(prev.mood + 4, 0, 100) }));
      advanceTime(2);
      incrementQuest("visitVilla", 1);
      setDialog("你第一次真正走进豪宅区。守卫没有再拦你，说明你已经被这个城市部分承认。\n");
      notify("豪宅区拜访成功。\n");
      return;
    }
  }

  function giftNpc() {
    if (!adjacentNpc) {
      notify("附近没有可以送礼的人。\n");
      return;
    }
    const giftIndex = player.inventory.findIndex((i) => i.type === "gift");
    if (giftIndex < 0) {
      notify("背包里没有礼物。\n");
      return;
    }
    const gift = player.inventory[giftIndex];
    const baseFavor = gift.effect?.favor || 5;
    setPlayer((prev) => ({
      ...prev,
      favor: prev.favor + baseFavor,
      inventory: prev.inventory.filter((_, i) => i !== giftIndex),
      xp: prev.xp + 14,
    }));
    setRelationship((prev) => ({ ...prev, [adjacentNpc.id]: prev[adjacentNpc.id] + 4 }));
    setDialog(`${adjacentNpc.name} 收下了 ${gift.name}。她看你的眼神明显不一样了。整体好感提升 ${baseFavor}。`);
    notify(`送礼成功：${gift.name}`);
  }

  const miniMap = useMemo(
      () =>
          MAP_DATA.map((row, y) =>
              row.map((tile, x) => ({ tile, isPlayer: player.x === x && player.y === y, npc: npcAt(x, y), x, y }))
          ),
      [player]
  );

  return (
      <div className={`min-h-screen ${isNight ? "bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900" : "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800"} text-white p-4 md:p-6`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-4">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="xl:col-span-8 space-y-4">
            <Card className="bg-white/5 border-white/10 rounded-3xl shadow-2xl overflow-hidden">
              <CardHeader className="pb-3 border-b border-white/10 bg-black/10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <CardTitle className="text-2xl flex items-center gap-2"><Map className="w-6 h-6" />都市任务模拟器 · 游戏版</CardTitle>
                    <p className="text-sm text-white/70 mt-1">地图行走 / 建筑触发 / NPC 对话 / 主线任务 / 门禁判定</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="rounded-full bg-cyan-500/20 text-cyan-200 border-cyan-300/20">第 {day} 天</Badge>
                    <Badge className="rounded-full bg-amber-500/20 text-amber-200 border-amber-300/20">{String(time).padStart(2, "0")}:00</Badge>
                    <Badge className="rounded-full bg-pink-500/20 text-pink-200 border-pink-300/20">Lv.{player.level}</Badge>
                    <Badge className="rounded-full bg-white/10 text-white border-white/10 flex items-center gap-1">{isNight ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}{isNight ? "夜晚" : "白天"}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="rounded-[28px] border border-white/10 bg-black/25 p-3 shadow-inner">
                  <div className="grid grid-cols-16 gap-1.5">
                    {miniMap.flat().map((cell, idx) => {
                      const decoClass = tileDecoration(cell.tile);
                      return (
                          <button
                              key={idx}
                              onMouseEnter={() => setHoverTile(cell)}
                              onClick={() => setHoverTile(cell)}
                              className={`aspect-square rounded-2xl relative overflow-hidden border border-black/20 ${currentTexture.tileClass[cell.tile]} ${cell.tile === TILE.GATE && completedCount < 2 ? "opacity-70" : ""} hover:scale-[1.02] transition-transform`}
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/8 to-black/10" />
                            {decoClass && <div className={decoClass}>{cell.tile === TILE.GRASS ? tileEmoji[cell.tile] : null}</div>}
                            {cell.tile !== TILE.GRASS && cell.tile !== TILE.ROAD && cell.tile !== TILE.WATER && (
                                <div className="absolute inset-0 flex items-center justify-center text-lg md:text-xl opacity-85">
                                  {tileEmoji[cell.tile]}
                                </div>
                            )}
                            {cell.npc && (
                                <div className={`absolute bottom-1 right-1 w-7 h-7 rounded-full ${cell.npc.color} ${currentTexture.npcRing} border-2 shadow-lg flex items-center justify-center text-[13px]`}>
                                  {cell.npc.emoji}
                                </div>
                            )}
                            {cell.isPlayer && (
                                <motion.div layout className={`absolute inset-[18%] rounded-xl border-2 ${currentTexture.playerAccent} shadow-xl flex items-center justify-center text-slate-900 font-black text-xs`}>
                                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 text-[10px] text-white bg-black/60 px-1 rounded">YOU</div>
                                  {getFacingGlyph(player.facing)}
                                </motion.div>
                            )}
                          </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 grid lg:grid-cols-4 gap-3 text-sm">
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-3 lg:col-span-1">
                    <div className="font-semibold mb-2">当前位置</div>
                    <div className="text-base font-medium">{tileName[currentTile]} <span className="text-white/50">({player.x}, {player.y})</span></div>
                    <div className="text-white/70 mt-1">{locationActionMap[currentTile]?.desc || "这里没有特殊交互。"}</div>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-3 lg:col-span-1">
                    <div className="font-semibold mb-2">悬停格</div>
                    {hoverTile ? (
                        <>
                          <div>{tileName[hoverTile.tile]} <span className="text-white/50">({hoverTile.x}, {hoverTile.y})</span></div>
                          <div className="text-white/70 mt-1">{hoverTile.npc ? `NPC：${hoverTile.npc.name} / ${hoverTile.npc.title}` : "无 NPC"}</div>
                        </>
                    ) : (
                        <div className="text-white/70">把鼠标放到格子上查看信息。</div>
                    )}
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-3 lg:col-span-2">
                    <div className="font-semibold mb-2">操作栏 / 材质包</div>
                    <div className="flex gap-2 flex-wrap mb-3">
                      <Button onClick={interact} size="sm" className="rounded-xl">互动 E</Button>
                      <Button onClick={locationAction} size="sm" variant="secondary" className="rounded-xl">地点动作 F</Button>
                      <Button onClick={giftNpc} size="sm" variant="outline" className="rounded-xl bg-transparent text-white border-white/20">送礼</Button>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {Object.entries(texturePacks).map(([key, pack]) => (
                          <Button
                              key={key}
                              size="sm"
                              variant={texturePack === key ? "default" : "outline"}
                              className={`rounded-xl ${texturePack !== key ? "bg-transparent text-white border-white/20" : ""}`}
                              onClick={() => setTexturePack(key)}
                          >
                            {pack.name}
                          </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-center">
                  <div className="grid grid-cols-3 gap-2 w-[170px]">
                    <div />
                    <MoveButton onClick={() => move(0, -1, "up")}><ChevronUp className="w-5 h-5" /></MoveButton>
                    <div />
                    <MoveButton onClick={() => move(-1, 0, "left")}><ChevronLeft className="w-5 h-5" /></MoveButton>
                    <MoveButton onClick={() => locationAction()}><Star className="w-5 h-5" /></MoveButton>
                    <MoveButton onClick={() => move(1, 0, "right")}><ChevronRight className="w-5 h-5" /></MoveButton>
                    <div />
                    <MoveButton onClick={() => move(0, 1, "down")}><ChevronDown className="w-5 h-5" /></MoveButton>
                    <div />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 rounded-3xl shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2"><ScrollText className="w-5 h-5" />对话 / 剧情面板</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-white/90 leading-7 min-h-[140px] whitespace-pre-line">
                  {dialog}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {npcList.map((npc) => (
                      <Badge key={npc.id} className={`rounded-full ${selectedNpc === npc.id ? "bg-white text-black" : "bg-white/10 text-white"}`}>
                        {npc.emoji} {npc.name} · 关系 {relationship[npc.id]}
                      </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="xl:col-span-4 space-y-4">
            <Card className="bg-white/5 border-white/10 rounded-3xl shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2"><Sparkles className="w-5 h-5" />角色状态</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Stat label="体力" value={player.energy} icon={<Zap className="w-4 h-4" />} />
                <Stat label="心情" value={player.mood} icon={<Heart className="w-4 h-4" />} />
                <Stat label="经验" value={Math.round((player.xp / levelNeed) * 100)} display={`${player.xp}/${levelNeed}`} icon={<Trophy className="w-4 h-4" />} />
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <InfoBox icon={<Coins className="w-4 h-4" />} label="金钱" value={player.money} />
                  <InfoBox icon={<Users className="w-4 h-4" />} label="好感" value={player.favor} />
                  <InfoBox icon={<Sparkles className="w-4 h-4" />} label="魅力" value={player.charm} />
                  <InfoBox icon={<Coffee className="w-4 h-4" />} label="社交" value={player.social} />
                  <InfoBox icon={<Briefcase className="w-4 h-4" />} label="见识" value={player.insight} />
                  <InfoBox icon={<Landmark className="w-4 h-4" />} label="名望" value={player.fame} />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 rounded-3xl shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2"><Backpack className="w-5 h-5" />背包</CardTitle>
              </CardHeader>
              <CardContent>
                {player.inventory.length === 0 ? (
                    <div className="text-sm text-white/60">背包是空的。去商店买礼物，或者积累更多资源。</div>
                ) : (
                    <div className="flex flex-wrap gap-2">
                      {player.inventory.map((item, idx) => (
                          <Badge key={`${item.id}-${idx}`} className="rounded-full bg-white/10 text-white border border-white/10 px-3 py-1">
                            <Gift className="w-3 h-3 mr-1" />{item.name}
                          </Badge>
                      ))}
                    </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 rounded-3xl shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2"><ScrollText className="w-5 h-5" />任务列表</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px] pr-3">
                  <div className="space-y-3">
                    {quests.map((q) => (
                        <div key={q.id} className="rounded-2xl border border-white/10 bg-black/20 p-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="font-semibold flex items-center gap-2">{q.completed ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : null}{q.name}</div>
                              <div className="text-sm text-white/70 mt-1">{q.desc}</div>
                            </div>
                            <Badge className={`rounded-full ${q.claimed ? "bg-emerald-500/20 text-emerald-200" : q.completed ? "bg-cyan-500/20 text-cyan-200" : "bg-white/10 text-white"}`}>
                              {q.claimed ? "已领取" : q.completed ? "可领取" : `${q.progress}/${q.need}`}
                            </Badge>
                          </div>
                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="text-xs text-white/50">奖励：{Object.entries(q.reward).map(([k, v]) => `${k}+${v}`).join(" / ")}</div>
                            <Button size="sm" className="rounded-xl" disabled={!q.completed || q.claimed} onClick={() => claimQuest(q.id)}>
                              领取
                            </Button>
                          </div>
                        </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 rounded-3xl shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl">城市图例</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-3 rounded-2xl border border-white/10 bg-black/20 p-3 text-sm text-white/75">
                  当前材质包：<span className="text-white font-medium">{currentTexture.name}</span>
                  <div className="mt-1 text-xs text-white/55">这版已经是更接近 2D RPG 的视觉，建筑、门禁、NPC 与主角都有独立图标感。</div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <Legend color="bg-slate-500" icon={<Home className="w-4 h-4" />} text="出租屋" />
                  <Legend color="bg-rose-700" icon={<Coffee className="w-4 h-4" />} text="咖啡厅" />
                  <Legend color="bg-amber-700" icon={<Building2 className="w-4 h-4" />} text="写字楼" />
                  <Legend color="bg-green-600" icon={<Trees className="w-4 h-4" />} text="公园" />
                  <Legend color="bg-purple-700" icon={<Users className="w-4 h-4" />} text="会所" />
                  <Legend color="bg-fuchsia-700" icon={<Landmark className="w-4 h-4" />} text="豪宅区" />
                  <Legend color="bg-zinc-700" icon={<Shield className="w-4 h-4" />} text="门禁" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 rounded-3xl shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl">事件日志</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[220px] pr-3">
                  <div className="space-y-2 text-sm text-white/80">
                    {logs.map((log, i) => (
                        <div key={i} className="rounded-xl bg-black/20 border border-white/5 p-2">{log}</div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <AnimatePresence>
          {toast && (
              <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="fixed bottom-5 left-1/2 -translate-x-1/2 px-4 py-2 rounded-2xl bg-black/75 border border-white/10 text-white shadow-2xl"
              >
                {toast}
              </motion.div>
          )}
        </AnimatePresence>
      </div>
  );
}

function Stat({ label, value, display, icon }) {
  return (
      <div>
        <div className="flex items-center justify-between text-sm mb-1">
          <div className="flex items-center gap-2 text-white/85">{icon}<span>{label}</span></div>
          <div className="text-white/70">{display || `${value}/100`}</div>
        </div>
        <Progress value={Math.max(0, Math.min(100, value))} className="h-2 rounded-full" />
      </div>
  );
}

function InfoBox({ icon, label, value }) {
  return (
      <div className="rounded-2xl bg-black/20 border border-white/10 p-3">
        <div className="flex items-center gap-2 text-white/65 text-xs">{icon}{label}</div>
        <div className="text-lg font-semibold mt-1">{value}</div>
      </div>
  );
}

function Legend({ color, icon, text }) {
  return (
      <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/20 p-2">
        <div className={`w-5 h-5 rounded-md ${color}`} />
        <div className="text-white/80 flex items-center gap-1">{icon}{text}</div>
      </div>
  );
}

function MoveButton({ children, onClick }) {
  return (
      <Button onClick={onClick} variant="outline" className="rounded-2xl h-12 bg-white/5 border-white/10 text-white hover:bg-white/10">
        {children}
      </Button>
  );
}
