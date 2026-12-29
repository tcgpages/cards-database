import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "キャタピー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "緑の 皮膚に 覆われている。 脱皮して 成長すると 糸を かけて サナギに かわる。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "いとをはく" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562459,
				tcgplayer: 606081,
			},
		},
	],
	rarity: "Common",
	dexId: [10],
}

export default card
