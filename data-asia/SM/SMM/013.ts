import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "ドンカラス" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "失敗したり 裏切った 子分は 絶対に 許さない。 群れの 秩序を 守るため やむないのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤミカラス" },

	attacks: [
		{
			name: { ja: "ねらいうち" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ダークカッター" },
			damage: 60,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564676,
				tcgplayer: 596344,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [430],
}

export default card
