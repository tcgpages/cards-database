import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ゼニガメ" },
	illustrator: "Kariya",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "甲羅に 閉じこもり 身を 守る。 相手の 隙を 見逃さず 水を 噴き出して 反撃する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずとばし" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン1匹に、10ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735179 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [7],
}

export default card
