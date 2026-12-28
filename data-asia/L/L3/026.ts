import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "たいりょうの でんきエネルギーを もてあまし ひまに なると ばくはつして あそぶので きけん。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "らいげき" },
			damage: "40+",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "のぞむなら、60ダメージを追加してよい。その場合、このポケモンについている雷エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668811,
				tcgplayer: 608402,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668811 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668811 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668811 },
		},
	],
	rarity: "Uncommon",
	dexId: [101],
}

export default card
