import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ファイアロー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "獲物に 襲いかかるときの スピードは 時速５００キロ。 強烈な キックで しとめる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヒノヤコマ" },

	attacks: [
		{
			name: { ja: "ちゅうがえり" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を3枚引く。のぞむなら、このポケモンをベンチポケモンと入れ替えてよい。" },
		},
		{
			name: { ja: "ブレイブバード" },
			damage: 90,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563623,
				tcgplayer: 603873,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563623,
				tcgplayer: 603873,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [663],
}

export default card
