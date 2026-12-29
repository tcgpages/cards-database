import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ドータクン",
		'zh-tw': "青銅鐘"
	},

	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "メタルトランス",
			'zh-tw': "金屬轉移"
		},

		effect: {
			ja: "自分の番に何回でも使える。自分の場のポケモンについている鋼エネルギーを1個選び、自分の別のポケモンにつけ替える。",
			'zh-tw': "在自己的回合時，可不限次數使用。選擇1個自己的場上寶可夢身上附加的【鋼】能量，改附於自己的其他寶可夢身上。"
		}
	}],

	attacks: [{
		name: {
			ja: "しねんのずつき",
			'zh-tw': "意念頭錘"
		},

		damage: 70,
		cost: ["Metal", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "体の模様 から 本来 ガラルには いない ポケモンと 考える 学者も 多い。" },
	evolveFrom: { ja: "ドーミラー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588013,
				tcgplayer: 595886,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [437]
}

export default card