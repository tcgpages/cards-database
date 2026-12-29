import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "サンド" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "あめが ほとんど ふらない かんそうした とちに せいそく。 からだを まるめて みを まもる。" },
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "すなかけ" },
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699068,
				tcgplayer: 605794,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699068,
				tcgplayer: 605794,
			},
		},
	],
	rarity: "Common",
	dexId: [27],
}

export default card
