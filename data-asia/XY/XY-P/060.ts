import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ランドロス" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "ランドロスが 訪れる 土地は 作物が たくさん 実るため 畑の神様 と 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちからのさけび" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "スカイラリアット" },
			damage: 90,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601965,
				cardmarket: 552999,
			},
		},
	],
	rarity: "Promo",
	dexId: [645],
}

export default card
