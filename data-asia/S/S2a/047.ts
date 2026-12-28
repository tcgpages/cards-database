import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ベトベトン" },
	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],

	description: { ja: "病原菌を まき散らすので 駆除 し続けた 結果 数が 激減して しまった。" },
	stage: "Stage1",
	evolveFrom: { ja: "ベトベター" },

	attacks: [
		{
			name: { ja: "さんばいどく" },
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンをどくにする。このどくでのせるダメカンの数は3個になる。" },
		},
		{
			name: { ja: "ヘドロのうず" },
			damage: 120,
			cost: ["Darkness", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570321 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [89],
}

export default card
