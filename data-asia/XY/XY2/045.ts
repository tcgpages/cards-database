import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ニューラ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "住処から タマゴを かすめ取り 食べてしまう。 鋭い カギヅメが 相手の 急所を 切り裂く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "フラッシュクロー" },
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手は相手自身の手札を1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564348,
				tcgplayer: 603406,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564348 },
		},
	],
	rarity: "Common",
	dexId: [215],
}

export default card
