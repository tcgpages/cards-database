import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ダイノーズ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],

	description: { ja: "チビノーズと 呼ばれる 小さな ３つの ユニットを 磁力で 自由自在に 操っている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ノズパス" },

	attacks: [
		{
			name: { ja: "じりょくせん" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、相手のバトルポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替えてよい。" },
		},
		{
			name: { ja: "ヘビーノーズ" },
			damage: "60+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手のバトルポケモンにダメカンがのっているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569109,
				tcgplayer: 601541,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569109 },
		},
	],
	rarity: "Uncommon",
	dexId: [476],
}

export default card
