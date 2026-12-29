import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ドーミラー",
		'zh-tw': "銅鏡怪"
	},

	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぶつかる",
			'zh-tw': "衝撞"
		},

		damage: 30,
		cost: ["Metal", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "磨けば 光り 真実を 映しだすとも いわれるが ドーミラーは とても 嫌がる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588012,
				tcgplayer: 595885,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [436]
}

export default card