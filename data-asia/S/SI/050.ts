import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ウインディ",
		'zh-tw': "風速狗"
	},

	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ほのおのツメ",
			'zh-tw': "火之爪"
		},

		damage: 40,
		cost: ["Fire"]
	}, {
		name: {
			ja: "ヒートタックル",
			'zh-tw': "熱力衝撞"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 160,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "昔から 多くの 人を 虜にした 美しい ポケモン。 飛ぶように 軽やかに 走る。" },
	evolveFrom: { ja: "ガーディ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587760,
				tcgplayer: 595578,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [59]
}

export default card