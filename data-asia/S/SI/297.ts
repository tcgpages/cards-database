import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "コドラ",
		'zh-tw': "可多拉"
	},

	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "たいあたり",
			'zh-tw': "撞擊"
		},

		damage: 50,
		cost: ["Metal", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "メタルクロー",
			'zh-tw': "金屬爪"
		},

		damage: 90,
		cost: ["Metal", "Metal", "Colorless", "Colorless"]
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
	description: { ja: "鋼の よろいを 岩に ぶつけた ときに 出る 火花の 大きさで 強さを アピールする 習性。" },
	evolveFrom: { ja: "ココドラ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588007,
				tcgplayer: 595880,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [305]
}

export default card