import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "モンメン" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 50,
	types: ["Fairy"],

	description: { ja: "集団で いると 落ち着くのか 仲間を みつけると くっついて いつのまにか 雲のように なる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ようせいのかぜ" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562869,
				tcgplayer: 605425,
			},
		},
	],
	rarity: "None",
	dexId: [546],
}

export default card
