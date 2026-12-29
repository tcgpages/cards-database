import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "フラベベ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Fairy"],

	description: { ja: "気に入った 花を 見つけると 一生 その花と 暮らす。 風に 乗って 気ままに 漂う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひみつのめぐみ" },
			cost: ["Fairy"],
			effect: { ja: "自分のトラッシュにあるポケモンと基本エネルギーを合計3枚、相手に見せてから、山札にもどして切る。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564966,
				tcgplayer: 599304,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [669],
}

export default card
