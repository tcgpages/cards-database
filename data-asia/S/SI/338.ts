import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ポリゴン",
		'zh-tw': "多邊獸"
	},

	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "かくばる",
			'zh-tw': "稜角化"
		},

		damage: 20,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "２０年前 宇宙を 夢見た 科学者たちに よって 作られた。 未だ その夢は 叶っていない。" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 588048 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [137]
}

export default card