import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Satoshi Ohta",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "モンスターボールに そっくり。 まちがって さわると かんでんしたり ときには ばくはつするので きけん。" },
	stage: "Basic",
	level: 29,

	attacks: [
		{
			name: { ja: "スピードボール" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "ばくはつ" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分にも50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698814,
				tcgplayer: 605996,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698814,
				tcgplayer: 605996,
			},
		},
	],
	rarity: "Common",
	dexId: [100],
}

export default card
