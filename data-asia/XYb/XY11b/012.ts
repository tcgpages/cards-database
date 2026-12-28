import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "モウカザル" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "天井や 壁を 利用して 空中殺法を 繰り出す。 尻尾の 炎も 武器の ひとつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒコザル" },

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ほのお" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562571,
				tcgplayer: 603298,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562571 },
		},
	],
	rarity: "Common",
	dexId: [391],
}

export default card
