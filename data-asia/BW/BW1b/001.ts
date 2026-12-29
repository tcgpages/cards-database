import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ツタージャ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "しっぽで 太陽の光を 浴びて 光合成を する。 元気を なくすと しっぽが たれさがる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リーフブレード" },
			damage: "10+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569900,
				tcgplayer: 600887,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569900,
				tcgplayer: 600887,
			},
		},
	],
	rarity: "Common",
	dexId: [495],
}

export default card
