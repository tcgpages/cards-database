import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ポッタイシ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "仲間を 作らずに 暮らす。 翼の 強烈な 一撃は 大木を 真っ二つに へし折る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポッチャマ" },

	attacks: [
		{
			name: { ja: "れいとうビーム" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563402,
				tcgplayer: 604108,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563402 },
		},
	],
	rarity: "Uncommon",
	dexId: [394],
}

export default card
