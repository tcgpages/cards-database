import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "速く 動く 物体を 見ると 競争したくなり 猛烈な スピードで 追いかけはじめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポニータ" },

	attacks: [
		{
			name: { ja: "かけぬける" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ほのおのしっぽ" },
			damage: 60,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481764,
				tcgplayer: 594920,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [78],
}

export default card
