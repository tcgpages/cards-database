import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",
	level: 56,

	attacks: [
		{
			name: { ja: "せいちょう" },
			cost: [],
			effect: { ja: "自分の手札の草エネルギーを1枚、自分につける。" },
		},
		{
			name: { ja: "エアスラッシュ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678596,
				tcgplayer: 607059,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678596,
				tcgplayer: 607059,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [492],
}

export default card
