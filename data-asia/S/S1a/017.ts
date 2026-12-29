import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "エースバーンVMAX" },
	illustrator: "5ban Graphics",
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
			thirdParty: { tcgplayer: 570200 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [815],
}

export default card
