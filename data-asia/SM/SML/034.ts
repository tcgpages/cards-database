import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "カモネギ" },
	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "持っている 茎は 大切な 武器でもあり 刀を 振るように いろんな ものを 切ることができる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ネギでたたく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564728,
				tcgplayer: 596512,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [83],
}

export default card
