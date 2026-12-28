import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "ひとなつこく 誠実な 性格。 敵には 吠えて かみつき 追いはらおう とする。" },
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "けりにげ" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "ほのお" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562473,
				tcgplayer: 606108,
			},
		},
	],
	rarity: "Common",
	dexId: [58],
}

export default card
