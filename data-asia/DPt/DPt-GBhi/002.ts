import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "ファイヤー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "でんせつの とりポケモンの １ぴき。 ファイヤーが すがたを みせると はるが おとずれると いわれている。" },
	stage: "Basic",
	level: 42,

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "ゴッドバード" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678459,
				tcgplayer: 608957,
			},
		},
	],
	rarity: "None",
	dexId: [146],
}

export default card
