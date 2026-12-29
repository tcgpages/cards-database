import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ワルビアル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],

	description: { ja: "とても 凶暴な ポケモン。 目の前で 動くものは すべて 襲いかかり かみくだこうとする。" },
	stage: "Stage2",
	evolveFrom: { ja: "ワルビル" },

	attacks: [
		{
			name: { ja: "いやがらせ" },
			damage: 50,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手は手札からサポートを出して使えない。" },
		},
		{
			name: { ja: "なぐりとばす" },
			damage: 80,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564526,
				tcgplayer: 603114,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564526 },
		},
	],
	rarity: "Uncommon",
	dexId: [553],
}

export default card
