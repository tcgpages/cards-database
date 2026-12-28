import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ヒノヤコマ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "火の粉を クチバシから 飛ばして 草むらを 焦がし 驚いて 飛び出した 獲物を 捕まえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤヤコマ" },

	attacks: [
		{
			name: { ja: "ニトロチャージ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から炎エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ほのおのつばさ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564439,
				tcgplayer: 603165,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564439,
				tcgplayer: 603165,
			},
		},
	],
	rarity: "Common",
	dexId: [662],
}

export default card
