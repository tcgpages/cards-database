import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ヤレユータン" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "さるぢえ" },
			effect: { ja: "自分の番に1回使える。自分の手札を1枚選び、山札の上のカードと入れ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "はりたおす" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571958 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
	dexId: [765],
}

export default card
