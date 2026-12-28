import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ストライク" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "うごいても ざんぞうしか みえない。 とまっても くさむらに みをかくすと ほごしょくで わからない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ざんぞうぎり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンがワザのダメージを受けるとき、自分はコインを1回投げる。オモテなら、このポケモンはそのダメージを受けない。" },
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
				cardmarket: 669002,
				tcgplayer: 608799,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669002 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669002,
				tcgplayer: 608880,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669002 },
		},
	],
	rarity: "Common",
	dexId: [123],
}

export default card
