import { Card } from "../../../interfaces"
import Set from "../MP1"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Ounishi",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],

	description: { ja: "胃袋の 消化液は どんな 毒も 消化できる。 落ちているものを 食べても 平気。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スパイクドロー" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "メガトンパンチ" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 677303 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [143],
}

export default card
