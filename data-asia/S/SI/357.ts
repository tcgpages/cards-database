import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ルチャブル",
		'zh-tw': "摔角鷹人"
	},

	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "アピールポーズ",
			'zh-tw': "展示姿勢"
		},

		effect: {
			ja: "自分のトラッシュから基本エネルギーを2枚まで選び、ベンチポケモン1匹につける。",
			'zh-tw': "從自己的棄牌區選擇最多2張基本能量卡，附於1隻備戰寶可夢身上。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ふりおろす",
			'zh-tw': "揮擊"
		},

		effect: {
			ja: "相手のバトルポケモンが進化ポケモンなら、30ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢為進化寶可夢，則增加30點傷害。"
		},

		damage: "30+",
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "F",
	description: { ja: "身軽さを 活かした 戦法で 相手の 体力を 奪ってから 華麗な 大技を 決める。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588067,
				tcgplayer: 595954,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595955 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [701]
}

export default card