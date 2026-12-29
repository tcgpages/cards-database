import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "クチート" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "ツノが 変形して できた おおあごが 頭に ついている。 鉄骨を かみきってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にらんでかみつく" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ばっくりバイト" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563458,
				tcgplayer: 605286,
			},
		},
	],
	rarity: "None",
	dexId: [303],
}

export default card
