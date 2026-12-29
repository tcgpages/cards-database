import { Card } from "../../../interfaces"
import Set from "../Bd"

const card: Card = {
	set: Set,
	name: { ja: "ドダイトス" },
	illustrator: "match",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "おおむかしの ひとびとは だいちの したには きょだいな ドダイトスが いると くうそう していた。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハヤシガメ" },

	attacks: [
		{
			name: { ja: "ギガドレイン" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "ランドクラッシュ" },
			damage: 80,
			cost: ["Grass", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669878,
				tcgplayer: 609454,
			},
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 609454 },
		},
	],
	rarity: "None",
	dexId: [389],
}

export default card
