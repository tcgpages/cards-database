import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "パモ" },
	illustrator: "CHORISO",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "手の 肉球が 放電器官。 後ろ脚で ようやく 立ち上がると 手のひらから 電撃を 放つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "クイックドロー" },
			damage: 30,
			cost: ["Lightning", "Lightning"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735188 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [921],
}

export default card
