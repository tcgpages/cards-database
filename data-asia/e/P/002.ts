import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "R団のハッサム" },
	illustrator: "K Hoshiba",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きあいだめ" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、自分が使う「こうそくいどう」のダメージは「40」になる。" },
		},
		{
			name: { ja: "こうそくいどう" },
			damage: 20,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613728,
				cardmarket: 571183,
			},
		},
	],
	rarity: "Promo",
	dexId: [212],
}

export default card
