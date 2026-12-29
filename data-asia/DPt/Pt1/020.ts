import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "アチャモ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "きあいだめ" },
			cost: [],
			effect: { ja: "次の自分の番、自分が使う「ひのつぶて」のダメージは「80」になる。" },
		},
		{
			name: { ja: "ひのつぶて" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678602,
				tcgplayer: 607043,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678602,
				tcgplayer: 607043,
			},
		},
	],
	rarity: "Common",
	dexId: [255],
}

export default card
