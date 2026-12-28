import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ダイノーズ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "チビノーズと 呼ばれる 小さな ３つの ユニットを 磁力で 自由自在に 操っている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ノズパス" },

	attacks: [
		{
			name: { ja: "はねかえす" },
			damage: 40,
			cost: ["Fighting"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。[バトル場に出すポケモンは相手が選ぶ。]" },
		},
		{
			name: { ja: "がんせきふうじ" },
			damage: 80,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562647,
				tcgplayer: 603241,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562647 },
		},
	],
	rarity: "Uncommon",
	dexId: [476],
}

export default card
