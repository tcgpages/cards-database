import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "フリージオ" },
	illustrator: "Keisin",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "氷の 結晶で できた 鎖を使い 獲物を 絡め取り マイナス１００度に 凍らせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あられ" },
			cost: ["Water", "Water"],
			effect: { ja: "相手のポケモン全員に、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735186 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [615],
}

export default card
