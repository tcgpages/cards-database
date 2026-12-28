import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "カブルモ" },
	illustrator: "Ayako Ozaki",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "電気エネルギーに 反応する  不思議な 体質。 チョボマキと  ともに いると 進化する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735174 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [588],
}

export default card
