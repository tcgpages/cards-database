import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ニャオニクス",
		'zh-tw': "超能妙喵"
	},

	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "イヤームーブ",
			'zh-tw': "耳部游移"
		},

		effect: {
			ja: "自分の番に1回使える。自分の場のポケモンにのっているダメカンを1個選び、相手の場のポケモンにのせ替える。",
			'zh-tw': "在自己的回合時，可使用1次。選擇1個放置於自己的場上寶可夢身上的傷害指示物，改放於對手的場上寶可夢身上。"
		}
	}],

	attacks: [{
		name: {
			ja: "ねんどうだん",
			'zh-tw': "念動彈"
		},

		damage: 50,
		cost: ["Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "オスは 防衛本能が 強く 自分や パートナーを 守るときに 最大級の パワーを 出す。" },
	evolveFrom: { ja: "ニャスパー" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 587900 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [678]
}

export default card