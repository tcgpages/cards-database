import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "モココ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "体毛に ためた 電気が 満タンになると 尻尾が 光る。 触れると しびれる 毛を 飛ばす。" },
	stage: "Stage1",
	evolveFrom: { ja: "メリープ" },

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でんきショック" },
			damage: 50,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562577,
				tcgplayer: 603275,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562577,
				tcgplayer: 603275,
			},
		},
	],
	rarity: "Common",
	dexId: [180],
}

export default card
