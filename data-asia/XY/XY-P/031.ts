import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ヌメルゴン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Dragon"],

	description: { ja: "人懐っこい ドラゴンポケモン。 大好きな トレーナーに 抱き着いて 粘液で ヌルヌルにしてしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヌメイル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "スリップトリップ" },
			effect: { ja: "このポケモンがいるかぎり、おたがいのプレイヤーは、手札から「ポケモンのどうぐ」を出してつけられない。" },
		},
	],

	attacks: [
		{
			name: { ja: "りゅうのはどう" },
			damage: 130,
			cost: ["Water", "Fairy", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601936,
				cardmarket: 552854,
			},
		},
	],
	rarity: "Promo",
	dexId: [706],
}

export default card
