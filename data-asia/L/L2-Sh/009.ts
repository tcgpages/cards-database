import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "ココドラ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "からだを おおう はがねの よろいは しんかするとき ポロリと はがれおち あたらしい よろいが つくられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きんぞくおん" },
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669111 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669111,
				tcgplayer: 611127,
			},
		},
	],
	rarity: "None",
	dexId: [304],
}

export default card
