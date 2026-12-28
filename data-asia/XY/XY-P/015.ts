import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ヤンチャム" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "敵に なめられないよう がんばって にらみつけるが 効果は 薄い。 くわえた 葉っぱが トレードマーク。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくパンチ" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601920,
				cardmarket: 552774,
			},
		},
	],
	rarity: "Promo",
	dexId: [674],
}

export default card
