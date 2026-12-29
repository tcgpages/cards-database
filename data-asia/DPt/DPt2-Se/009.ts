import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "エルレイド四LV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "エルレイド四" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ブレードストーム" },
			effect: { ja: "自分の番に、このカードを手札から出してポケモンをレベルアップさせたとき、1回使える。相手のポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ねらいぎり" },
			damage: "40+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のダメージカウンター×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{ type: "holo" },
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608769 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [475],
	suffix: "SP",
}

export default card
