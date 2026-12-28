import { Card } from "../../../interfaces"
import Set from "../CS1"

const card: Card = {
	set: Set,
	name: { ja: "ギアル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "２つの 体は 組み合わせが 決まっている。 別の 体とは かみ合わずに 離れてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "チャージビーム" },
			damage: 10,
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュからエネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "はさむ" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604651,
				cardmarket: 569846,
			},
		},
	],
	rarity: "None",
	dexId: [599],
}

export default card
