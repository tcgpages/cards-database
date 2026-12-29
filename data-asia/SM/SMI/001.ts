import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "ブースターGX" },
	illustrator: "PLANETA Otani",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "ヒートステージ" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "のぞむなら、自分の手札にある炎エネルギーを3枚まで、自分のポケモンに好きなようにつける。" },
		},
		{
			name: { ja: "ぐれんのほのお" },
			damage: 190,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを、2個トラッシュする。" },
		},
		{
			name: { ja: "パワーバーナーGX" },
			damage: "20×",
			cost: ["Fire"],
			effect: { ja: "自分のトラッシュにある炎エネルギーの枚数×20ダメージ。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564841,
				tcgplayer: 596671,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [136],
}

export default card
