import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ミュウツー",
		'zh-tw': "超夢"
	},

	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ライフサッカー",
			'zh-tw': "生命之紗"
		},

		effect: {
			ja: "このポケモンのHPを「20」回復する。",
			'zh-tw': "將這隻寶可夢恢復「20」HP。"
		},

		damage: 20,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "サイコバーン",
			'zh-tw': "精神灼燒"
		},

		damage: 110,
		cost: ["Psychic", "Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "F",
	description: { ja: "ミュウの 遺伝子を 組み替えて 生み出された。 ポケモンで 一番 凶暴な 心を 持つという。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587880,
				tcgplayer: 595728,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595729 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [150]
}

export default card