import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "フリーザー" },
	illustrator: "Toshinao Aoki",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "ふゆぞらの くうきに ふくまれる すいぶんを こおらせて、 ゆきを ふらせる、 でんせつの とりポケモン。" },
	stage: "Basic",
	level: 34,

	attacks: [
		{
			name: { ja: "ダイヤモンドダスト" },
			damage: 20,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにし、相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677650,
				tcgplayer: 607439,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677650 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [144],
}

export default card
