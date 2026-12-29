import { Card } from "../../../interfaces"
import Set from "../MEM"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "大気の 毒素を 分解して  荒れた 大地を 一瞬のうちに  花畑にする 力を 持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かけぬける" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709141 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [492],
}

export default card
