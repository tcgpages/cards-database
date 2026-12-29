import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "チルット" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "はねやすめ" },
			cost: [],
			effect: { ja: "自分のダメージカウンターを4個とる。次の自分の番、自分はにげるができない。" },
		},
		{
			name: { ja: "オウムがえし" },
			cost: ["Colorless"],
			effect: { ja: "前の相手の番に、自分がワザのダメージを受けていたなら、そのダメージと同じダメージを、相手に与える。" },
		},
		{
			name: { ja: "みだれづき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678678 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678678 },
		},
	],
	rarity: "Common",
	dexId: [333],
}

export default card
