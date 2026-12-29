import { Card } from "../../../interfaces"
import Set from "../S6a"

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

	description: {
		ja: "普段は 水の 中で 生活 しているが エサを 探しに 陸に 上がるときは 水泡を かぶる。",
		'zh-tw': "平時生活在水中，也會戴上水泡去陸地上尋找食物。"
	},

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
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570470 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [751]
}

export default card