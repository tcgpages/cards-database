import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "シズクモ",
		'zh-tw': "滴蛛"
	},

	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "むしくい",
			'zh-tw': "蟲咬"
		},

		damage: 20,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "普段は 水の 中で 生活 しているが エサを 探しに 陸に 上がるときは 水泡を かぶる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587740,
				tcgplayer: 595556,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [751]
}

export default card