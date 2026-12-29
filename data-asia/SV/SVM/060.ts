import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "マホイップex" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 250,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "マホミル" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "スイーツギフト" },
			effect: { ja: "自分の番に1回使える。自分のポケモン1匹のHPを「30」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "ホイップショット" },
			damage: 160,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801303,
				tcgplayer: 630214,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [869],
}

export default card
