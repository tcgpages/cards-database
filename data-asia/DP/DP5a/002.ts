import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "マダツボミ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "こうおん たしつの とちを このむ。 ツルを のばして えものを とらえる ときの うごきは とても すばやい。" },
	stage: "Basic",
	level: 5,

	attacks: [
		{
			name: { ja: "つるでしばる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手は、ポケパワーを使えない。" },
		},
		{
			name: { ja: "へなへなタックル" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698444,
				tcgplayer: 606883,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698444,
				tcgplayer: 606883,
			},
		},
	],
	rarity: "Common",
	dexId: [69],
}

export default card
