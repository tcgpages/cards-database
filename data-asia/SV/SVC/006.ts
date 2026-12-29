import { Card } from "../../../interfaces"
import Set from "../SVC"

const card: Card = {
	set: Set,

	name: {
		ja: "バチンウニ",
		'zh-tw': "啪嚓海膽"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: {
		ja: "エサを 消化するときに 電気を 生みだす。 ５本の 硬い 歯で 海藻を こそぎ落とし 食べる。",
		'zh-tw': "消化食物時會製造出電力。５顆堅硬的牙齒能用來把海藻連根拔起來吃。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ニードルクラッシュ",
			'zh-tw': "尖刺粉碎"
		},

		effect: {
			ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。",
			'zh-tw': "選擇1個對手的戰鬥寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 70,
		cost: ["Lightning", "Lightning", "Lightning"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 702906 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [871]
}

export default card