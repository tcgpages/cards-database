import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "インテレオン" },
	illustrator: "Saki Hayashiro",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "ジメレオン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "クイックシューター" },
			effect: { ja: "自分の番に1回使える。相手のポケモン1匹に、ダメカンを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "たきのぼり" },
			damage: 70,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570560 },
		},
	],
	regulationMark: "E",
	rarity: "Secret Rare",
	dexId: [818],
}

export default card
