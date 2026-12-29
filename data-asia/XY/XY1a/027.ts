import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ブーピッグ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "黒真珠で サイコパワーを 強め 奇妙な ステップで 相手の 心を 操るぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "バネブー" },

	attacks: [
		{
			name: { ja: "トリックステップ" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "のぞむなら、相手のバトルポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替えてよい。" },
		},
		{
			name: { ja: "サイケこうせん" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564517,
				tcgplayer: 603105,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564517,
				tcgplayer: 603105,
			},
		},
	],
	rarity: "Common",
	dexId: [326],
}

export default card
