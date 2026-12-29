import { Card } from "../../../interfaces"
import Set from "../MEE"

const card: Card = {
	set: Set,
	name: { ja: "パモット" },
	illustrator: "Susumu Maeya",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "手のひらで 打撃を 加えつつ 肉球で 電撃を 浴びせる 独特の 格闘技を 使う。" },
	stage: "Stage1",
	evolveFrom: { ja: "パモ" },

	attacks: [
		{
			name: { ja: "エレキボール" },
			damage: 40,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709118 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [922],
}

export default card
