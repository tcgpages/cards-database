import { Card } from "../../../interfaces"
import Set from "../SP2"

const card: Card = {
	set: Set,
	name: { ja: "エースバーンVMAX" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 320,
	types: ["Fire"],
	stage: "VMAX",
	evolveFrom: { ja: "エースバーンV" },

	attacks: [
		{
			name: { ja: "カウンター" },
			damage: "30+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "前の相手の番に、このポケモンが受けたワザのダメージと同じダメージ追加。" },
		},
		{
			name: { ja: "ダイカエンダマ" },
			damage: 170,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 524800,
				tcgplayer: 594899,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [815],
}

export default card
