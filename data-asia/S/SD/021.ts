import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ペリッパー" },
	illustrator: "Eri Yamaki",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "口の中に 小さなポケモンや タマゴを入れて 安全な 場所に 届けてくれる 空の 運び屋。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャモメ" },

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "パワーサイクロン" },
			damage: 110,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481799,
				tcgplayer: 594928,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [279],
}

export default card
